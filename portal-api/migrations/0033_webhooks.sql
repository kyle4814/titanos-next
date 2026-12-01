-- Signed outbound webhooks (Standard Webhooks) and the generic delivery engine. Additive only. NOT applied to any live D1 (GATE5 card).
-- Numbered 0031 because 0030 is taken on origin/w51/base; the architecture spec's provisional number is 0032 and the merge lane renumbers.
-- Every table carries account_id and every query filters on it. Secrets are sealed (tsl1 envelope), never stored in the clear.
CREATE TABLE IF NOT EXISTS webhook_endpoint (
  id                 TEXT PRIMARY KEY,
  account_id         TEXT NOT NULL,
  tenant_id          TEXT,
  url                TEXT NOT NULL CHECK (length(url) <= 2048),
  description        TEXT NOT NULL DEFAULT '' CHECK (length(description) <= 200),
  event_types        TEXT NOT NULL DEFAULT '["*"]',
  domain_filter      TEXT NOT NULL DEFAULT '[]',
  secret_sealed      TEXT NOT NULL,
  prev_secret_sealed TEXT,
  prev_expires_at    INTEGER,
  status             TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active','paused','disabled')),
  disabled_reason    TEXT,
  first_fail_at      INTEGER,
  last_success_at    INTEGER,
  api_version        TEXT NOT NULL,
  created_at         INTEGER NOT NULL,
  updated_at         INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS webhook_endpoint_account ON webhook_endpoint (account_id, created_at);

CREATE TABLE IF NOT EXISTS outbound_delivery (
  id              TEXT PRIMARY KEY,
  account_id      TEXT NOT NULL,
  target_kind     TEXT NOT NULL CHECK (target_kind IN ('webhook','notifier','psa')),
  target_id       TEXT NOT NULL,
  event_id        TEXT NOT NULL,
  event_type      TEXT NOT NULL,
  event_seq       INTEGER,
  payload_json    TEXT NOT NULL CHECK (length(payload_json) <= 262144),
  thin            INTEGER NOT NULL DEFAULT 0,
  state           TEXT NOT NULL DEFAULT 'pending' CHECK (state IN ('pending','inflight','success','dead')),
  attempt         INTEGER NOT NULL DEFAULT 0,
  next_attempt_at INTEGER NOT NULL,
  lease_until     INTEGER,
  last_status     INTEGER,
  last_error      TEXT,
  replay_of       TEXT,
  created_at      INTEGER NOT NULL,
  delivered_at    INTEGER
);
CREATE INDEX IF NOT EXISTS outbound_delivery_due ON outbound_delivery (state, next_attempt_at);
CREATE INDEX IF NOT EXISTS outbound_delivery_target ON outbound_delivery (target_id, created_at);
-- One original delivery per endpoint and event: re-emitting the same event id (crash recovery) cannot duplicate. Replays (replay_of set) are exempt.
CREATE UNIQUE INDEX IF NOT EXISTS outbound_delivery_once ON outbound_delivery (target_id, event_id) WHERE replay_of IS NULL;
CREATE INDEX IF NOT EXISTS outbound_delivery_account ON outbound_delivery (account_id, created_at);

CREATE TABLE IF NOT EXISTS delivery_attempt (
  delivery_id TEXT NOT NULL,
  account_id  TEXT NOT NULL,
  n           INTEGER NOT NULL,
  at          INTEGER NOT NULL,
  status      INTEGER,
  duration_ms INTEGER NOT NULL DEFAULT 0,
  error       TEXT,
  snippet     TEXT NOT NULL DEFAULT '' CHECK (length(snippet) <= 1024),
  PRIMARY KEY (delivery_id, n)
);
