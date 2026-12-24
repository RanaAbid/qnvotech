/**
 * Regression guard for host / canonical mistakes that sent Google to http://www.
 * Fails if templates or config emit the wrong site origin, if an indexable page
 * has no self-canonical helper, or if a declared canonical host is not https://qnvotech.com.
 *
 * Usage: node scripts/check-canonical-host.mjs
 */
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const CANONICAL_ORIGIN = "https://qnvotech.com";
const FORBIDDEN = ["http://www.qnvotech.com", "https://www.qnvotech.com", "http://qnvotech.com"];

const SKIP_DIRS = new Set(["node_modules", ".next", ".git", "deploy", "out"]);
const SCAN_EXT = new Set([
  ".ts",
  ".tsx",
  ".js",
  ".mjs",
  ".json",
  ".txt",
  ".xml",
  ".html",
  ".htaccess",
  ".yml",
  ".md",
  ".css",
]);

const ALLOW_FORBIDDEN = [
  "scripts/check-canonical-host.mjs",
  "scripts/cpanel/deploy.sh",
  "scripts/cpanel-deploy.sh",
];

function walk(dir, acc = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP_DIRS.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, acc);
    else acc.push(full);
  }
  return acc;
}

function rel(file) {
  return path.relative(root, file).replace(/\\/g, "/");
}

const failures = [];

for (const file of walk(root)) {
  const ext = path.extname(file) || (file.endsWith(".htaccess") ? ".htaccess" : "");
  if (!SCAN_EXT.has(ext) && !file.endsWith(".htaccess")) continue;
  const relative = rel(file);
  if (ALLOW_FORBIDDEN.includes(relative)) continue;
  const text = fs.readFileSync(file, "utf8");
  const lines = text.split(/\r?\n/);
  lines.forEach((line, index) => {
    for (const needle of FORBIDDEN) {
      if (line.includes(needle)) {
        failures.push(`${relative}:${index + 1} contains ${needle}`);
      }
    }
  });
}

const siteTs = fs.readFileSync(path.join(root, "lib/site.ts"), "utf8");
if (!siteTs.includes(`const DEFAULT_SITE_URL = "${CANONICAL_ORIGIN}"`)) {
  failures.push("lib/site.ts DEFAULT_SITE_URL is not https://qnvotech.com");
}

const seoTs = fs.readFileSync(path.join(root, "lib/seo.ts"), "utf8");
if (!seoTs.includes("alternates: { canonical: url }")) {
  failures.push("lib/seo.ts pageMetadata does not set alternates.canonical");
}

const REDIRECT_OR_NOINDEX = new Set([
  "app/not-found.tsx",
  "app/team/page.tsx",
  "app/process/page.tsx",
  "app/privacy-policy/page.tsx",
  "app/terms-of-use/page.tsx",
  "app/accessibility-statement/page.tsx",
]);

const pages = walk(path.join(root, "app")).filter((file) => file.endsWith(`${path.sep}page.tsx`) || file.endsWith("/page.tsx"));
for (const file of pages) {
  const relative = rel(file);
  const text = fs.readFileSync(file, "utf8");
  if (REDIRECT_OR_NOINDEX.has(relative)) {
    if (relative === "app/team/page.tsx" && !/index:\s*false/.test(text)) {
      failures.push(`${relative} must stay noindex`);
    }
    if (relative !== "app/team/page.tsx" && /alternates:\s*\{\s*canonical/.test(text)) {
      failures.push(`${relative} is a redirect/noindex route and must not set a canonical`);
    }
    continue;
  }
  if (!text.includes("pageMetadata") && !text.includes("generateMetadata")) {
    failures.push(`${relative} has no pageMetadata/generateMetadata canonical`);
  }
}

const home = fs.readFileSync(path.join(root, "app/page.tsx"), "utf8");
if (!/path:\s*["']\/["']/.test(home)) {
  failures.push("homepage pageMetadata path is not / (needed so ?ref= URLs canonicalize to https://qnvotech.com/)");
}

const robots = fs.readFileSync(path.join(root, "app/robots.ts"), "utf8");
if (/^\s*host\s*:/im.test(robots)) {
  failures.push("app/robots.ts must not emit a Host: line");
}

const nextConfig = fs.readFileSync(path.join(root, "next.config.ts"), "utf8");
if (/async redirects\s*\(/.test(nextConfig)) {
  failures.push("next.config.ts redirects() run before middleware and can chain on the wrong host");
}

const rootHtaccess = fs.readFileSync(path.join(root, "cpanel-root.htaccess"), "utf8");
if (!rootHtaccess.includes("BEGIN QNVO-CANONICAL-HOST")) {
  failures.push("cpanel-root.htaccess is missing the app-root canonical host 301 block");
}

if (failures.length) {
  console.error(`check-canonical-host: ${failures.length} failure(s)`);
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log("check-canonical-host: ok");
