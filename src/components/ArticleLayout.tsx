import Link from "next/link";
import { Calendar, Clock, ExternalLink, FileCheck2, ListOrdered, UserCheck } from "lucide-react";
import {
  formatTrDate,
  getArticlePath,
  type Article,
  type ArticleMeta,
  type ToolMeta,
} from "@/types/content";
import { Breadcrumbs } from "./Breadcrumbs";
import { FaqAccordion } from "./FaqAccordion";

export function ArticleLayout({
  article,
  relatedArticles,
  relatedTools,
}: {
  article: Article;
  relatedArticles: ArticleMeta[];
  relatedTools: ToolMeta[];
}) {
  const sectionMeta =
    article.type === "rehber"
      ? { label: "Rehberler", path: "/rehberler" }
      : article.type === "haber"
        ? { label: "Haberler", path: "/haberler" }
        : { label: "Blog", path: "/blog" };

  return (
    <article className="pb-16">
      <div className="border-b border-[#D6DEE1] bg-[#FCF8F4] py-8 md:py-10">
        <div className="mx-auto max-w-7xl px-4">
          <Breadcrumbs
            items={[
              { name: sectionMeta.label, path: sectionMeta.path },
              { name: article.title, path: getArticlePath(article) },
            ]}
          />

          <div className="max-w-4xl">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#DD3209] px-3 py-0.5 text-xs font-bold text-white">
                {article.category}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-[#D6DEE1] bg-white px-2.5 py-0.5 text-xs font-medium text-[#555E6B]">
                <Calendar className="h-3 w-3" aria-hidden="true" />
                {formatTrDate(article.publishedAt)}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-[#D6DEE1] bg-white px-2.5 py-0.5 text-xs font-medium text-[#555E6B]">
                <Clock className="h-3 w-3" aria-hidden="true" />
                {article.readingMinutes} dk okuma
              </span>
            </div>

            <h1 className="font-display text-3xl leading-tight font-bold text-[#102A49] md:text-4xl">
              {article.title}
            </h1>

            {/* Direct Answer GEO Box */}
            <div className="mt-5 rounded-xl border border-[#DD3209]/25 bg-white p-5 shadow-xs">
              <p className="text-[11px] font-bold tracking-wider text-[#DD3209] uppercase">
                Kısa Yanıt
              </p>
              <p className="mt-1.5 text-[15px] leading-relaxed text-[#273444]">
                {article.summary}
              </p>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-[#555E6B]">
              <span className="inline-flex items-center gap-1.5 font-medium text-[#102A49]">
                <UserCheck className="h-3.5 w-3.5 text-[#DD3209]" aria-hidden="true" />
                {article.authorName}
              </span>
              <span>Kaynak: {article.sourceRef}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-10 grid max-w-7xl grid-cols-1 gap-10 px-4 lg:grid-cols-12">
        {/* Main article body */}
        <div className="lg:col-span-8">
          {/* Key Facts Grid */}
          {article.keyFacts.length > 0 && (
            <section className="mb-8 rounded-2xl border border-[#D6DEE1] bg-[#F6F8FC] p-5">
              <div className="mb-3 flex items-center gap-2 text-xs font-bold tracking-wider text-[#102A49] uppercase">
                <FileCheck2 className="h-4 w-4 text-[#DD3209]" aria-hidden="true" />
                Özet Veriler
              </div>
              <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {article.keyFacts.map((fact) => (
                  <div
                    key={fact.label}
                    className="rounded-xl border border-[#D6DEE1] bg-white px-4 py-3"
                  >
                    <dt className="text-xs font-medium text-[#555E6B]">{fact.label}</dt>
                    <dd className="mt-0.5 text-sm font-bold text-[#102A49]">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          {/* Markdown Body */}
          <div
            className="article-prose"
            dangerouslySetInnerHTML={{ __html: article.html }}
          />

          {/* HowTo Steps */}
          {article.howToSteps.length > 0 && (
            <section className="mt-10 rounded-2xl border border-[#D6DEE1] bg-[#FCF8F4] p-6">
              <div className="mb-4 flex items-center gap-2">
                <ListOrdered className="h-5 w-5 text-[#DD3209]" aria-hidden="true" />
                <h2 className="font-display text-xl font-bold text-[#102A49]">
                  Adım Adım Uygulama
                </h2>
              </div>
              <ol className="space-y-3">
                {article.howToSteps.map((step, i) => (
                  <li
                    key={step.name}
                    className="flex gap-3 rounded-xl border border-[#D6DEE1] bg-white p-4"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#DD3209] font-mono text-xs font-bold text-white">
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-[#102A49]">{step.name}</h3>
                      <p className="mt-1 text-sm text-[#555E6B]">{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {/* Official Links */}
          {article.officialLinks.length > 0 && (
            <section className="mt-10 rounded-2xl border border-[#D6DEE1] bg-white p-6">
              <h2 className="font-display text-lg font-bold text-[#102A49]">
                Doğrulanan Resmî Kaynaklar
              </h2>
              <ul className="mt-3 space-y-2">
                {article.officialLinks.map((link) => (
                  <li key={link.url}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#445890] hover:text-[#DD3209]"
                    >
                      {link.label}
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* FAQs */}
          {article.faqs.length > 0 && (
            <div className="mt-10">
              <FaqAccordion items={article.faqs} />
            </div>
          )}

          {/* Tags */}
          {article.tags.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-2">
              {article.tags.map((tag) => (
                <Link
                  key={tag}
                  href={`/arama?q=${encodeURIComponent(tag)}`}
                  className="rounded-full border border-[#D6DEE1] bg-[#F6F8FC] px-3 py-1 text-xs font-medium text-[#445890] hover:border-[#DD3209] hover:text-[#DD3209]"
                >
                  #{tag}
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Sidebar */}
        <aside className="space-y-6 lg:col-span-4">
          {article.toc.length > 0 && (
            <div className="sticky top-6 space-y-6">
              <div className="rounded-2xl border border-[#D6DEE1] bg-[#F6F8FC] p-5">
                <p className="text-xs font-bold tracking-wider text-[#102A49] uppercase">
                  İçindekiler
                </p>
                <ul className="mt-3 space-y-1.5 text-sm">
                  {article.toc.map((item) => (
                    <li key={item.id} className={item.level === 3 ? "pl-3" : ""}>
                      <a
                        href={`#${item.id}`}
                        className="block py-0.5 text-[#445890] transition-colors hover:text-[#DD3209]"
                      >
                        {item.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {relatedTools.length > 0 && (
                <div className="rounded-2xl border border-[#D6DEE1] bg-[#FCF8F4] p-5">
                  <p className="text-xs font-bold tracking-wider text-[#DD3209] uppercase">
                    İlgili Araçlar
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {relatedTools.map((tool) => (
                      <li key={tool.slug}>
                        <Link
                          href={`/araclar/${tool.slug}`}
                          className="block rounded-xl border border-[#D6DEE1] bg-white p-3.5 transition-colors hover:border-[#DD3209]"
                        >
                          <span className="block text-sm font-bold text-[#102A49]">
                            {tool.shortTitle}
                          </span>
                          <span className="mt-0.5 block text-xs text-[#555E6B]">
                            {tool.audience}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {relatedArticles.length > 0 && (
                <div className="rounded-2xl border border-[#D6DEE1] bg-white p-5">
                  <p className="text-xs font-bold tracking-wider text-[#102A49] uppercase">
                    İlgili İçerikler
                  </p>
                  <ul className="mt-3 divide-y divide-[#F0EFEB]">
                    {relatedArticles.map((rel) => (
                      <li key={`${rel.type}-${rel.slug}`} className="py-2.5 first:pt-0 last:pb-0">
                        <Link
                          href={getArticlePath(rel)}
                          className="block text-sm font-semibold text-[#102A49] transition-colors hover:text-[#DD3209]"
                        >
                          {rel.title}
                        </Link>
                        <span className="mt-0.5 block text-xs text-[#555E6B]">
                          {rel.category} · {formatTrDate(rel.publishedAt)}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </aside>
      </div>
    </article>
  );
}
