/**
 * Download LinkedIn profile photos while you are logged in (browser session).
 *
 * Usage (Chrome must be logged into LinkedIn):
 *   1. Open each profile in Chrome.
 *   2. Right-click the profile photo → "Copy image address".
 *   3. Paste URLs into TEAM_PHOTO_URLS below, then run:
 *        node scripts/fetch-team-photos.mjs
 *
 * Or drop JPG/WebP files named by slug into public/team/ and skip this script.
 */
import { createWriteStream } from "node:fs";
import { mkdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import { pipeline } from "node:stream/promises";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "public", "team");

/** Paste media.licdn.com URLs here after copying from a logged-in LinkedIn session. */
const TEAM_PHOTO_URLS = {
  "abid-nazir": "",
  "zeeshan-zulfiqar": "",
  "usama-khalid": "",
  "saira-maryum": "",
  "muhammad-shahbaz": "",
  "ammar-zaib": "",
  "talha-kaleem": "",
  "mubashir-naeem": "",
  "amna-ijaz": "",
  "arslan-ijaz": "",
};

await mkdir(outDir, { recursive: true });

let saved = 0;
for (const [slug, url] of Object.entries(TEAM_PHOTO_URLS)) {
  if (!url) {
    console.warn(`skip ${slug}: no URL`);
    continue;
  }
  const res = await fetch(url, {
    headers: {
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
      Accept: "image/avif,image/webp,image/*,*/*;q=0.8",
      Referer: "https://www.linkedin.com/",
    },
  });
  if (!res.ok || !res.body) {
    console.error(`fail ${slug}: HTTP ${res.status}`);
    continue;
  }
  const type = res.headers.get("content-type") || "";
  const ext = type.includes("webp") ? "webp" : type.includes("png") ? "png" : "jpg";
  const dest = join(outDir, `${slug}.${ext}`);
  await pipeline(res.body, createWriteStream(dest));
  console.log(`saved ${dest}`);
  saved += 1;
}

console.log(`Done. Saved ${saved} photo(s). Update content/team.ts image paths if extensions changed.`);
