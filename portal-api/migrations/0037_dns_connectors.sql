-- DNS connectors (2026-12-01, lane dns). ADDITIVE only (three new tables). NOT applied (GATE5): a deploy applies it.
-- Numbered 0031 because 0030 is the highest on the base and migration_lint fails on a gap; the integrations spec provisionally says 0036,
-- and the merge lane renumbers to the next free number. account_id and domain_id are plain text (no foreign key) so erasing an account never blocks here.
-- token_sealed is an AES-256-GCM envelope (tsl1...) bound to "account|dns|connection id"; it is emptied when the connection is deleted or the owner revokes.
CREATE TABLE IF NOT EXISTS dns_connection (
  id TEXT PRIMARY KEY,
  account_id TEXT NOT NULL,
  provider TEXT NOT NULL,   -- validated in code (cloudflare today); a new provider needs no migration
  token_sealed TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'invalid', 'deleted')),
  verified_at INTEGER,
  created_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_dns_connection_account ON dns_connection (account_id, created_at);
-- One row per grant. allowed is a JSON list of {name, kind} rules (name may be "*._domainkey.<domain>"). consent_sha256 is the hash of the exact text the owner accepted.
CREATE TABLE IF NOT EXISTS dns_consent (
  id TEXT PRIMARY KEY,
  account_id TEXT NOT NULL,
  domain_id TEXT NOT NULL,
  connection_id TEXT NOT NULL,
  allowed TEXT NOT NULL,
  consent_sha256 TEXT NOT NULL,
  granted_at INTEGER NOT NULL,
  expires_at INTEGER NOT NULL,
  revoked_at INTEGER
);
CREATE INDEX IF NOT EXISTS idx_dns_consent_domain ON dns_consent (account_id, domain_id, granted_at);
CREATE TABLE IF NOT EXISTS dns_change_log (
  id TEXT PRIMARY KEY,
  account_id TEXT NOT NULL,
  domain_id TEXT NOT NULL,
  connection_id TEXT NOT NULL,
  consent_id TEXT NOT NULL,
  check_code TEXT NOT NULL,
  plan_hash TEXT NOT NULL,
  before_json TEXT NOT NULL,
  after_json TEXT NOT NULL,
  applied_at INTEGER NOT NULL,
  reverted_at INTEGER,
  result TEXT NOT NULL CHECK (result IN ('applied', 'rolled_back', 'failed', 'reverted'))
);
CREATE INDEX IF NOT EXISTS idx_dns_change_domain ON dns_change_log (account_id, domain_id, applied_at);
