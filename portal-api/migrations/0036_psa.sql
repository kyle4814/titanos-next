-- PSA ticket push (lane L10, key psa). Additive only. NOT applied to the live D1 by any lane (GATE5 card).
-- Numbered 0031 (next free number) so migration_lint stays gapless; the integrations architecture reserves 0035 for this lane,
-- the merge lane renumbers if the other lanes land first.
CREATE TABLE IF NOT EXISTS psa_connection (
  id            TEXT PRIMARY KEY,
  account_id    TEXT NOT NULL,
  tenant_id     TEXT,
  kind          TEXT NOT NULL CHECK (kind IN ('connectwise','autotask','halopsa')),
  name          TEXT NOT NULL,
  base_url      TEXT NOT NULL,
  config_sealed TEXT NOT NULL,                 -- tsl1 envelope of the credentials JSON, AAD = account_id|psa|id
  mapping_json  TEXT NOT NULL DEFAULT '{}',
  status        TEXT NOT NULL CHECK (status IN ('active','failed','paused')),
  last_ok_at    INTEGER,
  last_error    TEXT,
  created_at    INTEGER NOT NULL,
  updated_at    INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_psa_connection_account ON psa_connection (account_id);
CREATE TABLE IF NOT EXISTS psa_ticket_link (
  connection_id    TEXT NOT NULL,
  account_id       TEXT NOT NULL,
  finding_id       TEXT NOT NULL,
  domain           TEXT NOT NULL,
  ticket_ref       TEXT,                       -- null while the create is claimed but not confirmed
  last_known_state TEXT NOT NULL CHECK (last_known_state IN ('creating','open','resolved','human_reopened','missing')),
  last_event_id    TEXT,
  created_at       INTEGER NOT NULL,
  updated_at       INTEGER NOT NULL,
  PRIMARY KEY (connection_id, finding_id)
);
CREATE INDEX IF NOT EXISTS idx_psa_link_account ON psa_ticket_link (account_id, updated_at);
