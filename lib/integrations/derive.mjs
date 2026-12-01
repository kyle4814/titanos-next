// Pure, dependency-free catalogue logic: shared by lib/integrations/catalogue.ts and scripts/test_integrations_directory.mjs.
// HONESTY RULE: LIVE only when the code in this repo does it today (LIVE_REFS names the files). Everything that needs the
// generic integration layer (docs/INTEGRATIONS_ARCHITECTURE.md, not yet shipped) is VIA_*, labelled as available when that
// layer launches. Everything else is PLANNED and is never shown as working.
import { RAW_ROWS } from "./catalogue.rows.mjs";

export const CATALOGUE_REVIEWED = "2026-12-01";
export const CATALOGUE_REVIEWED_LABEL = "1 December 2026";

export const STATUSES = ["LIVE", "VIA_WEBHOOK", "VIA_API", "VIA_ZAPIER", "VIA_MAKE", "VIA_N8N", "VIA_MCP", "PLANNED"];

// The five trade pages that already exist at their own URLs. They are in the directory but keep their guide pages.
export const TRADE_GUIDE_SLUGS = ["fergus", "jobber", "servicem8", "simpro", "tradify"];

// LIVE entries and the code that makes them true today. The test fails if a file here does not exist.
export const LIVE_REFS = {
  "generic-dns-lookup": {
    refs: ["lib/emailSpoofCheck.ts", "app/tools/email-spoofing-check/Checker.tsx"],
    note: "The free email spoofing check reads public SPF, DKIM and DMARC records for any domain at any provider. No login, no credentials.",
    href: "/tools/email-spoofing-check",
  },
  "oidc-sso": {
    refs: ["portal-api/src/enterprise/oidc.ts", "portal-api/src/enterprise/routes.ts", "lib/ssoSetup.ts"],
    note: "Any OpenID Connect provider can sign users in for an enterprise estate. Setup steps are on the enterprise page.",
    href: "/enterprise#sso",
  },
  "crazy-domains": { refs: ["lib/dmarcSetup.ts"], note: "Exact copy-ready SPF, DKIM and DMARC steps for Crazy Domains. There is no automatic change: you paste the record.", href: "/email-security/setup/crazy-domains" },
  ventraip: { refs: ["lib/dmarcSetup.ts"], note: "Exact copy-ready SPF, DKIM and DMARC steps for VentraIP. There is no automatic change: you paste the record.", href: "/email-security/setup/ventraip" },
  netregistry: { refs: ["lib/dmarcSetup.ts"], note: "Exact copy-ready SPF, DKIM and DMARC steps for Netregistry. There is no automatic change: you paste the record.", href: "/email-security/setup/netregistry" },
  "squarespace-domains": { refs: ["lib/dmarcSetup.ts"], note: "Exact copy-ready SPF, DKIM and DMARC steps for Squarespace-managed domains. There is no automatic change: you paste the record.", href: "/email-security/setup/squarespace" },
  "au-registrars": { refs: ["lib/dmarcSetup.ts"], note: "Exact copy-paste DNS steps for VentraIP, Crazy Domains and Netregistry. No automatic change.", href: "/email-security/setup/crazy-domains" },
};

// Setup guides that exist today for a provider, shown on PLANNED or VIA entries as "the guided steps work now".
export const GUIDE_LINKS = {
  "godaddy-dns": "godaddy", godaddy: "godaddy",
  "cloudflare-dns": "cloudflare", "msp-cloudflare-dns": "cloudflare", cloudflare: "cloudflare",
  "microsoft-365-exchange": "microsoft-365", "microsoft-365-exchange-online": "microsoft-365", "msp-microsoft-365": "microsoft-365",
  "google-workspace": "google-workspace", "msp-google-workspace": "google-workspace",
  wix: "wix", squarespace: "squarespace",
};

// Entries that read as VIA_* in the source text but depend on something not yet built, so they stay PLANNED.
// The four inbound-webhook rows need TITANOS to accept inbound events. No lane builds that: the generic layer sends events out and
// serves a REST API, and has no inbound ingest route. They stay PLANNED.
const FORCE_PLANNED = new Set(["pulumi", "parsedmarc", "postmark-dmarc-digests", "generic-dns-dmarc-webhook", "sentry"]);

export const GROUPS = [
  "PSA, ticketing and ITSM",
  "RMM and remote support",
  "Documentation",
  "Marketplaces and distributors",
  "MSP tooling, quoting and billing",
  "Automation platforms",
  "Developer and API surface",
  "AI agents and MCP",
  "Team chat and push",
  "On-call and incidents",
  "Issue and project tracking",
  "SMS and email delivery",
  "Status, uptime and monitoring",
  "SIEM, SOAR and XDR",
  "GRC and compliance",
  "Vulnerability and threat intelligence",
  "DMARC reports and email authentication",
  "DNS and registrars",
  "Identity and access",
  "Email platforms and senders",
  "Accounting and CRM",
  "Trades and field service",
  "Professional practice software",
  "Ecommerce and websites",
  "Cloud and storage",
  "Cyber insurance and brokers",
];

