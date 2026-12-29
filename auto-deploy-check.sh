#!/bin/sh
# Cron wrapper. cPanel runs ~/auto-deploy-check.sh every few minutes.
# Advances the deployed-commit marker only after the installer exits 0.
set -eu

REPO_DIR="${REPO_DIR:-$HOME/repositories/qnvotech}"
BRANCH="${BRANCH:-production}"
INSTALLER="${INSTALLER:-$HOME/install-production.sh}"
MARKER="${MARKER:-$HOME/.qnvotech-deployed-commit}"
LOCKDIR="${LOCKDIR:-$HOME/.qnvotech-deploy.lock}"
STALE_SECS="${STALE_SECS:-1800}"

refresh_home_wrapper() {
  src=""
  for candidate in "$REPO_DIR/auto-deploy-check.sh" "$REPO_DIR/scripts/cpanel/auto-deploy-check.sh"; do
    if [ -f "$candidate" ]; then
      src="$candidate"
      break
    fi
  done
  if [ -n "$src" ]; then
    tmp="$HOME/auto-deploy-check.sh.$$"
    cp -f "$src" "$tmp"
    chmod 755 "$tmp"
    mv -f "$tmp" "$HOME/auto-deploy-check.sh"
    echo "WRAPPER SELF-UPDATE OK $HOME/auto-deploy-check.sh"
  fi
}

now_secs() {
  date +%s
}

lock_age() {
  if [ -f "$LOCKDIR/started" ]; then
    started=$(cat "$LOCKDIR/started" 2>/dev/null || echo 0)
  else
    started=0
  fi
  now=$(now_secs)
  echo $((now - started))
}

release_lock() {
  rm -rf "$LOCKDIR"
}

acquire_lock() {
  if mkdir "$LOCKDIR" 2>/dev/null; then
    now_secs > "$LOCKDIR/started"
    return 0
  fi
  age=$(lock_age)
  if [ "$age" -ge "$STALE_SECS" ]; then
    echo "DEPLOY LOCK STALE age=${age}s — taking over"
    rm -rf "$LOCKDIR"
    if mkdir "$LOCKDIR" 2>/dev/null; then
      now_secs > "$LOCKDIR/started"
      return 0
    fi
  fi
  echo "DEPLOY SKIPPED — lock held"
  return 1
}

if ! acquire_lock; then
  exit 0
fi
trap 'release_lock' EXIT

if [ ! -d "$REPO_DIR/.git" ]; then
  echo "DEPLOY FAILED rc=1 commit=unknown — will retry next cron run"
  echo "ERROR - production checkout missing: $REPO_DIR"
  exit 1
fi

echo "==> Checking origin/$BRANCH"
git -C "$REPO_DIR" fetch --prune origin "$BRANCH"
sha=$(git -C "$REPO_DIR" rev-parse "origin/$BRANCH")
short=$(git -C "$REPO_DIR" rev-parse --short "origin/$BRANCH")

current=""
if [ -f "$MARKER" ]; then
  current=$(cat "$MARKER" 2>/dev/null || true)
fi
if [ -n "$current" ] && [ "$current" = "$sha" ]; then
  echo "DEPLOY SKIPPED — already at commit=$short"
  refresh_home_wrapper
  exit 0
fi

if [ ! -f "$INSTALLER" ]; then
  echo "DEPLOY FAILED rc=1 commit=$short — will retry next cron run"
  echo "ERROR - installer missing: $INSTALLER"
  exit 1
fi

rc=0
/bin/sh "$INSTALLER" || rc=$?

if [ "$rc" -ne 0 ]; then
  echo "DEPLOY FAILED rc=$rc commit=$short — will retry next cron run"
  exit "$rc"
fi

printf '%s\n' "$sha" > "$MARKER"
refresh_home_wrapper
echo "DEPLOY OK commit=$short"
exit 0
