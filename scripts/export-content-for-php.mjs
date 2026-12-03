/**
 * Export Next.js content modules to JSON for the PHP revamp.
 * Run: node --experimental-strip-types scripts/export-content-for-php.mjs
 * (Node 22+ / 25 supports strip-types for .ts imports via dynamic workaround below)
 */
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { createRequire } from "node:module";
import { register } from "node:module";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const outDir = join("D:/wamp64/www/qnvotech/qnvo-revamp/includes/data");

mkdirSync(outDir, { recursive: true });

async function loadTs(rel) {
  // Prefer tsx if available
  try {
    const { register: tsxRegister } = await import("tsx/esm/api");
    tsxRegister();
  } catch {
    // fall through — try native strip-types
  }
  const mod = await import(pathToFileURL(join(root, rel)).href);
  return mod;
}

function write(name, data) {
  const path = join(outDir, `${name}.json`);
  writeFileSync(path, JSON.stringify(data, null, 2), "utf8");
  console.log("wrote", path, Array.isArray(data) ? `(${data.length})` : "");
}

async function main() {
  // Use child process with npx tsx for reliable TS import
  console.log("Use export-content-for-php.ts via npx tsx instead");
}

main();
