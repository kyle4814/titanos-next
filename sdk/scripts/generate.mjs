// Generates the TITANOS SDK operation layers from the OpenAPI 3.1 file.
//   input   sdk/spec/titanos.v1.json   (a pinned snapshot of public/openapi/titanos.v1.json from the REST API lane)
//   output  sdk/ts/src/generated.ts, sdk/python/titanos/_generated.py
// Zero dependencies. Pure and deterministic: the same spec always gives the same bytes.
// Run:    node sdk/scripts/generate.mjs
// Check:  node sdk/scripts/generate.mjs --check   (exit 1 when a generated file differs from what the spec produces)
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "..");
export const SPEC_PATH = join(ROOT, "spec", "titanos.v1.json");
export const TS_OUT = join(ROOT, "ts", "src", "generated.ts");
export const PY_OUT = join(ROOT, "python", "titanos", "_generated.py");

const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const snake = (s) => s.replace(/([a-z0-9])([A-Z])/g, "$1_$2").replace(/-/g, "_").toLowerCase();
const camel = (s) => s.replace(/[-_]+([a-zA-Z0-9])/g, (_, c) => c.toUpperCase()).replace(/^[A-Z]/, (c) => c.toLowerCase());
const PY_KEYWORDS = new Set(["from", "class", "def", "global", "import", "in", "is", "lambda", "not", "or", "pass", "return", "try", "while", "with", "yield", "None", "True", "False", "and", "as", "assert", "break", "continue", "del", "elif", "else", "except", "finally", "for", "if", "nonlocal", "raise", "id", "type", "format"]);
const pyIdent = (s) => (PY_KEYWORDS.has(s) ? s + "_" : s);
const refName = (r) => r.split("/").pop();
const isIdent = (s) => /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(s);

// ---------- spec model ----------
export function loadModel(spec) {
  const ops = [];
  for (const [path, item] of Object.entries(spec.paths)) {
    for (const [method, op] of Object.entries(item)) {
      if (!op.operationId) continue;
      const params = (op.parameters || []).map((p) => ({ ...p }));
      const segs = path.split("/").filter(Boolean);
      const pathParams = [];
      for (const p of params.filter((x) => x.in === "path")) {
        let name = p.name;
        if (name === "id") {
          const i = segs.indexOf("{id}");
          const prev = i > 0 ? segs[i - 1] : "";
          name = prev.endsWith("s") ? prev.slice(0, -1) + "Id" : "id";
        }
        pathParams.push({ wire: p.name, js: camel(name), py: pyIdent(snake(name)), schema: p.schema || {}, description: p.description || "" });
      }
      const query = params.filter((x) => x.in === "query").map((p) => ({ wire: p.name, js: camel(p.name), py: pyIdent(snake(p.name)), schema: p.schema || {}, description: p.description || "", required: !!p.required }));
      const idempotent = params.some((p) => p.in === "header" && p.name.toLowerCase() === "idempotency-key");
      const bodySchema = op.requestBody?.content?.["application/json"]?.schema || null;
      const okCode = Object.keys(op.responses).find((c) => /^2/.test(c));
      const ok = op.responses[okCode];
      const content = ok.content || {};
      const resp = [];
      for (const [ct, v] of Object.entries(content)) resp.push({ ct, schema: v.schema || {} });
      ops.push({
        id: op.operationId, method: method.toUpperCase(), path, summary: op.summary || "", description: op.description || "",
        tag: (op.tags || [])[0] || "", pathParams, query, idempotent, body: bodySchema,
        auth: !(Array.isArray(op.security) && op.security.length === 0), scopes: op["x-scopes"] || [], rate: op["x-rate-class"] || "",
        okStatus: Number(okCode), resp, paginated: resp.some((r) => r.ct === "application/json" && schemaOf(spec, r.schema)?.properties?.next_cursor),
        errors: Object.keys(op.responses).filter((c) => !/^2/.test(c)).map(Number),
      });
    }
  }
  ops.sort((a, b) => (a.path === b.path ? a.method.localeCompare(b.method) : a.path.localeCompare(b.path)));
  return ops;
}
function schemaOf(spec, s) {
  if (s && s.$ref) return spec.components.schemas[refName(s.$ref)];
  return s;
}

