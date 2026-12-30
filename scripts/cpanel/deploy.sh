#!/bin/sh
# Installs a pre-built bundle into the cPanel Node.js app root. No npm install, no build.
#
# This file is copied to the root of the `production` branch by
# .github/workflows/production-bundle.yml; .cpanel.yml on that branch runs it
# ("Deploy HEAD Commit"), and update.sh runs it from the Terminal.
set -eu

# Where the running app lives (Setup Node.js App > Application root).
APPDIR="${APPDIR:-$HOME/qnvotech}"

TRAP_LIB=""
for candidate in ./restart-trap.sh ./scripts/cpanel/restart-trap.sh; do
  if [ -f "$candidate" ]; then
    TRAP_LIB="$candidate"
    break
  fi
done
if [ -z "$TRAP_LIB" ]; then
  echo "ERROR - restart-trap.sh missing from the production bundle"
  exit 1
fi
# shellcheck source=/dev/null
. "$TRAP_LIB"
qnvo_install_restart_trap

if [ ! -f server.js ] || [ ! -d .next ]; then
  echo "ERROR - run this from a checkout of the 'production' branch (server.js and .next/ not found in $(pwd))"
  exit 1
fi
# The repo must be cloned somewhere else (e.g. ~/repositories/qnvotech), not into the app root.
if [ "$(pwd -P)" = "$(cd "$APPDIR" 2>/dev/null && pwd -P)" ]; then
  echo "ERROR - clone the repo outside $APPDIR (e.g. ~/repositories/qnvotech)"
  exit 1
fi

SYNC_LIB=""
for candidate in ./sync-tree.sh ./scripts/cpanel/sync-tree.sh; do
  if [ -f "$candidate" ]; then
    SYNC_LIB="$candidate"
    break
  fi
done
if [ -z "$SYNC_LIB" ]; then
  echo "ERROR - sync-tree.sh missing from the production bundle"
  exit 1
fi
# shellcheck source=/dev/null
. "$SYNC_LIB"

