// Client for GET /app/activity (portal-api/src/activity.ts): the stored owner events of every verified domain, newest first.
import { call, type Api } from "@/lib/portal";

export interface ActivityEvent { domainId: string; domain: string; at: number; kind: string; check: string | null; detail: string; scanId: string | null }
export interface ActivityFeed { events: ActivityEvent[]; total: number; shown: number; limit: number; domains: { id: string; domain: string }[]; note: string }

export const listActivity = (api: Api, limit = 100): Promise<ActivityFeed> => call(api, "GET", `/app/activity?limit=${encodeURIComponent(String(limit))}`);
