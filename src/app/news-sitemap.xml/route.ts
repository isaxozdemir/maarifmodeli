import { getArticlesByType } from "@/lib/content";
import { SITE_NAME, SITE_URL, getArticlePath } from "@/types/content";

export const revalidate = 3600;

function esc(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function GET() {
  const recent = [
    ...getArticlesByType("haber"),
    ...getArticlesByType("blog"),
  ].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)).slice(0, 30);

  const items = recent
    .map((a) => {
      const pubDate = a.publishedAt.includes("T") ? a.publishedAt : `${a.publishedAt}T09:00:00+03:00`;
      return `  <url>
    <loc>${SITE_URL}${getArticlePath(a)}</loc>
    <news:news>
      <news:publication>
        <news:name>${esc(SITE_NAME)}</news:name>
        <news:language>tr</news:language>
      </news:publication>
      <news:publication_date>${pubDate}</news:publication_date>
      <news:title>${esc(a.title)}</news:title>
    </news:news>
  </url>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">
${items}
</urlset>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=7200",
    },
  });
}
