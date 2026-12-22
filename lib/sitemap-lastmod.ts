import { execFileSync } from "node:child_process";
import { statSync } from "node:fs";
import path from "node:path";

const dateCache = new Map<string, string | null>();

function isoDay(value: Date): string {
  return value.toISOString().slice(0, 10);
}

function gitDay(file: string): string | null {
  try {
    const out = execFileSync("git", ["log", "-1", "--format=%cs", "--", file], {
      cwd: process.cwd(),
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
    return /^\d{4}-\d{2}-\d{2}$/.test(out) ? out : null;
  } catch {
    return null;
  }
}

function mtimeDay(file: string): string | null {
  try {
    return isoDay(statSync(path.join(process.cwd(), file)).mtime);
  } catch {
    return null;
  }
}

/** Git commit day for a source file, else that file's mtime day. */
export function sourceDay(file: string): string | null {
  if (dateCache.has(file)) return dateCache.get(file) ?? null;
  const day = gitDay(file) ?? mtimeDay(file);
  dateCache.set(file, day);
  return day;
}

/** Newest real content day among source files and optional explicit dates. */
export function lastModifiedFor(files: string[], extraDays: string[] = []): string {
  const days = [...files.map(sourceDay), ...extraDays].filter((day): day is string => Boolean(day));
  days.sort();
  return days.at(-1) ?? "2026-12-04";
}
