-- Sail Academy Pare — tabel pengaturan situs (ImageKit, sosial media)
-- Jalankan lokal : wrangler d1 execute sail-academy-db --local --file=./migrations/0003_settings.sql
-- Jalankan remote: wrangler d1 execute sail-academy-db --remote --file=./migrations/0003_settings.sql

CREATE TABLE IF NOT EXISTS settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL DEFAULT '',
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);
