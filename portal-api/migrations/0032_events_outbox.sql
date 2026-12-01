-- Event spine / outbox (w52 lane `evt`, 2026-12-01). ADDITIVE only (two new tables). NOT applied (GATE5): a deploy applies it.
-- event_log is the append-only outbox the webhook, notifier, SIEM and pull-feed lanes consume by `seq` (a monotonic cursor, never reused).
-- `id` is deterministic ("evt_" + 24 hex of sha256 over the event's identity), so re-emitting after a crash is INSERT OR IGNORE and never duplicates.
-- data_json never holds a secret, a raw DNS dump or customer email content (the emitter redacts tk_, whsec_ and tsl1. tokens and caps the size).
-- Numbered 0031 because 0030 is taken by hire_requests on the base; the architecture spec's "0030" is provisional and the merge lane renumbers.
CREATE TABLE IF NOT EXISTS event_log (
  seq         INTEGER PRIMARY KEY AUTOINCREMENT,
  id          TEXT NOT NULL UNIQUE,
  account_id  TEXT NOT NULL,
  tenant_id   TEXT,
  domain_id   TEXT,
  domain      TEXT,
  type        TEXT NOT NULL,
  api_version TEXT NOT NULL,
  occurred_at INTEGER NOT NULL,
  data_json   TEXT NOT NULL CHECK (length(data_json) <= 65536)
);
CREATE INDEX IF NOT EXISTS event_log_account_seq ON event_log (account_id, seq);
CREATE INDEX IF NOT EXISTS event_log_domain_seq ON event_log (domain_id, seq);
CREATE INDEX IF NOT EXISTS event_log_type_seq ON event_log (type, seq);
-- How far a domain's owner-state event list has been turned into event_log rows (the `at` of the newest event processed; ties re-run idempotently).
CREATE TABLE IF NOT EXISTS domain_emit_cursor (
  domain_id  TEXT PRIMARY KEY,
  account_id TEXT NOT NULL,
  emitted_at INTEGER NOT NULL
);
