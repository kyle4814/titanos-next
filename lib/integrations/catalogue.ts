// The TITANOS integrations directory: typed data for /integrations and /integrations/[slug].
// Rows live in catalogue.rows.mjs, status rules in derive.mjs (shared with scripts/test_integrations_directory.mjs).
// HONESTY RULE: LIVE only with a code reference in this repo; VIA_* means "works through the generic layer once that
// layer launches" and is labelled that way; PLANNED is never shown as working. Text names only: no vendor logos, no
// implied partnership or endorsement.
import {
  CATALOGUE_REVIEWED,
  CATALOGUE_REVIEWED_LABEL,
  GROUPS,
  GUIDE_LINKS,
  LIVE_REFS,
  STATUSES,
  TRADE_GUIDE_SLUGS,
  parseRows,
} from "./derive.mjs";

export { CATALOGUE_REVIEWED, CATALOGUE_REVIEWED_LABEL, GROUPS, STATUSES, TRADE_GUIDE_SLUGS };

export type IntegrationStatus = "LIVE" | "VIA_WEBHOOK" | "VIA_API" | "VIA_ZAPIER" | "VIA_MAKE" | "VIA_N8N" | "VIA_MCP" | "PLANNED";

export type CatalogueEntry = {
  slug: string;
  name: string;
  category: string;
  group: string;
  method: string;
  direction: "push" | "pull" | "both";
  region: string;
  priority: number;
  docsUrl: string;
  summary: string;
  status: IntegrationStatus;
  title: string;
  description: string;
  how: string;
  steps: string[];
  liveNote: string;
  liveHref: string;
  liveRefs: string[];
  guideHref: string;
  alsoSlugs: string[];
  related: string[];
};

export const STATUS_LABEL: Record<IntegrationStatus, string> = {
  LIVE: "Live",
  VIA_WEBHOOK: "Via webhook",
  VIA_API: "Via API",
  VIA_ZAPIER: "Via Zapier",
  VIA_MAKE: "Via Make",
  VIA_N8N: "Via n8n",
  VIA_MCP: "Via MCP",
  PLANNED: "Planned",
};

export const LAYER_NOTE = "Available when the integration layer launches. It does not work today.";

export const STATUS_NOTE: Record<IntegrationStatus, string> = {
  LIVE: "Works today. The code that does it is in the product.",
  VIA_WEBHOOK: `Connects through TITANOS signed webhooks. ${LAYER_NOTE}`,
  VIA_API: `Connects through the TITANOS REST API and the tool's own API. ${LAYER_NOTE}`,
  VIA_ZAPIER: `Connects through Webhooks by Zapier. ${LAYER_NOTE}`,
  VIA_MAKE: `Connects through a Make custom webhook. ${LAYER_NOTE}`,
  VIA_N8N: `Connects through an n8n Webhook node. ${LAYER_NOTE}`,
  VIA_MCP: `Connects through the TITANOS MCP server. ${LAYER_NOTE}`,
  PLANNED: "Planned. Not built, not working, and no date promised.",
};

const METHOD_LABEL: Record<string, string> = {
  api: "an API",
  webhook: "a webhook",
  zapier: "Zapier",
  make: "Make",
  n8n: "n8n",
  mcp: "the Model Context Protocol",
  "siem-feed": "a security event feed",
  "dns-connector": "a DNS connector with a scoped token the customer grants",
  native: "a built-in TITANOS feature",
};

const DIRECTION_TEXT: Record<string, (n: string) => string> = {
  push: (n) => `TITANOS sends information out to ${n}.`,
  pull: (n) => `Information from ${n} is read into TITANOS, or TITANOS reads it for the report.`,
  both: (n) => `Information moves both ways between TITANOS and ${n}.`,
};

// Providers that already work through a general route: any OpenID Connect provider can sign in to an enterprise estate.
const ALSO: Record<string, string[]> = {
  okta: ["oidc-sso"], "microsoft-entra-id": ["oidc-sso"], auth0: ["oidc-sso"], "ping-identity": ["oidc-sso"], onelogin: ["oidc-sso"], jumpcloud: ["oidc-sso"],
  "google-workspace": ["oidc-sso"],
};

const LIVE_STEPS: Record<string, (n: string) => string[]> = {
  email: () => [
    "Create a TITANOS account with the email address that should get alerts.",
    "Add the domains you want watched.",
    "When a fixed problem returns, an email arrives with a link to the proof and the one-tap fix.",
  ],
  "generic-dns-lookup": () => [
    "Open the free email spoofing check.",
    "Type any domain, at any DNS provider. No login is needed.",
    "Read the SPF, DKIM and DMARC result, then use the matching guided steps to publish a fix.",
  ],
  "oidc-sso": () => [
    "Create an OpenID Connect application at your identity provider.",
    "Give TITANOS the issuer, the client identifier and the email domains you own.",
    "Test a sign-in with one user before you enforce it. The client secret is sealed at rest and never shown back.",
  ],
};

