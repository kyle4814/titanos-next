// A small JSON Schema (2020-12) subset validator, zero dependencies. It validates request bodies at runtime and lets the tests check
// every response against the published OpenAPI document. Supported: type (string or array, "null" allowed), enum, const, required,
// properties, additionalProperties (boolean), items, minItems, maxItems, minLength, maxLength, pattern, minimum, maximum, $ref to
// #/components/schemas/*. Anything else in a schema is ignored, which is why the spec only uses these.
export type Schema = Record<string, any>;
export interface Ctx { schemas: Record<string, Schema> }

export function validate(schema: Schema, value: unknown, ctx: Ctx, path = "$"): string[] {
  if (schema.$ref) {
    const name = String(schema.$ref).replace("#/components/schemas/", "");
    const s = ctx.schemas[name];
    return s ? validate(s, value, ctx, path) : [`${path}: unresolved ref ${schema.$ref}`];
  }
  const errs: string[] = [];
  const types: string[] = schema.type === undefined ? [] : Array.isArray(schema.type) ? schema.type : [schema.type];
  const kind = value === null ? "null" : Array.isArray(value) ? "array" : typeof value === "number" ? (Number.isInteger(value) ? "integer" : "number") : typeof value;
  if (types.length && !types.some((t) => t === kind || (t === "number" && kind === "integer"))) return [`${path}: expected ${types.join("|")}, got ${kind}`];
  if (schema.const !== undefined && value !== schema.const) errs.push(`${path}: must equal ${JSON.stringify(schema.const)}`);
  if (schema.enum && !schema.enum.includes(value)) errs.push(`${path}: not one of ${schema.enum.join(", ")}`);
  if (typeof value === "string") {
    if (schema.minLength !== undefined && value.length < schema.minLength) errs.push(`${path}: shorter than ${schema.minLength}`);
    if (schema.maxLength !== undefined && value.length > schema.maxLength) errs.push(`${path}: longer than ${schema.maxLength}`);
    if (schema.pattern && !new RegExp(schema.pattern).test(value)) errs.push(`${path}: does not match ${schema.pattern}`);
  }
  if (typeof value === "number") {
    if (schema.minimum !== undefined && value < schema.minimum) errs.push(`${path}: below ${schema.minimum}`);
    if (schema.maximum !== undefined && value > schema.maximum) errs.push(`${path}: above ${schema.maximum}`);
  }
  if (Array.isArray(value)) {
    if (schema.minItems !== undefined && value.length < schema.minItems) errs.push(`${path}: fewer than ${schema.minItems} items`);
    if (schema.maxItems !== undefined && value.length > schema.maxItems) errs.push(`${path}: more than ${schema.maxItems} items`);
    if (schema.items) value.forEach((v, i) => errs.push(...validate(schema.items, v, ctx, `${path}[${i}]`)));
  }
  if (value && typeof value === "object" && !Array.isArray(value)) {
    const o = value as Record<string, unknown>;
    for (const r of schema.required ?? []) if (!(r in o)) errs.push(`${path}: missing ${r}`);
    const props: Record<string, Schema> = schema.properties ?? {};
    for (const [k, v] of Object.entries(o)) {
      if (props[k]) errs.push(...validate(props[k], v, ctx, `${path}.${k}`));
      else if (schema.additionalProperties === false) errs.push(`${path}: unknown field ${k}`);
    }
  }
  return errs;
}
