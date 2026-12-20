import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { getArticlePath, SITE_URL, type ArticleType } from "../src/types/content";
import { notifySearchEngines } from "./lib-indexing";

async function pollLive(url: string, timeoutMs = 180_000): Promise<number> {
  const deadline = Date.now() + timeoutMs;
  let lastStatus = 0;
  while (Date.now() < deadline) {
    try {
      const res = await fetch(url, { cache: "no-store" });
      lastStatus = res.status;
      if (res.status === 200) return 200;
    } catch {
      lastStatus = 0;
    }
    await new Promise((r) => setTimeout(r, 6000));
  }
  return lastStatus;
}

async function main() {
  const args = process.argv.slice(2);
  const fileArg = args.find((a) => !a.startsWith("--"));
  const allowSameTopic = args.includes("--allow-same-topic");
  if (!fileArg) {
    console.error("Kullanım: npm run agent:publish -- <dosya-yolu.md> [--allow-same-topic]");
    process.exit(1);
  }

  const fullPath = path.resolve(process.cwd(), fileArg);
  const { data } = matter(fs.readFileSync(fullPath, "utf8"));

  execFileSync(
    "npx",
    ["tsx", "scripts/agent-validate.ts", fileArg, ...(allowSameTopic ? ["--allow-same-topic"] : [])],
    { stdio: "inherit" }
  );

  execFileSync("npm", ["run", "build"], { stdio: "inherit" });

  execFileSync("git", ["add", "content"], { stdio: "inherit" });
  const staged = execFileSync("git", ["diff", "--cached", "--name-only"]).toString().trim();
  if (!staged) {
    console.log(JSON.stringify({ ok: true, message: "Değişiklik yok, zaten yayınlanmış." }, null, 2));
    return;
  }

  const commitMsg = `content(${data.type}): ${data.slug}`;
  execFileSync("git", ["commit", "-m", commitMsg], { stdio: "inherit" });
  execFileSync("git", ["push", "origin", "main"], { stdio: "inherit" });

  const liveUrl = `${SITE_URL}${getArticlePath({ type: data.type as ArticleType, slug: String(data.slug) })}`;
  const httpStatus = await pollLive(liveUrl, 180_000);

  const indexUrls = [liveUrl, `${SITE_URL}/blog`, `${SITE_URL}/rehberler`, `${SITE_URL}/haberler`];
  const indexing = httpStatus === 200 ? await notifySearchEngines(indexUrls) : null;

  console.log(
    JSON.stringify(
      {
        ok: httpStatus === 200,
        url: liveUrl,
        httpStatus,
        commit: commitMsg,
        indexing,
      },
      null,
      2
    )
  );
  if (httpStatus !== 200) process.exit(1);
}

main().catch((err) => {
  console.error("agent:publish başarısız:", err);
  process.exit(1);
});
