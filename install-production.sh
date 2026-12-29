#!/bin/bash
# Cron entry point for the live site. ~/auto-deploy-check.sh runs ~/install-production.sh.
# Copied onto the production branch. After the first install it recopies itself
# to ~/install-production.sh so the server script cannot drift from the bundle.
set -euo pipefail

REPO_DIR="${REPO_DIR:-$HOME/repositories/qnvotech}"
BRANCH="${BRANCH:-production}"
APPDIR="${APPDIR:-$HOME/qnvotech}"
DOCROOT="${DOCROOT:-$HOME/public_html}"

if [ ! -d "$REPO_DIR/.git" ]; then
  echo "ERROR - production checkout missing: $REPO_DIR"
  exit 1
fi

cd "$REPO_DIR"
echo "==> Syncing $REPO_DIR with origin/$BRANCH"
git fetch --prune origin "$BRANCH"
git checkout -q -f -B "$BRANCH" "origin/$BRANCH"
git reset -q --hard "origin/$BRANCH"
git clean -ffdx -e '.env*'

if [ ! -f ./deploy.sh ]; then
  echo "ERROR - deploy.sh missing from the production bundle"
  exit 1
fi
if [ ! -f ./docroot-loose-files.sh ]; then
  echo "ERROR - docroot-loose-files.sh missing from the production bundle"
  exit 1
fi

/bin/bash ./deploy.sh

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
/bin/bash ./docroot-loose-files.sh "$DOCROOT" "$DOCROOT" "$mode"

# Keep the cron entry point identical to the bundle. Copy at the end so this
# running script is not replaced underneath the shell that is executing it.
if [ -f ./install-production.sh ]; then
  cp -f ./install-production.sh "$HOME/install-production.sh"
  chmod 755 "$HOME/install-production.sh"
fi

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
  return 0
}

check_www_redirect "https://www.qnvotech.com/llms.txt" "https://qnvotech.com/llms.txt"
check_www_redirect "https://www.qnvotech.com/favicon.ico" "https://qnvotech.com/favicon.ico"

echo "==> install-production complete"