function liveSteps(slug: string, name: string): string[] {
  const f = LIVE_STEPS[slug];
  if (f) return f(name);
  return [
    `Open the guided steps for ${name}.`,
    "Copy each record exactly as shown and paste it at the registrar. TITANOS does not change your DNS for this entry.",
    "Run the free email spoofing check again to confirm the record is live.",
  ];
}

function steps(e: { slug: string; name: string; status: IntegrationStatus; direction: string; docsUrl: string; group: string }): string[] {
  const n = e.name;
  const docs = e.docsUrl
    ? `Open ${n}'s own developer documentation (linked below) to find the endpoint, token or webhook URL you need.`
    : `We could not confirm a public developer page for ${n}. Check its admin settings, or ask its support whether it offers an API or an incoming webhook.`;
  switch (e.status) {
    case "LIVE":
      return liveSteps(e.slug, n);
    case "VIA_WEBHOOK":
      if (e.direction === "pull")
        return [
          "In TITANOS, create an inbound webhook with a signing secret. TITANOS accepts only signed posts.",
          docs,
          `In ${n}, point its outbound webhook or automation at the TITANOS address.`,
          "Send a test event and confirm it attaches to the right domain and finding.",
          "Turn it on for the domains you choose.",
        ];
      return [
        "In TITANOS, add a webhook endpoint with a URL and a signing secret, and choose the events: finding opened, regressed and fixed.",
        docs,
        `If ${n} expects a different format, put a relay in between: Zapier, Make, n8n, Power Automate or a short script that reshapes the JSON.`,
        "Send a test event and check the signature on the receiving side before you trust a message.",
        "Turn it on for the domains you choose. Nothing is sent for domains you leave out.",
      ];
    case "VIA_API":
      return [
        "Create a scoped TITANOS API key with only the access this job needs: read findings, domains and reports.",
        docs,
        `In ${n}, create an API credential with the least access that works.`,
        `Use a script or an automation tool to call both APIs. ${DIRECTION_TEXT[e.direction]?.(n) ?? ""}`,
        "Run it against one test domain first, then put it on a schedule. Rotate both keys on a schedule and delete them if you stop using it.",
      ];
    case "VIA_ZAPIER":
      return [
        "In TITANOS, add a webhook endpoint and choose the events you want.",
        "In Zapier, start a Zap with Webhooks by Zapier (Catch Hook) as the trigger and copy its URL into the TITANOS endpoint. There is no official TITANOS app in Zapier today.",
        `Add ${n} as the action step, or any step that fits your job.`,
        "Send a test event, check the result, then turn the Zap on.",
      ];
    case "VIA_MAKE":
      return [
        "In TITANOS, add a webhook endpoint and choose the events you want.",
        "In Make, start a scenario with a Custom webhook module and copy its URL into the TITANOS endpoint. There is no official TITANOS module in Make today.",
        `Add a ${n} module, or any module that fits your job.`,
        "Run once to test, then switch the scenario on.",
      ];
    case "VIA_N8N":
      return [
        "In TITANOS, add a webhook endpoint and choose the events you want.",
        "In n8n, start a workflow with a Webhook node and copy its URL into the TITANOS endpoint.",
        `Add the nodes you need for ${n}, using the HTTP Request node where there is no ready node.`,
        "Execute once to test, then activate the workflow.",
      ];
    case "VIA_MCP":
      return [
        "When the TITANOS MCP server ships, add its address to the MCP settings of your client.",
        "Start with read-only questions: your domains and their findings.",
        "No MCP tool applies a fix. Any change to DNS or a record stays one tap in TITANOS, where a person approves the exact change.",
      ];
    default:
      return [
        "This integration is planned. There is nothing to set up yet.",
        e.group === "DNS and registrars" || e.group === "Email platforms and senders"
          ? "Until then the free email spoofing check reads the public SPF, DKIM and DMARC records for any domain, at any provider."
          : `Once the integration layer launches, anything that can send or receive a webhook or call an API can connect, and ${n} is expected to be reachable that way.`,
        "Tell us you want it with the request form on the integrations page. Requests decide what we build first.",
      ];
  }
}

function how(status: IntegrationStatus, method: string, name: string, direction: string): string {
  const dir = DIRECTION_TEXT[direction]?.(name) ?? "";
  if (status === "LIVE") return `${dir} This works today.`;
  if (status === "PLANNED") return `${dir} The route we expect is ${METHOD_LABEL[method] ?? method}. It is planned and not built.`;
  return `${dir} The route is ${METHOD_LABEL[method === "native" ? "api" : method] ?? method}. ${LAYER_NOTE}`;
}

