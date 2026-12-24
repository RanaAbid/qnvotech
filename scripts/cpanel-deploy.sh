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

# Same canonical-host upsert as scripts/cpanel/deploy.sh (Passenger lines stay).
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

echo "==> Deployed $(git rev-parse --short HEAD 2>/dev/null || echo unknown) to $APPDIR"
