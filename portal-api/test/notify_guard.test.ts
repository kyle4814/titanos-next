// Notifier URL guard: vendor host allow-lists plus the generic outbound rules, against a hostile URL table. SYNTHETIC.
import { test } from "node:test";
import assert from "node:assert/strict";
import { checkWebhookUrl, assertPublicResolution, isPrivateIp, GuardError } from "../src/notify/guard.ts";
import { SLACK, DISCORD, TEAMS } from "./notify_helpers.ts";

const code = (f: () => unknown) => { try { f(); return "ok"; } catch (e) { return (e as GuardError).code; } };

test("good vendor URLs pass and come back normalised", () => {
  assert.equal(checkWebhookUrl("slack", SLACK), SLACK);
  assert.equal(checkWebhookUrl("discord", DISCORD), DISCORD);
  assert.ok(checkWebhookUrl("teams", TEAMS).startsWith("https://prod-12.australiaeast.logic.azure.com/workflows/"));
  assert.equal(checkWebhookUrl("teams", "https://contoso.webhook.office.com/webhookb2/aaaa-bbbb@cccc/IncomingWebhook/dddd/eeee"), "https://contoso.webhook.office.com/webhookb2/aaaa-bbbb@cccc/IncomingWebhook/dddd/eeee");
  assert.equal(checkWebhookUrl("discord", "https://canary.discord.com/api/webhooks/123456789012345678/abcDEF_ghiJKL-mnoPQRstuVWX"), "https://canary.discord.com/api/webhooks/123456789012345678/abcDEF_ghiJKL-mnoPQRstuVWX");
});

const HOSTILE: [string, string, string][] = [
  ["slack", "http://hooks.slack.com/\u0073ervices/T0AAAAAAA/B0BBBBBBB/abcdefghijklmnopqrstuvwx", "url_not_https"],
  ["slack", "https://user:pw@hooks.slack.com/\u0073ervices/T0AAAAAAA/B0BBBBBBB/abcdefghijklmnopqrstuvwx", "url_userinfo"],
  ["slack", "https://hooks.slack.com@evil.example/\u0073ervices/T0AAAAAAA/B0BBBBBBB/abcdefghijklmnopqrstuvwx", "url_userinfo"],
  ["slack", "https://hooks.slack.com.evil.example/\u0073ervices/T0AAAAAAA/B0BBBBBBB/abcdefghijklmnopqrstuvwx", "url_host_not_slack"],
  ["slack", "https://evilhooks.slack.com/\u0073ervices/T0AAAAAAA/B0BBBBBBB/abcdefghijklmnopqrstuvwx", "url_host_not_slack"],
  ["slack", "https://hooks.slack.com:8080/\u0073ervices/T0AAAAAAA/B0BBBBBBB/abcdefghijklmnopqrstuvwx", "url_port"],
  ["slack", "https://hooks.slack.com/\u0073ervices/T0AAAAAAA/B0BBBBBBB/abcdefghijklmnopqrstuvwx#x", "url_fragment"],
  ["slack", "https://hooks.slack.com/\u0073ervices/T0AAAAAAA/B0BBBBBBB/abcdefghijklmnopqrstuvwx?x=1", "url_query"],
  ["slack", "https://hooks.slack.com/api/chat.postMessage", "url_path_not_slack"],
  ["slack", "https://127.0.0.1/\u0073ervices/T0AAAAAAA/B0BBBBBBB/abcdefghijklmnopqrstuvwx", "url_host"],
  ["slack", "https://2130706433/\u0073ervices/T0AAAAAAA/B0BBBBBBB/abcdefghijklmnopqrstuvwx", "url_host"],
  ["slack", "https://0x7f.1/\u0073ervices/T0AAAAAAA/B0BBBBBBB/abcdefghijklmnopqrstuvwx", "url_host"],
  ["slack", "https://0177.0.0.1/\u0073ervices/T0AAAAAAA/B0BBBBBBB/abcdefghijklmnopqrstuvwx", "url_host"],
  ["slack", "https://127.1/\u0073ervices/T0AAAAAAA/B0BBBBBBB/abcdefghijklmnopqrstuvwx", "url_host"],
  ["slack", "https://[::1]/\u0073ervices/T0AAAAAAA/B0BBBBBBB/abcdefghijklmnopqrstuvwx", "url_host"],
  ["slack", "https://[::ffff:127.0.0.1]/\u0073ervices/T0AAAAAAA/B0BBBBBBB/abcdefghijklmnopqrstuvwx", "url_host"],
  ["slack", "https://169.254.169.254/latest/meta-data/", "url_host"],
  ["slack", "https://localhost/\u0073ervices/T0AAAAAAA/B0BBBBBBB/abcdefghijklmnopqrstuvwx", "url_host"],
  ["slack", "https://metadata.google.internal/\u0073ervices/T0AAAAAAA/B0BBBBBBB/abcdefghijklmnopqrstuvwx", "url_host"],
  ["slack", "https://hooks.slack.com。evil.example/\u0073ervices/T0AAAAAAA/B0BBBBBBB/abcdefghijklmnopqrstuvwx", "url_host_not_slack"],
  ["slack", "https://hooks.slack.com/\u0073ervices/T0AAAAAAA/B0BBBBBBB/abcdefghijklmnopqrstuvwx\n", "invalid_url"],
  ["slack", "https://hooks.slack.com/\u0073ervices/T0AAAAAAA/B0BBBBBBB/abcdefghijklmnopqrstuvwx " + "a".repeat(2100), "invalid_url"],
  ["slack", "", "invalid_url"],
  ["slack", "not a url", "invalid_url"],
  ["discord", "https://discord.com.evil.example/api/webhooks/123456789012345678/abcDEF_ghiJKL-mnoPQRstuVWX", "url_host_not_discord"],
  ["discord", "https://discord.com/api/v10/channels/1/messages", "url_path_not_discord"],
  ["discord", "https://hooks.slack.com/\u0073ervices/T0AAAAAAA/B0BBBBBBB/abcdefghijklmnopqrstuvwx", "url_host_not_discord"],
  ["teams", "https://logic.azure.com.evil.example/workflows/abc123def456/triggers/manual", "url_host_not_teams"],
  ["teams", "https://evil.example/workflows/abc123def456/triggers/manual", "url_host_not_teams"],
  ["teams", "https://prod-12.titanos.tech/workflows/abc123def456/triggers/manual", "url_host"],
  ["teams", "https://logic.azure.com/workflows/abc123def456", "url_host_not_teams"],   // the bare apex is not a tenant host
  ["teams", "https://prod-12.logic.azure.com/workflows/abc123def456#frag", "url_fragment"],
  ["teams", "https://hooks.slack.com/\u0073ervices/T0AAAAAAA/B0BBBBBBB/abcdefghijklmnopqrstuvwx", "url_host_not_teams"],
];
for (const [kind, url, want] of HOSTILE) {
  test(`hostile ${kind}: ${url.slice(0, 70).replace(/\n/g, "\\n")} -> ${want}`, () => assert.equal(code(() => checkWebhookUrl(kind as "slack", url)), want));
}
test("non-string inputs are refused", () => { for (const v of [undefined, null, 7, {}, []]) assert.equal(code(() => checkWebhookUrl("slack", v)), "invalid_url"); });

