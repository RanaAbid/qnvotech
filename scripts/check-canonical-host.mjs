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
  "scripts/cpanel/install-production.sh",
  "scripts/cpanel/sync-tree.sh",
  "scripts/cpanel/auto-deploy-check.sh",
  "scripts/cpanel/upsert-htaccess.sh",
  "scripts/verify-production.mjs",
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

const sitemapTs = fs.readFileSync(path.join(root, "app/sitemap.ts"), "utf8");
const watchCatalog = fs.readFileSync(path.join(root, "content/watch-videos.ts"), "utf8");
if (!sitemapTs.includes("extraWatchVideos")) {
  failures.push("app/sitemap.ts must list the extra watch-page videos");
}
for (const needle of ["process-ambient.mp4", "qnvo-chat-demo.mp4", "/watch/process/", "/watch/qnvo-chat/"]) {
  if (!watchCatalog.includes(needle)) {
    failures.push(`content/watch-videos.ts is missing ${needle}`);
  }
}
const extraWatchPage = fs.readFileSync(path.join(root, "app/watch/[slug]/page.tsx"), "utf8");
if (!extraWatchPage.includes("videoObjectNode") || !extraWatchPage.includes("generateMetadata")) {
  failures.push("app/watch/[slug]/page.tsx must emit VideoObject and a self-canonical");
}

const robots = fs.readFileSync(path.join(root, "app/robots.ts"), "utf8");
if (/^\s*host\s*:/im.test(robots)) {
  failures.push("app/robots.ts must not emit a Host: line");
}