const SHORT_STATUS: Record<IntegrationStatus, string> = {
  LIVE: "live today",
  VIA_WEBHOOK: "via webhook, once the layer launches",
  VIA_API: "via API, once the layer launches",
  VIA_ZAPIER: "via Zapier, once the layer launches",
  VIA_MAKE: "via Make, once the layer launches",
  VIA_N8N: "via n8n, once the layer launches",
  VIA_MCP: "via MCP, once the layer launches",
  PLANNED: "planned",
};

function trimWords(t: string, max: number): string {
  if (t.length <= max) return t;
  const cut = t.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:\s]+$/, "") + ".";
}

function describe(name: string, summary: string, status: IntegrationStatus): string {
  const prefix = `${name} with TITANOS: `;
  const suffix = ` Status: ${SHORT_STATUS[status]}.`;
  const room = Math.max(20, 160 - prefix.length - suffix.length);
  let d = prefix + trimWords(summary, room) + suffix;
  const fill = [" Setup steps inside.", " See how it connects."];
  for (const f of fill) if (d.length < 140 && d.length + f.length <= 160) d += f;
  return d;
}

const rows = parseRows() as Array<Record<string, any>>;

// Unique page titles: add the category, then the slug, only where two entries share a name.
const nameCount = new Map<string, number>();
for (const r of rows) nameCount.set(r.name, (nameCount.get(r.name) ?? 0) + 1);
const titleSeen = new Set<string>();
function titleFor(r: Record<string, any>): string {
  const suffix = " | TITANOS";
  const make = (mid: string) => {
    const t = `${r.name}${mid} integration${suffix}`;
    if (t.length <= 60) return t;
    const room = 60 - (` integration${suffix}`.length + mid.length);
    return `${String(r.name).slice(0, Math.max(8, room)).trim()}${mid} integration${suffix}`;
  };
  let t = make("");
  if ((nameCount.get(r.name) ?? 0) > 1 || titleSeen.has(t)) t = make(` (${r.category})`);
  if (titleSeen.has(t)) t = make(` (${r.slug})`);
  titleSeen.add(t);
  return t;
}

const built: CatalogueEntry[] = rows.map((r) => {
  const live = (LIVE_REFS as Record<string, { refs: string[]; note: string; href: string }>)[r.slug];
  const guide = (GUIDE_LINKS as Record<string, string>)[r.slug];
  const status = r.status as IntegrationStatus;
  const e: CatalogueEntry = {
    slug: r.slug,
    name: r.name,
    category: r.category,
    group: r.group,
    method: r.method,
    direction: r.direction as CatalogueEntry["direction"],
    region: r.region,
    priority: r.priority,
    docsUrl: r.docsUrl,
    summary: r.summary,
    status,
    title: titleFor(r),
    description: describe(r.name, r.summary, status),
    how: how(status, r.method, r.name, r.direction),
    steps: steps({ slug: r.slug, name: r.name, status, direction: r.direction, docsUrl: r.docsUrl, group: r.group }),
    liveNote: live?.note ?? "",
    liveHref: live?.href ?? "",
    liveRefs: live?.refs ?? [],
    guideHref: guide ? `/email-security/setup/${guide}` : "",
    alsoSlugs: ALSO[r.slug] ?? [],
    related: [],
  };
  return e;
});

const byGroup = new Map<string, CatalogueEntry[]>();
for (const e of built) byGroup.set(e.group, [...(byGroup.get(e.group) ?? []), e]);
for (const e of built) {
  e.related = (byGroup.get(e.group) ?? [])
    .filter((x) => x.slug !== e.slug)
    .sort((a, b) => b.priority - a.priority || a.name.localeCompare(b.name))
    .slice(0, 6)
    .map((x) => x.slug);
}

/** Every entry, strongest first. */
export const CATALOGUE: CatalogueEntry[] = [...built].sort((a, b) => b.priority - a.priority || a.name.localeCompare(b.name));

export const entryPath = (slug: string) => `/integrations/${slug}`;

export function getEntry(slug: string): CatalogueEntry | undefined {
  return CATALOGUE.find((e) => e.slug === slug);
}

/** Slugs served by app/integrations/[slug]: everything except the five trade guides, which keep their own pages. */
export const DIRECTORY_PAGE_SLUGS: string[] = CATALOGUE.filter((e) => !TRADE_GUIDE_SLUGS.includes(e.slug)).map((e) => e.slug);

export function countsByGroup(): { group: string; count: number }[] {
  return (GROUPS as string[]).map((g) => ({ group: g, count: byGroup.get(g)?.length ?? 0 }));
}

export function countsByStatus(): Record<IntegrationStatus, number> {
  const c = Object.fromEntries((STATUSES as string[]).map((s) => [s, 0])) as Record<IntegrationStatus, number>;
  for (const e of built) c[e.status] += 1;
  return c;
}