echo "==> Installing $(cat BUILD_INFO 2>/dev/null || echo bundle) into $APPDIR"
mkdir -p "$APPDIR/.next" "$APPDIR/public" "$APPDIR/_next" "$APPDIR/tmp"
# Leftovers from manual zip uploads.
rm -f "$APPDIR"/*.zip
sync_tree node_modules "$APPDIR/node_modules"
# Keep the server's own image cache.
sync_tree .next "$APPDIR/.next" cache
sync_tree public "$APPDIR/public"
# Route-handler payloads. Standalone cwd is the app root, so these files must
# be present beside server.js. LiteSpeed must never see them as loose files.
if [ -d content/public-root ]; then
  mkdir -p "$APPDIR/content"
  sync_tree content/public-root "$APPDIR/content/public-root"
elif [ -d .next/standalone/content/public-root ]; then
  mkdir -p "$APPDIR/content"
  sync_tree .next/standalone/content/public-root "$APPDIR/content/public-root"
else
  echo "ERROR - content/public-root missing from the production bundle"
  exit 1
fi
# LiteSpeed serves an existing file from public_html OR app public/ before
# Passenger/Next. cp-fallback has no --delete, so repo-removed statics survive
# unless this cleanup runs AFTER sync. Order: sync -> clean public -> clean
# app root -> publish folders -> clean public_html.
CLEANUP=""
for candidate in ./docroot-loose-files.sh ./scripts/cpanel/docroot-loose-files.sh; do
  if [ -f "$candidate" ]; then
    CLEANUP="$candidate"
    break
  fi
done
if [ -z "$CLEANUP" ]; then
  echo "ERROR - docroot-loose-files.sh missing from the production bundle"
  exit 1
fi
/bin/sh "$CLEANUP" "$APPDIR/public" "$APPDIR/public" public
publish_docroot_dirs "$APPDIR" "$APPDIR/public"
/bin/sh "$CLEANUP" "$APPDIR" "$APPDIR" approot
sync_tree _next "$APPDIR/_next"
cp -f server.js package.json "$APPDIR/"
if [ -f .env ]; then cp -f .env "$APPDIR/.env"; fi

# LiteSpeed was returning 406/400 for /_next/static on a hard refresh, so the stylesheet
# never applied. Serve the built files from disk and disable MultiViews. Only append, so
# the Passenger lines cPanel keeps in this file are left alone.
touch "$APPDIR/.htaccess"
grep -q "QNVO-NEXT-STATIC" "$APPDIR/.htaccess" || printf '\n# QNVO-NEXT-STATIC\nOptions -MultiViews\n<IfModule mod_rewrite.c>\nRewriteEngine On\nRewriteRule ^_next/static/(.*)$ .next/static/$1 [L]\n</IfModule>\n' >> "$APPDIR/.htaccess"

# Canonical host must be prepended. Appending left the block after Passenger /
# _next/static [L] rules, so LiteSpeed kept serving disk files on www as 200.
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
UPSERT=""
for candidate in ./upsert-htaccess.sh ./scripts/cpanel/upsert-htaccess.sh; do
  if [ -f "$candidate" ]; then
    UPSERT="$candidate"
    break
  fi
done
if [ -z "$UPSERT" ]; then
  echo "ERROR - upsert-htaccess.sh missing from the production bundle"
  exit 1
fi
/bin/sh "$UPSERT" "$APPDIR/.htaccess" "$SNIPPET"
/bin/sh "$UPSERT" "$APPDIR/public/.htaccess" "$SNIPPET"
grep -q "BEGIN QNVO-CANONICAL-HOST" "$APPDIR/.htaccess"
grep -q "BEGIN QNVO-CANONICAL-HOST" "$APPDIR/public/.htaccess"
# LiteSpeed maps /_next/static from disk; copy the host rules into those directories too.
if [ -f ./cpanel-next-static.htaccess ]; then
  mkdir -p "$APPDIR/_next/static" "$APPDIR/public/_next/static" "$APPDIR/.next/static"
  cp -f ./cpanel-next-static.htaccess "$APPDIR/_next/static/.htaccess"
  cp -f ./cpanel-next-static.htaccess "$APPDIR/public/_next/static/.htaccess"
  cp -f ./cpanel-next-static.htaccess "$APPDIR/.next/static/.htaccess"
fi
if [ -f ./cpanel-next-dir.htaccess ]; then
  mkdir -p "$APPDIR/_next" "$APPDIR/public/_next"
  cp -f ./cpanel-next-dir.htaccess "$APPDIR/_next/.htaccess"
  cp -f ./cpanel-next-dir.htaccess "$APPDIR/public/_next/.htaccess"
fi

# If cPanel document root is public_html and the app lives in ~/qnvotech, publish
# the same folder statics there and upsert the host block. Never replace the
# whole public_html/.htaccess, and never copy loose files that LiteSpeed would
# serve on www as 200.
if [ -d "$HOME/public_html" ]; then
  PUB_REAL="$(cd "$HOME/public_html" && pwd -P)"
  APP_REAL="$(cd "$APPDIR" && pwd -P)"
  if [ "$PUB_REAL" != "$APP_REAL" ]; then
    echo "==> public_html is separate from $APPDIR; publishing folder statics only"
    publish_docroot_dirs "$HOME/public_html" "$APPDIR/public"
    /bin/sh "$CLEANUP" "$HOME/public_html" "$HOME/public_html" docroot
    if [ -d "$APPDIR/_next" ]; then
      sync_tree "$APPDIR/_next" "$HOME/public_html/_next"
    fi
    touch "$HOME/public_html/.htaccess"
    /bin/sh "$UPSERT" "$HOME/public_html/.htaccess" "$SNIPPET"
    grep -q "BEGIN QNVO-CANONICAL-HOST" "$HOME/public_html/.htaccess"
    if [ -f ./cpanel-next-static.htaccess ]; then
      mkdir -p "$HOME/public_html/_next/static"
      cp -f ./cpanel-next-static.htaccess "$HOME/public_html/_next/static/.htaccess"
    fi
    if [ -f ./cpanel-next-dir.htaccess ]; then
      mkdir -p "$HOME/public_html/_next"
      cp -f ./cpanel-next-dir.htaccess "$HOME/public_html/_next/.htaccess"
    fi
  fi
fi

echo "==> Restarting app"
# Passenger reloads when tmp/restart.txt changes.
touch "$APPDIR/tmp/restart.txt"
echo "==> Done: $(cat BUILD_INFO 2>/dev/null || echo bundle) is live in $APPDIR"
