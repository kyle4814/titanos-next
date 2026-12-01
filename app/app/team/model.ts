// Pure helpers for /app/team. No imports, so a node test can load this file directly.
export type Role = "owner" | "admin" | "viewer";
export type Status = "invited" | "active" | "revoked";
export interface Member { id: string; email: string; role: Role; status: Status; createdAt: number | null }

export const MAX_MEMBERS = 10;
export const INVITE_ROLES: ReadonlyArray<"admin" | "viewer"> = ["admin", "viewer"];
export const ROLE_LABEL: Record<Role, string> = { owner: "Owner", admin: "Admin", viewer: "Viewer" };
export const ROLE_BLURB: Record<Role, string> = {
  owner: "The account holder.",
  admin: "Meant to manage domains, fixes and billing.",
  viewer: "Meant to read results only.",
};
export const STATUS_LABEL: Record<Status, string> = { invited: "Invite not yet used", active: "Active", revoked: "Revoked" };
export const NOT_ENFORCED = "Roles are recorded and not yet enforced on other pages. A role shown here does not yet limit what anyone can see or do, and invited people cannot sign in to your account yet.";
export const NO_EMAIL = "No email is sent. Copy the link and pass it on yourself. Accepting an invite is not built yet, so the link only records who you meant to add.";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const normaliseEmail = (s: string): string => s.trim().toLowerCase();
export const emailProblem = (s: string): string => {
  const e = normaliseEmail(s);
  if (!e) return "Enter an email address.";
  if (e.length > 254 || !EMAIL_RE.test(e)) return "That does not look like an email address.";
  return "";
};

// Owner first, then newest invites last; revoked rows never shown.
export const visibleMembers = (ms: Member[]): Member[] => ms.filter((m) => m.status !== "revoked").sort((a, b) => (a.role === "owner" ? -1 : 0) - (b.role === "owner" ? -1 : 0) || (a.createdAt ?? 0) - (b.createdAt ?? 0));
export const seatsLeft = (ms: Member[], max = MAX_MEMBERS): number => Math.max(0, max - visibleMembers(ms).length);
export const countLine = (ms: Member[], max = MAX_MEMBERS): string => `${visibleMembers(ms).length} of ${max} people, including you`;
export const dateAu = (ms: number | null): string => (ms === null ? "Account holder" : new Date(ms).toLocaleDateString("en-AU", { day: "numeric", month: "short", year: "numeric", timeZone: "Australia/Brisbane" }));

export const TEAM_ERRORS: Record<string, string> = {
  invalid_email: "That does not look like an email address.",
  invalid_role: "Choose Admin or Viewer.",
  already_owner: "That is your own address. You are already the owner.",
  team_full: `The team is full at ${MAX_MEMBERS} people. Remove someone to add another.`,
  not_found: "That person is no longer on the team.",
  member_revoked: "That person was already removed.",
  team_unavailable: "Team members are not available right now. Nothing was changed.",
  unauthenticated: "Please sign in again.",
};
export const teamError = (code: string | null | undefined, fallback: string): string => (code && TEAM_ERRORS[code]) || fallback;
export const inviteText = (r: { duplicate: boolean; member: { email: string } }): string =>
  r.duplicate ? `${r.member.email} is already on the team. We kept the existing entry, so nothing was added twice.` : `Invite recorded for ${r.member.email}. No email was sent.`;
