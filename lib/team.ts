// Client calls for team members and roles. Roles are recorded only: no page enforces them yet, and an invite sends no email.
import { call, type Api } from "@/lib/portal";

export type TeamRole = "owner" | "admin" | "viewer";
export type TeamStatus = "invited" | "active" | "revoked";
export interface TeamMember { id: string; email: string; role: TeamRole; status: TeamStatus; createdAt: number | null }
export interface TeamList { members: TeamMember[]; max: number; enforced: boolean }
export interface TeamInvite { duplicate: boolean; member: TeamMember; inviteLink?: string; emailSent?: boolean }

export const listTeam = (api: Api): Promise<TeamList> => call(api, "GET", "/app/team");
// Returns a link to copy and pass on yourself. A repeat of a live invite comes back with duplicate: true and no link.
export const inviteMember = (api: Api, email: string, role: "admin" | "viewer"): Promise<TeamInvite> => call(api, "POST", "/app/team", { email, role });
export const changeMemberRole = (api: Api, id: string, role: "admin" | "viewer"): Promise<{ member: TeamMember }> => call(api, "POST", "/app/team", { id, role });
export const revokeMember = (api: Api, id: string): Promise<{ member: TeamMember }> => call(api, "DELETE", `/app/team/${encodeURIComponent(id)}`);
