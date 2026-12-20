import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Calendar,
  CheckCircle2,
  ClipboardList,
  ExternalLink,
  GitCompare,
  LayoutGrid,
  Table2,
} from "lucide-react";
import { HeroShowcase } from "@/components/HeroShowcase";
import { OverviewRail } from "@/components/OverviewRail";
import { ProgramsGrid } from "@/components/ProgramsGrid";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { PROGRAMS } from "@/data/programs";
import { TOOLS } from "@/data/tools";
import { LITERACIES_9, UMBRELLA_VALUES, VALUES_20 } from "@/data/framework";
import { ALL_FAQS } from "@/data/faqs";
import { getArticlesByType } from "@/lib/content";
import { buildFaqSchema } from "@/lib/schema";
import { formatTrDate, getArticlePath, type ToolMeta } from "@/types/content";

function ToolIcon({ icon }: { icon: ToolMeta["icon"] }) {
  const cls = "h-5 w-5 text-white";
  switch (icon) {
    case "calendar":
      return <Calendar className={cls} aria-hidden="true" />;
    case "clipboard":
      return <ClipboardList className={cls} aria-hidden="true" />;
    case "table":
      return <Table2 className={cls} aria-hidden="true" />;
    case "grid":
      return <LayoutGrid className={cls} aria-hidden="true" />;
    case "compare":
      return <GitCompare className={cls} aria-hidden="true" />;
    case "chart":
      return <BarChart3 className={cls} aria-hidden="true" />;
  }
}

