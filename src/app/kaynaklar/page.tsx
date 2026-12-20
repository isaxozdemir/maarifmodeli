import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { ResourcesFilter } from "@/components/ResourcesFilter";
import { RESOURCES } from "@/data/resources";
import { buildBreadcrumbSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Resmî TYMM Kaynakları, Kılavuzlar ve Ders Kitapları",
  description:
    "Ortak Metin PDF, öğretim programları, ders kitapları, farklılaştırma etkinlik kitapları, program okuryazarlığı ve veli-öğrenci kılavuzları dizini.",
  path: "/kaynaklar",
});

export default function KaynaklarPage() {
  return (
    <div className="pb-16">
      <JsonLd data={buildBreadcrumbSchema([{ name: "Kaynaklar", path: "/kaynaklar" }])} />
      <section className="border-b border-[#D6DEE1] bg-[#FCF8F4] py-10">
        <div className="mx-auto max-w-7xl px-4">
          <Breadcrumbs items={[{ name: "Kaynaklar", path: "/kaynaklar" }]} />
          <span className="home-eyebrow">Doğrulanmış Resmî Dizin</span>
          <h1 className="font-display text-3xl font-bold text-[#102A49] md:text-4xl">
            TYMM Resmî Kaynaklar ve Kılavuzlar
          </h1>
          <p className="mt-3 max-w-3xl text-base text-[#555E6B]">
            Tüm bağlantılar doğrudan T.C. Millî Eğitim Bakanlığının resmî portallarına
            (tymm.meb.gov.tr, ttkb.meb.gov.tr, eba.gov.tr, ogmmateryal.eba.gov.tr) gider.
          </p>
        </div>
      </section>
      <section className="mx-auto mt-10 max-w-7xl px-4">
        <ResourcesFilter resources={RESOURCES} />
      </section>
    </div>
  );
}
