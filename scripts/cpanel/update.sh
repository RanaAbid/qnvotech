#!/bin/bash
# Pull the latest pre-built bundle from GitHub onto the cPanel server and install it.
#
# Copied to the root of the `production` branch. Run in cPanel > Terminal after
# GitHub's "Production bundle" workflow has finished:
#   bash ~/repositories/qnvotech/update.sh
#
# It throws away anything in the server's repo clone that is not in GitHub
# (edited files, leftovers, extra files), so cPanel can never be blocked by a
# dirty working tree. .env* files are kept.
set -euo pipefail

BRANCH="${BRANCH:-production}"
REPO_DIR="$(git -C "$(dirname "${BASH_SOURCE[0]}")" rev-parse --show-toplevel)"
cd "$REPO_DIR"

echo "==> Syncing $REPO_DIR with origin/$BRANCH"
git fetch --prune origin "$BRANCH"
git checkout -q -f -B "$BRANCH" "origin/$BRANCH"
git reset -q --hard "origin/$BRANCH"
git clean -ffdx -e '.env*'

# Run the freshly pulled installer, not the copy that was on disk before the pull.
exec /bin/bash "$REPO_DIR/deploy.sh"
