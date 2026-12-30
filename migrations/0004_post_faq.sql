-- Sail Academy Pare — kolom FAQ artikel (JSON) agar FAQ/schema tampil juga di render D1
-- Jalankan remote: wrangler d1 execute sail-academy-db --remote --file=./migrations/0004_post_faq.sql

ALTER TABLE posts ADD COLUMN faq TEXT NOT NULL DEFAULT '[]';
