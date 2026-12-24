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
/bin/rsync -a --delete _next/ "$APPDIR/_next/"
/bin/cp -f server.js package.json "$APPDIR/"
if [ -f .env ]; then /bin/cp -f .env "$APPDIR/.env"; fi

# LiteSpeed was returning 406/400 for /_next/static on a hard refresh, so the stylesheet
# never applied. Serve the built files from disk and disable MultiViews. Only append, so
# the Passenger lines cPanel keeps in this file are left alone.
touch "$APPDIR/.htaccess"
grep -q "QNVO-NEXT-STATIC" "$APPDIR/.htaccess" || printf '\n# QNVO-NEXT-STATIC\nOptions -MultiViews\n<IfModule mod_rewrite.c>\nRewriteEngine On\nRewriteRule ^_next/static/(.*)$ .next/static/$1 [L]\n</IfModule>\n' >> "$APPDIR/.htaccess"

# Canonical host: always rewrite the block. Append-if-missing left a stale rule
# on the server and LiteSpeed kept serving www/http static files as 200.
if ! command -v python3 >/dev/null 2>&1; then
  echo "ERROR - python3 is required to upsert the canonical-host .htaccess block"
  exit 1
fi
python3 - "$APPDIR/.htaccess" <<'PY'
import pathlib, re, sys
path = pathlib.Path(sys.argv[1])
text = path.read_text(encoding="utf-8") if path.exists() else ""
text = re.sub(r"\n?# BEGIN QNVO-CANONICAL-HOST.*?# END QNVO-CANONICAL-HOST\n?", "\n", text, flags=re.S)
text = re.sub(r"\n?# QNVO-CANONICAL-HOST\n<IfModule mod_rewrite\.c>.*?</IfModule>\n?", "\n", text, flags=re.S)
block = """
# BEGIN QNVO-CANONICAL-HOST
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteRule ^\\.well-known/acme-challenge/ - [L]

  RewriteCond %{HTTPS} =on [OR]
  RewriteCond %{HTTP:X-Forwarded-Proto} =https [NC]
  RewriteRule ^ - [E=QNVO_HTTPS:1]

  RewriteCond %{HTTP_HOST} ^www\\.qnvotech\\.com(?::[0-9]+)?$ [NC]
  RewriteCond %{REQUEST_URI} !^/$
  RewriteCond %{REQUEST_URI} !/$
  RewriteCond %{REQUEST_URI} !\\.[A-Za-z0-9]{1,10}$
  RewriteCond %{REQUEST_URI} !^/_next/
  RewriteRule ^(.*)$ https://qnvotech.com/$1/ [R=301,L,QSA]

  RewriteCond %{HTTP_HOST} ^www\\.qnvotech\\.com(?::[0-9]+)?$ [NC]
  RewriteRule ^ https://qnvotech.com%{REQUEST_URI} [R=301,L,QSA]

  RewriteCond %{HTTP_HOST} ^qnvotech\\.com(?::[0-9]+)?$ [NC]
  RewriteCond %{ENV:QNVO_HTTPS} !1
  RewriteCond %{REQUEST_URI} !^/$
  RewriteCond %{REQUEST_URI} !/$
  RewriteCond %{REQUEST_URI} !\\.[A-Za-z0-9]{1,10}$
  RewriteCond %{REQUEST_URI} !^/_next/
  RewriteRule ^(.*)$ https://qnvotech.com/$1/ [R=301,L,QSA]

  RewriteCond %{HTTP_HOST} ^qnvotech\\.com(?::[0-9]+)?$ [NC]
  RewriteCond %{ENV:QNVO_HTTPS} !1
  RewriteRule ^ https://qnvotech.com%{REQUEST_URI} [R=301,L,QSA]
</IfModule>
# END QNVO-CANONICAL-HOST
"""
path.write_text(text.rstrip() + "\n" + block, encoding="utf-8")
PY

echo "==> Restarting app"
# Passenger reloads when tmp/restart.txt changes.
/bin/touch "$APPDIR/tmp/restart.txt"
echo "==> Done: $(cat BUILD_INFO 2>/dev/null || echo bundle) is live in $APPDIR"
