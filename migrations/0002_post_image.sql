-- Sail Academy Pare — kolom gambar sampul artikel
-- Jalankan lokal : wrangler d1 execute sail-academy-db --local --file=./migrations/0002_post_image.sql
-- Jalankan remote: wrangler d1 execute sail-academy-db --remote --file=./migrations/0002_post_image.sql

ALTER TABLE posts ADD COLUMN image TEXT NOT NULL DEFAULT '';
