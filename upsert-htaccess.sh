#!/bin/sh
# Prepend the canonical-host .htaccess block.
# Usage: sh upsert-htaccess.sh HTACCESS SNIPPET
# POSIX sh. Uses python3 when it actually runs; otherwise perl.
set -eu

htaccess="${1:-}"
snippet="${2:-}"
if [ -z "$htaccess" ] || [ -z "$snippet" ]; then
  echo "ERROR - usage: upsert-htaccess.sh HTACCESS SNIPPET"
  exit 1
fi
if [ ! -f "$snippet" ]; then
  echo "ERROR - canonical-host snippet missing: $snippet"
  exit 1
fi

dir=$(dirname "$0")
PY=""
PL=""
for candidate in "$dir/upsert-canonical-htaccess.py" ./upsert-canonical-htaccess.py ./scripts/cpanel/upsert-canonical-htaccess.py; do
  if [ -f "$candidate" ]; then
    PY="$candidate"
    break
  fi
done
for candidate in "$dir/upsert-canonical-htaccess.pl" ./upsert-canonical-htaccess.pl ./scripts/cpanel/upsert-canonical-htaccess.pl; do
  if [ -f "$candidate" ]; then
    PL="$candidate"
    break
  fi
done

python_works() {
  command -v python3 >/dev/null 2>&1 || return 1
  python3 -c "import sys; sys.exit(0)" >/dev/null 2>&1
}

if python_works && [ -n "$PY" ]; then
  echo "INTERPRETER: python3"
  python3 "$PY" "$htaccess" "$snippet"
  exit $?
fi

if command -v perl >/dev/null 2>&1 && [ -n "$PL" ]; then
  echo "INTERPRETER: perl-fallback"
  perl "$PL" "$htaccess" "$snippet"
  exit $?
fi

echo "ERROR - neither working python3 nor perl is available to upsert $htaccess"
exit 1
