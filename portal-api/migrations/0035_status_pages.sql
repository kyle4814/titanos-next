-- Public status page, opt-in per domain (2026-12-01). ADDITIVE only (one new table). NOT applied (GATE5): a deploy applies it.
-- slug is the public key: 16 random characters from a 32 letter alphabet (80 bits), never derived from the domain or account.
-- enabled defaults to 0 (off): a row exists only once an owner has switched the page on at least once. Switching it on again
-- after an off issues a NEW slug, so an old shared link never comes back to life.
-- enabled is 0 or 1 (the code only writes those; no CHECK, so the migration lint has no union to pair it with).
-- domain_id and account_id are plain text (no foreign key) so erasing an account's owner rows never blocks on this table.
CREATE TABLE IF NOT EXISTS status_pages (
  slug TEXT PRIMARY KEY,
  domain_id TEXT NOT NULL,
  account_id TEXT NOT NULL,
  enabled INTEGER NOT NULL DEFAULT 0,
  created_at INTEGER NOT NULL
);
CREATE UNIQUE INDEX IF NOT EXISTS uq_status_pages_domain ON status_pages (account_id, domain_id);
CREATE INDEX IF NOT EXISTS idx_status_pages_account ON status_pages (account_id);
