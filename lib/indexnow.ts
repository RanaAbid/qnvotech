import keyConfig from "@/lib/indexnow-key.json";

/** Public IndexNow key — served at /<key>.txt; not a secret. */
export const indexNowKey = keyConfig.key;
export const indexNowHost = keyConfig.host;

export function indexNowKeyLocation(): string {
  return `https://${indexNowHost}/${indexNowKey}.txt`;
}

const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";
const MAX_URLS_PER_POST = 10_000;

/**
 * Notify IndexNow (Bing/Yandex) that URLs changed.
 * Call from deploy tooling / npm scripts only — never on page views.
 */
export async function submitIndexNow(urlList: string[]): Promise<{
  status: number;
  body: string;
  submitted: number;
}> {
  const filtered = [
    ...new Set(
      urlList.filter((url) => {
        try {
          const parsed = new URL(url);
          return parsed.hostname === indexNowHost && parsed.protocol === "https:";
        } catch {
          return false;
        }
      }),
    ),
  ].slice(0, MAX_URLS_PER_POST);

  if (filtered.length === 0) {
    return { status: 0, body: "no eligible urls", submitted: 0 };
  }

  const payload = {
    host: indexNowHost,
    key: indexNowKey,
    keyLocation: indexNowKeyLocation(),
    urlList: filtered,
  };

  const res = await fetch(INDEXNOW_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(payload),
  });

  const body = await res.text();
  return { status: res.status, body, submitted: filtered.length };
}
