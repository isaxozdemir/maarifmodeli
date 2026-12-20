import {
  AUTHOR_DEFAULT,
  SITE_DESCRIPTION,
  SITE_EMAIL,
  SITE_NAME,
  SITE_URL,
  getArticlePath,
  type Article,
  type FaqItem,
  type GlossaryTerm,
  type ProgramItem,
  type ToolMeta,
} from "@/types/content";
import { absoluteUrl, ogImagePath } from "./seo";

export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "EducationalOrganization"],
    "@id": ORG_ID,
    name: SITE_NAME,
    alternateName: ["maarifmodeli.org", "Türkiye Yüzyılı Maarif Modeli Portalı"],
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: absoluteUrl("/icon.svg"),
      width: 512,
      height: 512,
    },
    description: SITE_DESCRIPTION,
    email: SITE_EMAIL,
    areaServed: { "@type": "Country", name: "Türkiye" },
    knowsLanguage: "tr-TR",
    publishingPrinciples: absoluteUrl("/editoryal-ilke"),
    knowsAbout: [
      "Türkiye Yüzyılı Maarif Modeli",
      "TYMM",
      "MEB Yeni Müfredat",
      "Erdem-Değer-Eylem Çerçevesi",
      "Beceriler Çerçevesi",
      "Sosyal-Duygusal Öğrenme Becerileri",
      "Okuryazarlık Becerileri",
      "Öğrenme Çıktısı",
      "Farklılaştırma",
      "Süreç Odaklı Ölçme ve Değerlendirme",
    ],
  };
}

export function buildWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: SITE_NAME,
    alternateName: ["maarifmodeli.org", "TYMM Rehber Merkezi"],
    url: SITE_URL,
    inLanguage: "tr-TR",
    publisher: { "@id": ORG_ID },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_URL}/arama?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function buildBreadcrumbSchema(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function buildArticleSchema(article: Article) {
  const path = getArticlePath(article);
  const url = absoluteUrl(path);
  const schemaType =
    article.type === "blog"
      ? "BlogPosting"
      : article.type === "haber"
        ? "NewsArticle"
        : "Article";

  return {
    "@context": "https://schema.org",
    "@type": schemaType,
    "@id": `${url}#article`,
    headline: article.title,
    description: article.summary,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    inLanguage: "tr-TR",
    articleSection: article.category,
    keywords: article.tags.join(", "),
    wordCount: article.wordCount,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    image: [absoluteUrl(ogImagePath(article.title, article.category))],
    author: {
      "@type": "Organization",
      name: article.authorName || AUTHOR_DEFAULT,
      url: absoluteUrl("/editoryal-ilke"),
    },
    publisher: { "@id": ORG_ID },
    isAccessibleForFree: true,
    citation: article.officialLinks.map((l) => l.url),
  };
}

export function buildFaqSchema(faqs: FaqItem[]) {
  if (!faqs.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildHowToSchema(article: Article) {
  if (!article.howToSteps.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: article.title,
    description: article.summary,
    inLanguage: "tr-TR",
    step: article.howToSteps.map((step, idx) => ({
      "@type": "HowToStep",
      position: idx + 1,
      name: step.name,
      text: step.text,
    })),
  };
}

export function buildWebAppSchema(tool: ToolMeta) {
  const path = `/araclar/${tool.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "@id": `${absoluteUrl(path)}#app`,
    name: tool.title,
    description: tool.description,
    url: absoluteUrl(path),
    applicationCategory: "EducationalApplication",
    operatingSystem: "Web tarayıcısı",
    inLanguage: "tr-TR",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "TRY" },
    featureList: tool.featureList,
    publisher: { "@id": ORG_ID },
  };
}

export function buildProgramSchema(program: ProgramItem) {
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: `${program.name} (${program.kademeLabel}) - Türkiye Yüzyılı Maarif Modeli`,
    description: program.description,
    url: absoluteUrl(`/programlar/${program.slug}`),
    inLanguage: "tr-TR",
    courseCode: program.code,
    educationalLevel: program.kademeLabel,
    isAccessibleForFree: true,
    provider: {
      "@type": "GovernmentOrganization",
      name: "T.C. Millî Eğitim Bakanlığı",
      url: "https://tymm.meb.gov.tr",
    },
  };
}

export function buildGlossarySchema(terms: GlossaryTerm[]) {
  return {
    "@context": "https://schema.org",
    "@type": "DefinedTermSet",
    name: "Türkiye Yüzyılı Maarif Modeli Kavramlar Sözlüğü",
    description:
      "Öğrenme çıktısı, süreç bileşenleri, çatı değerler, farklılaştırma ve diğer TYMM kavramlarının açıklamalı sözlüğü.",
    url: absoluteUrl("/sozluk"),
    inLanguage: "tr-TR",
    hasDefinedTerm: terms.map((t) => ({
      "@type": "DefinedTerm",
      name: t.term,
      description: t.shortDefinition,
      ...(t.code ? { termCode: t.code } : {}),
    })),
  };
}
