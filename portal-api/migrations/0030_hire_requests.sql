-- Owner "hire TITANOS to do this fix" requests (2026-12-01). ADDITIVE only (one new table). NOT applied (GATE5): a deploy applies it.
-- A request is only a stored ask: no price is agreed, nothing is charged and nothing is changed on the owner's domain by creating one.
-- account_id and domain_id are plain text (no foreign key) so erasing an account's owner rows never blocks on this table.
-- check_code is the optional scan check the owner pointed at (SPF, DMARC, ...); empty string means "the whole domain".
-- notified_at is set once the Telegram alert to Kyle went out; null means stored only.
CREATE TABLE IF NOT EXISTS hire_requests (
  id TEXT PRIMARY KEY,
  account_id TEXT NOT NULL,
  domain_id TEXT NOT NULL,
  domain TEXT NOT NULL,
  check_code TEXT NOT NULL DEFAULT '',
  note TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'closed')),
  created_at INTEGER NOT NULL,
  notified_at INTEGER
);
CREATE INDEX IF NOT EXISTS idx_hire_account ON hire_requests (account_id, created_at);
CREATE UNIQUE INDEX IF NOT EXISTS uq_hire_open ON hire_requests (account_id, domain_id, check_code) WHERE status = 'open';
