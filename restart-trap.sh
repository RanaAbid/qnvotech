#!/bin/sh
# Passenger restart trap. Source this file; do not execute it for the restart itself.
# POSIX sh. The trap preserves the original exit code.

qnvo_restart_app() {
  app="${APPDIR:-$HOME/qnvotech}"
  mkdir -p "$app/tmp" || return 1
  touch "$app/tmp/restart.txt" || return 1
  return 0
}

qnvo_on_exit() {
  rc=$?
  trap - EXIT
  if qnvo_restart_app; then
    echo "RESTART TRIGGERED (exit=$rc)"
  else
    echo "RESTART FAILED"
    if [ "$rc" -eq 0 ]; then
      rc=1
    fi
  fi
  exit "$rc"
}

qnvo_install_restart_trap() {
  trap qnvo_on_exit EXIT
}
