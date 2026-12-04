// App accessibility and light theme (saas-09). Usage: node scripts/test_a11y_app.mjs [out]
// Static part (always): token contrast maths for dark and light (4.5:1 text, 3:1 control borders and focus ring), one h1 and a main on every
// app page, icon-only buttons and links carry an aria-label, reduced-motion block, skip link, live region, theme toggle storage in try/catch,
// aria-current on the shell nav. Browser part (only when the static export `out/` exists, so run it after `cloud_check <sha> build`):
// skip link, landmark repair, theme toggle and its memory, with the portal API mocked by page.route.
// Scope of the 3:1 rule: borders that mark a control (input and outline-button edge, --pe-line-strong) and the focus ring. Hairlines
// between cards (--pe-line, --pe-line-gold) are decoration beside text and are not held to 3:1.
import fs from "node:fs"; import path from "node:path"; import http from "node:http";
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const read = (p) => fs.readFileSync(path.join(root, p), "utf8");
let fails = 0, passes = 0;
const ok = (c, m) => { console.log((c ? "PASS " : "FAIL ") + m); c ? passes++ : fails++; };

// ---------- colour maths ----------
const parseColour = (v) => {
  v = v.trim();
  let m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(v);
  if (m) { let h = m[1]; if (h.length === 3) h = [...h].map((c) => c + c).join(""); return { r: parseInt(h.slice(0, 2), 16), g: parseInt(h.slice(2, 4), 16), b: parseInt(h.slice(4, 6), 16), a: 1 }; }
  m = /^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*(?:,\s*([\d.]+))?\s*\)$/i.exec(v);
  if (m) return { r: +m[1], g: +m[2], b: +m[3], a: m[4] === undefined ? 1 : +m[4] };
  throw new Error("cannot parse colour: " + v);
};
const over = (fg, bg) => ({ r: fg.r * fg.a + bg.r * (1 - fg.a), g: fg.g * fg.a + bg.g * (1 - fg.a), b: fg.b * fg.a + bg.b * (1 - fg.a), a: 1 });
const lum = (c) => { const f = (x) => { x /= 255; return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b); };
const ratio = (fgV, bgV) => { const bg = parseColour(bgV); const fg = over(parseColour(fgV), bg); const a = lum(fg), b = lum(bg); return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05); };

const declsOf = (block) => Object.fromEntries([...block.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)].map((m) => [m[1], m[2].trim()]));
const css = read("components/app/a11y.module.css");
const siteCss = read("app/site-system.css");
const darkPe = declsOf(/:root\s*\{([^}]*)\}/.exec(siteCss)[1]);
const marked = (name) => { const m = new RegExp("/\\* tokens:" + name + "[\\s\\S]*?\\*/\\s*[^{]+\\{([^}]*)\\}").exec(css); return m ? declsOf(m[1]) : null; };
const lightRaw = marked("light"), darkCtl = marked("dark-controls");
ok(!!lightRaw && Object.keys(lightRaw).length > 20, "light token block found in a11y.module.css");
ok(!!darkCtl && !!darkCtl["--pe-line-strong"], "dark control-border override found in a11y.module.css");

const resolve = (map, v, depth = 0) => { const m = /^var\((--[\w-]+)\)$/.exec(v); return m && depth < 5 ? resolve(map, map[m[1]], depth + 1) : v; };
// Theme maps: every --pe-* and --db-* token as a literal colour.
const dark = { ...darkPe, ...darkCtl };
const darkDb = {
  "--db-page": "var(--pe-bg)", "--db-card": "var(--pe-card2)", "--db-card-quiet": "var(--pe-card)", "--db-ink": "var(--pe-text)", "--db-ink-2": "var(--pe-mute)", "--db-ink-3": "var(--pe-faint)",
  "--db-ink-strong": "#ffffff", "--db-accent": "var(--pe-gold)", "--db-accent-ink": "#0a0b0d", "--db-focus": "var(--pe-gold-hi)",
  "--db-st-proven": "#4ade80", "--db-st-returned": "#f87171", "--db-st-watch": "var(--pe-gold)", "--db-st-open": "#fbbf24", "--db-st-unknown": "var(--pe-mute)",
};
Object.assign(dark, darkDb);
const light = { ...darkPe, ...lightRaw };
const lit = (map, k) => resolve(map, map[k]);

