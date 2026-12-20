import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { getArticlesByType } from "@/lib/content";
import { buildBreadcrumbSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { formatTrDate, getArticlePath } from "@/types/content";

export const metadata = buildMetadata({
  title: "Maarif Modeli Haberler ve Güncel Duyurular",
  description:
    "MEB Türkiye Yüzyılı Maarif Modeli geçiş duyuruları, yeni yayımlanan kılavuzlar ve öğretim programı güncellemeleri.",
  path: "/haberler",
});

export default function HaberlerPage() {
  const items = getArticlesByType("haber");

  return (
    <div className="pb-16">
      <JsonLd data={buildBreadcrumbSchema([{ name: "Haberler", path: "/haberler" }])} />
      <section className="border-b border-[#D6DEE1] bg-[#FCF8F4] py-10">
        <div className="mx-auto max-w-7xl px-4">
          <Breadcrumbs items={[{ name: "Haberler", path: "/haberler" }]} />
          <span className="home-eyebrow">Güncel Gelişmeler</span>
          <h1 className="font-display text-3xl font-bold text-[#102A49] md:text-4xl">
            Haberler ve Duyuru Özetleri
          </h1>
          <p className="mt-3 max-w-3xl text-base text-[#555E6B]">
            Resmî MEB ve TTKB duyurularından doğrulanmış özet haberler.
          </p>
        </div>
      </section>

      <section className="mx-auto mt-10 grid max-w-7xl grid-cols-1 gap-6 px-4 md:grid-cols-2">
        {items.map((item) => (
          <Link
            key={item.slug}
            href={getArticlePath(item)}
            className="group rounded-2xl border border-[#D6DEE1] bg-white p-6 transition-all hover:border-[#DD3209]/60 hover:shadow-md"
          >
            <span className="text-xs font-bold text-[#DD3209]">
              {formatTrDate(item.publishedAt)}
            </span>
            <h2 className="mt-2 font-display text-xl font-bold text-[#102A49] group-hover:text-[#DD3209]">
              {item.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#555E6B]">{item.summary}</p>
          </Link>
        ))}
      </section>
    </div>
  );
}
