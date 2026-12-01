// Browser client for the re-scan schedule choice (/app/schedule). Pure types and one call per route. No model calls.
import { call, type Api } from "@/lib/portal";

export type Cadence = "off" | "daily" | "weekly";
export interface ScheduleRowView {
  domainId: string; domain: string; cadence: Cadence; updatedAt: number | null;
  monitorEntitled: boolean; dailyAllowed: boolean;
  lastScanAt: number | null; nextPlannedAt: number | null; monitorNextAt: number | null;
}
export interface ScheduleList { cadences: Cadence[]; schedules: ScheduleRowView[] }

export const SCHEDULE_ERRORS: Record<string, string> = {
  monitor_plan_required: "Daily scans need the monitor plan on this domain. Weekly and off are open to everyone.",
  domain_not_verified: "Verify this domain first. Schedules are only for domains you have proven you own.",
  not_found: "We could not find that domain on your account.",
  bad_cadence: "That choice is not one we offer. Pick off, daily or weekly.",
  schedule_unavailable: "Schedules are not available right now. Try again later.",
};

export const getSchedules = (api: Api): Promise<ScheduleList> => call(api, "GET", "/app/schedule");
export const setSchedule = (api: Api, domainId: string, cadence: Cadence): Promise<{ schedule: ScheduleRowView }> => call(api, "PUT", "/app/schedule", { domainId, cadence });
