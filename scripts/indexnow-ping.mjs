/**
 * Submit all sitemap URLs to IndexNow (Bing/Yandex).
 * Manual / post-deploy only — do not run on page views or every build.
 *
 * Usage: npm run indexnow:ping
 * Optional: npm run indexnow:ping -- https://qnvotech.com/sitemap.xml
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const config = JSON.parse(readFileSync(join(root, "lib/indexnow-key.json"), "utf8"));

const HOST = config.host;
const KEY = config.key;
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const ENDPOINT = "https://api.indexnow.org/indexnow";
const MAX_URLS = 10_000;
const DEFAULT_SITEMAP = `https://${HOST}/sitemap.xml`;

const sitemapUrl = (process.argv[2] || DEFAULT_SITEMAP).trim();

function parseSitemapUrls(xml) {
  const urls = [];
  const re = /<loc>\s*([^<\s]+)\s*<\/loc>/gi;
  let match;
  while ((match = re.exec(xml))) {
    urls.push(match[1].trim());
  }
  return urls;
}

function filterHostUrls(urls) {
  return [
    ...new Set(
      urls.filter((url) => {
        try {
          const parsed = new URL(url);
          return parsed.hostname === HOST && parsed.protocol === "https:";
        } catch {
          return false;
        }
      }),
    ),
  ].slice(0, MAX_URLS);
}

async function main() {
  console.log(`Fetching sitemap: ${sitemapUrl}`);
  const sitemapRes = await fetch(sitemapUrl, {
    headers: { Accept: "application/xml,text/xml,*/*" },
  });
  if (!sitemapRes.ok) {
    console.error(`Sitemap fetch failed: HTTP ${sitemapRes.status}`);
    process.exit(1);
  }

  const xml = await sitemapRes.text();
  const urlList = filterHostUrls(parseSitemapUrls(xml));
  console.log(`Submitting ${urlList.length} URL(s) to IndexNow`);
  console.log(`keyLocation: ${KEY_LOCATION}`);

  if (urlList.length === 0) {
    console.error("No eligible URLs found.");
    process.exit(1);
  }

  const payload = {
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList,
  };

  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(payload),
  });
  const body = (await res.text()).trim();

  console.log(`IndexNow HTTP ${res.status}${body ? `: ${body}` : ""}`);
  // 200 / 202 = accepted
  if (res.status !== 200 && res.status !== 202) {
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
