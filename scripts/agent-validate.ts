import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";

const FORBIDDEN_PATTERNS: Array<{ pattern: RegExp; reason: string }> = [
  { pattern: /—/, reason: "Em-dash (—) yasaktır; normal tire (-) kullanın." },
  { pattern: /–/, reason: "En-dash (–) yasaktır; normal tire (-) kullanın." },
  { pattern: /Bu yazımızda/i, reason: "AI-slop kalıbı: 'Bu yazımızda'" },
  { pattern: /Gelin birlikte inceleyelim/i, reason: "AI-slop kalıbı: 'Gelin birlikte inceleyelim'" },
  { pattern: /Haydi göz atalım/i, reason: "AI-slop kalıbı: 'Haydi göz atalım'" },
  { pattern: /Unutmayın ki/i, reason: "AI-slop kalıbı: 'Unutmayın ki'" },
  { pattern: /Sonuç olarak/i, reason: "AI-slop kalıbı: 'Sonuç olarak'" },
  { pattern: /Devrim niteliğinde/i, reason: "AI-slop kalıbı: 'Devrim niteliğinde'" },
  { pattern: /Büyüleyici/i, reason: "AI-slop kalıbı: 'Büyüleyici'" },
];

const Schema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  type: z.enum(["blog", "rehber", "haber"]),
  title: z.string().min(12).max(110),
  summary: z.string().min(60).max(400),
  topicCode: z.string().min(2),
  category: z.string().min(2),
  tags: z.array(z.string()).min(1),
  publishedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}/),
  keyFacts: z.array(z.object({ label: z.string(), value: z.string() })).min(4),
  faqs: z.array(z.object({ question: z.string(), answer: z.string() })).min(3),
  officialLinks: z.array(z.object({ label: z.string(), url: z.string().url() })).min(1),
});

function wordTokens(str: string): Set<string> {
  return new Set(
    str
      .toLocaleLowerCase("tr")
      .replace(/[^a-zçğıöşü0-9\s]/gi, " ")
      .split(/\s+/)
      .filter((w) => w.length >= 4)
  );
}

function jaccard(a: Set<string>, b: Set<string>): number {
  if (!a.size || !b.size) return 0;
  let inter = 0;
  for (const t of a) if (b.has(t)) inter++;
  return inter / (a.size + b.size - inter);
}

function main() {
  const args = process.argv.slice(2);
  const allowSameTopic = args.includes("--allow-same-topic");
  const targetArg = args.find((a) => !a.startsWith("--"));

  if (!targetArg) {
    console.error("Kullanım: npm run agent:validate -- <dosya-yolu.md> [--allow-same-topic]");
    process.exit(1);
  }

  const fullPath = path.resolve(process.cwd(), targetArg);
  if (!fs.existsSync(fullPath)) {
    console.error(JSON.stringify({ ok: false, errors: [`Dosya bulunamadı: ${fullPath}`] }, null, 2));
    process.exit(1);
  }

  const raw = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(raw);
  const errors: string[] = [];

  const parsed = Schema.safeParse(data);
  if (!parsed.success) {
    for (const issue of parsed.error.issues) {
      errors.push(`frontmatter.${issue.path.join(".")}: ${issue.message}`);
    }
  }

  for (const rule of FORBIDDEN_PATTERNS) {
    if (rule.pattern.test(raw)) {
      errors.push(rule.reason);
    }
  }

  if (!/\|.+\|\n\|[\s:-]+\|/.test(content)) {
    errors.push("En az 1 adet GFM Markdown tablosu zorunludur.");
  }

  const words = content
    .replace(/[#*_`|>\[\]()-]/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  const minWords = data.type === "haber" ? 180 : 280;
  if (words < minWords) {
    errors.push(`Kelime sayısı düşük: ${words} (en az ${minWords} zorunlu).`);
  }

  if (Array.isArray(data.officialLinks)) {
    for (const link of data.officialLinks as Array<{ url?: string }>) {
      const u = String(link.url ?? "");
      if (!/\.gov\.tr|\.edu\.tr/i.test(u)) {
        errors.push(`Resmî bağlantı .gov.tr veya .edu.tr olmalıdır: ${u}`);
      }
    }
  }

  const contentRoot = path.join(process.cwd(), "content");
  const existingBlogs: Array<{ slug: string; topicCode: string; publishedAt: string; title: string }> = [];
  const candidateTokens = wordTokens(String(data.title ?? ""));

  for (const dirName of ["blog", "rehber", "haber"]) {
    const dir = path.join(contentRoot, dirName);
    if (!fs.existsSync(dir)) continue;
    for (const file of fs.readdirSync(dir).filter((f) => f.endsWith(".md"))) {
      const p = path.join(dir, file);
      if (path.resolve(p) === fullPath) continue;
      const other = matter(fs.readFileSync(p, "utf8")).data;
      if (String(other.slug) === String(data.slug)) {
        errors.push(`Tekrar eden slug: ${data.slug} (${dirName}/${file})`);
      }
      const sim = jaccard(candidateTokens, wordTokens(String(other.title ?? "")));
      if (sim >= 0.72) {
        errors.push(`Başlık mevcut bir yazıya çok benziyor (${Math.round(sim * 100)}%): ${other.title}`);
      }
      if (dirName === "blog") {
        existingBlogs.push({
          slug: String(other.slug),
          topicCode: String(other.topicCode),
          publishedAt: String(other.publishedAt ?? ""),
          title: String(other.title ?? ""),
        });
      }
    }
  }

  if (!allowSameTopic && data.type === "blog" && existingBlogs.length > 0) {
    existingBlogs.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
    const latest = existingBlogs[0];
    if (latest.topicCode === data.topicCode) {
      errors.push(
        `Tema rotasyon ihlali: Son blog (${latest.slug}) zaten ${latest.topicCode} için yazılmış. Farklı bir topicCode seçin.`
      );
    }
  }

  if (errors.length > 0) {
    console.error(JSON.stringify({ ok: false, file: targetArg, wordCount: words, errors }, null, 2));
    process.exit(1);
  }

  console.log(
    JSON.stringify(
      {
        ok: true,
        file: targetArg,
        slug: data.slug,
        type: data.type,
        topicCode: data.topicCode,
        wordCount: words,
      },
      null,
      2
    )
  );
}

main();
