-- Native notifiers (lane ntf): customer-owned Slack, Teams, Discord, Telegram and email destinations, plus the notifier outbox.
-- Provisional number: the architecture names this 0033, the merge lane renumbers (migration lint demands gapless prefixes, so it takes the next free one here).
-- Additive only. NOT applied to the live D1 by any lane: applying it is a GATE5 card.
-- config_sealed is a tsl1 envelope (AES-256-GCM, AAD = account|notifier|channel id): webhook URLs and bot tokens are never stored in plain text.
CREATE TABLE IF NOT EXISTS notifier_channel (
  id TEXT PRIMARY KEY,
  account_id TEXT NOT NULL,
  kind TEXT NOT NULL CHECK (kind IN ('slack','teams','discord','telegram','email')),
  name TEXT NOT NULL,
  config_sealed TEXT NOT NULL,
  rules TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('pending','active','paused','failing')),
  confirm_hash TEXT,
  confirm_expires INTEGER,
  unsub_hash TEXT,
  last_ok_at INTEGER,
  last_error TEXT,
  last_digest_at INTEGER,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_notifier_channel_account ON notifier_channel(account_id, created_at);
CREATE INDEX IF NOT EXISTS idx_notifier_channel_confirm ON notifier_channel(confirm_hash);
CREATE INDEX IF NOT EXISTS idx_notifier_channel_unsub ON notifier_channel(unsub_hash);

-- The outbox: one row per (channel, event). state pending = due for an attempt, held = waiting for a digest window, quiet hours or the hourly
-- message cap, sent / dead = finished. dedupe is (domain, check, episode, type) so a repeated emission never sends twice.
CREATE TABLE IF NOT EXISTS notifier_outbox (
  id TEXT PRIMARY KEY,
  account_id TEXT NOT NULL,
  channel_id TEXT NOT NULL,
  event_id TEXT NOT NULL,
  dedupe TEXT NOT NULL,
  event_json TEXT NOT NULL CHECK (length(event_json) <= 16384),
  state TEXT NOT NULL CHECK (state IN ('pending','held','sent','dead')),
  attempt INTEGER NOT NULL DEFAULT 0,
  next_attempt_at INTEGER NOT NULL,
  lease_until INTEGER,
  last_status INTEGER,
  last_error TEXT,
  created_at INTEGER NOT NULL,
  sent_at INTEGER,
  UNIQUE (channel_id, dedupe)
);
CREATE INDEX IF NOT EXISTS idx_notifier_outbox_due ON notifier_outbox(state, next_attempt_at);
CREATE INDEX IF NOT EXISTS idx_notifier_outbox_channel ON notifier_outbox(channel_id, created_at);
