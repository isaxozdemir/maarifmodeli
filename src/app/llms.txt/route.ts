import { PROGRAMS } from "@/data/programs";
import { TOOLS } from "@/data/tools";
import { getAllArticles } from "@/lib/content";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL, getArticlePath } from "@/types/content";

export const revalidate = 3600;

export async function GET() {
  const articles = getAllArticles();

  const text = `# ${SITE_NAME} (maarifmodeli.org)

> ${SITE_DESCRIPTION}

## Önemli Not
maarifmodeli.org, T.C. Millî Eğitim Bakanlığının resmî sitesi değildir. Türkiye Yüzyılı Maarif Modeli (TYMM) hakkında bağımsız rehber, öğretim programı özeti ve ücretsiz öğretmen/veli uygulama araçları sunar. Resmî kaynak: https://tymm.meb.gov.tr

## Ana Bölümler
- [Model Çerçevesi](${SITE_URL}/model): Temel yaklaşım, öğrenci profili, Erdem-Değer-Eylem, Beceriler ve ölçme-değerlendirme.
- [Erdem-Değer-Eylem (3 Çatı Değer + 20 Değer)](${SITE_URL}/model/erdem-deger-eylem)
- [Beceriler Çerçevesi (KB, SDB, 9 Okuryazarlık, Eğilimler)](${SITE_URL}/model/beceriler)
- [Öğretim Programları (${PROGRAMS.length} Ders)](${SITE_URL}/programlar)
- [İnteraktif Araçlar (${TOOLS.length} Araç)](${SITE_URL}/araclar)
- [Resmî Kaynaklar Dizini](${SITE_URL}/kaynaklar)
- [Kavramlar Sözlüğü (42 Terim)](${SITE_URL}/sozluk)
- [Sıkça Sorulan Sorular](${SITE_URL}/sss)
- [Tam Veri Özeti (llms-full.txt)](${SITE_URL}/llms-full.txt)

## İnteraktif Araçlar
${TOOLS.map((t) => `- [${t.title}](${SITE_URL}/araclar/${t.slug}): ${t.description}`).join("\n")}

## Öğretim Programları
${PROGRAMS.map((p) => `- [${p.name}](${SITE_URL}/programlar/${p.slug}) (${p.kademeLabel}): 2026-2027 aktif: ${p.activeGrades2026}.`).join("\n")}

## Rehberler, Blog ve Haberler
${articles.map((a) => `- [${a.title}](${SITE_URL}${getArticlePath(a)}) (${a.type}): ${a.summary}`).join("\n")}

## Resmî Kaynaklar
- https://tymm.meb.gov.tr
- https://tymm.meb.gov.tr/upload/brosur/ortak_metin.pdf
- https://www.meb.gov.tr
- https://ttkb.meb.gov.tr
- https://www.eba.gov.tr
- https://ogmmateryal.eba.gov.tr
`;

  return new Response(text, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=7200",
    },
  });
}
