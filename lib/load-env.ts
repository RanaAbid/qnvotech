import { existsSync, readFileSync } from "fs";
import { join } from "path";

let loaded = false;

/**
 * Load committed `.env` then `.env.local` for standalone / Passenger hosts.
 * Next.js `next start` already loads these; standalone `server.js` does not.
 * Never overrides variables already present in the process environment.
 */
export function loadEnvFiles(cwd = process.cwd()): void {
  if (loaded) return;
  loaded = true;
  const locked = new Set(Object.keys(process.env));
  for (const file of [".env", ".env.local"]) {
    applyEnvFile(join(cwd, file), locked);
  }
}

function applyEnvFile(filePath: string, locked: Set<string>): void {
  if (!existsSync(filePath)) return;
  for (const line of readFileSync(filePath, "utf8").split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq < 1) continue;
    const key = trimmed.slice(0, eq).trim();
    if (!key || locked.has(key)) continue;
    let value = trimmed.slice(eq + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    process.env[key] = value;
  }
}
