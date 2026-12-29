#!/usr/bin/env bash
# Deploy ke subdomain preview (noindex). Situs produksi tidak disentuh.
# Pakai: bash scripts/deploy-preview.sh
set -euo pipefail
cd "$(dirname "$0")/.."
PREVIEW_URL="https://sail-academy-pare-preview.pages.dev"
export CLOUDFLARE_API_TOKEN="$(sed -n 's/^cloudflare_token=//p' env.txt | tr -d '\r\n')"
SITE_URL="$PREVIEW_URL" SITE_NOINDEX=1 node build.js
node scripts/check.js
node scripts/check-links.js
# wrangler pages tidak menerima path config kustom, jadi wrangler.toml ditukar
# sementara dengan wrangler.preview.toml lalu dikembalikan.
cp wrangler.toml wrangler.prod.bak
trap 'mv -f wrangler.prod.bak wrangler.toml' EXIT
cp wrangler.preview.toml wrangler.toml
npx wrangler pages deploy dist --branch main --commit-dirty=true
