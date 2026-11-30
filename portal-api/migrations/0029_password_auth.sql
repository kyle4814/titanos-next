-- Password accounts beside the magic link (2026-12-01). ADDITIVE only (two new tables). NOT applied (GATE5): a deploy applies it.
-- account_passwords: one PBKDF2-SHA256 record per account. hash and salt are lower-case hex; the password itself is never stored.
--   iterations is stored per row so the cost can be raised later without a flag day (Cloudflare Workers caps PBKDF2 at 100000).
-- password_tokens: single-use signup-confirmation and password-reset tokens. Only the SHA-256 of the token is stored.
--   A signup token carries the PBKDF2 record of the password chosen at signup (pw_*), so the plaintext is never held while the
--   email is unverified, and nothing grants a login until the emailed link is used (no pre-registration of someone else's email).
CREATE TABLE IF NOT EXISTS account_passwords (
  account_id TEXT PRIMARY KEY REFERENCES accounts(id),
  hash TEXT NOT NULL,
  salt TEXT NOT NULL,
  iterations INTEGER NOT NULL,
  name TEXT,
  updated_at INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS password_tokens (
  hash TEXT PRIMARY KEY,
  email TEXT NOT NULL,
  purpose TEXT NOT NULL CHECK (purpose IN ('signup','reset')),
  pw_hash TEXT,
  pw_salt TEXT,
  pw_iterations INTEGER,
  name TEXT,
  expires_at INTEGER NOT NULL,
  used INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS idx_password_tokens_exp ON password_tokens (expires_at);
