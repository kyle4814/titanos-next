-- Team members and roles (2026-12-01). ADDITIVE only (one new table). NOT applied (GATE5): a deploy applies it.
-- A row is a recorded invite: no email is sent and roles are not yet enforced on other pages. The account owner is the account itself and has no row.
-- account_id is plain text (no foreign key) so erasing an account never blocks on this table.
-- invite_token_hash is the SHA-256 of the one-time invite link token; the token itself is shown once and never stored.
CREATE TABLE IF NOT EXISTS team_members (
  id TEXT PRIMARY KEY,
  account_id TEXT NOT NULL,
  email TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('owner', 'admin', 'viewer')),
  status TEXT NOT NULL DEFAULT 'invited' CHECK (status IN ('invited', 'active', 'revoked')),
  invite_token_hash TEXT NOT NULL DEFAULT '',
  created_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_team_account ON team_members (account_id, created_at);
CREATE UNIQUE INDEX IF NOT EXISTS uq_team_live_email ON team_members (account_id, email) WHERE status <> 'revoked';