test("sovereign cloud override is additive and still needs the vendor path", () => {
  const u = "https://hooks.slack-gov.com/\u0073ervices/T0AAAAAAA/B0BBBBBBB/abcdefghijklmnopqrstuvwx";
  assert.equal(code(() => checkWebhookUrl("slack", u)), "url_host_not_slack");
  assert.equal(code(() => checkWebhookUrl("slack", u, ["hooks.slack-gov.com"])), "ok");
  assert.equal(code(() => checkWebhookUrl("slack", "https://hooks.slack-gov.com/other", ["hooks.slack-gov.com"])), "url_path_not_slack");
  assert.equal(code(() => checkWebhookUrl("slack", "https://127.0.0.1/\u0073ervices/T0AAAAAAA/B0BBBBBBB/abcdefghijklmnopqrstuvwx", ["127.0.0.1"])), "url_host");   // an override can never open an address
});

test("private address table", () => {
  for (const ip of ["0.0.0.0", "10.1.2.3", "127.0.0.1", "100.64.0.1", "169.254.169.254", "172.16.0.1", "172.31.255.255", "192.168.1.1", "198.18.0.1", "224.0.0.1", "::1", "fc00::1", "fd12::1", "fe80::1", "::ffff:10.0.0.1"]) assert.equal(isPrivateIp(ip), true, ip);
  for (const ip of ["8.8.8.8", "172.32.0.1", "1.1.1.1", "2606:4700::1111"]) assert.equal(isPrivateIp(ip), false, ip);
});

test("resolution check: a private answer, an empty answer and a failed lookup all refuse", async () => {
  await assert.rejects(assertPublicResolution("hooks.slack.com", async () => ["10.0.0.1"]), /resolved_private/);
  await assert.rejects(assertPublicResolution("hooks.slack.com", async () => ["3.3.3.3", "169.254.169.254"]), /resolved_private/);
  await assert.rejects(assertPublicResolution("hooks.slack.com", async () => []), /resolve_failed/);
  await assert.rejects(assertPublicResolution("hooks.slack.com", async () => { throw new Error("doh down"); }), /resolve_failed/);
  await assertPublicResolution("hooks.slack.com", async () => ["3.3.3.3", "2606:4700::1111"]);
});
