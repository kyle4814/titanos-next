// Client for GET /keys/:id/usage (portal-api/src/keyusage.ts). Types mirror the Worker response; the list of keys comes from GET /keys.
import { call, type Api } from "@/lib/portal";

export interface UsageDay { dayStart: number; calls: number; credits: number }
export interface KeyUsage {
  keyId: string; prefix: string | null; revoked: boolean; createdAt: number;
  capDaily: number; capTotal: number; spentToday: number; spentTotal: number; remainingToday: number; remainingTotal: number;
  calls: number; callsCapped: boolean; lastUsedAt: number | null; days: UsageDay[]; byTool: { tool: string; calls: number; credits: number }[]; note: string;
}
export interface KeyListRow { id: string; prefix: string | null; revoked: boolean; createdAt: number }

export const listKeyRows = async (api: Api): Promise<KeyListRow[]> => ((await call(api, "GET", "/keys")).keys ?? []) as KeyListRow[];
export const getKeyUsage = (api: Api, id: string): Promise<KeyUsage> => call(api, "GET", `/keys/${encodeURIComponent(id)}/usage`);
