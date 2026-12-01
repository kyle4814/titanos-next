// A mock TITANOS API server driven by the pinned OpenAPI file. Records every call; answers with schema-derived examples,
// or with scripted responses queued per operationId. Used by the SDK conformance tests.
import http from "node:http";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const SPEC = JSON.parse(readFileSync(join(dirname(fileURLToPath(import.meta.url)), "..", "..", "spec", "titanos.v1.json"), "utf8"));
export { SPEC };

const resolve = (s) => (s && s.$ref ? SPEC.components.schemas[s.$ref.split("/").pop()] : s);
export function example(s, depth = 0) {
  s = resolve(s);
  if (!s || depth > 6) return null;
  if (s.const !== undefined) return s.const;
  if (s.enum) return s.enum[0];
  let t = s.type;
  if (Array.isArray(t)) t = t.find((x) => x !== "null") ?? "null";
  if (t === "string") return "example";
  if (t === "integer" || t === "number") return 1;
  if (t === "boolean") return true;
  if (t === "null") return null;
  if (t === "array") return s.items ? [example(s.items, depth + 1)] : [];
  if (t === "object" || s.properties) {
    const o = {};
    for (const [k, v] of Object.entries(s.properties || {})) o[k] = k === "next_cursor" ? null : example(v, depth + 1);
    return o;
  }
  return null;
}

function compile() {
  const routes = [];
  for (const [path, item] of Object.entries(SPEC.paths)) {
    for (const [method, op] of Object.entries(item)) {
      const names = [];
      const re = new RegExp("^" + path.replace(/[.*+?^$()|[\]\\]/g, "\\$&").replace(/\{(\w+)\}/g, (_, n) => { names.push(n); return "([^/]+)"; }) + "$");
      routes.push({ method: method.toUpperCase(), re, names, op, path });
    }
  }
  return routes;
}

export async function startMock() {
  const routes = compile();
  const calls = [];
  const queues = new Map();
  const server = http.createServer((req, res) => {
    const chunks = [];
    req.on("data", (c) => chunks.push(c));
    req.on("end", () => {
      const u = new URL(req.url, "http://x");
      const rel = u.pathname.replace(/^\/v1/, "");
      const hit = routes.find((r) => r.method === req.method && r.re.test(rel));
      const send = (status, body, headers = {}) => {
        const isText = typeof body === "string";
        res.writeHead(status, { "content-type": isText ? "text/markdown" : status >= 400 ? "application/problem+json" : "application/json", "x-request-id": "req_mock", ...headers });
        res.end(isText ? body : JSON.stringify(body));
      };
      if (!hit) return send(404, { type: "about:blank", title: "Not Found", status: 404, code: "not_found", detail: "no such route", request_id: "req_mock" });
      const m = hit.re.exec(rel);
      const params = Object.fromEntries(hit.names.map((n, i) => [n, decodeURIComponent(m[i + 1])]));
      const raw = Buffer.concat(chunks).toString("utf8");
      const call = { operationId: hit.op.operationId, method: req.method, path: u.pathname, pathParams: params, query: Object.fromEntries(u.searchParams), headers: req.headers, body: raw ? JSON.parse(raw) : undefined };
      calls.push(call);
      const requiresAuth = !(Array.isArray(hit.op.security) && hit.op.security.length === 0);
      if (requiresAuth && !/^Bearer tk_[0-9a-f]{48}$/.test(req.headers.authorization || "")) {
        return send(401, { type: "about:blank", title: "Unauthenticated", status: 401, code: "unauthenticated", detail: "bad key", request_id: "req_mock" });
      }
      const q = queues.get(hit.op.operationId);
      if (q && q.length) { const s = q.shift(); return send(s.status, s.body, s.headers); }
      const okCode = Object.keys(hit.op.responses).find((c) => /^2/.test(c));
      const content = hit.op.responses[okCode].content || {};
      if (u.searchParams.get("format") === "md" && content["text/markdown"]) return send(200, "# Report\n");
      const j = content["application/json"];
      send(Number(okCode), j ? example(j.schema) : {});
    });
  });
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  const port = server.address().port;
  return {
    url: `http://127.0.0.1:${port}/v1`,
    calls,
    /** Queue scripted answers for an operation, served in order before the default example. */
    script(operationId, responses) { queues.set(operationId, [...responses]); },
    reset() { calls.length = 0; queues.clear(); },
    close: () => new Promise((r) => server.close(r)),
  };
}

export const KEY = "tk_" + "ab".repeat(24);
export const problem = (status, code, extra = {}) => ({ status, body: { type: "about:blank", title: code, status, code, detail: `mock ${code}`, request_id: "req_script", ...extra }, headers: extra.headers || {} });
