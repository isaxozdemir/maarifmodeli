import { notFound } from "next/navigation";
import { ArticleLayout } from "@/components/ArticleLayout";
import { JsonLd } from "@/components/JsonLd";
import { getToolBySlug } from "@/data/tools";
import { getArticleBySlug, getArticlesByType, getRelatedArticles } from "@/lib/content";
import {
  buildArticleSchema,
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildHowToSchema,
} from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { getArticlePath, type ToolMeta } from "@/types/content";

export function generateStaticParams() {
  return getArticlesByType("rehber").map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug("rehber", slug);
  if (!article) return {};
  return buildMetadata({
    title: article.title,
    description: article.summary,
    path: getArticlePath(article),
    type: "article",
    publishedTime: article.publishedAt,
    modifiedTime: article.updatedAt,
    tags: article.tags,
  });
}

export default async function RehberDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug("rehber", slug);
  if (!article) notFound();

  const relatedTools = article.relatedTools
    .map((s) => getToolBySlug(s))
    .filter((t): t is ToolMeta => Boolean(t));

  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Rehberler", path: "/rehberler" },
            { name: article.title, path: getArticlePath(article) },
          ]),
          buildArticleSchema(article),
          buildFaqSchema(article.faqs),
          buildHowToSchema(article),
        ]}
      />
      <ArticleLayout
        article={article}
        relatedArticles={getRelatedArticles(article, 4)}
        relatedTools={relatedTools}
      />
    </>
  );
}