const themes = { dark, light };
for (const [name, T] of Object.entries(themes)) {
  const v = (k) => lit(T, k);
  const body = (fg, bg) => { const r = ratio(v(fg), v(bg)); ok(r >= 4.5, `${name}: ${fg} on ${bg} body text ${r.toFixed(2)}:1 (>= 4.5)`); };
  const large = (fg, bg, what) => { const r = ratio(v(fg), v(bg)); ok(r >= 3, `${name}: ${what || fg} on ${bg} ${r.toFixed(2)}:1 (>= 3)`); };
  for (const bg of ["--pe-bg", "--pe-bg2", "--pe-card", "--pe-card2"]) for (const fg of ["--pe-text", "--pe-mute", "--pe-faint", "--pe-gold", "--pe-ok", "--pe-warn"]) body(fg, bg);
  for (const bg of ["--db-page", "--db-card", "--db-card-quiet"]) for (const fg of ["--db-ink", "--db-ink-2", "--db-ink-3", "--db-accent", "--db-st-proven", "--db-st-returned", "--db-st-watch", "--db-st-open", "--db-st-unknown"]) body(fg, bg);
  body("--db-accent-ink", "--db-accent");
  body("--pe-gold-hi", "--pe-card2");
  for (const bg of ["--pe-bg", "--pe-bg2", "--pe-card", "--pe-card2"]) { large("--pe-line-strong", bg, "control border"); large("--db-focus", bg, "focus ring"); }
}
// the token sets agree: every --db-* name in the light block exists in the dark map
ok(Object.keys(darkDb).every((k) => k in lightRaw), "light block defines every --db-* token the dark theme has");
ok(["--pe-bg", "--pe-bg2", "--pe-card", "--pe-card2", "--pe-text", "--pe-mute", "--pe-faint", "--pe-gold", "--pe-gold-hi", "--pe-ok", "--pe-warn", "--pe-line-strong"].every((k) => k in lightRaw), "light block overrides every --pe-* colour the app reads");

