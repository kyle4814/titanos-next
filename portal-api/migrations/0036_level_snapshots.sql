-- Business Level history (2026-12-01). ADDITIVE only (one new table). NOT applied (GATE5): a deploy applies it.
-- The level is only known "now", so history starts the first day an owner reads it. One row per domain per UTC day, written on read
-- (an upsert: a second read the same day updates that day's row, never adds one). Nothing is back-filled and nothing is guessed.
-- domain_id is plain text (no foreign key) so erasing an account's owner rows never blocks on this table. grade and score are NULL
-- when the domain had not been scanned yet that day (level 1, "On the map").
CREATE TABLE IF NOT EXISTS level_snapshots (
  domain_id TEXT NOT NULL,
  day TEXT NOT NULL,
  level INTEGER NOT NULL CHECK (level BETWEEN 0 AND 10),
  grade TEXT,
  score REAL,
  recorded_at INTEGER NOT NULL,
  PRIMARY KEY (domain_id, day)
);
