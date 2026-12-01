-- REST API v1 keys v2 (lane w52/api). ADDITIVE only. WRITTEN, NOT APPLIED (applying to the live D1 is GATE5).
-- Builds on 0001 and 0023_agent_d1 (api_keys). Old keys keep working: every new column is NULL for them, and NULL means
-- "no name / never expires / never used / all domains / any IP". A merge lane may renumber this file (see
-- docs/INTEGRATIONS_ARCHITECTURE.md section 4); the lint fails on a duplicate prefix.
ALTER TABLE api_keys ADD COLUMN name TEXT;
ALTER TABLE api_keys ADD COLUMN expires_at INTEGER;     -- epoch ms; a key past it is refused on REST and MCP
ALTER TABLE api_keys ADD COLUMN last_used_at INTEGER;   -- epoch ms; written at most once per 10 minutes per key
ALTER TABLE api_keys ADD COLUMN domain_ids TEXT;        -- JSON array of domain ids the key may touch; NULL = all of the account's domains
ALTER TABLE api_keys ADD COLUMN ip_allow TEXT;          -- JSON array of IPv4 CIDRs or exact IPv6 addresses; NULL = any caller IP
