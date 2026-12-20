import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const SITE_ORIGIN = "https://maarifmodeli.org";
const GSC_SITE_URL = "sc-domain:maarifmodeli.org";

function resolveIndexNowKey(): string | null {
  if (process.env.INDEXNOW_KEY) return process.env.INDEXNOW_KEY;
  try {
    const publicDir = path.join(process.cwd(), "public");
    const match = fs.readdirSync(publicDir).find((f) => /^[a-f0-9]{32}\.txt$/.test(f));
    if (match) return match.replace(/\.txt$/, "");
  } catch {
    // ignore
  }
  return null;
}

async function getGoogleAccessToken(scopes: string[]): Promise<string | null> {
  const keyPath =
    process.env.GSC_SA_KEY_PATH || path.join(os.homedir(), "Code/HK/gcp-key.json");
  if (!fs.existsSync(keyPath)) return null;

  const sa = JSON.parse(fs.readFileSync(keyPath, "utf8")) as {
    client_email?: string;
    private_key?: string;
  };
  if (!sa.client_email || !sa.private_key) return null;

  const now = Math.floor(Date.now() / 1000);
  const enc = (obj: unknown) => Buffer.from(JSON.stringify(obj)).toString("base64url");
  const unsigned = `${enc({ alg: "RS256", typ: "JWT" })}.${enc({
    iss: sa.client_email,
    scope: scopes.join(" "),
    aud: "https://oauth2.googleapis.com/token",
    iat: now,
    exp: now + 3600,
  })}`;
  const sig = crypto
    .createSign("RSA-SHA256")
    .update(unsigned)
    .sign(sa.private_key.replace(/\\n/g, "\n"), "base64url");

  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: `grant_type=urn:ietf:params:oauth:grant-type:jwt-bearer&assertion=${unsigned}.${sig}`,
  });

  if (!res.ok) return null;
  const json = (await res.json()) as { access_token?: string };
  return json.access_token ?? null;
}

export async function notifySearchEngines(urls: string[]) {
  const uniqueUrls = Array.from(new Set(urls.filter(Boolean)));
  const report: {
    indexNow: { ok: boolean; status: number; count: number; error?: string };
    gscSitemaps: Array<{ sitemap: string; ok: boolean; status: number }>;
    googleIndexingApi: Array<{ url: string; ok: boolean; status: number }>;
  } = {
    indexNow: { ok: false, status: 0, count: uniqueUrls.length },
    gscSitemaps: [],
    googleIndexingApi: [],
  };

  // 1. IndexNow
  const key = resolveIndexNowKey();
  if (key && uniqueUrls.length > 0) {
    try {
      const r = await fetch("https://api.indexnow.org/indexnow", {
        method: "POST",
        headers: { "Content-Type": "application/json; charset=utf-8" },
        body: JSON.stringify({
          host: "maarifmodeli.org",
          key,
          keyLocation: `${SITE_ORIGIN}/${key}.txt`,
          urlList: uniqueUrls,
        }),
      });
      report.indexNow = {
        ok: r.status === 200 || r.status === 202,
        status: r.status,
        count: uniqueUrls.length,
        ...(r.ok || r.status === 202 ? {} : { error: (await r.text()).slice(0, 200) }),
      };
    } catch (err) {
      report.indexNow = {
        ok: false,
        status: 0,
        count: uniqueUrls.length,
        error: err instanceof Error ? err.message : String(err),
      };
    }
  }

  // 2. Google Search Console + Indexing API (best-effort when SA has Owner role)
  try {
    const token = await getGoogleAccessToken([
      "https://www.googleapis.com/auth/webmasters",
      "https://www.googleapis.com/auth/indexing",
    ]);
    if (token) {
      const headers = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      };
      for (const sm of [`${SITE_ORIGIN}/sitemap.xml`, `${SITE_ORIGIN}/news-sitemap.xml`]) {
        const r = await fetch(
          `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(GSC_SITE_URL)}/sitemaps/${encodeURIComponent(sm)}`,
          { method: "PUT", headers }
        );
        report.gscSitemaps.push({ sitemap: sm, ok: r.ok, status: r.status });
      }
      for (const url of uniqueUrls.slice(0, 10)) {
        const r = await fetch("https://indexing.googleapis.com/v3/urlNotifications:publish", {
          method: "POST",
          headers,
          body: JSON.stringify({ url, type: "URL_UPDATED" }),
        });
        report.googleIndexingApi.push({ url, ok: r.ok, status: r.status });
      }
    }
  } catch {
    // non-fatal
  }

  return report;
}
