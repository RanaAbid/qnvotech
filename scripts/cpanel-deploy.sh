#!/bin/bash
# Builds the site from this repo checkout and installs it into the cPanel Node.js app root.
# Run from the repo root. Fallback only: used by main's .cpanel.yml if cPanel checks out `main`.
# The normal path is the pre-built `production` branch (.github/workflows/production-bundle.yml).
set -euo pipefail

# Where the running app lives (Setup Node.js App > Application root).
APPDIR="${APPDIR:-$HOME/qnvotech}"
# Use the Node.js 22 build that cPanel provides (CloudLinux or EasyApache path).
export PATH="/opt/alt/alt-nodejs22/root/usr/bin:/opt/cpanel/ea-nodejs22/bin:$PATH"
export NEXT_TELEMETRY_DISABLED=1

# The repo must be cloned somewhere else (e.g. ~/repositories/qnvotech), not into the app root.
if [ "$(pwd -P)" = "$(cd "$APPDIR" 2>/dev/null && pwd -P)" ]; then
  echo "ERROR - clone the repo outside $APPDIR (e.g. ~/repositories/qnvotech)"
  exit 1
fi

echo "==> Installing dependencies and building"
npm ci --include=dev --no-audit --no-fund
npm run build

echo "==> Installing build into $APPDIR"
mkdir -p "$APPDIR/.next" "$APPDIR/public" "$APPDIR/tmp"
# Leftovers from manual zip uploads.
rm -f "$APPDIR"/*.zip
/bin/rsync -a --delete .next/standalone/node_modules/ "$APPDIR/node_modules/"
/bin/rsync -a --delete --exclude static .next/standalone/.next/ "$APPDIR/.next/"
/bin/rsync -a --delete .next/static/ "$APPDIR/.next/static/"
/bin/rsync -a --delete public/ "$APPDIR/public/"
# Same document-root rule as scripts/cpanel/deploy.sh: folders only.
publish_docroot_dirs() {
  dest="$1"
  src="$2"
  mkdir -p "$dest"
  for entry in "$src"/* "$src"/.well-known; do
    [ -e "$entry" ] || continue
    [ -d "$entry" ] || continue
    /bin/rsync -a "$entry" "$dest/"
  done
}
# Same loose-file cleanup as scripts/cpanel/deploy.sh.
cleanup_docroot_loose_files() {
  dest="$1"
  expected="$2"
  mode="$3"
  if [ ! -d "$dest" ]; then
    echo "ERROR - cleanup target missing: $dest"
    exit 1
  fi
  dest_real="$(cd "$dest" && pwd -P)"
  expected_real="$(cd "$expected" && pwd -P)"
  if [ "$dest_real" != "$expected_real" ]; then
    echo "ERROR - cleanup path mismatch: $dest_real != $expected_real"
    exit 1
  fi
  case "$dest_real" in
    /|/home|"$HOME")
      echo "ERROR - refusing loose-file cleanup of $dest_real"
      exit 1
      ;;
  esac
  while IFS= read -r -d '' entry; do
    base="$(basename "$entry")"
    # rm removes the symlink itself and does not follow it out of the document root.
    if [ -L "$entry" ]; then
      rm -f -- "$entry"
      echo "deleted loose document-root symlink: $entry"
      continue
    fi
    case "$base" in
      .htaccess|.user.ini|php.ini) continue ;;
    esac
    if [ "$mode" = "approot" ]; then
      case "$base" in
        server.js|package.json|package-lock.json|.env|.env.local|BUILD_INFO|.cpanel.yml|deploy.sh|update.sh|upsert-canonical-htaccess.py|cpanel-canonical-host.htaccess|cpanel-canonical-host-subdir.htaccess|cpanel-next-dir.htaccess|cpanel-next-static.htaccess|cpanel-root.htaccess)
          continue
          ;;
      esac
    fi
    rm -f -- "$entry"
    echo "deleted loose document-root file: $entry"
  done < <(find "$dest_real" -mindepth 1 -maxdepth 1 \( -type f -o -type l \) -print0)
}
publish_docroot_dirs "$APPDIR" "$APPDIR/public"
cleanup_docroot_loose_files "$APPDIR" "$APPDIR" approot
/bin/cp -f .next/standalone/server.js .next/standalone/package.json "$APPDIR/"
if [ -f .env ]; then /bin/cp -f .env "$APPDIR/.env"; fi

# LiteSpeed was returning 406/400 for /_next/static on a hard refresh (Accept: text/css
# plus Cache-Control: no-cache), so the stylesheet never applied and the menu button
# sat beside the logo. Copy the built files onto the public URL and disable MultiViews.
rm -rf "$APPDIR/_next/static" "$APPDIR/public/_next/static"
mkdir -p "$APPDIR/_next" "$APPDIR/public/_next"
/bin/cp -a "$APPDIR/.next/static" "$APPDIR/_next/static"
/bin/cp -a "$APPDIR/.next/static" "$APPDIR/public/_next/static"
touch "$APPDIR/.htaccess" "$APPDIR/public/.htaccess"
grep -q "QNVO-NEXT-STATIC" "$APPDIR/.htaccess" || printf '\n# QNVO-NEXT-STATIC\nOptions -MultiViews\n<IfModule mod_rewrite.c>\nRewriteEngine On\nRewriteRule ^_next/static/(.*)$ .next/static/$1 [L]\n</IfModule>\n' >> "$APPDIR/.htaccess"

# Same prepend upsert as scripts/cpanel/deploy.sh (Passenger lines stay).
if ! command -v python3 >/dev/null 2>&1; then
  echo "ERROR - python3 is required to upsert the canonical-host .htaccess block"
  exit 1
fi
if [ ! -f cpanel-canonical-host.htaccess ] || [ ! -f scripts/cpanel/upsert-canonical-htaccess.py ]; then
  echo "ERROR - canonical-host snippet or upsert script is missing"
  exit 1
fi
python3 scripts/cpanel/upsert-canonical-htaccess.py "$APPDIR/.htaccess" cpanel-canonical-host.htaccess
python3 scripts/cpanel/upsert-canonical-htaccess.py "$APPDIR/public/.htaccess" cpanel-canonical-host.htaccess
grep -q "BEGIN QNVO-CANONICAL-HOST" "$APPDIR/.htaccess"
grep -q "BEGIN QNVO-CANONICAL-HOST" "$APPDIR/public/.htaccess"
mkdir -p "$APPDIR/_next/static" "$APPDIR/public/_next/static" "$APPDIR/.next/static" "$APPDIR/_next" "$APPDIR/public/_next"
/bin/cp -f cpanel-next-static.htaccess "$APPDIR/_next/static/.htaccess"
/bin/cp -f cpanel-next-static.htaccess "$APPDIR/public/_next/static/.htaccess"
/bin/cp -f cpanel-next-static.htaccess "$APPDIR/.next/static/.htaccess"
/bin/cp -f cpanel-next-dir.htaccess "$APPDIR/_next/.htaccess"
/bin/cp -f cpanel-next-dir.htaccess "$APPDIR/public/_next/.htaccess"

if [ -d "$HOME/public_html" ]; then
  PUB_REAL="$(cd "$HOME/public_html" && pwd -P)"
  APP_REAL="$(cd "$APPDIR" && pwd -P)"
  if [ "$PUB_REAL" != "$APP_REAL" ]; then
    echo "==> public_html is separate from $APPDIR; publishing folder statics only"
    publish_docroot_dirs "$HOME/public_html" "$APPDIR/public"
    cleanup_docroot_loose_files "$HOME/public_html" "$HOME/public_html" docroot
    if [ -d "$APPDIR/_next" ]; then
      /bin/rsync -a --delete "$APPDIR/_next/" "$HOME/public_html/_next/"
    fi
    touch "$HOME/public_html/.htaccess"
    python3 scripts/cpanel/upsert-canonical-htaccess.py "$HOME/public_html/.htaccess" cpanel-canonical-host.htaccess
    grep -q "BEGIN QNVO-CANONICAL-HOST" "$HOME/public_html/.htaccess"
    mkdir -p "$HOME/public_html/_next/static" "$HOME/public_html/_next"
    /bin/cp -f cpanel-next-static.htaccess "$HOME/public_html/_next/static/.htaccess"
    /bin/cp -f cpanel-next-dir.htaccess "$HOME/public_html/_next/.htaccess"
  fi
fi

echo "==> Restarting app"
# Passenger reloads when tmp/restart.txt changes.
/bin/touch "$APPDIR/tmp/restart.txt"

echo "==> Deployed $(git rev-parse --short HEAD 2>/dev/null || echo unknown) to $APPDIR"