// ---------- structure ----------
const walk = (d) => fs.readdirSync(path.join(root, d), { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
const appFiles = [...walk("app/app"), ...walk("components/app")].filter((f) => f.endsWith(".tsx"));
const clients = appFiles.filter((f) => /^app\/app\/(?:[\w-]+\/)?client\.tsx$/.test(f));
ok(clients.length >= 17, `found ${clients.length} app page clients`);
for (const f of [...clients, "components/app/Onboarding.tsx"]) {
  const src = read(f);
  const parts = src.split(/<main\b/).slice(1);
  ok(parts.length >= 1, `${f}: renders a <main>`);
  // each main branch (an early return is its own branch) holds exactly one h1
  parts.forEach((seg, i) => { const n = (seg.match(/<h1\b/g) || []).length; ok(n === 1, `${f}: main #${i + 1} has exactly one h1 (${n})`); });
}
for (const d of fs.readdirSync(path.join(root, "app/app"), { withFileTypes: true }).filter((e) => e.isDirectory())) {
  const p = `app/app/${d.name}/page.tsx`;
  if (fs.existsSync(path.join(root, p))) ok(/from "\.\/client"/.test(read(p)), `${p}: renders its client page`);
}

// icon-only controls: a <button>, <a> or <Link> whose children hold no text needs an aria-label (or aria-labelledby, or title)
function openTags(src, name) {
  const out = []; const re = new RegExp("<" + name + "(?=[\\s>/])", "g"); let m;
  while ((m = re.exec(src))) {
    let i = m.index + m[0].length, depth = 0, q = null;
    for (; i < src.length; i++) { const c = src[i]; if (q) { if (c === q) q = null; continue; } if (c === '"' || c === "'") { if (depth === 0) q = c; continue; } if (c === "{") depth++; else if (c === "}") depth--; else if (c === ">" && depth === 0) break; }
    const attrs = src.slice(m.index + m[0].length, i); const selfClosing = attrs.trimEnd().endsWith("/");
    const closeIdx = selfClosing ? -1 : src.indexOf("</" + name + ">", i);
    out.push({ attrs, inner: selfClosing || closeIdx < 0 ? "" : src.slice(i + 1, closeIdx), line: src.slice(0, m.index).split("\n").length });
  }
  return out;
}
let iconOnly = 0, controls = 0;
for (const f of appFiles) {
  const src = read(f);
  for (const name of ["button", "a", "Link"]) for (const t of openTags(src, name)) {
    controls++;
    const text = t.inner.replace(/<[A-Za-z][^<>]*?\/>/g, "").replace(/\{[^{}]*\}/g, "{x}").replace(/<[^>]+>/g, "").replace(/\{x\}/g, "x").trim();
    if (text) continue;
    iconOnly++;
    ok(/aria-label=|aria-labelledby=|\btitle=/.test(t.attrs), `${f}:${t.line} icon-only <${name}> has an accessible name`);
  }
}
ok(controls > 20, `scanned ${controls} buttons and links (${iconOnly} icon-only)`);
{ const t = read("components/app/ThemeToggle.tsx"); ok(/<button[^>]*aria-label="[^"]+"/.test(t), "ThemeToggle: the icon-only button has an aria-label"); }

// reduced motion
ok(/@media \(prefers-reduced-motion: reduce\)/.test(css), "a11y.module.css has a prefers-reduced-motion block");
ok(/prefers-reduced-motion: reduce\)[\s\S]*transition-duration: 0\.01ms/.test(css) && /animation-duration: 0\.01ms/.test(css), "reduced-motion block stops animation and transition inside the app");
ok(/prefers-reduced-motion/.test(read("app/app/portal.css")), "portal.css keeps its own reduced-motion block");

// skip link, live region, focus ring
const a11y = read("components/app/A11y.tsx");
ok(/<a href="#main" className=\{s\.skip\}>/.test(a11y), "skip link points at #main");
ok(/role="status" aria-live="polite"/.test(a11y) && /role="alert" aria-live="assertive"/.test(a11y), "polite and assertive live regions exist");
ok(/export function announce\(/.test(a11y), "announce() helper exported");
ok(/\.skip:focus/.test(css) && /transform: translateY\(0\)/.test(css), "skip link becomes visible on focus");
ok(/:focus-visible[\s\S]*?outline: 2px solid var\(--db-focus, var\(--pe-gold-hi\)\);\s*outline-offset: 2px/.test(css), "focus ring is 2px on --db-focus with a 2px offset");
ok(!/outline:\s*none/.test(css.replace(/:global\(#main:focus\)[^}]*\}/, "")), "no stray outline: none outside the programmatic #main target");
// aria-current on the shell nav (read-only audit of AppShell)
const shell = read("components/app/AppShell.tsx");
ok((shell.match(/aria-current=\{/g) || []).length >= 2, "AppShell marks the active tab and More link with aria-current");
ok(/<nav className="ap-nav" aria-label="Your account"[^>]*>/.test(shell), "AppShell nav has an aria-label");
ok(!/aria-current="page"[^>]*aria-current/.test(shell), "AppShell never sets aria-current twice on one link");
// theme toggle
const tt = read("components/app/ThemeToggle.tsx");
ok(/setAttribute\("data-app-theme", "light"\)/.test(tt) && /documentElement/.test(tt), "toggle sets data-app-theme on <html>");
ok(/try \{ return window\.localStorage\.getItem[\s\S]*?\} catch/.test(tt) && /try \{ window\.localStorage\.setItem[\s\S]*?\} catch/.test(tt), "localStorage read and write sit inside try/catch");
ok(/removeAttribute\("data-app-theme"\)/.test(tt), "leaving the app removes the theme attribute");
ok(/aria-pressed=\{light\}/.test(tt), "toggle exposes its state with aria-pressed");
const layout = read("app/app/layout.tsx");
ok(/<A11y \/>/.test(layout) && /<ThemeToggle \/>/.test(layout) && /<AppShell>/.test(layout), "layout mounts A11y, AppShell and ThemeToggle");
ok(!new RegExp("\\u2014|\\u2013").test(a11y + tt + css + layout + read("scripts/test_a11y_app.mjs")), "no em or en dashes in the new files");

// ---------- browser part ----------
const out = path.resolve(process.argv[2] || "out");
let pw = null;
if (fs.existsSync(path.join(out, "app", "index.html")) || fs.existsSync(path.join(out, "app.html"))) { try { pw = await import("playwright"); } catch { pw = null; } }
if (!pw) console.log("SKIP browser checks: no static export in " + out + " (run `build` first) or playwright missing");
else {
  const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".webp": "image/webp", ".png": "image/png", ".json": "application/json", ".woff2": "font/woff2", ".txt": "text/plain" };
  const srv = http.createServer((q, r) => {
    let f = path.join(out, decodeURIComponent(q.url.split("?")[0]));
    if (!f.startsWith(out)) { r.writeHead(403).end(); return; }
    if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = fs.existsSync(path.join(f, "index.html")) ? path.join(f, "index.html") : f + ".html";
    else if (!fs.existsSync(f) && fs.existsSync(f + ".html")) f += ".html";
    if (!fs.existsSync(f)) { r.writeHead(404).end(); return; }
    r.writeHead(200, { "content-type": types[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(r);
  });
  await new Promise((res) => srv.listen(0, "127.0.0.1", res));
  const base = `http://127.0.0.1:${srv.address().port}`;
  const SESSION = "sess_test_123", now = Date.now(), day = 86400000;
  const account = { id: "acc1", email: "owner@smithplumbing.com.au", seat: "owner" };
  const overview = { domain: "smithplumbing.com.au", level: 4, levelName: "Locked Down Basics", next: { level: 5, name: "Proven Defence", why: "enforce DMARC" }, badge: { level: 3, since: now - 20 * day },
    findings: [{ check: "SPF", state: "PROVEN_FIXED", status: "pass", detail: "SPF record valid." }], quests: { open: [], done: [] }, hours: { hours: 14, minutes: 840, label: "MODELLED: time saved versus doing the fixes by hand" },
    xp: 340, monitor: { active: true }, lastScan: { at: now - 2 * day, grade: "B", score: 78 }, events: [] };
  const respond = (route, status, body) => route.fulfill({ status, contentType: "application/json", body: JSON.stringify(body), headers: { "access-control-allow-origin": "*", "access-control-allow-headers": "authorization, content-type", "access-control-allow-methods": "GET, POST, OPTIONS" } });
  const handle = (route) => {
    const req = route.request(), p = req.url().split("/api/portal")[1].split("?")[0];
    if (req.method() === "OPTIONS") return respond(route, 204, {});
    if (p === "/me") return respond(route, 200, account);
    if (p === "/app/domains") return respond(route, 200, { domains: [{ id: "d1", domain: "smithplumbing.com.au", level: 4, levelName: "Locked Down Basics", badge: { level: 3 }, openQuests: 0, lastScanAt: now - 2 * day }] });
    if (p === "/app/domains/d1") return respond(route, 200, overview);
    return respond(route, 404, { error: "not_found" });
  };
  const browser = await pw.chromium.launch({ args: ["--no-sandbox"] });
  const errors = [];
  const fresh = async (init) => {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    await ctx.addInitScript((s) => { try { if (!localStorage.getItem("titanos.session")) localStorage.setItem("titanos.session", s); } catch {} }, SESSION);
    if (init) await ctx.addInitScript(init);
    await ctx.route("https://titanos.tech/api/portal/**", handle);
    const pg = await ctx.newPage(); pg.on("pageerror", (e) => errors.push(String(e)));
    return { ctx, pg };
  };
  try {
    {
      const { ctx, pg } = await fresh();
      await pg.goto(base + "/app", { waitUntil: "load" }); await pg.waitForTimeout(900);
      const r = await pg.evaluate(() => ({
        mains: [...document.querySelectorAll("main")].filter((m) => m.getAttribute("role") !== "presentation").length,
        idOwners: document.querySelectorAll("#main").length, h1: document.querySelectorAll("main h1").length,
        current: document.querySelectorAll('.ap-nav [aria-current="page"]').length, skip: [...document.querySelectorAll("a")].some((a) => a.getAttribute("href") === "#main"),
      }));
      ok(r.mains === 1 && r.idOwners === 1, `/app: one main landmark and one #main (mains ${r.mains}, ids ${r.idOwners})`);
      ok(r.h1 === 1, `/app: one h1 (${r.h1})`);
      ok(r.current === 1, `/app: exactly one nav link has aria-current (${r.current})`);
      ok(r.skip, "/app: skip link to #main is in the page");
      await pg.focus("a[href='#main']:not(.sr-only)").catch(() => {});
      const skipText = await pg.evaluate(() => { const a = [...document.querySelectorAll("a[href='#main']")].find((x) => /page content/i.test(x.textContent || "")); a?.focus(); a?.click(); return a?.textContent?.trim() || ""; });
      await pg.waitForTimeout(200);
      const focusId = await pg.evaluate(() => document.activeElement?.id || document.activeElement?.tagName);
      ok(skipText === "Skip to page content" && focusId === "main", `skip link moves focus to the page region (${skipText}, focus ${focusId})`);
      // theme toggle
      const html = () => pg.evaluate(() => document.documentElement.getAttribute("data-app-theme"));
      ok((await html()) === null, "theme starts dark (no attribute)");
      await pg.click('button[aria-label="Light theme"]');
      ok((await html()) === "light", "toggle sets data-app-theme=light on html");
      ok((await pg.evaluate(() => localStorage.getItem("titanos-app-theme"))) === "light", "choice is stored in localStorage");
      const bg = await pg.evaluate(() => getComputedStyle(document.body).backgroundColor);
      ok(bg === "rgb(246, 244, 238)", `light page background applies (${bg})`);
      // announce() clears the region then sets the text after a 50 ms timer (so a repeat message is re-read), so wait for it.
      const announced = await pg.waitForFunction(() => [...document.querySelectorAll('[role="status"][aria-live="polite"]')].some((e) => e.textContent === "Light theme on"), null, { timeout: 5000 }).then(() => true, () => false);
      ok(announced, "live region announces the change");
      await pg.reload({ waitUntil: "load" }); await pg.waitForTimeout(700);
      ok((await html()) === "light", "choice survives a reload");
      await pg.click('button[aria-label="Light theme"]');
      ok((await html()) === null, "second press returns to dark");
      await ctx.close();
    }
    {
      const { ctx, pg } = await fresh(() => { const boom = () => { throw new Error("blocked"); }; Object.defineProperty(window, "localStorage", { get: boom, configurable: true }); });
      await pg.goto(base + "/app/account", { waitUntil: "load" }); await pg.waitForTimeout(900);
      await pg.click('button[aria-label="Light theme"]');
      ok((await pg.evaluate(() => document.documentElement.getAttribute("data-app-theme"))) === "light", "blocked storage: the toggle still works for this visit");
      await ctx.close();
    }
    ok(errors.length === 0, "no uncaught page errors" + (errors.length ? ": " + errors[0] : ""));
  } finally { await browser.close(); srv.close(); }
}
// ---------- light theme: no fixed white text or fixed state colours in app CSS modules (design-fidelity review) ----------
// A module that writes color: #fff is invisible on the white light-theme card, and a hard-coded #4ade80 / #f87171 / #fbbf24 state
// colour fails 4.5:1 on white. Text and state colours go through --db-ink-strong and --db-st-* (docs/DASHBOARD_DESIGN.md section 1).
{
  const walk = (d) => fs.readdirSync(path.join(root, d), { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
  const allow = new Set(["components/app/a11y.module.css", "components/app/ui/tokens.css", "app/app/portal.css"]);
  const bad = [];
  for (const f of [...walk("app/app"), ...walk("components/app")].filter((x) => x.endsWith(".css") && !allow.has(x))) {
    read(f).split("\n").forEach((line, i) => {
      if (/#000\b/.test(line) && /background/.test(line)) return; // a deliberately dark code box keeps white text
      if (/(^|[^-\w])color:\s*#fff(fff)?\s*[;}]/i.test(line) || /(color|border-left|background):\s*#(4ade80|f87171|fbbf24|ff9b9b)\b/i.test(line)) bad.push(`${f}:${i + 1}`);
    });
  }
  ok(bad.length === 0, "app CSS modules use --db-ink-strong and --db-st-* for text and state colours (light theme legible)" + (bad.length ? ": " + bad.slice(0, 6).join(", ") : ""));
}

console.log(`\n${passes} passed, ${fails} failed`);
process.exit(fails ? 1 : 0);
