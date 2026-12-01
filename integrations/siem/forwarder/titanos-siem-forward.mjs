#!/usr/bin/env node
// TITANOS SIEM forwarder. One file, no dependencies (Node 20 or later). It polls the TITANOS pull feed from inside your network
// and writes each event as an RFC 5424 syslog message over TLS (RFC 6587 octet counting) or UDP.
//
//   TITANOS_KEY=tk_...        API key with the siem:read scope (required)
//   TITANOS_API               default https://titanos.tech/api/portal
//   SYSLOG_HOST, SYSLOG_PORT  destination (host required; port default 6514 for tls, 514 for udp)
//   SYSLOG_PROTO              tls (default) or udp
//   STATE_FILE                cursor file, default ./titanos-siem.cursor
//   POLL_SECONDS              default 30, minimum 10 (the feed allows one call per key every 10 seconds)
//   ONCE=1                    drain what is available and exit
//
// Delivery is at least once: after a crash the last page may be written again. Each message carries the TITANOS event id.
import { readFileSync, writeFileSync, renameSync } from "node:fs";
import { createSocket } from "node:dgram";
import { connect as tlsConnect } from "node:tls";
import { hostname } from "node:os";
import { pathToFileURL } from "node:url";

// ---- pure helpers (exported for the test) ----
export function severityFromCef(line) {            // CEF severity 0..10 -> syslog severity 0..7
  const m = /^CEF:0\|[^|]*\|[^|]*\|[^|]*\|[^|]*\|[^|]*\|(\d+)\|/.exec(line);
  const s = m ? Number(m[1]) : 3;
  return s >= 8 ? 3 : s >= 5 ? 4 : s >= 4 ? 5 : 6;
}
const sdEscape = (v) => String(v).replace(/[\\"\]]/g, "\\$&");
const printable = (v, max) => String(v).replace(/[^\x21-\x7e]/g, "_").slice(0, max) || "-";
// RFC 5424: <PRI>1 TIMESTAMP HOSTNAME APP-NAME PROCID MSGID STRUCTURED-DATA MSG   (facility 16 = local0)
export function toSyslog(cefLine, { host = hostname(), now = new Date(), procid = String(process.pid) } = {}) {
  const pri = 16 * 8 + severityFromCef(cefLine);
  const id = /(?:^| )externalId=([^ ]+)/.exec(cefLine)?.[1] ?? "-";
  const sd = id === "-" ? "-" : `[titanos@0 eventId="${sdEscape(id)}"]`;
  const msg = cefLine.replace(/[\r\n]+/g, " ");
  return `<${pri}>1 ${now.toISOString()} ${printable(host, 255)} titanos ${printable(procid, 128)} ${printable(id === "-" ? "-" : "evt", 32)} ${sd} \uFEFF${msg}`;
}
export const octetFrame = (m) => `${Buffer.byteLength(m)} ${m}`;

// ---- runtime ----
async function sendTls(host, port, frames) {
  await new Promise((resolve, reject) => {
    const s = tlsConnect({ host, port, servername: host }, () => s.write(frames.join(""), (e) => (e ? reject(e) : s.end())));
    s.on("close", resolve); s.on("error", reject); s.setTimeout(15000, () => s.destroy(new Error("syslog tls timeout")));
  });
}
async function sendUdp(host, port, msgs) {
  const sock = createSocket(host.includes(":") ? "udp6" : "udp4");
  try { for (const m of msgs) await new Promise((res, rej) => sock.send(Buffer.from(m), port, host, (e) => (e ? rej(e) : res()))); } finally { sock.close(); }
}
const readCursor = (f) => { try { const n = Number(readFileSync(f, "utf8").trim()); return Number.isSafeInteger(n) && n >= 0 ? n : 0; } catch { return 0; } };
const writeCursor = (f, n) => { writeFileSync(f + ".tmp", String(n)); renameSync(f + ".tmp", f); };

export async function run(env = process.env) {
  const key = env.TITANOS_KEY, host = env.SYSLOG_HOST;
  if (!key || !/^tk_[0-9a-f]{48}$/.test(key)) throw new Error("TITANOS_KEY must be a TITANOS API key (tk_ followed by 48 hex characters)");
  if (!host) throw new Error("SYSLOG_HOST is required");
  const proto = (env.SYSLOG_PROTO ?? "tls").toLowerCase();
  if (proto !== "tls" && proto !== "udp") throw new Error("SYSLOG_PROTO must be tls or udp");
  const port = Number(env.SYSLOG_PORT ?? (proto === "tls" ? 6514 : 514));
  const api = (env.TITANOS_API ?? "https://titanos.tech/api/portal").replace(/\/$/, "");
  const stateFile = env.STATE_FILE ?? "./titanos-siem.cursor";
  const poll = Math.max(10, Number(env.POLL_SECONDS ?? 30)) * 1000;
  let cursor = readCursor(stateFile);
  for (;;) {
    let more = false;
    try {
      const res = await fetch(`${api}/v1/siem/feed?format=cef&after_seq=${cursor}&limit=1000`, { headers: { authorization: `Bearer ${key}` }, redirect: "manual" });
      if (res.status === 429) { await new Promise((r) => setTimeout(r, Math.max(1, Number(res.headers.get("retry-after") ?? 10)) * 1000)); continue; }
      if (res.status !== 200) throw new Error(`feed returned HTTP ${res.status}`);
      const lines = (await res.text()).split("\n").filter(Boolean);
      const next = Number(res.headers.get("x-next-seq") ?? cursor);
      if (lines.length) {
        const msgs = lines.map((l) => toSyslog(l));
        if (proto === "tls") await sendTls(host, port, msgs.map(octetFrame)); else await sendUdp(host, port, msgs);
        cursor = next; writeCursor(stateFile, cursor);     // the cursor moves only after the syslog write succeeded
      }
      more = res.headers.get("x-has-more") === "true";
    } catch (e) { console.error(`titanos-siem-forward: ${e.message}`); }
    if (env.ONCE === "1" && !more) return cursor;
    await new Promise((r) => setTimeout(r, more ? 10_500 : poll));
  }
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) run().catch((e) => { console.error(e.message); process.exit(1); });
