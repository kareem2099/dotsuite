import { SITE_URL } from "@/lib/seo";

export interface IndexNowResult {
  submitted: boolean;
  status?: number;
  count: number;
  reason?: string;
}

/**
 * Notifies IndexNow (Bing, Yandex, Seznam, Naver) immediately when URLs are created or updated.
 * Requires INDEXNOW_KEY in environment and matching verification file at /<INDEXNOW_KEY>.txt (or /api/indexnow/key).
 */
export async function submitToIndexNow(urls: string[]): Promise<IndexNowResult> {
  const key = process.env.INDEXNOW_KEY?.trim();
  if (!key) {
    return { submitted: false, count: 0, reason: "INDEXNOW_KEY not configured" };
  }

  const host = new URL(SITE_URL).host;
  const cleanUrls = Array.from(
    new Set(
      urls
        .map((u) => (u.startsWith("http") ? u : `${SITE_URL}${u.startsWith("/") ? u : `/${u}`}`))
        .filter((u) => {
          try {
            return new URL(u).host === host;
          } catch {
            return false;
          }
        })
    )
  ).slice(0, 10000);

  if (cleanUrls.length === 0) {
    return { submitted: false, count: 0, reason: "No valid URLs for host" };
  }

  try {
    const res = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({
        host,
        key,
        keyLocation: `${SITE_URL}/api/indexnow/key`,
        urlList: cleanUrls,
      }),
      signal: AbortSignal.timeout(5000),
    });

    return {
      submitted: res.ok || res.status === 202,
      status: res.status,
      count: cleanUrls.length,
    };
  } catch (err) {
    return {
      submitted: false,
      count: cleanUrls.length,
      reason: err instanceof Error ? err.message : "Network error",
    };
  }
}
