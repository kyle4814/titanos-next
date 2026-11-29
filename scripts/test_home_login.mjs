// Homepage header carries a Log in link to /app/login, inline in the bar (desktop + mobile), and /app/login can sign up.
import fs from "node:fs";
let fail = 0;
const ok = (c, m) => { console.log(`${c ? "PASS" : "FAIL"} ${m}`); if (!c) fail++; };
const rd = (p) => fs.readFileSync(new URL(`../${p}`, import.meta.url), "utf8");
const nav = rd("components/home-redesign/HomeNav.tsx"), css = rd("components/home-redesign/home-redesign.css");
const bar = nav.slice(nav.indexOf('<div className="pe-nav__bar">'), nav.indexOf("</header>"));
ok(/<Link href="\/app\/login"[^>]*>Log in<\/Link>/.test(bar), "header bar has a Log in link to /app/login");
ok(/href="\/app" className="pe-btn pe-btn--gold pe-nav__cta"/.test(bar), "gold Enter TitanOS CTA kept");
const mq = css.slice(css.indexOf("@media (max-width: 980px)"));
ok(!/\.pe-nav__login[^{]*\{[^}]*display:\s*none/.test(mq.split("}")[0] + "}"), "Log in is not hidden on mobile");
ok(/\.pe-nav__login \{ margin-left: auto/.test(mq), "mobile Log in sits left of the burger");
const lc = rd("app/app/login/client.tsx");
ok(/Log in or create your account/.test(lc) && /requestLogin/.test(lc) && /type="email"/.test(lc), "login page has email form and the create-account heading");
ok(!/[–—]/.test(lc + nav), "no em or en dashes");
console.log(fail ? `FAIL ${fail}` : "ALL PASS"); process.exit(fail ? 1 : 0);
