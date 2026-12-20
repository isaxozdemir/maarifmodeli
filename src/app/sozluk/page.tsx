import { Breadcrumbs } from "@/components/Breadcrumbs";
import { GlossaryFilter } from "@/components/GlossaryFilter";
import { JsonLd } from "@/components/JsonLd";
import { GLOSSARY_TERMS } from "@/data/glossary";
import { buildBreadcrumbSchema, buildGlossarySchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Türkiye Yüzyılı Maarif Modeli Kavramlar Sözlüğü (42 Terim)",
  description:
    "Öğrenme çıktısı, süreç bileşenleri, köprü kurma, farklılaştırma, çatı değerler, KB, SDB, rubrik ve diğer temel TYMM kavramlarının açıklamalı sözlüğü.",
  path: "/sozluk",
});

export default function SozlukPage() {
  return (
    <div className="pb-16">
      <JsonLd
        data={[
          buildBreadcrumbSchema([{ name: "Kavramlar Sözlüğü", path: "/sozluk" }]),
          buildGlossarySchema(GLOSSARY_TERMS),
        ]}
      />
      <section className="border-b border-[#D6DEE1] bg-[#FCF8F4] py-10">
        <div className="mx-auto max-w-7xl px-4">
          <Breadcrumbs items={[{ name: "Kavramlar Sözlüğü", path: "/sozluk" }]} />
          <span className="home-eyebrow">Terminoloji Rehberi</span>
          <h1 className="font-display text-3xl font-bold text-[#102A49] md:text-4xl">
            TYMM Kavramlar Sözlüğü ({GLOSSARY_TERMS.length} Terim)
          </h1>
          <p className="mt-3 max-w-3xl text-base text-[#555E6B]">
            Yeni öğretim programlarında geçen temel terim ve kodların anlaşılır tanımları,
            sınıf içi örnekleri ve ilgili bölüm bağlantıları.
          </p>
        </div>
      </section>
      <section className="mx-auto mt-10 max-w-7xl px-4">
        <GlossaryFilter terms={GLOSSARY_TERMS} />
      </section>
    </div>
  );
}
