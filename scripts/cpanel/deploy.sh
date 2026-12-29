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
# LiteSpeed serves an existing document-root file before rewrite rules run.
# Folder URLs already 301 from each folder .htaccess. Loose files (favicon,
# llms.txt, the IndexNow key) stay only in public/, so the disk miss reaches
# Next and middleware can 301 www and http in one hop.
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
# Document root may keep only .htaccess (plus cPanel's own .user.ini / php.ini).
# The Node app root also keeps Passenger runtime files. Never delete folders,
# never follow a symlink, and refuse to run unless the path is the expected root.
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
    cleanup_docroot_loose_files "$HOME/public_html" "$HOME/public_html" docroot
    if [ -d "$APPDIR/_next" ]; then
      /bin/rsync -a --delete "$APPDIR/_next/" "$HOME/public_html/_next/"
    fi
    touch "$HOME/public_html/.htaccess"
    python3 "$UPSERT" "$HOME/public_html/.htaccess" "$SNIPPET"
    grep -q "BEGIN QNVO-CANONICAL-HOST" "$HOME/public_html/.htaccess"
    if [ -f ./cpanel-next-static.htaccess ]; then
      mkdir -p "$HOME/public_html/_next/static"
      /bin/cp -f ./cpanel-next-static.htaccess "$HOME/public_html/_next/static/.htaccess"
    fi
    if [ -f ./cpanel-next-dir.htaccess ]; then
      mkdir -p "$HOME/public_html/_next"
      /bin/cp -f ./cpanel-next-dir.htaccess "$HOME/public_html/_next/.htaccess"
    fi
  fi
fi

echo "==> Restarting app"
# Passenger reloads when tmp/restart.txt changes.
/bin/touch "$APPDIR/tmp/restart.txt"
echo "==> Done: $(cat BUILD_INFO 2>/dev/null || echo bundle) is live in $APPDIR"
