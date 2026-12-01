"use client";

import "@/app/app/portal.css";
import css from "./team.module.css";

import { useCallback, useEffect, useState } from "react";
import { ApiError, browserApi, errorText, signedIn } from "@/lib/portal";
import { changeMemberRole, inviteMember, listTeam, revokeMember } from "@/lib/team";
import { INVITE_ROLES, MAX_MEMBERS, NOT_ENFORCED, NO_EMAIL, ROLE_BLURB, ROLE_LABEL, STATUS_LABEL, countLine, dateAu, emailProblem, inviteText, seatsLeft, teamError, visibleMembers, type Member } from "./model";

const BTN = "pe-btn pe-btn--dark pe-btn--sm";
const BTN_GOLD = "pe-btn pe-btn--gold pe-btn--sm";
const BTN_DANGER = "pe-btn pe-btn--danger pe-btn--sm";
const errMsg = (e: unknown): string => (e instanceof ApiError ? teamError(e.code, errorText(e)) : errorText(e));

export default function TeamClient() {
  const [phase, setPhase] = useState<"loading" | "signedout" | "ready" | "failed">("loading");
  const [members, setMembers] = useState<Member[]>([]);
  const [max, setMax] = useState(MAX_MEMBERS);
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<"admin" | "viewer">("viewer");
  const [touched, setTouched] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  const [link, setLink] = useState<{ email: string; url: string } | null>(null);
  const [copied, setCopied] = useState("");
  const [confirmId, setConfirmId] = useState<string | null>(null);

  const load = useCallback(async () => {
    setErr("");
    try { const r = await listTeam(browserApi()); setMembers(r.members); setMax(r.max || MAX_MEMBERS); setPhase("ready"); }
    catch (e) { setErr(errMsg(e)); setPhase("failed"); }
  }, []);
  useEffect(() => { if (signedIn(browserApi())) load(); else setPhase("signedout"); }, [load]);

  const problem = emailProblem(email);
  const full = seatsLeft(members, max) === 0;
  const shown = visibleMembers(members);

  const invite = async () => {
    setTouched(true);
    if (busy || problem || full) return;
    setBusy(true); setMsg(""); setErr(""); setLink(null); setCopied("");
    try {
      const r = await inviteMember(browserApi(), email.trim(), role);
      setMsg(inviteText(r));
      if (r.inviteLink) setLink({ email: r.member.email, url: r.inviteLink });
      setEmail(""); setTouched(false);
      await load();
    } catch (e) { setErr(errMsg(e)); }
    setBusy(false);
  };
  const change = async (m: Member, next: "admin" | "viewer") => {
    if (busy || m.role === next) return;
    setBusy(true); setMsg(""); setErr("");
    try { await changeMemberRole(browserApi(), m.id, next); setMsg(`${m.email} is now ${ROLE_LABEL[next]}. Saved. Nothing else changes yet because roles are not enforced.`); await load(); }
    catch (e) { setErr(errMsg(e)); }
    setBusy(false);
  };
  const remove = async (m: Member) => {
    if (busy) return;
    setBusy(true); setMsg(""); setErr("");
    try { await revokeMember(browserApi(), m.id); setMsg(`${m.email} was removed from the list. If you passed on an invite link, it no longer records anything.`); setConfirmId(null); if (link?.email === m.email) setLink(null); await load(); }
    catch (e) { setErr(errMsg(e)); }
    setBusy(false);
  };
  const copy = async (url: string) => {
    try { await navigator.clipboard.writeText(url); setCopied("Copied."); } catch { setCopied("Could not copy. Select the link and copy it by hand."); }
  };

  return (
    <main className="pp-main pp-main--narrow" id="main">
      <p><a href="/app/account">Back to Account</a></p>
      <h1>Team</h1>
      <p>Record who is on your team and the role you mean them to hold. Up to {max} people including you.</p>

      {phase === "loading" && <p role="status">Loading.</p>}
      {phase === "signedout" && <p>Sign in from any <a href="/app/login">login page</a> to manage your team.</p>}
      {phase === "failed" && (
        <section className={`${css.card} ${css.err}`} role="alert">
          <h2 style={{ margin: 0 }}>We could not load this</h2>
          <p className={css.meta}>{err}</p>
          <div className={css.btnRow}><button className={BTN} onClick={() => { setPhase("loading"); load(); }}>Try again</button></div>
        </section>
      )}

      {phase === "ready" && (
        <div className={css.wrap}>
          <section className={`${css.card} ${css.notice}`} aria-labelledby="tm-note" data-testid="not-enforced">
            <span className={css.eyebrow}>Read this first</span>
            <h2 id="tm-note" style={{ margin: 0 }}>Roles are recorded, not enforced</h2>
            <p className={css.meta}>{NOT_ENFORCED}</p>
            <p className={css.meta}>{NO_EMAIL}</p>
          </section>

          {msg && <p role="status" className={css.status} data-testid="msg">{msg}</p>}
          {err && <p role="alert" className={`${css.status} ${css.err}`} data-testid="err">{err}</p>}

          {link && (
            <section className={css.card} aria-labelledby="tm-link" data-testid="invite-link">
              <span className={css.eyebrow}>Invite link</span>
              <h2 id="tm-link" style={{ margin: 0 }}>For {link.email}</h2>
              <code className={css.link}>{link.url}</code>
              <p className={css.caption}>Shown once. It is not stored in a form we can show you again. No email was sent.</p>
              <div className={css.btnRow}><button className={BTN_GOLD + " " + css.copy} onClick={() => copy(link.url)}>Copy link</button></div>
              {copied && <p role="status" className={css.caption}>{copied}</p>}
            </section>
          )}

          <section className={css.card} aria-labelledby="tm-list">
            <h2 id="tm-list" style={{ margin: 0 }}>People</h2>
            <p className={css.caption} data-testid="count">{countLine(members, max)}</p>
            <ul className={css.list}>
              {shown.map((m) => (
                <li key={m.id} className={css.item} data-member-id={m.id}>
                  <div className={css.itemHead}>
                    <span className={css.email}>{m.email}{m.role === "owner" ? " (you)" : ""}</span>
                    <span className={`${css.pill} ${m.role === "owner" ? css.pillOwner : ""}`}>{ROLE_LABEL[m.role]}</span>
                  </div>
                  <p className={css.meta}>{STATUS_LABEL[m.status]}. {m.role === "owner" ? ROLE_BLURB.owner : `Added ${dateAu(m.createdAt)}.`}</p>
                  {m.role !== "owner" && (
                    <div className={css.rowActions}>
                      <div className={css.field}>
                        <label htmlFor={`role-${m.id}`}>Role for {m.email}</label>
                        <select id={`role-${m.id}`} value={m.role} disabled={busy} onChange={(e) => change(m, e.target.value as "admin" | "viewer")}>
                          {INVITE_ROLES.map((r) => <option key={r} value={r}>{ROLE_LABEL[r]}</option>)}
                        </select>
                      </div>
                      {confirmId === m.id ? (
                        <div className={css.confirm} role="group" aria-label={`Confirm removing ${m.email}`}>
                          <p className={css.meta}>Remove {m.email} from the team?</p>
                          <div className={css.btnRow}>
                            <button className={BTN_DANGER} disabled={busy} onClick={() => remove(m)}>{busy ? "Removing" : `Yes, remove ${m.email}`}</button>
                            <button className={BTN} onClick={() => setConfirmId(null)}>Keep them</button>
                          </div>
                        </div>
                      ) : (
                        <button className={BTN} disabled={busy} onClick={() => setConfirmId(m.id)} aria-label={`Remove ${m.email}`}>Remove</button>
                      )}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </section>

          <section className={css.card} aria-labelledby="tm-invite">
            <span className={css.eyebrow}>Add a person</span>
            <h2 id="tm-invite" style={{ margin: 0 }}>Invite by link</h2>
            {full && <p className={css.meta} data-testid="full">The team is full at {max} people. Remove someone to add another.</p>}
            <div className={css.field}>
              <label htmlFor="tm-email">Email address</label>
              <input id="tm-email" type="email" inputMode="email" autoComplete="off" value={email} onChange={(e) => setEmail(e.target.value)} aria-describedby="tm-email-err" aria-invalid={touched && !!problem} disabled={full} />
              <p id="tm-email-err" className={css.fieldErr} role={touched && problem ? "alert" : undefined}>{touched && problem ? problem : ""}</p>
            </div>
            <div className={css.field}>
              <label htmlFor="tm-role">Role</label>
              <select id="tm-role" value={role} onChange={(e) => setRole(e.target.value as "admin" | "viewer")} disabled={full}>
                {INVITE_ROLES.map((r) => <option key={r} value={r}>{ROLE_LABEL[r]}</option>)}
              </select>
              <p className={css.caption}>{ROLE_BLURB[role]} Not enforced yet.</p>
            </div>
            <div className={css.btnRow}><button className={BTN_GOLD} onClick={invite} disabled={busy || full}>{busy ? "Recording" : "Record invite and get link"}</button></div>
          </section>
        </div>
      )}
    </main>
  );
}
