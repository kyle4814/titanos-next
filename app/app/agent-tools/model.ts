// Pure helpers for /app/agent-tools. No network, no model calls, no key material. Copy: Australian English, no dashes, calm.
export interface RawTool { name?: unknown; title?: unknown; description?: unknown; scope?: unknown; credits?: unknown; modelBacked?: unknown; proven?: unknown }
export interface ToolRow { name: string; title: string; description: string; scope: string; credits: number; creditsLabel: string; modelBacked: boolean; proven: boolean }
export interface PackRow { id: string; credits: number; priceLabel: string; label: string }

// The API labels its rate as an example. We repeat that label next to every price and never drop it.
export const EXAMPLE_LABEL = "EXAMPLE";
export const RATE_FALLBACK = "1 credit = AU$0.01 (example rate)";
export const BYOK_NOTE = "A model-backed tool can run on your own model key instead, sent in the x-model-key header and never stored. Credits are then not charged.";
export const KEY_PLACEHOLDER = "YOUR_API_KEY";

const str = (v: unknown, d = "") => (typeof v === "string" ? v : d);
const num = (v: unknown) => (typeof v === "number" && Number.isFinite(v) && v >= 0 ? v : 0);

export const creditsLabel = (n: number) => (n === 0 ? "Free" : `${n} ${n === 1 ? "credit" : "credits"} per call`);

export function mapTools(raw: unknown): ToolRow[] {
  if (!Array.isArray(raw)) return [];
  return raw.filter((t): t is RawTool => !!t && typeof t === "object" && typeof (t as RawTool).name === "string").map((t) => {
    const credits = num(t.credits);
    return {
      name: str(t.name), title: str(t.title, str(t.name)), description: str(t.description), scope: str(t.scope),
      credits, creditsLabel: creditsLabel(credits), modelBacked: t.modelBacked === true,
      // PROVEN only if the API itself says so. The current API has no such field, so the badge stays off.
      proven: t.proven === true,
    };
  });
}

export const audFromCents = (c: number) => `AU$${(c / 100).toLocaleString("en-AU", { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;

export function mapPacks(raw: unknown): PackRow[] {
  if (!Array.isArray(raw)) return [];
  return raw.filter((p) => p && typeof p.id === "string" && typeof p.credits === "number" && typeof p.amountCents === "number")
    .map((p) => ({ id: p.id, credits: p.credits, priceLabel: audFromCents(p.amountCents), label: `${p.credits.toLocaleString("en-AU")} credits for ${audFromCents(p.amountCents)}` }));
}

// The MCP connection snippet. The key is always a placeholder. The origin is the real API origin from config.
export function mcpSnippet(apiOrigin: string): string {
  const origin = apiOrigin.replace(/\/+$/, "");
  return JSON.stringify({ mcpServers: { titanos: { url: `${origin}/mcp`, headers: { Authorization: `Bearer ${KEY_PLACEHOLDER}` } } } }, null, 2);
}

// Credit bar: the largest pack on offer is the scale, so the bar is a rough size only, with the number beside it.
export function creditBar(balance: number | null, packs: PackRow[]): { pct: number; scale: number } | null {
  if (balance === null || !Number.isFinite(balance)) return null;
  const scale = Math.max(1, ...packs.map((p) => p.credits));
  return { pct: Math.max(0, Math.min(100, Math.round((balance / scale) * 100))), scale };
}
