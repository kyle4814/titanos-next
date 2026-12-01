-- 0031 SIEM export destinations (lane L08, key siem). Additive only; NOT applied to the live D1 by any lane (GATE5 card).
-- Provisional number: the architecture names 0034_siem, but the tree has no 0031-0033 yet and migration lint rejects gaps, so this
-- lane takes the next free number. The merge lane renumbers it (nothing references the number). event_log (the spine) is lane L01's
-- table and is only READ by src/siem; this file does not create or alter it.
-- config_sealed holds the destination's secrets (Splunk HEC token, Entra client secret, bearer header) as a tsl1 envelope, AAD = account|siem|id.
-- cursor_seq is the last event_log.seq a destination has acknowledged with a 2xx; it only moves forward after a successful send.
CREATE TABLE IF NOT EXISTS siem_destination (
  id              TEXT PRIMARY KEY,
  account_id      TEXT NOT NULL,
  label           TEXT NOT NULL,
  kind            TEXT NOT NULL CHECK (kind IN ('splunk_hec','sentinel','generic_ndjson')),
  format          TEXT NOT NULL CHECK (format IN ('jsonl','cef')),
  config_sealed   TEXT NOT NULL,
  public_json     TEXT NOT NULL,
  cursor_seq      INTEGER NOT NULL DEFAULT 0,
  status          TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active','paused','failing')),
  failures        INTEGER NOT NULL DEFAULT 0,
  next_attempt_at INTEGER NOT NULL DEFAULT 0,
  lease_until     INTEGER NOT NULL DEFAULT 0,
  last_ok_at      INTEGER,
  last_error      TEXT,
  created_at      INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_siem_destination_account ON siem_destination (account_id, created_at);
CREATE INDEX IF NOT EXISTS idx_siem_destination_due ON siem_destination (status, next_attempt_at);
