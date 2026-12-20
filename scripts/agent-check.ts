import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { ALL_TOPICS, type ArticleType } from "../src/types/content";

const ROOT = process.cwd();
const CONTENT_DIR = path.join(ROOT, "content");

interface DocMeta {
  type: ArticleType;
  slug: string;
  title: string;
  topicCode: string;
  publishedAt: string;
}

function getIstanbulToday(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Istanbul",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

function loadDocs(type: ArticleType): DocMeta[] {
  const dir = path.join(CONTENT_DIR, type);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md") && !f.startsWith("_"))
    .map((file) => {
      const raw = fs.readFileSync(path.join(dir, file), "utf8");
      const { data } = matter(raw);
      return {
        type,
        slug: String(data.slug ?? file.replace(/\.md$/, "")),
        title: String(data.title ?? ""),
        topicCode: String(data.topicCode ?? "GECIS_TAKVIMI"),
        publishedAt: String(data.publishedAt ?? ""),
      };
    })
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

function loadSiblingTitles(): {
  osymhaber: string[];
  ykskocluk: string[];
  sinavcalis: string[];
} {
  const out = { osymhaber: [] as string[], ykskocluk: [] as string[], sinavcalis: [] as string[] };
  try {
    const yksIndex = "/Users/isaozdemir/Code/yks-kocluk/content/blog-backup/index.json";
    if (fs.existsSync(yksIndex)) {
      const parsed = JSON.parse(fs.readFileSync(yksIndex, "utf8")) as
        | Array<{ title?: string }>
        | { posts?: Array<{ title?: string }> };
      const list = Array.isArray(parsed) ? parsed : parsed.posts ?? [];
      out.ykskocluk = list.slice(0, 30).map((x) => String(x.title ?? "")).filter(Boolean);
    }
  } catch {
    // ignore
  }
  try {
    const osymSeed = "/Users/isaozdemir/Code/osymhaber/src/data/seed-articles.ts";
    if (fs.existsSync(osymSeed)) {
      const text = fs.readFileSync(osymSeed, "utf8");
      out.osymhaber = [...text.matchAll(/title:\s*"([^"]+)"/g)].map((m) => m[1]).slice(0, 30);
    }
  } catch {
    // ignore
  }
  try {
    const scDir = "/Users/isaozdemir/Code/SinavCalis/content/blog";
    if (fs.existsSync(scDir)) {
      out.sinavcalis = fs
        .readdirSync(scDir)
        .filter((f) => f.endsWith(".md"))
        .slice(0, 20)
        .map((f) => String(matter(fs.readFileSync(path.join(scDir, f), "utf8")).data.title ?? ""))
        .filter(Boolean);
    }
  } catch {
    // ignore
  }
  return out;
}

function main() {
  const today = getIstanbulToday();
  const blogs = loadDocs("blog");
  const guides = loadDocs("rehber");
  const news = loadDocs("haber");
  const all = [...blogs, ...guides, ...news];

  const todayBlogCount = blogs.filter((b) => b.publishedAt.slice(0, 10) === today).length;
  const todayNewsCount = news.filter((n) => n.publishedAt.slice(0, 10) === today).length;
  const lastBlogTopicCode = blogs[0]?.topicCode ?? null;
  const recent10TopicCodes = blogs.slice(0, 10).map((b) => b.topicCode);

  const topicCounts: Record<string, number> = {};
  for (const code of ALL_TOPICS) topicCounts[code] = 0;
  for (const b of blogs) {
    if (b.topicCode in topicCounts) topicCounts[b.topicCode]++;
  }

  const candidates = ALL_TOPICS.filter((c) => c !== lastBlogTopicCode);
  candidates.sort((a, b) => {
    const diff = (topicCounts[a] ?? 0) - (topicCounts[b] ?? 0);
    if (diff !== 0) return diff;
    const aRecent = recent10TopicCodes.includes(a) ? 1 : 0;
    const bRecent = recent10TopicCodes.includes(b) ? 1 : 0;
    return aRecent - bRecent;
  });

  const siblingRecentTitles = loadSiblingTitles();

  console.log(
    JSON.stringify(
      {
        today,
        todayBlogCount,
        todayNewsCount,
        totals: {
          blog: blogs.length,
          rehber: guides.length,
          haber: news.length,
        },
        lastBlogTopicCode,
        recent10TopicCodes,
        recommendedNextTopic: candidates[0] ?? "ERDEM_DEGER_EYLEM",
        topicCounts,
        existingSlugs: all.map((d) => d.slug),
        existingTitles: all.map((d) => d.title),
        siblingRecentTitles: {
          osymhaberCount: siblingRecentTitles.osymhaber.length,
          ykskoclukCount: siblingRecentTitles.ykskocluk.length,
          sinavcalisCount: siblingRecentTitles.sinavcalis.length,
          osymhaberSample: siblingRecentTitles.osymhaber.slice(0, 10),
          ykskoclukSample: siblingRecentTitles.ykskocluk.slice(0, 10),
          sinavcalisSample: siblingRecentTitles.sinavcalis.slice(0, 10),
        },
      },
      null,
      2
    )
  );
}

main();
