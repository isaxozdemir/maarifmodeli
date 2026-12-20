import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { ALL_FAQS } from "@/data/faqs";
import { buildBreadcrumbSchema, buildFaqSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Türkiye Yüzyılı Maarif Modeli Sıkça Sorulan Sorular",
  description:
    "2026-2027 kademeli geçiş, LGS ve YKS etkisi, yeni ders kitapları, ölçme-değerlendirme ve değerler eğitimi hakkında 25+ doğrulanmış yanıt.",
  path: "/sss",
});

export default function SssPage() {
  const groups = Array.from(new Set(ALL_FAQS.map((f) => f.category)));

  return (
    <div className="pb-16">
      <JsonLd
        data={[
          buildBreadcrumbSchema([{ name: "SSS", path: "/sss" }]),
          buildFaqSchema(ALL_FAQS),
        ]}
      />
      <section className="border-b border-[#D6DEE1] bg-[#FCF8F4] py-10">
        <div className="mx-auto max-w-7xl px-4">
          <Breadcrumbs items={[{ name: "Sıkça Sorulan Sorular", path: "/sss" }]} />
          <span className="home-eyebrow">Merak Edilen Her Şey</span>
          <h1 className="font-display text-3xl font-bold text-[#102A49] md:text-4xl">
            Sıkça Sorulan Sorular ({ALL_FAQS.length})
          </h1>
          <p className="mt-3 max-w-3xl text-base text-[#555E6B]">
            Öğretmen, veli ve öğrencilerin en çok sorduğu sorulara resmî kaynaklarla
            doğrulanmış net yanıtlar.
          </p>
        </div>
      </section>

      <div className="mx-auto mt-10 max-w-5xl space-y-8 px-4">
        {groups.map((cat) => (
          <FaqAccordion
            key={cat}
            title={cat}
            items={ALL_FAQS.filter((f) => f.category === cat)}
          />
        ))}
      </div>
    </div>
  );
}
