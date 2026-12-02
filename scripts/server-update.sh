#!/bin/bash
# Pull the latest code from GitHub onto the cPanel server and redeploy it.
#
# Run in cPanel > Terminal after each push:
#   bash ~/repositories/qnvotech/scripts/server-update.sh
#
# It throws away anything in the server's repo clone that is not in GitHub
# (edited files, leftover build output, extra files), so "Update from Remote"
# can never be blocked by a dirty working tree. .env* files are kept.
set -euo pipefail

BRANCH="${BRANCH:-main}"
REPO_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd -P)"
cd "$REPO_DIR"

echo "==> Syncing $REPO_DIR with origin/$BRANCH"
git fetch --prune origin "$BRANCH"
git checkout -q -B "$BRANCH" "origin/$BRANCH"
git reset -q --hard "origin/$BRANCH"
git clean -ffdx -e '.env*'

# Re-exec so the freshly pulled deploy script runs, not the copy that was on disk before the pull.
exec /bin/bash "$REPO_DIR/scripts/cpanel-deploy.sh"
