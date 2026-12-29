"""Prepend the canonical-host block to a live .htaccess without dropping Passenger lines."""
from pathlib import Path
import sys

BEGIN = "# BEGIN QNVO-CANONICAL-HOST"
END = "# END QNVO-CANONICAL-HOST"


def extract_block(text: str, snippet: Path) -> str:
    if BEGIN not in text or END not in text:
        raise SystemExit(f"snippet {snippet} is missing {BEGIN} markers")
    start = text.index(BEGIN)
    stop = text.index(END, start) + len(END)
    return text[start:stop].strip() + "\n"


def strip_block(text: str) -> str:
    while BEGIN in text and END in text:
        start = text.index(BEGIN)
        stop = text.index(END, start) + len(END)
        text = text[:start] + text[stop:]
    lines = []
    skip = False
    for line in text.splitlines(True):
        if line.startswith("# QNVO-CANONICAL-HOST"):
            skip = True
            continue
        if skip:
            if line.strip() == "</IfModule>":
                skip = False
            continue
        lines.append(line)
    return "".join(lines)


def main() -> None:
    htaccess = Path(sys.argv[1])
    snippet = Path(sys.argv[2])
    block = extract_block(snippet.read_text(encoding="utf-8"), snippet)
    current = htaccess.read_text(encoding="utf-8") if htaccess.exists() else ""
    htaccess.write_text(block + "\n" + strip_block(current).lstrip(), encoding="utf-8", newline="\n")
    written = htaccess.read_text(encoding="utf-8")
    if not written.startswith(BEGIN):
        raise SystemExit(f"{htaccess} canonical-host block is missing or not prepended")


if __name__ == "__main__":
    main()
