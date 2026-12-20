import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { Marked } from "marked";
import {
  AUTHOR_DEFAULT,
  type Article,
  type ArticleMeta,
  type ArticleType,
  type FaqItem,
  type HowToStep,
  type KeyFact,
  type OfficialLink,
  type TocItem,
} from "@/types/content";

const CONTENT_ROOT = path.join(process.cwd(), "content");

function slugifyHeading(text: string): string {
  const trMap: Record<string, string> = {
    ç: "c",
    Ç: "c",
    ğ: "g",
    Ğ: "g",
    ı: "i",
    İ: "i",
    ö: "o",
    Ö: "o",
    ş: "s",
    Ş: "s",
    ü: "u",
    Ü: "u",
  };
  return text
    .replace(/[çÇğĞıİöÖşŞüÜ]/g, (ch) => trMap[ch] || ch)
    .toLowerCase()
    .replace(/<[^>]*>/g, "")
    .replace(/&[a-z0-9#]+;/gi, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function decodeHtmlEntities(input: string): string {
  return input
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, " ");
}

function renderMarkdown(markdown: string): { html: string; toc: TocItem[] } {
  const toc: TocItem[] = [];
  const used = new Set<string>();
  const instance = new Marked({ gfm: true, breaks: false });

  instance.use({
    renderer: {
      heading({ tokens, depth }) {
        const innerHtml = this.parser.parseInline(tokens);
        const plain = decodeHtmlEntities(innerHtml.replace(/<[^>]*>/g, "")).trim();
        let id = slugifyHeading(plain) || "bolum";
        let counter = 2;
        while (used.has(id)) {
          id = `${slugifyHeading(plain)}-${counter++}`;
        }
        used.add(id);
        if (depth === 2 || depth === 3) {
          toc.push({ id, text: plain, level: depth });
        }
        return `<h${depth} id="${id}">${innerHtml}</h${depth}>\n`;
      },
      link({ href, title, tokens }) {
        const text = this.parser.parseInline(tokens);
        const isExternal = /^https?:\/\//i.test(href) && !href.includes("maarifmodeli.org");
        const titleAttr = title ? ` title="${title}"` : "";
        const extAttr = isExternal ? ' target="_blank" rel="noopener noreferrer"' : "";
        return `<a href="${href}"${titleAttr}${extAttr}>${text}</a>`;
      },
    },
  });

  const html = instance.parse(markdown) as string;
  return { html, toc };
}

function countWords(text: string): number {
  const clean = text
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/[#*_`|>\[\]()-]/g, " ")
    .trim();
  if (!clean) return 0;
  return clean.split(/\s+/).filter(Boolean).length;
}

function parseFile(filePath: string, type: ArticleType): Article {
  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);
  const words = countWords(content);
  const { html, toc } = renderMarkdown(content);
  const fallbackSlug = path.basename(filePath, ".md");
  const publishedAt = String(data.publishedAt ?? "2026-12-20");

  return {
    slug: String(data.slug ?? fallbackSlug),
    type,
    title: String(data.title ?? fallbackSlug),
    summary: String(data.summary ?? ""),
    topicCode: String(data.topicCode ?? "GECIS_TAKVIMI"),
    category: String(data.category ?? "Türkiye Yüzyılı Maarif Modeli"),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    publishedAt,
    updatedAt: String(data.updatedAt ?? publishedAt),
    authorName: String(data.authorName ?? AUTHOR_DEFAULT),
    sourceRef: String(data.sourceRef ?? "T.C. MEB Türkiye Yüzyılı Maarif Modeli (tymm.meb.gov.tr)"),
    relatedTools: Array.isArray(data.relatedTools) ? data.relatedTools.map(String) : [],
    keyFacts: Array.isArray(data.keyFacts) ? (data.keyFacts as KeyFact[]) : [],
    faqs: Array.isArray(data.faqs) ? (data.faqs as FaqItem[]) : [],
    howToSteps: Array.isArray(data.howToSteps) ? (data.howToSteps as HowToStep[]) : [],
    officialLinks: Array.isArray(data.officialLinks) ? (data.officialLinks as OfficialLink[]) : [],
    featured: Boolean(data.featured),
    wordCount: words,
    readingMinutes: Math.max(2, Math.round(words / 210)),
    content,
    html,
    toc,
  };
}

export function getArticlesByType(type: ArticleType): Article[] {
  const dir = path.join(CONTENT_ROOT, type);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md") && !f.startsWith("_"))
    .map((f) => parseFile(path.join(dir, f), type))
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export function getAllArticles(): Article[] {
  const all = [
    ...getArticlesByType("rehber"),
    ...getArticlesByType("blog"),
    ...getArticlesByType("haber"),
  ];
  return all.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export function getAllArticleMetas(): ArticleMeta[] {
  return getAllArticles().map((article) => {
    const { content: _c, html: _h, toc: _t, ...meta } = article;
    void _c;
    void _h;
    void _t;
    return meta;
  });
}

export function getArticleBySlug(type: ArticleType, slug: string): Article | null {
  const list = getArticlesByType(type);
  return list.find((a) => a.slug === slug) ?? null;
}

export function getRelatedArticles(current: ArticleMeta, limit = 3): ArticleMeta[] {
  const pool = getAllArticleMetas().filter(
    (a) => !(a.type === current.type && a.slug === current.slug)
  );
  return pool
    .sort((a, b) => {
      const aScore =
        (a.topicCode === current.topicCode ? 3 : 0) +
        (a.type === current.type ? 1 : 0) +
        a.tags.filter((t) => current.tags.includes(t)).length;
      const bScore =
        (b.topicCode === current.topicCode ? 3 : 0) +
        (b.type === current.type ? 1 : 0) +
        b.tags.filter((t) => current.tags.includes(t)).length;
      if (bScore !== aScore) return bScore - aScore;
      return b.publishedAt.localeCompare(a.publishedAt);
    })
    .slice(0, limit);
}
