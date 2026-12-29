#!/bin/sh
# Copy one directory tree onto another and delete destination entries that the
# source no longer has. Used by deploy.sh when rsync is missing.
# Usage: sync_tree SRC DEST [keep-top-level-name]
# POSIX sh. Source this file; do not execute it for the copy itself.

sync_tree() {
  src=$1
  dest=$2
  keep=${3:-}

  if [ -z "$src" ] || [ ! -d "$src" ]; then
    echo "ERROR - sync source missing: ${src:-<empty>}"
    return 1
  fi
  if [ -z "$dest" ]; then
    echo "ERROR - sync destination missing"
    return 1
  fi

  mkdir -p "$dest"

  if command -v rsync >/dev/null 2>&1; then
    echo "SYNC METHOD: rsync"
    if [ -n "$keep" ]; then
      rsync -a --delete --exclude "/$keep" "$src"/ "$dest"/
    else
      rsync -a --delete "$src"/ "$dest"/
    fi
    return $?
  fi

  echo "SYNC METHOD: cp-fallback"
  tmp_list="${TMPDIR:-/tmp}/qnvo-sync-$$.txt"
  # Replace each top-level entry so nested files removed from the source disappear.
  find "$dest" -mindepth 1 -maxdepth 1 -print > "$tmp_list" || {
    rm -f "$tmp_list"
    echo "ERROR - could not list sync destination: $dest"
    return 1
  }
  while IFS= read -r entry; do
    [ -n "$entry" ] || continue
    base=$(basename "$entry")
    if [ -n "$keep" ] && [ "$base" = "$keep" ]; then
      continue
    fi
    if [ ! -e "$src/$base" ] && [ ! -L "$src/$base" ]; then
      rm -rf -- "$entry"
    fi
  done < "$tmp_list"

  find "$src" -mindepth 1 -maxdepth 1 -print > "$tmp_list" || {
    rm -f "$tmp_list"
    echo "ERROR - could not list sync source: $src"
    return 1
  }
  while IFS= read -r entry; do
    [ -n "$entry" ] || continue
    base=$(basename "$entry")
    if [ -n "$keep" ] && [ "$base" = "$keep" ]; then
      continue
    fi
    rm -rf -- "$dest/$base"
    cp -a -- "$entry" "$dest/$base" || {
      rm -f "$tmp_list"
      echo "ERROR - copy failed: $entry -> $dest/$base"
      return 1
    }
  done < "$tmp_list"
  rm -f "$tmp_list"
  return 0
}

publish_docroot_dirs() {
  dest=$1
  src=$2
  mkdir -p "$dest"
  if command -v rsync >/dev/null 2>&1; then
    echo "SYNC METHOD: rsync"
  else
    echo "SYNC METHOD: cp-fallback"
  fi
  for entry in "$src"/* "$src"/.well-known; do
    [ -e "$entry" ] || continue
    [ -d "$entry" ] || continue
    base=$(basename "$entry")
    if command -v rsync >/dev/null 2>&1; then
      rsync -a "$entry" "$dest/" || return 1
    else
      rm -rf -- "$dest/$base"
      cp -a -- "$entry" "$dest/" || return 1
    fi
  done
}