export default function HomePage() {
  const guides = getArticlesByType("rehber").slice(0, 3);
  const blogs = getArticlesByType("blog").slice(0, 4);
  const news = getArticlesByType("haber").slice(0, 2);
  const homeFaqs = ALL_FAQS.slice(0, 6);

  return (
    <>
      <JsonLd data={buildFaqSchema(homeFaqs)} />

      {/* 1. Hero Showcase (tymm.meb.gov.tr 6-tab structure) */}
      <HeroShowcase />

      {/* 2. Quick 2026-2027 Status Strip */}
      <section className="border-b border-[#D6DEE1] bg-[#102A49] text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-white/15 px-4 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          {[
            {
              label: "2026-2027 Aktif Sınıflar",
              value: "OO, 1-3, 5-7, Haz., 9-11",
              sub: "3. Aşama yürürlükte",
            },
            {
              label: "Tam Geçiş Tarihi",
              value: "2027-2028",
              sub: "4, 8 ve 12. sınıflar dahil olur",
            },
            {
              label: "Çerçeve Bileşenleri",
              value: "20 Değer · 9 Okuryazarlık",
              sub: "3 çatı değer ve SDB1-SDB3",
            },
            {
              label: "İnteraktif Araçlar",
              value: "6 Ücretsiz Araç",
              sub: "Ders planı, rubrik ve sorgulama",
            },
          ].map((stat) => (
            <div key={stat.label} className="px-4 py-5 first:pl-0 last:pr-0 sm:px-5">
              <p className="text-[11px] font-semibold tracking-wider text-white/70 uppercase">
                {stat.label}
              </p>
              <p className="mt-1 font-display text-lg font-bold text-white">{stat.value}</p>
              <p className="mt-0.5 text-xs text-[#F18826]">{stat.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. 5-Step Overview Rail */}
      <OverviewRail />

      {/* 4. Koklerden Gelecege CTA Banner */}
      <section className="mx-auto max-w-7xl px-4 py-4">
        <div className="koklerden-band flex flex-col items-start justify-between gap-6 rounded-2xl p-7 text-white shadow-lg md:flex-row md:items-center md:p-10">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.14em] text-[#F18826] uppercase">
              2024-2028 Kademeli Geçiş
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold md:text-3xl">
              &ldquo;Köklerden Geleceğe&rdquo; Sınıf Bazlı Yol Haritası
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-white/90 md:text-[15px]">
              Öğrencinizin 2026-2027 eğitim yılında hangi müfredat kapsamında olduğunu,
              2027-2028 tam geçişini ve LGS/YKS etkisini saniyeler içinde sorgulayın.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/araclar/gecis-takvimi-sorgulama"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-bold text-[#AE191B] transition-colors hover:bg-[#FCF8F4]"
            >
              Takvimi Sorgula
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/model"
              className="inline-flex items-center gap-2 rounded-lg border border-white/40 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/20"
            >
              Modeli İncele
            </Link>
          </div>
        </div>
      </section>

      {/* 5. 6 Interactive Tools */}
      <section className="bg-[#F6F8FC] py-14 md:py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="home-eyebrow">Uygulama Merkezi</span>
              <h2 className="home-title">İnteraktif Araçlar</h2>
            </div>
            <Link
              href="/araclar"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#AE191B] hover:text-[#DD3209]"
            >
              Tüm Araçlar
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {TOOLS.map((tool) => (
              <Link
                key={tool.slug}
                href={`/araclar/${tool.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-[#D6DEE1] bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-[#DD3209]/60 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="flex h-11 w-11 items-center justify-center rounded-xl"
                      style={{ backgroundColor: tool.accentColor }}
                    >
                      <ToolIcon icon={tool.icon} />
                    </span>
                    <span className="rounded-full bg-[#FCF8F4] px-2.5 py-0.5 text-[11px] font-semibold text-[#555E6B]">
                      {tool.audience}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-[#102A49] group-hover:text-[#DD3209]">
                    {tool.shortTitle}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#555E6B]">
                    {tool.description}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#DD3209]">
                  Aracı Aç
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Filterable Programs Grid (tymm.meb.gov.tr Derslere Göz Atın) */}
      <section className="bg-gradient-to-b from-[#FCF8F4] via-white to-white py-14 md:py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="home-eyebrow">Öğretim Programları</span>
              <h2 className="home-title">Derslere Göz Atın</h2>
            </div>
            <Link
              href="/programlar"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#AE191B] hover:text-[#DD3209]"
            >
              Tüm Programlar ({PROGRAMS.length})
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <ProgramsGrid programs={PROGRAMS} />
        </div>
      </section>

      {/* 7. Values & Literacies Quick Band */}
      <section className="border-y border-[#D6DEE1] bg-[#FCF8F4] py-14">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 lg:grid-cols-2">
          <div className="rounded-2xl border border-[#D6DEE1] bg-white p-6 md:p-7">
            <span className="home-eyebrow">Erdem-Değer-Eylem</span>
            <h2 className="font-display text-2xl font-bold text-[#102A49]">
              3 Çatı Değer ve {VALUES_20.length} Temel Değer
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {UMBRELLA_VALUES.map((uv) => (
                <span
                  key={uv}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#DD3209] px-3.5 py-1 text-xs font-bold text-white"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  {uv}
                </span>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {VALUES_20.filter((v) => !v.isUmbrella).map((v) => (
                <span
                  key={v.code}
                  className="rounded-md border border-[#D6DEE1] bg-[#F6F8FC] px-2.5 py-1 text-xs font-medium text-[#273444]"
                >
                  <span className="font-mono text-[10px] font-bold text-[#AE191B]">{v.code}</span>{" "}
                  {v.name}
                </span>
              ))}
            </div>
            <Link
              href="/model/erdem-deger-eylem"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#AE191B] hover:text-[#DD3209]"
            >
              Tüm Değer Göstergelerini Gör
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="rounded-2xl border border-[#D6DEE1] bg-white p-6 md:p-7">
            <span className="home-eyebrow">Programlar Arası Bileşen</span>
            <h2 className="font-display text-2xl font-bold text-[#102A49]">
              {LITERACIES_9.length} Okuryazarlık Becerisi
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
              {LITERACIES_9.map((lit) => (
                <div
                  key={lit.code}
                  className="rounded-xl border border-[#D6DEE1] bg-[#F6F8FC] px-3 py-2.5"
                >
                  <span className="block font-mono text-[11px] font-bold text-[#DD3209]">
                    {lit.code}
                  </span>
                  <span className="block text-xs font-bold text-[#102A49]">
                    {lit.shortName}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap gap-4">
              <Link
                href="/model/beceriler"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#AE191B] hover:text-[#DD3209]"
              >
                Beceriler Çerçevesi
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/araclar/okuryazarlik-oz-degerlendirme"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#445890] hover:text-[#DD3209]"
              >
                Öz Değerlendirme Testi
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Latest Guides, Blog & News */}
      <section className="mx-auto max-w-7xl px-4 py-14 md:py-16">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="home-eyebrow">Kapsamlı İçerik</span>
            <h2 className="home-title">Temel Rehberler</h2>
          </div>
          <Link
            href="/rehberler"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#AE191B] hover:text-[#DD3209]"
          >
            Tüm Rehberler
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {guides.map((g) => (
            <Link
              key={g.slug}
              href={getArticlePath(g)}
              className="group flex flex-col justify-between rounded-2xl border border-[#D6DEE1] bg-white p-6 transition-all hover:border-[#DD3209]/60 hover:shadow-md"
            >
              <div>
                <span className="inline-block rounded-full bg-[#FCF8F4] px-3 py-0.5 text-[11px] font-bold text-[#AE191B]">
                  {g.category}
                </span>
                <h3 className="mt-3 font-display text-lg font-bold text-[#102A49] group-hover:text-[#DD3209]">
                  {g.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#555E6B]">{g.summary}</p>
              </div>
              <span className="mt-4 text-xs font-semibold text-[#445890]">
                {g.readingMinutes} dk okuma · {formatTrDate(g.publishedAt)}
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="mb-5 flex items-end justify-between gap-4">
              <div>
                <span className="home-eyebrow">Günlük Yayın</span>
                <h2 className="font-display text-2xl font-bold text-[#102A49]">
                  Son Blog Yazıları
                </h2>
              </div>
              <Link
                href="/blog"
                className="text-sm font-semibold text-[#AE191B] hover:text-[#DD3209]"
              >
                Tümü
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {blogs.map((b) => (
                <Link
                  key={b.slug}
                  href={getArticlePath(b)}
                  className="group rounded-2xl border border-[#D6DEE1] bg-[#F6F8FC]/60 p-5 transition-colors hover:border-[#DD3209]/60 hover:bg-white"
                >
                  <p className="text-[11px] font-bold text-[#DD3209]">{b.category}</p>
                  <h3 className="mt-1.5 font-display text-base font-bold text-[#102A49] group-hover:text-[#DD3209]">
                    {b.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#555E6B]">
                    {b.summary}
                  </p>
                  <p className="mt-3 text-[11px] font-medium text-[#8A94A6]">
                    {formatTrDate(b.publishedAt)}
                  </p>
                </Link>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="mb-5 flex items-end justify-between gap-4">
              <div>
                <span className="home-eyebrow">Duyuru</span>
                <h2 className="font-display text-2xl font-bold text-[#102A49]">Haberler</h2>
              </div>
              <Link
                href="/haberler"
                className="text-sm font-semibold text-[#AE191B] hover:text-[#DD3209]"
              >
                Tümü
              </Link>
            </div>
            <div className="space-y-4">
              {news.map((n) => (
                <Link
                  key={n.slug}
                  href={getArticlePath(n)}
                  className="block rounded-2xl border border-[#D6DEE1] bg-white p-5 transition-colors hover:border-[#DD3209]/60"
                >
                  <p className="text-[11px] font-bold text-[#102A49]">
                    {formatTrDate(n.publishedAt)}
                  </p>
                  <h3 className="mt-1 font-display text-base font-bold text-[#102A49] hover:text-[#DD3209]">
                    {n.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#555E6B]">{n.summary}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 9. FAQ Preview + Official Sources */}
      <section className="mx-auto max-w-7xl space-y-10 px-4">
        <FaqAccordion items={homeFaqs} title="Sıkça Sorulan Sorular" />

        <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#D6DEE1] bg-white p-6 md:flex-row md:items-center">
          <div>
            <p className="text-xs font-bold tracking-wider text-[#DD3209] uppercase">
              Doğrulanan Resmî Portallar
            </p>
            <p className="mt-1 text-sm text-[#555E6B]">
              Tüm resmî dokümanlara doğrudan MEB kanallarından erişebilirsiniz.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              { label: "tymm.meb.gov.tr", href: "https://tymm.meb.gov.tr" },
              { label: "Ortak Metin PDF", href: "https://tymm.meb.gov.tr/upload/brosur/ortak_metin.pdf" },
              { label: "EBA", href: "https://www.eba.gov.tr" },
              { label: "OGM Materyal", href: "https://ogmmateryal.eba.gov.tr" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg border border-[#D6DEE1] bg-[#F6F8FC] px-3 py-2 text-xs font-bold text-[#102A49] transition-colors hover:border-[#DD3209] hover:text-[#DD3209]"
              >
                {item.label}
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
