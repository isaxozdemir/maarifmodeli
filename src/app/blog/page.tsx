import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { getArticlesByType } from "@/lib/content";
import { buildBreadcrumbSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { formatTrDate, getArticlePath } from "@/types/content";

export const metadata = buildMetadata({
  title: "Maarif Modeli Günlük Blog",
  description:
    "Türkiye Yüzyılı Maarif Modeli uygulama örnekleri, farklılaştırma stratejileri, sınıf içi ölçme-değerlendirme ve geçiş analizleri.",
  path: "/blog",
});

export default function BlogIndexPage() {
  const items = getArticlesByType("blog");

  return (
    <div className="pb-16">
      <JsonLd data={buildBreadcrumbSchema([{ name: "Blog", path: "/blog" }])} />
      <section className="border-b border-[#D6DEE1] bg-[#FCF8F4] py-10">
        <div className="mx-auto max-w-7xl px-4">
          <Breadcrumbs items={[{ name: "Blog", path: "/blog" }]} />
          <span className="home-eyebrow">Güncel Analizler</span>
          <h1 className="font-display text-3xl font-bold text-[#102A49] md:text-4xl">
            TYMM Günlük Blog
          </h1>
          <p className="mt-3 max-w-3xl text-base text-[#555E6B]">
            12 temel başlıkta düzenli olarak güncellenen özgün sınıf içi uygulama ve müfredat
            analizleri.
          </p>
        </div>
      </section>

      <section className="mx-auto mt-10 grid max-w-7xl grid-cols-1 gap-6 px-4 md:grid-cols-2">
        {items.map((item) => (
          <Link
            key={item.slug}
            href={getArticlePath(item)}
            className="group flex flex-col justify-between rounded-2xl border border-[#D6DEE1] bg-white p-6 transition-all hover:border-[#DD3209]/60 hover:shadow-md"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-[#FCF8F4] px-3 py-0.5 text-xs font-bold text-[#AE191B]">
                  {item.category}
                </span>
                <span className="text-xs text-[#8A94A6]">{formatTrDate(item.publishedAt)}</span>
              </div>
              <h2 className="mt-3 font-display text-xl font-bold text-[#102A49] group-hover:text-[#DD3209]">
                {item.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#555E6B]">{item.summary}</p>
            </div>
            <p className="mt-4 text-xs font-semibold text-[#445890]">
              {item.readingMinutes} dk okuma
            </p>
          </Link>
        ))}
      </section>
    </div>
  );
}
