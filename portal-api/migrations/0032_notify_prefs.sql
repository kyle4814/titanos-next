-- Owner notification preferences (2026-12-01). ADDITIVE only (one new table). NOT applied (GATE5): a deploy applies it.
-- One row per account. prefs is a JSON object {fault|scan|invoice|weekly: {email: boolean, inapp: boolean}}; a missing row means the defaults in src/prefs.ts.
-- account_id is plain text (no foreign key) so erasing an account never blocks on this table. Storing a choice sends nothing.
CREATE TABLE IF NOT EXISTS notify_prefs (
  account_id TEXT PRIMARY KEY,
  prefs TEXT NOT NULL,
  updated_at INTEGER NOT NULL
);
