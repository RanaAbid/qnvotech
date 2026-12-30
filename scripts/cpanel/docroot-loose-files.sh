#!/bin/sh
# Remove loose files that LiteSpeed would serve from the document root before
# the canonical redirect can run. Folders stay. .htaccess stays.
# Usage: sh docroot-loose-files.sh DEST EXPECTED [docroot|approot|public]
set -eu

dest="${1:-}"
expected="${2:-}"
mode="${3:-docroot}"

if [ -z "$dest" ] || [ ! -d "$dest" ]; then
  echo "ERROR - cleanup target missing: ${dest:-<empty>}"
  exit 1
fi
if [ -z "$expected" ] || [ ! -d "$expected" ]; then
  echo "ERROR - expected document root missing: ${expected:-<empty>}"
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

echo "CLEANUP TARGET $dest_real mode=$mode"

# .user.ini and php.ini are cPanel PHP-handler files, not site content.
# App public/ keeps only .htaccess. Loose statics there are served by LiteSpeed
# before Passenger, which is how www /llms.txt stayed 200.
allowed() {
  base="$1"
  if [ "$mode" = "public" ]; then
    case "$base" in
      .htaccess) return 0 ;;
    esac
    return 1
  fi
  case "$base" in
    .htaccess|.user.ini|php.ini) return 0 ;;
  esac
  if [ "$mode" = "approot" ]; then
    case "$base" in
      server.js|package.json|package-lock.json|.env|.env.local|BUILD_INFO|.cpanel.yml|deploy.sh|update.sh|install-production.sh|auto-deploy-check.sh|docroot-loose-files.sh|sync-tree.sh|restart-trap.sh|upsert-htaccess.sh|upsert-canonical-htaccess.py|upsert-canonical-htaccess.pl|cpanel-canonical-host.htaccess|cpanel-canonical-host-subdir.htaccess|cpanel-next-dir.htaccess|cpanel-next-static.htaccess|cpanel-root.htaccess)
        return 0
        ;;
    esac
  fi
  return 1
}

tmp_list="${TMPDIR:-/tmp}/qnvo-loose-$$.txt"
trap 'rm -f "$tmp_list"' EXIT

find "$dest_real" -mindepth 1 -maxdepth 1 \( -type f -o -type l \) -print > "$tmp_list"

deleted=""
while IFS= read -r entry; do
  [ -n "$entry" ] || continue
  base=$(basename "$entry")
  if allowed "$base"; then
    continue
  fi
  # rm removes a symlink itself and does not follow it out of the document root.
  if [ -L "$entry" ]; then
    rm -f -- "$entry"
    deleted="${deleted}${deleted:+ }$base"
    echo "deleted loose document-root symlink: $entry"
    continue
  fi
  rm -f -- "$entry"
  deleted="${deleted}${deleted:+ }$base"
  echo "deleted loose document-root file: $entry"
done < "$tmp_list"

find "$dest_real" -mindepth 1 -maxdepth 1 \( -type f -o -type l \) -print > "$tmp_list"

remain=""
while IFS= read -r entry; do
  [ -n "$entry" ] || continue
  base=$(basename "$entry")
  if allowed "$base"; then
    continue
  fi
  remain="${remain}${remain:+ }$base"
done < "$tmp_list"

if [ -n "$remain" ]; then
  echo "LOOSE FILES REMAIN: $remain"
  exit 1
fi

echo "LOOSE FILE CLEANUP OK deleted=[$deleted]"
