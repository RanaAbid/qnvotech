#!/bin/sh
# Builds the site from this repo checkout and installs it into the cPanel Node.js app root.
# Run from the repo root. Fallback only: used by main's .cpanel.yml if cPanel checks out `main`.
# The normal path is the pre-built `production` branch (.github/workflows/production-bundle.yml).
set -eu

# Where the running app lives (Setup Node.js App > Application root).
APPDIR="${APPDIR:-$HOME/qnvotech}"
# Use the Node.js 22 build that cPanel provides (CloudLinux or EasyApache path).
PATH="/opt/alt/alt-nodejs22/root/usr/bin:/opt/cpanel/ea-nodejs22/bin:$PATH"
export PATH
export NEXT_TELEMETRY_DISABLED=1

# The repo must be cloned somewhere else (e.g. ~/repositories/qnvotech), not into the app root.
if [ "$(pwd -P)" = "$(cd "$APPDIR" 2>/dev/null && pwd -P)" ]; then
  echo "ERROR - clone the repo outside $APPDIR (e.g. ~/repositories/qnvotech)"
  exit 1
fi

if [ ! -f scripts/cpanel/sync-tree.sh ] || [ ! -f scripts/cpanel/docroot-loose-files.sh ] || [ ! -f scripts/cpanel/restart-trap.sh ] || [ ! -f scripts/cpanel/upsert-htaccess.sh ]; then
  echo "ERROR - scripts/cpanel sync, cleanup, restart-trap, or upsert helper is missing"
  exit 1
fi
# shellcheck source=/dev/null
. ./scripts/cpanel/sync-tree.sh
# shellcheck source=/dev/null
. ./scripts/cpanel/restart-trap.sh
qnvo_install_restart_trap

echo "==> Installing dependencies and building"
npm ci --include=dev --no-audit --no-fund
npm run build

echo "==> Installing build into $APPDIR"
mkdir -p "$APPDIR/.next" "$APPDIR/public" "$APPDIR/tmp"
# Leftovers from manual zip uploads.
rm -f "$APPDIR"/*.zip
sync_tree .next/standalone/node_modules "$APPDIR/node_modules"
# Keep the built static export separate from the standalone .next tree.
sync_tree .next/standalone/.next "$APPDIR/.next" static
sync_tree .next/static "$APPDIR/.next/static"
sync_tree public "$APPDIR/public"
if [ -d content/public-root ]; then
  mkdir -p "$APPDIR/content"
  sync_tree content/public-root "$APPDIR/content/public-root"
else
  echo "ERROR - content/public-root missing after build"
  exit 1
fi
# Clean after sync so cp-fallback cannot resurrect removed statics.
/bin/sh scripts/cpanel/docroot-loose-files.sh "$APPDIR/public" "$APPDIR/public" public
# Same document-root rule as scripts/cpanel/deploy.sh: folders only.
publish_docroot_dirs "$APPDIR" "$APPDIR/public"
/bin/sh scripts/cpanel/docroot-loose-files.sh "$APPDIR" "$APPDIR" approot
cp -f .next/standalone/server.js .next/standalone/package.json "$APPDIR/"
if [ -f .env ]; then cp -f .env "$APPDIR/.env"; fi

# LiteSpeed was returning 406/400 for /_next/static on a hard refresh (Accept: text/css
# plus Cache-Control: no-cache), so the stylesheet never applied and the menu button
# sat beside the logo. Copy the built files onto the public URL and disable MultiViews.
rm -rf "$APPDIR/_next/static" "$APPDIR/public/_next/static"
mkdir -p "$APPDIR/_next" "$APPDIR/public/_next"
cp -a "$APPDIR/.next/static" "$APPDIR/_next/static"
cp -a "$APPDIR/.next/static" "$APPDIR/public/_next/static"
touch "$APPDIR/.htaccess" "$APPDIR/public/.htaccess"
grep -q "QNVO-NEXT-STATIC" "$APPDIR/.htaccess" || printf '\n# QNVO-NEXT-STATIC\nOptions -MultiViews\n<IfModule mod_rewrite.c>\nRewriteEngine On\nRewriteRule ^_next/static/(.*)$ .next/static/$1 [L]\n</IfModule>\n' >> "$APPDIR/.htaccess"

# Same prepend upsert as scripts/cpanel/deploy.sh (Passenger lines stay).
if [ ! -f cpanel-canonical-host.htaccess ] || [ ! -f scripts/cpanel/upsert-htaccess.sh ]; then
  echo "ERROR - canonical-host snippet or upsert helper is missing"
  exit 1
fi
/bin/sh scripts/cpanel/upsert-htaccess.sh "$APPDIR/.htaccess" cpanel-canonical-host.htaccess
/bin/sh scripts/cpanel/upsert-htaccess.sh "$APPDIR/public/.htaccess" cpanel-canonical-host.htaccess
grep -q "BEGIN QNVO-CANONICAL-HOST" "$APPDIR/.htaccess"
grep -q "BEGIN QNVO-CANONICAL-HOST" "$APPDIR/public/.htaccess"
mkdir -p "$APPDIR/_next/static" "$APPDIR/public/_next/static" "$APPDIR/.next/static" "$APPDIR/_next" "$APPDIR/public/_next"
cp -f cpanel-next-static.htaccess "$APPDIR/_next/static/.htaccess"
cp -f cpanel-next-static.htaccess "$APPDIR/public/_next/static/.htaccess"
cp -f cpanel-next-static.htaccess "$APPDIR/.next/static/.htaccess"
cp -f cpanel-next-dir.htaccess "$APPDIR/_next/.htaccess"
cp -f cpanel-next-dir.htaccess "$APPDIR/public/_next/.htaccess"

if [ -d "$HOME/public_html" ]; then
  PUB_REAL="$(cd "$HOME/public_html" && pwd -P)"
  APP_REAL="$(cd "$APPDIR" && pwd -P)"
  if [ "$PUB_REAL" != "$APP_REAL" ]; then
    echo "==> public_html is separate from $APPDIR; publishing folder statics only"
    publish_docroot_dirs "$HOME/public_html" "$APPDIR/public"
    /bin/sh scripts/cpanel/docroot-loose-files.sh "$HOME/public_html" "$HOME/public_html" docroot
    if [ -d "$APPDIR/_next" ]; then
      sync_tree "$APPDIR/_next" "$HOME/public_html/_next"
    fi
    touch "$HOME/public_html/.htaccess"
    /bin/sh scripts/cpanel/upsert-htaccess.sh "$HOME/public_html/.htaccess" cpanel-canonical-host.htaccess
    grep -q "BEGIN QNVO-CANONICAL-HOST" "$HOME/public_html/.htaccess"
    mkdir -p "$HOME/public_html/_next/static" "$HOME/public_html/_next"
    cp -f cpanel-next-static.htaccess "$HOME/public_html/_next/static/.htaccess"
    cp -f cpanel-next-dir.htaccess "$HOME/public_html/_next/.htaccess"
  fi
fi

echo "==> Restarting app"
# Passenger reloads when tmp/restart.txt changes.
touch "$APPDIR/tmp/restart.txt"

echo "==> Deployed $(git rev-parse --short HEAD 2>/dev/null || echo unknown) to $APPDIR"