// ---------- TypeScript ----------
function tsType(s, ind = "") {
  if (!s || Object.keys(s).length === 0) return "unknown";
  if (s.$ref) return refName(s.$ref);
  if (s.const !== undefined) return JSON.stringify(s.const);
  if (s.enum) return s.enum.map((v) => JSON.stringify(v)).join(" | ");
  const t = s.type;
  if (Array.isArray(t)) return [...new Set(t.map((x) => tsType({ ...s, type: x }, ind)))].join(" | ");
  switch (t) {
    case "string": return "string";
    case "integer": case "number": return "number";
    case "boolean": return "boolean";
    case "null": return "null";
    case "array": return s.items ? (/[|&]/.test(tsType(s.items, ind)) ? `Array<${tsType(s.items, ind)}>` : `${tsType(s.items, ind)}[]`) : "unknown[]";
    case "object": return tsObject(s, ind);
    default: return s.properties ? tsObject(s, ind) : "unknown";
  }
}
function tsObject(s, ind) {
  const props = Object.entries(s.properties || {});
  const open = s.additionalProperties !== false;
  if (!props.length) return open ? "Record<string, unknown>" : "Record<string, never>";
  const req = new Set(s.required || []);
  const inner = ind + "  ";
  const lines = props.map(([k, v]) => `${inner}${v.description ? `/** ${oneLine(v.description)} */\n${inner}` : ""}${isIdent(k) ? k : JSON.stringify(k)}${req.has(k) ? "" : "?"}: ${tsType(v, inner)};`);
  if (open) lines.push(`${inner}[key: string]: unknown;`);
  return `{\n${lines.join("\n")}\n${ind}}`;
}
const oneLine = (d) => d.replace(/\s+/g, " ").replace(/\*\//g, "* /").trim();

function tsResp(op) {
  const types = op.resp.map((r) => (r.ct === "application/json" ? tsType(r.schema) : r.ct.startsWith("text/") ? "string" : "unknown"));
  return types.length ? [...new Set(types)].join(" | ") : "void";
}

function genTs(spec, ops) {
  const out = [];
  out.push(`// GENERATED by sdk/scripts/generate.mjs from sdk/spec/titanos.v1.json (API ${spec.info.version}). Do not edit by hand.\n// Regenerate: node sdk/scripts/generate.mjs\n`);
  out.push(`export const API_VERSION = ${JSON.stringify(spec.info.version)};`);
  out.push(`export const DEFAULT_BASE_URL = ${JSON.stringify((spec.servers[1] || spec.servers[0]).url)};\n`);
  for (const [name, s] of Object.entries(spec.components.schemas)) {
    if (s.description) out.push(`/** ${oneLine(s.description)} */`);
    if (s.type === "object" && s.properties) out.push(`export interface ${name} ${tsObject(s, "")}\n`);
    else out.push(`export type ${name} = ${tsType(s)};\n`);
  }
  out.push(`export interface OperationSpec {
  readonly id: string;
  readonly method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  /** Path template, relative to the base URL, for example /domains/{id}. */
  readonly path: string;
  readonly pathParams: readonly string[];
  readonly query: readonly string[];
  readonly idempotent: boolean;
  readonly hasBody: boolean;
  readonly auth: boolean;
  readonly scopes: readonly string[];
  readonly rateClass: string;
}

/** Every operation in the spec. The mock-server conformance test walks this table. */
export const OPERATIONS: Readonly<Record<string, OperationSpec>> = {`);
  for (const o of ops) {
    out.push(`  ${o.id}: { id: ${JSON.stringify(o.id)}, method: ${JSON.stringify(o.method)}, path: ${JSON.stringify(o.path)}, pathParams: ${JSON.stringify(o.pathParams.map((p) => p.wire))}, query: ${JSON.stringify(o.query.map((p) => p.wire))}, idempotent: ${o.idempotent}, hasBody: ${!!o.body}, auth: ${o.auth}, scopes: ${JSON.stringify(o.scopes)}, rateClass: ${JSON.stringify(o.rate)} },`);
  }
  out.push(`};\n`);
  out.push(`/** Per-call options. */
export interface CallOptions {
  /** Sent as the Idempotency-Key header on writes. Generated for you when left out, and reused across retries. */
  idempotencyKey?: string;
  /** Aborts this call (and its retries). */
  signal?: AbortSignal;
}

export interface RequestArgs {
  path?: Record<string, string>;
  query?: Record<string, string | number | boolean | undefined>;
  body?: unknown;
  options?: CallOptions;
}
`);
  out.push(`/** The typed operation methods. TitanosClient (client.ts) supplies request(). */
export abstract class GeneratedClient {
  protected abstract request<T>(op: OperationSpec, args: RequestArgs): Promise<T>;
`);
  for (const o of ops) {
    const args = [];
    const doc = [`  /**`, `   * ${oneLine(o.summary)}.`];
    if (o.description) doc.push(`   * ${oneLine(o.description)}`);
    doc.push(`   * ${o.method} ${o.path}${o.scopes.length ? ` (scope ${o.scopes.join(", ")})` : ""}`);
    for (const p of o.pathParams) args.push(`${p.js}: string`);
    if (o.body) args.push(`body: ${tsType(o.body)}`);
    if (o.query.length) {
      const q = o.query.map((p) => `${isIdent(p.js) ? p.js : JSON.stringify(p.js)}${p.required ? "" : "?"}: ${tsType(p.schema)}`).join("; ");
      args.push(`query: { ${q} } = {}`);
    }
    args.push(`options: CallOptions = {}`);
    doc.push(`   */`);
    out.push(doc.join("\n"));
    const pathObj = o.pathParams.length ? `path: { ${o.pathParams.map((p) => `${JSON.stringify(p.wire)}: ${p.js}`).join(", ")} }, ` : "";
    const queryObj = o.query.length ? `query: ${o.query.some((p) => p.js !== p.wire) ? `{ ${o.query.map((p) => `${JSON.stringify(p.wire)}: query[${JSON.stringify(p.js)}]`).join(", ")} }` : "query"}, ` : "";
    out.push(`  ${o.id}(${args.join(", ")}): Promise<${tsResp(o)}> {\n    return this.request<${tsResp(o)}>(OPERATIONS.${o.id}, { ${pathObj}${queryObj}${o.body ? "body, " : ""}options });\n  }\n`);
    if (o.paginated) {
      const itemType = (() => { const s = schemaOf(spec, o.resp.find((r) => r.ct === "application/json").schema); return tsType(s.properties.data.items); })();
      const pargs = [...o.pathParams.map((p) => `${p.js}: string`)];
      const qNoCursor = o.query.filter((p) => p.wire !== "cursor");
      if (qNoCursor.length) pargs.push(`query: { ${qNoCursor.map((p) => `${isIdent(p.js) ? p.js : JSON.stringify(p.js)}?: ${tsType(p.schema)}`).join("; ")} } = {}`);
      pargs.push(`options: CallOptions = {}`);
      const callArgs = [...o.pathParams.map((p) => p.js), o.query.length ? `{ ...query, cursor }` : "", "options"].filter(Boolean).join(", ");
      out.push(`  /** Every item across all pages of ${o.id}, following next_cursor until it is null. */
  async *iter${cap(o.id)}(${pargs.join(", ")}): AsyncGenerator<${itemType}, void, undefined> {
    let cursor: string | undefined = undefined;
    for (;;) {
      const page: { data: ${itemType}[]; next_cursor: string | null } = await this.${o.id}(${callArgs});
      for (const item of page.data) yield item;
      if (!page.next_cursor) return;
      cursor = page.next_cursor;
    }
  }
`);
    }
  }
  out.push(`}\n`);
  return out.join("\n");
}

// ---------- Python ----------
function pyType(s) {
  if (!s || Object.keys(s).length === 0) return "Any";
  if (s.$ref) return `\u0001${refName(s.$ref)}\u0001`;
  if (s.const !== undefined) return `Literal[${JSON.stringify(s.const)}]`;
  if (s.enum) return `Literal[${s.enum.map((v) => JSON.stringify(v)).join(", ")}]`;
  const t = s.type;
  if (Array.isArray(t)) { const parts = [...new Set(t.map((x) => pyType({ ...s, type: x })))]; return parts.length === 1 ? parts[0] : `Union[${parts.join(", ")}]`; }
  switch (t) {
    case "string": return "str";
    case "integer": return "int";
    case "number": return "float";
    case "boolean": return "bool";
    case "null": return "None";
    case "array": return `List[${s.items ? pyType(s.items) : "Any"}]`;
    default: return "Dict[str, Any]";
  }
}
const pyStrip = (t) => t.replace(/\u0001/g, "");
const pyRespType = (spec, op) => {
  const types = op.resp.map((r) => (r.ct === "application/json" ? pyType(r.schema) : r.ct.startsWith("text/") ? "str" : "Any"));
  const u = [...new Set(types)];
  return u.length === 0 ? "None" : u.length === 1 ? u[0] : `Union[${u.join(", ")}]`;
};
const pyDoc = (d) => oneLine(d).replace(/"""/g, "'''").replace(/\\/g, "\\\\");

function genPy(spec, ops) {
  const out = [];
  out.push(`# GENERATED by sdk/scripts/generate.mjs from sdk/spec/titanos.v1.json (API ${spec.info.version}). Do not edit by hand.
# Regenerate: node sdk/scripts/generate.mjs
from __future__ import annotations

from typing import Any, Dict, Iterator, List, Literal, Optional, TypedDict, Union

API_VERSION = ${JSON.stringify(spec.info.version)}
DEFAULT_BASE_URL = ${JSON.stringify((spec.servers[1] || spec.servers[0]).url)}
`);
  const schemas = spec.components.schemas;
  const deps = (s, acc = new Set()) => { if (!s || typeof s !== "object") return acc; if (s.$ref) acc.add(refName(s.$ref)); for (const v of Object.values(s)) deps(v, acc); return acc; };
  const emitted = new Set();
  const order = [];
  const visit = (n) => { if (emitted.has(n)) return; emitted.add(n); for (const d of deps(schemas[n])) if (d !== n && schemas[d]) visit(d); order.push(n); };
  for (const n of Object.keys(schemas)) visit(n);
  for (const name of order) {
    const s = schemas[name];
    if (s.type === "object" && s.properties) {
      const req = new Set(s.required || []);
      const fields = Object.entries(s.properties);
      const mk = (cls, items, total, base) => {
        out.push(`class ${cls}(${[base, total ? "" : "total=False"].filter(Boolean).join(", ") || "TypedDict"}):`);
      };
      const reqF = fields.filter(([k]) => req.has(k)), optF = fields.filter(([k]) => !req.has(k));
      const funcOk = fields.every(([k]) => /^[A-Za-z_]\w*$/.test(k) && !PY_KEYWORDS.has(k) || k === "id" || k === "type" || k === "format");
      if (s.description) out.push(`# ${oneLine(s.description)}`);
      if (reqF.length && optF.length) {
        out.push(`class _${name}Required(TypedDict):`);
        for (const [k, v] of reqF) out.push(`    ${k}: ${pyType(v)}`);
        out.push(`\n\nclass ${name}(_${name}Required, total=False):`);
        for (const [k, v] of optF) out.push(`    ${k}: ${pyType(v)}`);
      } else {
        out.push(`class ${name}(TypedDict${reqF.length ? "" : ", total=False"}):`);
        for (const [k, v] of fields) out.push(`    ${k}: ${pyType(v)}`);
      }
      void funcOk; void mk;
      out.push(`\n`);
    } else {
      out.push(`${name} = ${pyStrip(pyType(s))}\n`);
    }
  }
  out.push(`
OPERATIONS: Dict[str, Dict[str, Any]] = {`);
  for (const o of ops) {
    out.push(`    ${JSON.stringify(o.id)}: {"id": ${JSON.stringify(o.id)}, "method": ${JSON.stringify(o.method)}, "path": ${JSON.stringify(o.path)}, "path_params": ${JSON.stringify(o.pathParams.map((p) => p.wire))}, "query": ${JSON.stringify(o.query.map((p) => p.wire))}, "idempotent": ${o.idempotent ? "True" : "False"}, "has_body": ${o.body ? "True" : "False"}, "auth": ${o.auth ? "True" : "False"}, "scopes": ${JSON.stringify(o.scopes)}, "rate_class": ${JSON.stringify(o.rate)}},`);
  }
  out.push(`}\n

class GeneratedClient:
    """The typed operation methods. TitanosClient (client.py) supplies _request()."""

    def _request(self, op: Dict[str, Any], path: Optional[Dict[str, str]] = None, query: Optional[Dict[str, Any]] = None, body: Any = None, idempotency_key: Optional[str] = None) -> Any:
        raise NotImplementedError
`);
  for (const o of ops) {
    const pos = o.pathParams.map((p) => `${p.py}: str`);
    let bodyFields = [];
    if (o.body) {
      const bs = schemaOf(spec, o.body);
      const req = new Set(bs.required || []);
      bodyFields = Object.entries(bs.properties || {}).map(([k, v]) => ({ k, py: pyIdent(snake(k)), v, required: req.has(k) }));
      for (const f of bodyFields.filter((f) => f.required)) pos.push(`${f.py}: ${pyStrip(pyType(f.v))}`);
    }
    const kw = [];
    for (const f of bodyFields.filter((f) => !f.required)) kw.push(`${f.py}: Optional[${pyStrip(pyType(f.v))}] = None`);
    for (const p of o.query) kw.push(`${p.py}: Optional[${pyStrip(pyType(p.schema))}] = None`);
    if (o.idempotent) kw.push(`idempotency_key: Optional[str] = None`);
    const sig = ["self", ...pos, ...(kw.length ? ["*", ...kw] : [])].join(", ");
    const ret = pyRespType(spec, o);
    const pyName = snake(o.id);
    out.push(`    def ${pyName}(${sig}) -> ${ret}:`);
    out.push(`        """${pyDoc(o.summary)}. ${o.method} ${o.path}${o.scopes.length ? ` (scope ${o.scopes.join(", ")})` : ""}"""`);
    const pathD = o.pathParams.length ? `{${o.pathParams.map((p) => `${JSON.stringify(p.wire)}: ${p.py}`).join(", ")}}` : "None";
    const queryD = o.query.length ? `{${o.query.map((p) => `${JSON.stringify(p.wire)}: ${p.py}`).join(", ")}}` : "None";
    let bodyD = "None";
    if (o.body) {
      out.push(`        body: Dict[str, Any] = {${bodyFields.filter((f) => f.required).map((f) => `${JSON.stringify(f.k)}: ${f.py}`).join(", ")}}`);
      for (const f of bodyFields.filter((f) => !f.required)) out.push(`        if ${f.py} is not None:\n            body[${JSON.stringify(f.k)}] = ${f.py}`);
      bodyD = "body";
    }
    out.push(`        return self._request(OPERATIONS[${JSON.stringify(o.id)}], ${pathD}, ${queryD}, ${bodyD}${o.idempotent ? ", idempotency_key" : ""})\n`);
    if (o.paginated) {
      const s = schemaOf(spec, o.resp.find((r) => r.ct === "application/json").schema);
      const item = pyType(s.properties.data.items);
      const qn = o.query.filter((p) => p.wire !== "cursor");
      const psig = ["self", ...o.pathParams.map((p) => `${p.py}: str`), ...(qn.length ? ["*", ...qn.map((p) => `${p.py}: Optional[${pyStrip(pyType(p.schema))}] = None`)] : [])].join(", ");
      const call = [...o.pathParams.map((p) => p.py), ...qn.map((p) => `${p.py}=${p.py}`), "cursor=cursor"].join(", ");
      out.push(`    def iter_${pyName}(${psig}) -> Iterator[${item}]:
        """Every item across all pages of ${o.id}, following next_cursor until it is null."""
        cursor: Optional[str] = None
        while True:
            page = self.${pyName}(${call})
            for item in page["data"]:
                yield item
            cursor = page.get("next_cursor")
            if not cursor:
                return
`);
    }
  }
  return out.join("\n").replace(/\n{4,}/g, "\n\n\n").replace(/\u0001([A-Za-z_]\w*)\u0001/g, "\"$1\"") + "\n";
}

export function generate() {
  const spec = JSON.parse(readFileSync(SPEC_PATH, "utf8"));
  const ops = loadModel(spec);
  return { spec, ops, ts: genTs(spec, ops), py: genPy(spec, ops) };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const { ts, py } = generate();
  if (process.argv.includes("--check")) {
    const bad = [[TS_OUT, ts], [PY_OUT, py]].filter(([p, want]) => { try { return readFileSync(p, "utf8") !== want; } catch { return true; } });
    if (bad.length) { console.error("sdk generated files drifted from the spec, regenerate with: node sdk/scripts/generate.mjs\n" + bad.map((b) => b[0]).join("\n")); process.exit(1); }
    console.log("sdk generated files match sdk/spec/titanos.v1.json");
  } else {
    for (const [p, c] of [[TS_OUT, ts], [PY_OUT, py]]) { mkdirSync(dirname(p), { recursive: true }); writeFileSync(p, c); }
    console.log("wrote " + TS_OUT + " and " + PY_OUT);
  }
}
