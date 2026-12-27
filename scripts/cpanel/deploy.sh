#!/bin/bash
# Installs a pre-built bundle into the cPanel Node.js app root. No npm install, no build.
#
# This file is copied to the root of the `production` branch by
# .github/workflows/production-bundle.yml; .cpanel.yml on that branch runs it
# ("Deploy HEAD Commit"), and scripts/server-update.sh runs it from the Terminal.
set -euo pipefail

# Where the running app lives (Setup Node.js App > Application root).
APPDIR="${APPDIR:-$HOME/qnvotech}"

if [ ! -f server.js ] || [ ! -d .next ]; then
  echo "ERROR - run this from a checkout of the 'production' branch (server.js and .next/ not found in $(pwd))"
  exit 1
fi
# The repo must be cloned somewhere else (e.g. ~/repositories/qnvotech), not into the app root.
if [ "$(pwd -P)" = "$(cd "$APPDIR" 2>/dev/null && pwd -P)" ]; then
  echo "ERROR - clone the repo outside $APPDIR (e.g. ~/repositories/qnvotech)"
  exit 1
fi

echo "==> Installing $(cat BUILD_INFO 2>/dev/null || echo bundle) into $APPDIR"
mkdir -p "$APPDIR/.next" "$APPDIR/public" "$APPDIR/_next" "$APPDIR/tmp"
# Leftovers from manual zip uploads.
rm -f "$APPDIR"/*.zip
/bin/rsync -a --delete node_modules/ "$APPDIR/node_modules/"
# Keep the server's own image cache.
/bin/rsync -a --delete --exclude /cache .next/ "$APPDIR/.next/"
/bin/rsync -a --delete public/ "$APPDIR/public/"
# Document root is the app root. LiteSpeed serves files that exist there.
/bin/rsync -a --exclude .htaccess public/ "$APPDIR/"
/bin/rsync -a --delete _next/ "$APPDIR/_next/"
/bin/cp -f server.js package.json "$APPDIR/"
if [ -f .env ]; then /bin/cp -f .env "$APPDIR/.env"; fi

# LiteSpeed was returning 406/400 for /_next/static on a hard refresh, so the stylesheet
# never applied. Serve the built files from disk and disable MultiViews. Only append, so
# the Passenger lines cPanel keeps in this file are left alone.
touch "$APPDIR/.htaccess"
grep -q "QNVO-NEXT-STATIC" "$APPDIR/.htaccess" || printf '\n# QNVO-NEXT-STATIC\nOptions -MultiViews\n<IfModule mod_rewrite.c>\nRewriteEngine On\nRewriteRule ^_next/static/(.*)$ .next/static/$1 [L]\n</IfModule>\n' >> "$APPDIR/.htaccess"

# Canonical host must be prepended. Appending left the block after Passenger /
# _next/static [L] rules, so LiteSpeed kept serving disk files on www as 200.
if ! command -v python3 >/dev/null 2>&1; then
  echo "ERROR - python3 is required to upsert the canonical-host .htaccess block"
  exit 1
fi
SNIPPET=""
for candidate in ./cpanel-canonical-host.htaccess ./cpanel-root.htaccess ./.htaccess; do
  if [ -f "$candidate" ] && grep -q "BEGIN QNVO-CANONICAL-HOST" "$candidate"; then
    SNIPPET="$candidate"
    break
  fi
done
if [ -z "$SNIPPET" ]; then
  echo "ERROR - canonical-host snippet not found in the production bundle"
  exit 1
fi
UPSERT="./upsert-canonical-htaccess.py"
if [ ! -f "$UPSERT" ]; then
  echo "ERROR - upsert-canonical-htaccess.py missing from the production bundle"
  exit 1
fi
python3 "$UPSERT" "$APPDIR/.htaccess" "$SNIPPET"
python3 "$UPSERT" "$APPDIR/public/.htaccess" "$SNIPPET"
grep -q "BEGIN QNVO-CANONICAL-HOST" "$APPDIR/.htaccess"
grep -q "BEGIN QNVO-CANONICAL-HOST" "$APPDIR/public/.htaccess"
# LiteSpeed maps /_next/static from disk; copy the host rules into those directories too.
if [ -f ./cpanel-next-static.htaccess ]; then
  mkdir -p "$APPDIR/_next/static" "$APPDIR/public/_next/static" "$APPDIR/.next/static"
  /bin/cp -f ./cpanel-next-static.htaccess "$APPDIR/_next/static/.htaccess"
  /bin/cp -f ./cpanel-next-static.htaccess "$APPDIR/public/_next/static/.htaccess"
  /bin/cp -f ./cpanel-next-static.htaccess "$APPDIR/.next/static/.htaccess"
fi
if [ -f ./cpanel-next-dir.htaccess ]; then
  mkdir -p "$APPDIR/_next" "$APPDIR/public/_next"
  /bin/cp -f ./cpanel-next-dir.htaccess "$APPDIR/_next/.htaccess"
  /bin/cp -f ./cpanel-next-dir.htaccess "$APPDIR/public/_next/.htaccess"
fi

echo "==> Restarting app"
# Passenger reloads when tmp/restart.txt changes.
/bin/touch "$APPDIR/tmp/restart.txt"
echo "==> Done: $(cat BUILD_INFO 2>/dev/null || echo bundle) is live in $APPDIR"
