-- Owner re-scan schedule choice per verified domain (2026-12-01). ADDITIVE only (one new table). NOT applied (GATE5): a deploy applies it.
-- This stores a CHOICE only. Nothing reads it to run scans yet: the existing daily monitor cron is unchanged.
-- account_id is plain text (no foreign key) so erasing an account's rows never blocks on this table.
CREATE TABLE IF NOT EXISTS scan_schedule (
  domain_id TEXT PRIMARY KEY,
  account_id TEXT NOT NULL,
  cadence TEXT NOT NULL DEFAULT 'off' CHECK (cadence IN ('off', 'daily', 'weekly')),
  updated_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_scan_schedule_account ON scan_schedule (account_id);
