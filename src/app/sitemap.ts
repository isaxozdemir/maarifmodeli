import type { MetadataRoute } from "next";
import { PROGRAMS } from "@/data/programs";
import { TOOLS } from "@/data/tools";
import { getAllArticles } from "@/lib/content";
import { SITE_URL, getArticlePath } from "@/types/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const articles = getAllArticles();

  const staticPaths = [
    { path: "/", priority: 1.0, freq: "daily" as const },
    { path: "/model", priority: 0.95, freq: "weekly" as const },
    { path: "/model/temel-yaklasim", priority: 0.88, freq: "monthly" as const },
    { path: "/model/ogrenci-profili", priority: 0.88, freq: "monthly" as const },
    { path: "/model/erdem-deger-eylem", priority: 0.92, freq: "monthly" as const },
    { path: "/model/beceriler", priority: 0.92, freq: "monthly" as const },
    { path: "/model/olcme-degerlendirme", priority: 0.88, freq: "monthly" as const },
    { path: "/programlar", priority: 0.95, freq: "weekly" as const },
    { path: "/araclar", priority: 0.95, freq: "weekly" as const },
    { path: "/kaynaklar", priority: 0.9, freq: "weekly" as const },
    { path: "/sozluk", priority: 0.9, freq: "weekly" as const },
    { path: "/sss", priority: 0.88, freq: "weekly" as const },
    { path: "/rehberler", priority: 0.9, freq: "weekly" as const },
    { path: "/blog", priority: 0.9, freq: "daily" as const },
    { path: "/haberler", priority: 0.9, freq: "daily" as const },
    { path: "/hakkimizda", priority: 0.5, freq: "monthly" as const },
    { path: "/editoryal-ilke", priority: 0.5, freq: "monthly" as const },
    { path: "/iletisim", priority: 0.4, freq: "monthly" as const },
    { path: "/gizlilik-politikasi", priority: 0.3, freq: "yearly" as const },
  ];

  return [
    ...staticPaths.map((s) => ({
      url: `${SITE_URL}${s.path}`,
      lastModified: now,
      changeFrequency: s.freq,
      priority: s.priority,
    })),
    ...PROGRAMS.map((p) => ({
      url: `${SITE_URL}/programlar/${p.slug}`,
      lastModified: new Date(p.updatedAt),
      changeFrequency: "weekly" as const,
      priority: 0.86,
    })),
    ...TOOLS.map((t) => ({
      url: `${SITE_URL}/araclar/${t.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.92,
    })),
    ...articles.map((a) => ({
      url: `${SITE_URL}${getArticlePath(a)}`,
      lastModified: new Date(a.updatedAt),
      changeFrequency: (a.type === "haber" ? "daily" : "weekly") as "daily" | "weekly",
      priority: a.type === "rehber" ? 0.9 : 0.84,
    })),
  ];
}
