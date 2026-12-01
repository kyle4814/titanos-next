-- Partner and MSP multi-client view (2026-12-01). ADDITIVE only (one new table). NOT applied (GATE5): a deploy applies it.
-- A label groups one verified domain under a client name the account chose. Nothing here scans, charges or changes a domain.
-- domain_id is the primary key: a domain sits under at most one client name. account_id and domain_id are plain text (no foreign key)
-- so erasing an account's rows never blocks on this table. A domain with no row is simply unlabelled.
CREATE TABLE IF NOT EXISTS client_labels (
  domain_id TEXT PRIMARY KEY,
  account_id TEXT NOT NULL,
  client_name TEXT NOT NULL,
  updated_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_client_labels_account ON client_labels (account_id);
