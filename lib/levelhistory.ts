// Browser client for the Business Level history (GET /app/domains/:id/level-history). Types only mirror the worker response.
import { call, type Api } from "@/lib/portal";

export interface LevelPoint { day: string; level: number; grade: string | null; score: number | null }
export interface LevelHistory { domainId: string; domain: string; levelName: string; current: LevelPoint; firstDay: string | null; points: LevelPoint[] }
export const levelHistory = (api: Api, id: string): Promise<LevelHistory> => call(api, "GET", `/app/domains/${encodeURIComponent(id)}/level-history`);

export const LEVEL_HISTORY_ERRORS: Record<string, string> = {
  level_history_unavailable: "Level history is not open yet. Your level on the dashboard is still correct.",
  domain_not_verified: "Verify the domain first.",
  not_found: "We could not find that domain on your account.",
};
