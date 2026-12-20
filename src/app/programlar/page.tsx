import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { ProgramsGrid } from "@/components/ProgramsGrid";
import { PROGRAMS } from "@/data/programs";
import { buildBreadcrumbSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Öğretim Programları: 18 Ders İçin TYMM Rehberi",
  description:
    "Okul öncesi, ilkokul, ortaokul ve lise düzeyinde 18 temel öğretim programının alan becerileri, temaları, örnek öğrenme çıktısı ve karşılaştırması.",
  path: "/programlar",
});

export default function ProgramlarPage() {
  return (
    <div className="pb-16">
      <JsonLd
        data={buildBreadcrumbSchema([{ name: "Öğretim Programları", path: "/programlar" }])}
      />
      <section className="border-b border-[#D6DEE1] bg-[#FCF8F4] py-10">
        <div className="mx-auto max-w-7xl px-4">
          <Breadcrumbs items={[{ name: "Öğretim Programları", path: "/programlar" }]} />
          <span className="home-eyebrow">Ders Bazlı Müfredat Özeti</span>
          <h1 className="font-display text-3xl font-bold text-[#102A49] md:text-4xl">
            Türkiye Yüzyılı Maarif Modeli Öğretim Programları
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#555E6B]">
            2026-2027 eğitim öğretim yılında aktif uygulanan sınıf düzeyleri, alan becerileri,
            örnek öğrenme çıktıları ve önceki müfredatla karşılaştırma tabloları.
          </p>
        </div>
      </section>

      <section className="mx-auto mt-10 max-w-7xl px-4">
        <ProgramsGrid programs={PROGRAMS} />
      </section>
    </div>
  );
}
