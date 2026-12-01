// CSV for the export and import layer. RFC 4180 writer and parser, plus the formula-injection guard.
// The guard: a text cell that a spreadsheet could read as a formula (first character = + - @ tab or CR) gets a leading apostrophe,
// the same defence OWASP names for CSV injection. Numbers and booleans from our own code are never text, so they are never touched.
// Nothing here touches the network or a store.

const FORMULA_LEAD = /^[=+\-@\t\r]/;
// Also catch a formula hidden behind leading spaces or a leading control character ("  =cmd|..."), which some spreadsheets still evaluate.
const FORMULA_LEAD_AFTER_SPACE = /^[\s\u0000-\u001f ﻿]+[=+\-@]/;

export function neutraliseCell(v: string): string {
  return FORMULA_LEAD.test(v) || FORMULA_LEAD_AFTER_SPACE.test(v) ? "'" + v : v;
}
// The reverse, used on import so an export fed back in round trips: one leading apostrophe in front of a formula lead is removed.
export function unguardCell(v: string): string {
  return /^'[=+\-@\t\r]/.test(v) ? v.slice(1) : v;
}

export type Cell = string | number | boolean | null | undefined;

export function cellText(v: Cell): string {
  if (v === null || v === undefined) return "";
  if (typeof v === "number") return Number.isFinite(v) ? String(v) : "";
  if (typeof v === "boolean") return v ? "true" : "false";
  return neutraliseCell(v);
}
function quote(s: string): string {
  return /[",\r\n]/.test(s) || s !== s.trim() ? '"' + s.replace(/"/g, '""') + '"' : s;
}
export function csvLine(cells: Cell[]): string { return cells.map((c) => quote(cellText(c))).join(",") + "\r\n"; }
export function toCsv(columns: readonly string[], rows: readonly Record<string, Cell>[], opts: { bom?: boolean } = {}): string {
  let out = opts.bom ? "﻿" : "";
  out += csvLine([...columns]);
  for (const r of rows) out += csvLine(columns.map((c) => r[c]));
  return out;
}

export class CsvError extends Error { code: "unterminated_quote" | "too_many_cells"; constructor(code: "unterminated_quote" | "too_many_cells") { super(code); this.code = code; } }
// Parses RFC 4180: quoted fields, doubled quotes, CRLF, LF or lone CR line ends, an optional leading BOM. Blank lines are skipped.
export function parseCsv(input: string, opts: { maxCells?: number } = {}): string[][] {
  const maxCells = opts.maxCells ?? 200_000;
  let s = input.charCodeAt(0) === 0xfeff ? input.slice(1) : input;
  const rows: string[][] = [];
  let row: string[] = [], field = "", inQ = false, quoted = false, cells = 0;
  const endField = () => { row.push(field); field = ""; quoted = false; if (++cells > maxCells) throw new CsvError("too_many_cells"); };
  const endRow = () => { endField(); if (!(row.length === 1 && row[0] === "" )) rows.push(row); row = []; };
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (inQ) {
      if (c === '"') { if (s[i + 1] === '"') { field += '"'; i++; } else inQ = false; }
      else field += c;
    } else if (c === '"' && field === "" && !quoted) { inQ = true; quoted = true; }
    else if (c === ",") endField();
    else if (c === "\n") endRow();
    else if (c === "\r") { if (s[i + 1] === "\n") i++; endRow(); }
    else field += c;
  }
  if (inQ) throw new CsvError("unterminated_quote");
  if (field !== "" || row.length) endRow();
  return rows;
}
