#!/bin/sh
# Cron entry point for the live site. ~/auto-deploy-check.sh runs ~/install-production.sh.
# Copied onto the production branch. Every run recopies this file to
# ~/install-production.sh so the server script cannot drift from the bundle.
set -eu

REPO_DIR="${REPO_DIR:-$HOME/repositories/qnvotech}"
BRANCH="${BRANCH:-production}"
APPDIR="${APPDIR:-$HOME/qnvotech}"
DOCROOT="${DOCROOT:-$HOME/public_html}"

TRAP_LIB=""
for candidate in ./restart-trap.sh ./scripts/cpanel/restart-trap.sh; do
  if [ -f "$candidate" ]; then
    TRAP_LIB="$candidate"
    break
  fi
done
if [ -n "$TRAP_LIB" ]; then
  # shellcheck source=/dev/null
  . "$TRAP_LIB"
  qnvo_install_restart_trap
fi

refresh_home_file() {
  src="$1"
  dest="$2"
  if [ -f "$src" ]; then
    tmp="$dest.$$"
    cp -f "$src" "$tmp"
    chmod 755 "$tmp"
    mv -f "$tmp" "$dest"
    echo "SELF-UPDATE OK $dest"
  fi
}

refresh_home_installer() {
  refresh_home_file ./install-production.sh "$HOME/install-production.sh"
  refresh_home_file ./auto-deploy-check.sh "$HOME/auto-deploy-check.sh"
}

if [ ! -d "$REPO_DIR/.git" ]; then
  echo "ERROR - production checkout missing: $REPO_DIR"
  exit 1
fi

cd "$REPO_DIR"

if [ -z "$TRAP_LIB" ]; then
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
fi

echo "==> Syncing $REPO_DIR with origin/$BRANCH"
git fetch --prune origin "$BRANCH"
git checkout -q -f -B "$BRANCH" "origin/$BRANCH"
git reset -q --hard "origin/$BRANCH"
git clean -ffdx -e '.env*'

# Refresh the cron entry points before the install so the next run cannot stay
# on an older home copy if a later step fails.
refresh_home_installer

if [ ! -f ./deploy.sh ]; then
  echo "ERROR - deploy.sh missing from the production bundle"
  exit 1
fi
if [ ! -f ./docroot-loose-files.sh ]; then
  echo "ERROR - docroot-loose-files.sh missing from the production bundle"
  exit 1
fi
if [ ! -f ./sync-tree.sh ]; then
  echo "ERROR - sync-tree.sh missing from the production bundle"
  exit 1
fi
if [ ! -f ./upsert-htaccess.sh ]; then
  echo "ERROR - upsert-htaccess.sh missing from the production bundle"
  exit 1
fi
if [ ! -f ./restart-trap.sh ]; then
  echo "ERROR - restart-trap.sh missing from the production bundle"
  exit 1
fi

/bin/sh ./deploy.sh

# Second pass on the live document root. A silent no-op must fail the deploy.
if [ ! -d "$DOCROOT" ]; then
  echo "ERROR - document root missing: $DOCROOT"
  exit 1
fi
mode="docroot"
if [ -d "$APPDIR" ]; then
  doc_real="$(cd "$DOCROOT" && pwd -P)"
  app_real="$(cd "$APPDIR" && pwd -P)"
  if [ "$doc_real" = "$app_real" ]; then
    mode="approot"
  fi
fi
/bin/sh ./docroot-loose-files.sh "$DOCROOT" "$DOCROOT" "$mode"
if [ -d "$APPDIR/public" ]; then
  /bin/sh ./docroot-loose-files.sh "$APPDIR/public" "$APPDIR/public" public
fi

refresh_home_installer

check_www_redirect() {
  url="$1"
  expected="$2"
  headers="$(curl -sI -m 8 "$url" || true)"
  status="$(printf '%s\n' "$headers" | awk 'BEGIN{s=""} /^HTTP/{s=$2} END{print s}')"
  location="$(printf '%s\n' "$headers" | awk 'BEGIN{l=""} tolower($1)=="location:"{sub(/\r$/, "", $2); l=$2} END{print l}')"
  if [ "$status" = "301" ] && [ "$location" = "$expected" ]; then
    echo "CANONICAL STATIC CHECK OK $url -> $location"
    return 0
  fi
  echo "CANONICAL STATIC CHECK FAILED $url status=${status:-none} location=${location:-none}"
  return 1
}

if ! command -v curl >/dev/null 2>&1; then
  echo "CANONICAL STATIC CHECK FAILED curl missing"
  exit 1
fi

canonical_failed=0
check_www_redirect "https://www.qnvotech.com/llms.txt" "https://qnvotech.com/llms.txt" || canonical_failed=1
check_www_redirect "https://www.qnvotech.com/llms-full.txt" "https://qnvotech.com/llms-full.txt" || canonical_failed=1
check_www_redirect "https://www.qnvotech.com/favicon.ico" "https://qnvotech.com/favicon.ico" || canonical_failed=1
if [ "$canonical_failed" -ne 0 ]; then
  echo "CANONICAL STATIC CHECK FAILED"
  exit 1
fi

echo "==> install-production complete"
