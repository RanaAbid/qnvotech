import { existsSync, readFileSync } from "fs";
import { join } from "path";

let loaded = false;

/**
 * Load committed `.env` then `.env.local` for standalone / Passenger hosts.
 * Next.js `next start` already loads these; standalone `server.js` does not.
 * - `.env` fills missing/empty keys only
 * - `.env.local` non-empty values always win (so blank cPanel placeholders cannot block secrets)
 */
export function loadEnvFiles(cwd = process.cwd()): void {
  if (loaded) return;
  loaded = true;

  const roots = Array.from(
    new Set([cwd, process.env.PWD].filter((value): value is string => Boolean(value && value.trim()))),
  );

  for (const root of roots) {
    applyEnvFile(join(root, ".env"), false);
    applyEnvFile(join(root, ".env.local"), true);
  }
}

function applyEnvFile(filePath: string, localFile: boolean): void {
  if (!existsSync(filePath)) return;
  for (const line of readFileSync(filePath, "utf8").split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq < 1) continue;
    const key = trimmed.slice(0, eq).trim();
    if (!key) continue;
    let value = trimmed.slice(eq + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    const existing = process.env[key]?.trim() ?? "";
    if (localFile) {
      if (value) process.env[key] = value;
      else if (!existing) process.env[key] = value;
      continue;
    }
    if (!existing) process.env[key] = value;
  }
}
