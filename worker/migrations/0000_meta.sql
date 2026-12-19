-- Metadata table (records which dataVersion D1 holds).
-- 0001_init.sql deliberately does not drop this table, so resetting the schema and data
-- keeps it. sync-d1.ts replaces dataVersion in the transaction that resets and loads.
CREATE TABLE IF NOT EXISTS "_meta" (
  "key"   TEXT PRIMARY KEY NOT NULL,
  "value" TEXT NOT NULL
);
