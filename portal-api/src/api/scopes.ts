// Scopes for REST API v1 keys. The six agent-door scopes (agent/tools.ts SCOPES) keep their meaning; these are added beside them.
// createKey takes an allow-list of AGENT_SCOPES plus API_SCOPES; any other string (for example "admin") is a 400.
// Scopes for routes that do not exist yet (webhooks, siem, dns, exports...) are defined now so a key minted today keeps working
// when the lane that owns the route lands. A scope with no route grants nothing.
import { SCOPES as AGENT_SCOPES } from "../agent/tools.ts";

export const API_SCOPES = [
  "domains:read", "domains:write", "scans:read", "scans:run", "findings:read", "fixes:apply", "reports:read", "events:read",
  "webhooks:manage", "integrations:manage", "siem:read", "siem:manage", "dns:manage", "exports:read", "imports:write", "billing:read", "tenant:read",
] as const;
export type ApiScope = (typeof API_SCOPES)[number];
export const ALL_KEY_SCOPES: readonly string[] = [...AGENT_SCOPES, ...API_SCOPES];
export const MAX_KEY_SCOPES = 24;

// Least-privilege presets shown on the keys page. "full" is every REST scope, never an admin scope (there is none).
export const KEY_PRESETS: Record<string, readonly string[]> = {
  read_only: ["account:read", "domains:read", "scans:read", "findings:read", "reports:read", "events:read"],
  monitor: ["account:read", "domains:read", "scans:read", "scans:run", "findings:read", "reports:read", "events:read"],
  automation: ["account:read", "domains:read", "domains:write", "scans:read", "scans:run", "findings:read", "fixes:apply", "reports:read", "events:read", "webhooks:manage", "integrations:manage"],
  full: [...API_SCOPES, "account:read"],
};
