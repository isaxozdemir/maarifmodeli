import { PROGRAMS } from "../src/data/programs";
import { TOOLS } from "../src/data/tools";
import { getAllArticles } from "../src/lib/content";
import { SITE_URL, getArticlePath } from "../src/types/content";
import { notifySearchEngines } from "./lib-indexing";

async function main() {
  const args = process.argv.slice(2).filter((a) => !a.startsWith("--"));
  let urls = args.map((u) =>
    u.startsWith("http") ? u : `${SITE_URL}${u.startsWith("/") ? u : `/${u}`}`
  );

  if (urls.length === 0) {
    urls = [
      `${SITE_URL}/`,
      `${SITE_URL}/model`,
      `${SITE_URL}/model/erdem-deger-eylem`,
      `${SITE_URL}/model/beceriler`,
      `${SITE_URL}/programlar`,
      `${SITE_URL}/araclar`,
      `${SITE_URL}/kaynaklar`,
      `${SITE_URL}/sozluk`,
      `${SITE_URL}/sss`,
      `${SITE_URL}/rehberler`,
      `${SITE_URL}/blog`,
      `${SITE_URL}/haberler`,
      ...TOOLS.map((t) => `${SITE_URL}/araclar/${t.slug}`),
      ...PROGRAMS.map((p) => `${SITE_URL}/programlar/${p.slug}`),
      ...getAllArticles().map((a) => `${SITE_URL}${getArticlePath(a)}`),
    ];
  }

  const report = await notifySearchEngines(urls);
  console.log(JSON.stringify({ ok: true, count: urls.length, report }, null, 2));
}

main().catch((err) => {
  console.error("indexnow başarısız:", err);
  process.exit(1);
});