const nextConfig = fs.readFileSync(path.join(root, "next.config.ts"), "utf8");
if (/async redirects\s*\(/.test(nextConfig)) {
  failures.push("next.config.ts redirects() run before middleware and can chain on the wrong host");
}

const HOST_RULE_FILES = [
  "cpanel-root.htaccess",
  "cpanel-canonical-host.htaccess",
  "cpanel-canonical-host-subdir.htaccess",
  "cpanel-next-dir.htaccess",
  "cpanel-next-static.htaccess",
  "public/.htaccess",
  "public/images/.htaccess",
  "public/icons/.htaccess",
  "public/videos/.htaccess",
  "public/logo/.htaccess",
  "public/team/.htaccess",
  "public/reviews/.htaccess",
  "public/reviews/avatars/.htaccess",
  "public/.well-known/.htaccess",
];
for (const relative of HOST_RULE_FILES) {
  const full = path.join(root, relative);
  if (!fs.existsSync(full)) {
    failures.push(`${relative} is missing`);
    continue;
  }
  const text = fs.readFileSync(full, "utf8");
  if (!text.includes("BEGIN QNVO-CANONICAL-HOST")) {
    failures.push(`${relative} is missing the canonical host 301 block`);
  }
  if (!/RewriteRule \^ https:\/\/qnvotech\.com%\{REQUEST_URI\}/.test(text)) {
    failures.push(`${relative} does not 301 wrong-host requests to https://qnvotech.com%{REQUEST_URI}`);
  }
}

const publicHtaccess = fs.readFileSync(path.join(root, "public/.htaccess"), "utf8");
if (publicHtaccess.indexOf("BEGIN QNVO-CANONICAL-HOST") > publicHtaccess.indexOf("RewriteRule ^(?:index|home)")) {
  failures.push("public/.htaccess must run the canonical host block before legacy rewrites");
}
if (!publicHtaccess.includes("charset=utf-8")) {
  failures.push("public/.htaccess must serve .txt as UTF-8");
}
if (!publicHtaccess.includes("max-age=31536000, immutable") || !publicHtaccess.includes("og-default.png")) {
  failures.push("public/.htaccess must restore cache headers for document-root icons and the OG image");
}

const rootHtaccess = fs.readFileSync(path.join(root, "cpanel-root.htaccess"), "utf8");
if (rootHtaccess.indexOf("BEGIN QNVO-CANONICAL-HOST") > rootHtaccess.indexOf("QNVO-NEXT-STATIC") && rootHtaccess.includes("QNVO-NEXT-STATIC")) {
  failures.push("cpanel-root.htaccess must keep the canonical host block before any [L] static rewrite");
}
if (rootHtaccess.indexOf("BEGIN QNVO-CANONICAL-HOST") > 400) {
  failures.push("cpanel-root.htaccess must keep the canonical host block at the top");
}
if (!rootHtaccess.includes("charset=utf-8")) {
  failures.push("cpanel-root.htaccess must serve .txt as UTF-8");
}
if (!rootHtaccess.includes("max-age=31536000, immutable") || !rootHtaccess.includes("og-default.png")) {
  failures.push("cpanel-root.htaccess must restore cache headers for document-root icons and the OG image");
}

const middleware = fs.readFileSync(path.join(root, "middleware.ts"), "utf8");
if (!middleware.includes("lowercasePublicPath") || !middleware.includes("needsLowercase")) {
  failures.push("middleware.ts must 301 uppercase public paths to the lowercase canonical URL");
}
for (const staticPath of [
  "/favicon.ico",
  "/llms.txt",
  "/llms-full.txt",
  "/robots.txt",
  "/sitemap.xml",
  "/manifest.webmanifest",
  "/ebcd18246bbd00a95fcbc2f4db3c7d17.txt",
]) {
  if (!middleware.includes(`"${staticPath}"`)) {
    failures.push(`middleware.ts matcher must include ${staticPath}`);
  }
}
const matcherBlock = middleware.slice(middleware.indexOf("export const config"));
if (matcherBlock.includes('"/_next/static') || matcherBlock.includes('"/images/') || matcherBlock.includes('"/videos/')) {
  failures.push("middleware.ts matcher must not add folder assets or hashed Next files");
}

const nextConfigText = nextConfig;
if (!nextConfigText.includes('/llms.txt') || !nextConfigText.includes("text/plain; charset=utf-8")) {
  failures.push("next.config.ts must serve llms.txt as text/plain; charset=utf-8");
}

const bundleYml = fs.readFileSync(path.join(root, ".github/workflows/production-bundle.yml"), "utf8");
for (const needle of [
  "upsert-canonical-htaccess.py",
  "cpanel-canonical-host.htaccess",
  "cpanel-next-dir.htaccess",
  "cpanel-next-static.htaccess",
  "install-production.sh",
  "docroot-loose-files.sh",
  "sync-tree.sh",
  "auto-deploy-check.sh",
  "upsert-htaccess.sh",
  "restart-trap.sh",
  "LOOSE FILES IN BUNDLE",
  "sh -n scripts/cpanel/install-production.sh",
]) {
  if (!bundleYml.includes(needle)) {
    failures.push(`production-bundle.yml must copy ${needle} into the production branch`);
  }
}

const packageCpanel = fs.readFileSync(path.join(root, "scripts/package-cpanel.mjs"), "utf8");
if (!packageCpanel.includes("upsert-canonical-htaccess.py") || !packageCpanel.includes("upsert-canonical-htaccess.pl") || !packageCpanel.includes("cpanel-canonical-host.htaccess")) {
  failures.push("scripts/package-cpanel.mjs must copy the canonical-host snippet and upsert scripts");
}
if (!packageCpanel.includes("Loose app public root file would bypass the host redirect") || !packageCpanel.includes("name.isDirectory()")) {
  failures.push("scripts/package-cpanel.mjs must publish folders to the document root and refuse loose files there");
}
if (!packageCpanel.includes("content/public-root") || !packageCpanel.includes("Loose repo public root file would bypass the host redirect")) {
  failures.push("scripts/package-cpanel.mjs must copy route-handler payloads and refuse loose repo public-root files");
}
if (!packageCpanel.includes("Bundle document-root payload: folders only") || !packageCpanel.includes("allowedBundleFiles")) {
  failures.push("scripts/package-cpanel.mjs must fail when the bundle document-root payload contains a loose file");
}

const looseCleanup = fs.readFileSync(path.join(root, "scripts/cpanel/docroot-loose-files.sh"), "utf8");
if (!looseCleanup.includes("LOOSE FILES REMAIN") || !looseCleanup.includes("LOOSE FILE CLEANUP OK")) {
  failures.push("scripts/cpanel/docroot-loose-files.sh must fail the deploy when loose document-root files remain");
}
if (!looseCleanup.includes(".htaccess|.user.ini|php.ini") || !looseCleanup.includes("deleted loose document-root file:")) {
  failures.push("scripts/cpanel/docroot-loose-files.sh must delete leftover loose files and keep .htaccess");
}
if (!looseCleanup.startsWith("#!/bin/sh") || looseCleanup.includes("< <(") || looseCleanup.includes("pipefail")) {
  failures.push("scripts/cpanel/docroot-loose-files.sh must be POSIX sh without process substitution");
}

const installProduction = fs.readFileSync(path.join(root, "scripts/cpanel/install-production.sh"), "utf8");
if (!installProduction.includes("docroot-loose-files.sh") || !installProduction.includes("$HOME/public_html")) {
  failures.push("scripts/cpanel/install-production.sh must clean the live document root on every cron deploy");
}
if (!installProduction.includes("$APPDIR/public") || !installProduction.includes(" public")) {
  failures.push("scripts/cpanel/install-production.sh must clean app public/ on every cron deploy");
}
if (!installProduction.includes("CANONICAL STATIC CHECK FAILED") || !installProduction.includes("https://www.qnvotech.com/llms.txt")) {
  failures.push("scripts/cpanel/install-production.sh must log a failed www static canonical check");
}
if (!installProduction.includes('"$HOME/install-production.sh"') || !installProduction.includes('mv -f "$tmp" "$dest"')) {
  failures.push("scripts/cpanel/install-production.sh must refresh ~/install-production.sh from the bundle");
}
if (!installProduction.startsWith("#!/bin/sh") || installProduction.includes("pipefail") || installProduction.includes("return 0\n}\n\ncheck_www_redirect")) {
  failures.push("scripts/cpanel/install-production.sh must be POSIX sh and fail the deploy when the live static check fails");
}
if (!installProduction.includes("exit 1") || !installProduction.includes('canonical_failed')) {
  failures.push("scripts/cpanel/install-production.sh must fail the deploy when the live static check fails");
}
if (!installProduction.includes("qnvo_install_restart_trap") || !installProduction.includes("auto-deploy-check.sh")) {
  failures.push("scripts/cpanel/install-production.sh must install the restart trap and refresh the cron wrapper");
}

const cronWrapper = fs.readFileSync(path.join(root, "scripts/cpanel/auto-deploy-check.sh"), "utf8");
if (!cronWrapper.startsWith("#!/bin/sh") || cronWrapper.includes("pipefail") || cronWrapper.includes("< <(")) {
  failures.push("scripts/cpanel/auto-deploy-check.sh must be POSIX sh");
}
if (!cronWrapper.includes("DEPLOY FAILED") || !cronWrapper.includes("will retry next cron run") || !cronWrapper.includes("DEPLOY OK") || !cronWrapper.includes("DEPLOY SKIPPED — lock held")) {
  failures.push("scripts/cpanel/auto-deploy-check.sh must retry failed deploys and skip overlapping runs");
}
if (!cronWrapper.includes('rc=0') || !cronWrapper.includes('/bin/sh "$INSTALLER" || rc=$?')) {
  failures.push("scripts/cpanel/auto-deploy-check.sh must capture the installer exit code");
}

const upsertHelper = fs.readFileSync(path.join(root, "scripts/cpanel/upsert-htaccess.sh"), "utf8");
if (!upsertHelper.includes("command -v python3") || !upsertHelper.includes("INTERPRETER: perl-fallback") || !upsertHelper.includes("INTERPRETER: python3")) {
  failures.push("scripts/cpanel/upsert-htaccess.sh must detect python3 and fall back to perl");
}

const restartTrap = fs.readFileSync(path.join(root, "scripts/cpanel/restart-trap.sh"), "utf8");
if (!restartTrap.includes("RESTART TRIGGERED (exit=") || !restartTrap.includes("trap qnvo_on_exit EXIT")) {
  failures.push("scripts/cpanel/restart-trap.sh must restart on every exit path");
}

const syncTree = fs.readFileSync(path.join(root, "scripts/cpanel/sync-tree.sh"), "utf8");
if (!syncTree.includes("command -v rsync") || !syncTree.includes("SYNC METHOD: cp-fallback") || !syncTree.includes("SYNC METHOD: rsync")) {
  failures.push("scripts/cpanel/sync-tree.sh must detect rsync and fall back to cp");
}

const upsertPy = fs.readFileSync(path.join(root, "scripts/cpanel/upsert-canonical-htaccess.py"), "utf8");
if (!upsertPy.includes("written.startswith(BEGIN)")) {
  failures.push("upsert-canonical-htaccess.py must fail unless the host block is prepended");
}

for (const deployFile of ["scripts/cpanel/deploy.sh", "scripts/cpanel-deploy.sh"]) {
  const text = fs.readFileSync(path.join(root, deployFile), "utf8");
  if (!text.includes("upsert-htaccess.sh")) {
    failures.push(`${deployFile} must prepend the canonical-host block via upsert-htaccess.sh`);
  }
  if (text.includes("python3 is required") || text.includes("python3 \"$UPSERT\"") || text.includes("python3 scripts/cpanel/upsert-canonical-htaccess.py")) {
    failures.push(`${deployFile} must not hard-depend on python3`);
  }
  if (!text.includes("qnvo_install_restart_trap")) {
    failures.push(`${deployFile} must install the restart trap`);
  }
  if (!text.includes('APPDIR/public/.htaccess') && !text.includes("$APPDIR/public/.htaccess")) {
    failures.push(`${deployFile} must upsert public/.htaccess as well as the app-root file`);
  }
  if (!text.includes("publish_docroot_dirs") || !text.includes("public_html")) {
    failures.push(`${deployFile} must publish folder statics and keep loose files out of the document root, including a separate public_html`);
  }
  if (!text.includes("docroot-loose-files.sh")) {
    failures.push(`${deployFile} must delete leftover loose document-root files on every deploy`);
  }
  if (!text.includes('"$APPDIR/public" "$APPDIR/public" public') && !text.includes("$APPDIR/public\" \"$APPDIR/public\" public")) {
    failures.push(`${deployFile} must clean app public/ after sync`);
  }
  if (!text.includes("content/public-root")) {
    failures.push(`${deployFile} must install content/public-root for the static route handlers`);
  }
  if (!text.includes("sync-tree.sh") || text.includes("/bin/rsync")) {
    failures.push(`${deployFile} must sync through sync-tree.sh instead of requiring /bin/rsync`);
  }
  if (!text.startsWith("#!/bin/sh") || text.includes("pipefail") || text.includes("< <(")) {
    failures.push(`${deployFile} must be POSIX sh`);
  }
  if (!text.includes("public_html")) {
    failures.push(`${deployFile} must clean a separate public_html document root`);
  }
}

const rootCache = fs.readFileSync(path.join(root, "cpanel-root.htaccess"), "utf8");
if (!rootCache.includes("robots\\.txt|sitemap")) {
  failures.push("cpanel-root.htaccess must set a short cache for robots.txt and sitemap files");
}

for (const llms of ["content/public-root/llms.txt", "content/public-root/llms-full.txt"]) {
  const full = path.join(root, llms);
  if (!fs.existsSync(full)) {
    failures.push(`${llms} is missing`);
    continue;
  }
  const buf = fs.readFileSync(full);
  if (buf.includes(Buffer.from("â€”", "utf8"))) {
    failures.push(`${llms} contains mojibake instead of UTF-8 punctuation`);
  }
  if (!buf.includes(Buffer.from("—", "utf8"))) {
    failures.push(`${llms} is missing expected UTF-8 punctuation`);
  }
  const text = buf.toString("utf8");
  if (/illustrative/i.test(text)) {
    failures.push(`${llms} still contains illustrative wording`);
  }
}

const publicRootFiles = fs.readdirSync(path.join(root, "public"), { withFileTypes: true })
  .filter((entry) => entry.isFile() || entry.isSymbolicLink())
  .map((entry) => entry.name)
  .filter((name) => name !== ".htaccess");
if (publicRootFiles.length) {
  failures.push(`public/ root must not contain loose files that LiteSpeed can serve: ${publicRootFiles.join(" ")}`);
}

for (const route of [
  "app/llms.txt/route.ts",
  "app/llms-full.txt/route.ts",
  "app/favicon.ico/route.ts",
  "app/ebcd18246bbd00a95fcbc2f4db3c7d17.txt/route.ts",
  "lib/serve-public-root.ts",
]) {
  if (!fs.existsSync(path.join(root, route))) {
    failures.push(`${route} is required so root static files can 301 on www/http`);
  }
}

const useCasesTs = fs.readFileSync(path.join(root, "content/ai-use-cases.ts"), "utf8");
const useCaseIds = [...useCasesTs.matchAll(/^\s+id: "([^"]+)"/gm)].map((match) => match[1]);
if (useCaseIds.length !== 8) {
  failures.push(`content/ai-use-cases.ts must list 8 use cases, found ${useCaseIds.length}`);
}
if (!useCaseIds.includes("social-media-automation")) {
  failures.push("content/ai-use-cases.ts is missing social-media-automation");
}

const useCasesPage = fs.readFileSync(path.join(root, "app/use-cases/page.tsx"), "utf8");
if (!useCasesPage.includes("aiUseCases.length !== 8")) {
  failures.push("app/use-cases/page.tsx must fail the build when use-case data length is not 8");
}

for (const relative of [
  "app/case-studies/page.tsx",
  "components/CaseStudiesHub.tsx",
  "lib/data.ts",
  "lib/navigation.ts",
  "content/resources.ts",
  "app/page.tsx",
]) {
  const text = fs.readFileSync(path.join(root, relative), "utf8");
  if (/illustrative/i.test(text)) {
    failures.push(`${relative} still contains illustrative wording`);
  }
}

const homePage = fs.readFileSync(path.join(root, "app/page.tsx"), "utf8");
if (!homePage.includes("reviewAggregate") || !homePage.includes('href="/reviews/"') || !homePage.includes("marketplace reviews")) {
  failures.push("homepage must show the /reviews/ aggregate rating linked to /reviews/");
}

const reviewsTs = fs.readFileSync(path.join(root, "content/reviews.ts"), "utf8");
if (!reviewsTs.includes("reviewCount: 11") || !reviewsTs.includes("ratingValue: 4.9")) {
  failures.push("content/reviews.ts aggregate numbers changed; homepage must keep the genuine 4.9/11 claim");
}

if (!looseCleanup.includes('[ "$mode" = "public" ]')) {
  failures.push("scripts/cpanel/docroot-loose-files.sh must support public mode for app public/");
}

if (failures.length) {
  console.error(`check-canonical-host: ${failures.length} failure(s)`);
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

const indexNowKey = JSON.parse(fs.readFileSync(path.join(root, "lib/indexnow-key.json"), "utf8")).key;
const LIVE_STATIC_FILES = [
  "favicon.ico",
  "llms.txt",
  "llms-full.txt",
  `${indexNowKey}.txt`,
];
const LIVE_REDIRECTS = [
  "https://www.qnvotech.com/favicon.ico",
  "https://www.qnvotech.com/llms.txt",
  "https://www.qnvotech.com/llms-full.txt",
  `https://www.qnvotech.com/${indexNowKey}.txt`,
  "https://www.qnvotech.com/robots.txt",
  "https://www.qnvotech.com/sitemap.xml",
  "https://www.qnvotech.com/manifest.webmanifest",
  "http://qnvotech.com/favicon.ico",
  "http://qnvotech.com/llms.txt",
  "http://www.qnvotech.com/llms.txt",
  "http://www.qnvotech.com/favicon.ico",
  "https://www.qnvotech.com/",
  "https://www.qnvotech.com/about/",
  "https://www.qnvotech.com/images/hero-systems-800.avif",
];

async function fetchManual(url) {
  const response = await fetch(url, { redirect: "manual" });
  return response;
}

if (process.env.CHECK_LIVE_CANONICAL === "1") {
  const liveFailures = [];
  for (const url of LIVE_REDIRECTS) {
    const response = await fetchManual(url);
    const location = response.headers.get("location") || "";
    const expected = url.replace(/^https?:\/\/(www\.)?qnvotech\.com/, CANONICAL_ORIGIN);
    if (response.status !== 301 || location !== expected) {
      liveFailures.push(`${url} returned ${response.status} ${location || "(no Location)"}; expected 301 ${expected}`);
      continue;
    }
    const apex = await fetchManual(expected);
    if (apex.status !== 200) {
      liveFailures.push(`${expected} returned ${apex.status}; expected 200 after the single 301`);
    }
  }
  for (const file of [...LIVE_STATIC_FILES, "robots.txt", "sitemap.xml"]) {
    const apexUrl = `${CANONICAL_ORIGIN}/${file}`;
    const apex = await fetchManual(apexUrl);
    if (apex.status !== 200) {
      liveFailures.push(`${apexUrl} returned ${apex.status}; expected 200`);
    }
  }
  const homeLive = await fetch(`${CANONICAL_ORIGIN}/`);
  const homeHtml = await homeLive.text();
  if (!homeHtml.includes("4.9") || !homeHtml.includes("/reviews/")) {
    liveFailures.push("homepage is missing the visible 4.9 reviews rating link");
  }
  const casesLive = await fetch(`${CANONICAL_ORIGIN}/case-studies/`);
  const casesHtml = await casesLive.text();
  if (/illustrative/i.test(casesHtml)) {
    liveFailures.push("/case-studies/ still contains illustrative wording");
  }
  const useLive = await fetch(`${CANONICAL_ORIGIN}/use-cases/`);
  const useHtml = await useLive.text();
  for (const id of [
    "customer-support",
    "workflow-automation",
    "invoice-processing",
    "recruitment-screening",
    "seo-content",
    "product-recommendation",
    "matrimonial-matchmaking",
    "social-media-automation",
  ]) {
    if (!useHtml.includes(`id="${id}"`) && !useHtml.includes(`#${id}`)) {
      liveFailures.push(`/use-cases/ is missing #${id}`);
    }
  }
  if (liveFailures.length) {
    console.error(`check-canonical-host: ${liveFailures.length} live failure(s)`);
    for (const failure of liveFailures) console.error(`- ${failure}`);
    process.exit(1);
  }
  console.log("check-canonical-host: live ok");
} else {
  console.log("check-canonical-host: ok");
  console.log("check-canonical-host: live www/http static redirects are verify-after-deploy (CHECK_LIVE_CANONICAL=1)");
}
