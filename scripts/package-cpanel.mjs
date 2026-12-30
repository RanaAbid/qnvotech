// Packages the Next.js standalone build into a zip for cPanel "Setup Node.js App" (Passenger).
// Usage: NEXT_PUBLIC_SITE_URL=https://qnvotech.com npm run build && npm run package:cpanel
// Output: deploy/qnvotech-cpanel.zip  (upload + extract into the app root, startup file: server.js)
import { execFileSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const standalone = join(root, ".next", "standalone");
const outDir = join(root, "deploy");
const appDir = join(outDir, "app");
const zipPath = join(outDir, "qnvotech-cpanel.zip");

if (!existsSync(join(standalone, "server.js"))) {
  console.error("No .next/standalone/server.js. Run `npm run build` first (next.config needs output: 'standalone').");
  process.exit(1);
}

rmSync(outDir, { recursive: true, force: true });
mkdirSync(outDir, { recursive: true });

console.log("Copying standalone server, static assets and public/ ...");
cpSync(standalone, appDir, { recursive: true });
cpSync(join(root, ".next", "static"), join(appDir, ".next", "static"), { recursive: true });
cpSync(join(root, "public"), join(appDir, "public"), { recursive: true });
if (!existsSync(join(root, "content", "public-root"))) {
  console.error("content/public-root is missing; route handlers cannot serve llms/favicon");
  process.exit(1);
}
mkdirSync(join(appDir, "content"), { recursive: true });
cpSync(join(root, "content", "public-root"), join(appDir, "content", "public-root"), { recursive: true });
// LiteSpeed serves an existing document-root file before rewrite rules run.
// Publish folders only. Root statics are served by Next route handlers.
for (const name of readdirSync(join(root, "public"), { withFileTypes: true })) {
  if (!name.isDirectory() || name.name === ".htaccess") continue;
  cpSync(join(root, "public", name.name), join(appDir, name.name), { recursive: true });
}

// Standalone server.js does not load .env.local — prepend a tiny loader so
// TURNSTILE_SECRET_KEY / MAIL_* from the live app-root .env.local are available.
const serverJs = join(appDir, "server.js");
const serverSrc = readFileSync(serverJs, "utf8");
if (!serverSrc.includes("qnvo-load-env")) {
  const loader = `/* qnvo-load-env */
(() => {
  const fs = require("fs");
  const path = require("path");
  const apply = (file, preferFile) => {
    const full = path.join(process.cwd(), file);
    if (!fs.existsSync(full)) return;
    for (const line of fs.readFileSync(full, "utf8").split(/\\r?\\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const eq = trimmed.indexOf("=");
      if (eq < 1) continue;
      const key = trimmed.slice(0, eq).trim();
      if (!key) continue;
      let value = trimmed.slice(eq + 1).trim();
      if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
        value = value.slice(1, -1);
      }
      const existing = (process.env[key] || "").trim();
      if (existing && !preferFile) continue;
      if (!preferFile && existing) continue;
      if (preferFile || !existing) process.env[key] = value;
    }
  };
  apply(".env", false);
  apply(".env.local", true);
})();
`;
  writeFileSync(serverJs, loader + serverSrc);
  console.log("Prefixed server.js with .env / .env.local loader");
}
// Same copies the cPanel deploy makes, so a hard refresh can read CSS from disk.
mkdirSync(join(appDir, "_next"), { recursive: true });
mkdirSync(join(appDir, "public", "_next"), { recursive: true });
cpSync(join(root, ".next", "static"), join(appDir, "_next", "static"), { recursive: true });
cpSync(join(root, ".next", "static"), join(appDir, "public", "_next", "static"), { recursive: true });
// LiteSpeed serves these files itself. public/.htaccess does not cover /_next at the app root.
const noMultiViews = join(root, "cpanel-root.htaccess");
if (existsSync(noMultiViews)) {
  cpSync(noMultiViews, join(appDir, ".htaccess"));
}
const nextDirRules = join(root, "cpanel-next-dir.htaccess");
if (existsSync(nextDirRules)) {
  cpSync(nextDirRules, join(appDir, "_next", ".htaccess"));
  cpSync(nextDirRules, join(appDir, "public", "_next", ".htaccess"));
}
const staticCache = join(root, "cpanel-next-static.htaccess");
if (existsSync(staticCache)) {
  mkdirSync(join(appDir, "_next", "static"), { recursive: true });
  mkdirSync(join(appDir, "public", "_next", "static"), { recursive: true });
  mkdirSync(join(appDir, ".next", "static"), { recursive: true });
  cpSync(staticCache, join(appDir, "_next", "static", ".htaccess"));
  cpSync(staticCache, join(appDir, "public", "_next", "static", ".htaccess"));
  cpSync(staticCache, join(appDir, ".next", "static", ".htaccess"));
}
for (const name of [
  "cpanel-canonical-host.htaccess",
  "cpanel-canonical-host-subdir.htaccess",
  "cpanel-next-dir.htaccess",
  "cpanel-next-static.htaccess",
  "cpanel-root.htaccess",
]) {
  const src = join(root, name);
  if (existsSync(src)) cpSync(src, join(appDir, name));
}
const upsert = join(root, "scripts", "cpanel", "upsert-canonical-htaccess.py");
if (existsSync(upsert)) cpSync(upsert, join(appDir, "upsert-canonical-htaccess.py"));
const upsertPerl = join(root, "scripts", "cpanel", "upsert-canonical-htaccess.pl");
if (existsSync(upsertPerl)) cpSync(upsertPerl, join(appDir, "upsert-canonical-htaccess.pl"));

// cPanel servers are Linux x64: replace whatever native sharp binaries the local build traced.
const imgDir = join(appDir, "node_modules", "@img");
const sharpPkg = join(appDir, "node_modules", "sharp", "package.json");
if (existsSync(sharpPkg)) {
  const opt = JSON.parse(readFileSync(sharpPkg, "utf8")).optionalDependencies ?? {};
  const wanted = ["@img/sharp-linux-x64", "@img/sharp-libvips-linux-x64"];
  // Drop only native binaries (keep pure-JS deps such as @img/colour).
  for (const name of existsSync(imgDir) ? readdirSync(imgDir) : []) {
    if (name.startsWith("sharp-")) rmSync(join(imgDir, name), { recursive: true, force: true });
  }
  const tmp = join(outDir, ".sharp-linux");
  mkdirSync(tmp, { recursive: true });
  console.log("Fetching Linux x64 sharp binaries ...");
  execFileSync(
    process.platform === "win32" ? "npm.cmd" : "npm",
    ["install", "--prefix", tmp, "--no-save", "--no-package-lock", "--os=linux", "--cpu=x64", "--libc=glibc", "--force",
      ...wanted.map((n) => `${n}@${opt[n]}`)],
    { stdio: "inherit", shell: process.platform === "win32" },
  );
  cpSync(join(tmp, "node_modules", "@img"), imgDir, { recursive: true });
  rmSync(tmp, { recursive: true, force: true });
}

const requiredPublic = [
  ".well-known/security.txt",
  "images/hero-systems-800.avif",
];
for (const relative of requiredPublic) {
  if (!existsSync(join(appDir, "public", relative))) {
    console.error(`App public static missing: ${relative}`);
    process.exit(1);
  }
}
const requiredRootPayload = [
  "llms.txt",
  "llms-full.txt",
  "favicon.ico",
  "og-default.png",
  "ebcd18246bbd00a95fcbc2f4db3c7d17.txt",
];
for (const name of requiredRootPayload) {
  if (!existsSync(join(appDir, "content", "public-root", name))) {
    console.error(`Route-handler payload missing: content/public-root/${name}`);
    process.exit(1);
  }
}
const loosePublicRoot = readdirSync(join(appDir, "public"), { withFileTypes: true })
  .filter((entry) => entry.isFile() || entry.isSymbolicLink())
  .map((entry) => entry.name)
  .filter((name) => name !== ".htaccess");
if (loosePublicRoot.length) {
  console.error(`Loose app public root file would bypass the host redirect: ${loosePublicRoot.join(" ")}`);
  process.exit(1);
}
for (const entry of readdirSync(join(root, "public"), { withFileTypes: true })) {
  if (!entry.isFile() || entry.name === ".htaccess") continue;
  console.error(`Loose repo public root file would bypass the host redirect: ${entry.name}`);
  process.exit(1);
}
// Document-root payload may publish folders only. Runtime files required by
// Passenger stay in the Node bundle; any other loose file fails packaging.
const allowedBundleFiles = new Set([
  ".htaccess",
  ".env",
  "server.js",
  "package.json",
  "package-lock.json",
  "cpanel-canonical-host.htaccess",
  "cpanel-canonical-host-subdir.htaccess",
  "cpanel-next-dir.htaccess",
  "cpanel-next-static.htaccess",
  "cpanel-root.htaccess",
  "upsert-canonical-htaccess.py",
  "upsert-canonical-htaccess.pl",
]);
const looseBundleFiles = readdirSync(appDir, { withFileTypes: true })
  .filter((entry) => entry.isFile() || entry.isSymbolicLink())
  .map((entry) => entry.name)
  .filter((name) => !allowedBundleFiles.has(name));
if (looseBundleFiles.length) {
  console.error(`Loose document-root file would bypass the host redirect: ${looseBundleFiles.join(" ")}`);
  process.exit(1);
}
console.log("Bundle document-root payload: folders only");
for (const relative of [".well-known/security.txt", "images/hero-systems-800.avif"]) {
  if (!existsSync(join(appDir, relative))) {
    console.error(`Document-root folder static missing: ${relative}`);
    process.exit(1);
  }
}
if (!readFileSync(join(appDir, ".htaccess"), "utf8").includes("BEGIN QNVO-CANONICAL-HOST")) {
  console.error("Document-root .htaccess is missing the canonical host block");
  process.exit(1);
}

console.log("Creating zip ...");
if (process.platform === "win32") {
  // Windows' built-in bsdtar writes zip archives with -a (and keeps the hidden .next folder).
  // List entries by name (not ".") so paths have no "./" prefix — cPanel's extractor mishandles it.
  execFileSync("C:\\Windows\\System32\\tar.exe", ["-a", "-c", "-f", zipPath, "-C", appDir, ...readdirSync(appDir)], { stdio: "inherit" });
} else {
  execFileSync("zip", ["-qr", zipPath, ...readdirSync(appDir)], { cwd: appDir, stdio: "inherit" });
}
console.log(`Done: ${zipPath}`);
