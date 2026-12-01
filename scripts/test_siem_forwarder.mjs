// Forwarder pure-function test (no network): syslog framing, severity mapping, injection cannot split a message.
import assert from "node:assert/strict";
import { octetFrame, severityFromCef, toSyslog } from "../integrations/siem/forwarder/titanos-siem-forward.mjs";

const cef = (sev) => `CEF:0|TITANOS|Monitor|1|finding.opened|Email security finding opened|${sev}|rt=1 externalId=evt_abc msg=hello`;
assert.equal(severityFromCef(cef(8)), 3); assert.equal(severityFromCef(cef(5)), 4); assert.equal(severityFromCef(cef(4)), 5); assert.equal(severityFromCef(cef(1)), 6); assert.equal(severityFromCef("junk"), 6);
const m = toSyslog(cef(8), { host: "h1", now: new Date("2026-12-01T00:00:00Z"), procid: "42" });
assert.ok(m.startsWith("<131>1 2026-12-01T00:00:00.000Z h1 titanos 42 evt [titanos@0 eventId=\"evt_abc\"] "), m);
assert.ok(m.endsWith(cef(8)));
const evil = toSyslog(cef(8) + "\r\n<0>1 forged", { host: "bad host\n", now: new Date(0), procid: "1" });
assert.ok(!/[\r\n]/.test(evil), "one event is one syslog message"); assert.ok(evil.includes(" bad_host_ "));
assert.equal(octetFrame("héllo"), "6 héllo", "octet counting is in bytes, not characters");
console.log("siem forwarder: ok");