const GROUP_OF = {
  psa: 0, ticketing: 0, itsm: 0, "psa-rmm": 0,
  rmm: 1,
  documentation: 2,
  marketplace: 3,
  "msp tooling": 4, "msp quoting": 4, "msp billing": 4, "msp automation": 4,
  automation: 5, "automation-platform": 5, "workflow-engine": 5, "internal-tools": 5, "event-bus": 5,
  generic: 6, "generic layer": 6, "api-standard": 6, "sdk-generator": 6, "webhook-standard": 6, "developer-surface": 6, "infrastructure-as-code": 6, "ci-cd": 6, cli: 6,
  agent: 7, "agent door": 7, "mcp-client": 7,
  notification: 8, "team chat": 8, messaging: 8, "push notifications": 8, alerting: 8,
  "on-call and alerting": 9, "incident management": 9,
  "issue tracking": 10, "project management": 10,
  "sms gateway": 11, email: 11,
  "status page": 12, monitoring: 12, observability: 12, reporting: 12,
  siem: 13, soar: 13, "xdr/mdr": 13, "xdr/edr": 13, xdr: 13, "xdr/email security": 13,
  grc: 14, "grc/privacy": 14,
  vulnerability: 15, "attack surface": 15, "security ratings": 15, "threat intelligence": 15, "security awareness": 15,
  "dmarc reports": 16, "email authentication": 16,
  dns: 17, "domain-dns": 17, "dns-connector": 17,
  identity: 18, "identity/mfa": 18, "password manager": 18, "identity-and-m365": 18,
  "email platform": 19, "email sender": 19, "identity/email platform": 19, "email security": 19,
  accounting: 20, crm: 20,
  "trades-field-service": 21,
  "hr-payroll": 22, "practice-law": 22, "practice-accounting": 22, "practice-medical": 22, "practice-dental": 22,
  ecommerce: 23, "website-builder": 23,
  cloud: 24, storage: 24, "data-sink": 24, calendar: 24,
  "cyber-insurance": 25, "insurance-broker": 25,
};

export function groupOf(rawCategory) {
  const g = GROUP_OF[String(rawCategory).toLowerCase()];
  if (g === undefined) throw new Error(`no group for category: ${rawCategory}`);
  return GROUPS[g];
}

const METHOD_STATUS = { webhook: "VIA_WEBHOOK", zapier: "VIA_ZAPIER", make: "VIA_MAKE", n8n: "VIA_N8N", mcp: "VIA_MCP", api: "VIA_API" };

/** Split the leading tag off the source text. Returns { tag, text }. */
export function splitTag(what) {
  let m = /^\[([^\]]*)\]\s*(.*)$/s.exec(what);
  if (m) return { tag: m[1], text: m[2] };
  m = /^(VIA_[A-Z_]+|PLANNED):\s*(.*)$/s.exec(what);
  if (m) return { tag: m[1], text: m[2] };
  return { tag: "", text: what };
}

// A VIA_* status says the tool connects through the generic layer. That needs the tool to have a public API or webhook we can point to.
// With no docs link there is nothing to point to, so the entry stays PLANNED. These are TITANOS's own surfaces and open-source
// automation tools whose webhook trigger is their whole purpose; they need no vendor docs link to be reachable.
const NO_DOCS_VIA_OK = new Set(["titanos-mcp", "titanos-rest-api", "webhook", "postman", "activepieces", "automatisch", "huginn", "titanos-cli", "titanos-typescript-sdk", "titanos-python-sdk", "generic-rest-api"]);

export function deriveStatus(slug, method, direction, what, docsUrl = "") {
  const st = deriveStatusRaw(slug, method, direction, what);
  if (st.startsWith("VIA_") && !docsUrl && !NO_DOCS_VIA_OK.has(slug)) return "PLANNED";
  return st;
}

function deriveStatusRaw(slug, method, direction, what) {
  if (LIVE_REFS[slug]) return "LIVE";
  if (FORCE_PLANNED.has(slug)) return "PLANNED";
  const { tag } = splitTag(what);
  if (/PLANNED/.test(tag)) return "PLANNED";
  if (/VIA_POWER_AUTOMATE/.test(tag)) return "VIA_WEBHOOK";
  const t = /VIA_(WEBHOOK|API|ZAPIER|MAKE|N8N|MCP)/.exec(tag);
  if (t) return "VIA_" + t[1];
  if (method === "siem-feed" || method === "dns-connector" || method === "native") return "PLANNED";
  if (method === "api" && direction === "pull") return "PLANNED";
  if (method === "api" && direction === "push") return "VIA_WEBHOOK";
  return METHOD_STATUS[method] ?? "PLANNED";
}

const sentence = (s) => {
  let t = s.trim().replace(/^PLANNED,?\s*/i, "");
  if (!t || /^not scoped$/i.test(t)) t = "not scoped yet";
  t = t[0].toUpperCase() + t.slice(1);
  return /[.!?]$/.test(t) ? t : t + ".";
};

export function parseRows(raw = RAW_ROWS) {
  return raw.split("\n").filter((l) => l.trim()).map((line) => {
    const [slug, name, category, method, direction, region, priority, docsUrl, what] = line.split("|");
    const { text } = splitTag(what);
    return {
      slug, name, category, group: groupOf(category), method, direction, region, priority: Number(priority),
      docsUrl: docsUrl || "", source: what, summary: sentence(text),
      status: deriveStatus(slug, method, direction, what, docsUrl || ""),
    };
  });
}
