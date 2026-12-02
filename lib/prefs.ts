// Client for GET/PUT /app/notify-prefs (portal-api/src/prefs.ts). Storing a choice sends nothing.
import { call, type Api } from "@/lib/portal";

export type NoticeKindKey = "fault" | "scan" | "invoice" | "weekly";
export type ChannelKey = "email" | "inapp";
export type NotifyPrefs = Record<NoticeKindKey, Record<ChannelKey, boolean>>;
export interface NotifyPrefsResponse { prefs: NotifyPrefs; updatedAt: number | null; isDefault: boolean }

export const getNotifyPrefs = (api: Api): Promise<NotifyPrefsResponse> => call(api, "GET", "/app/notify-prefs");
export const saveNotifyPrefs = (api: Api, prefs: Partial<Record<NoticeKindKey, Partial<Record<ChannelKey, boolean>>>>): Promise<NotifyPrefsResponse> =>
  call(api, "PUT", "/app/notify-prefs", { prefs });
