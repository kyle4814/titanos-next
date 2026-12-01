// MCP connection docs (lane mcp): the snippets parse, name the right endpoint and key variable, never claim the server is live,
// and the page lists every v1 tool from the generated tool file. Run: node scripts/test_mcp_connect_docs.mjs
import fs from "node:fs";
import assert from "node:assert/strict";
import ts from "typescript";

const src = fs.readFileSync("app/agents/connect/snippets.ts", "utf8");
const js = ts.transpileModule(src, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
const { SNIPPETS, MCP_URL } = await import("data:text/javascript;base64," + Buffer.from(js).toString("base64"));
const page = fs.readFileSync("app/agents/connect/page.tsx", "utf8");
const gen = JSON.parse(fs.readFileSync("lib/agentTools.generated.json", "utf8"));
let n = 0; const ok = (c, m) => { assert.ok(c, m); n++; };

assert.equal(MCP_URL, "https://api.titanos.tech/mcp"); n++;
for (const c of ["Claude Code", "Claude Desktop", "Cursor", "VS Code", "ChatGPT"]) ok(SNIPPETS.some((s) => s.client.startsWith(c)), `snippet for ${c}`);
for (const s of SNIPPETS) {
  ok(s.code.includes(MCP_URL), `${s.id} uses the endpoint`);
  ok(!/[–—]/.test(JSON.stringify(s)), `${s.id} has no em or en dash`);
  ok(!/tk_[0-9a-f]{48}/.test(s.code), `${s.id} contains no real-looking key`);
  if (s.lang === "json") { try { JSON.parse(s.code); n++; } catch (e) { assert.fail(`${s.id} is not valid JSON: ${e.message}`); } }
}
ok(SNIPPETS.filter((s) => s.id !== "chatgpt" && s.id !== "claude-desktop").every((s) => /TITANOS_API_KEY|titanos-key/.test(s.code)), "key comes from env or a prompt, not pasted");
// honesty: preview status stated, ChatGPT app connector and OAuth called planned, no endorsement
ok(/Status: preview/.test(page) && /not deployed yet/.test(page), "page says preview and not deployed");
ok(/planned, not working/.test(SNIPPETS.find((s) => s.id === "chatgpt").note), "ChatGPT app route is marked planned");
ok(/not partnered with, endorsed by or tested/.test(page), "no endorsement claim");
ok(/robots: \{ index: false/.test(page), "noindex until deployed");
ok(!/[–—]/.test(page), "page has no em or en dash");
// every v1 tool in the generated file is documented by the table (the page renders from the same file)
const v1 = gen.tools.filter((t) => t.name.startsWith("titanos_"));
ok(v1.length === 4, "four v1 tools in the generated file");
ok(/tools\.tools\.filter\(\(t\) => t\.name\.startsWith\("titanos_"\)\)/.test(page), "page renders v1 tools from the generated file");
ok(v1.every((t) => t.annotations && typeof t.annotations.readOnlyHint === "boolean"), "annotations published");
ok(fs.readFileSync("app/agents/page.tsx", "utf8").includes('href="/agents/connect"'), "agent door page links to the connect page");
console.log(`mcp connect docs: ${n} checks ok`);
