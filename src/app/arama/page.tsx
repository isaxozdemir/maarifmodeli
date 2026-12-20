import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SearchClient, type SearchDocument } from "@/components/SearchClient";
import { GLOSSARY_TERMS } from "@/data/glossary";
import { PROGRAMS } from "@/data/programs";
import { RESOURCES } from "@/data/resources";
import { TOOLS } from "@/data/tools";
import { getAllArticleMetas } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { getArticlePath } from "@/types/content";

export const metadata = buildMetadata({
  title: "Site İçi Arama",
  description:
    "maarifmodeli.org içindeki rehber, blog, haber, öğretim programı, interaktif araç, sözlük terimi ve resmî kaynaklarda anlık arama yapın.",
  path: "/arama",
  noIndex: true,
});

export default async function AramaPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;
  const articles = getAllArticleMetas();

  const docs: SearchDocument[] = [
    ...articles.map((a) => ({
      title: a.title,
      description: a.summary,
      href: getArticlePath(a),
      kind: (a.type === "rehber" ? "Rehber" : a.type === "haber" ? "Haber" : "Blog") as
        | "Rehber"
        | "Haber"
        | "Blog",
      keywords: `${a.category} ${a.tags.join(" ")}`,
    })),
    ...PROGRAMS.map((p) => ({
      title: p.name,
      description: p.summary,
      href: `/programlar/${p.slug}`,
      kind: "Program" as const,
      keywords: `${p.code} ${p.kademeLabel} ${p.fieldSkills.join(" ")}`,
    })),
    ...TOOLS.map((t) => ({
      title: t.title,
      description: t.description,
      href: `/araclar/${t.slug}`,
      kind: "Araç" as const,
      keywords: t.audience,
    })),
    ...GLOSSARY_TERMS.map((g) => ({
      title: g.term,
      description: g.shortDefinition,
      href: `/sozluk#${g.slug}`,
      kind: "Sözlük" as const,
      keywords: `${g.code ?? ""} ${g.category}`,
    })),
    ...RESOURCES.map((r) => ({
      title: r.title,
      description: r.description,
      href: r.url,
      kind: "Kaynak" as const,
      keywords: `${r.category} ${r.source}`,
    })),
  ];

  return (
    <div className="pb-16">
      <section className="border-b border-[#D6DEE1] bg-[#FCF8F4] py-10">
        <div className="mx-auto max-w-7xl px-4">
          <Breadcrumbs items={[{ name: "Arama", path: "/arama" }]} />
          <h1 className="font-display text-3xl font-bold text-[#102A49]">Site İçi Arama</h1>
        </div>
      </section>
      <section className="mx-auto mt-8 max-w-5xl px-4">
        <SearchClient docs={docs} initialQuery={q} />
      </section>
    </div>
  );
}
