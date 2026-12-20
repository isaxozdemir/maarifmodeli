import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { SkillValueMatrixTool } from "@/components/tools/SkillValueMatrixTool";
import { getToolBySlug } from "@/data/tools";
import { buildBreadcrumbSchema, buildFaqSchema, buildWebAppSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

const tool = getToolBySlug("beceri-deger-matrisi")!;

export const metadata = buildMetadata({
  title: tool.title,
  description: tool.description,
  path: `/araclar/${tool.slug}`,
  tags: ["TYMM beceri kodları", "D14", "KB2.4", "OB7", "SDB"],
});

export default function BeceriDegerMatrisiPage() {
  return (
    <div className="pb-16">
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Araçlar", path: "/araclar" },
            { name: tool.shortTitle, path: `/araclar/${tool.slug}` },
          ]),
          buildWebAppSchema(tool),
          buildFaqSchema(tool.faqs),
        ]}
      />
      <section className="border-b border-[#D6DEE1] bg-[#FCF8F4] py-10">
        <div className="mx-auto max-w-7xl px-4">
          <Breadcrumbs
            items={[
              { name: "Araçlar", path: "/araclar" },
              { name: tool.shortTitle, path: `/araclar/${tool.slug}` },
            ]}
          />
          <span className="home-eyebrow">Eşleştirme Aracı</span>
          <h1 className="font-display text-3xl font-bold text-[#102A49] md:text-4xl">
            {tool.title}
          </h1>
          <p className="mt-2 max-w-3xl text-base text-[#555E6B]">{tool.description}</p>
        </div>
      </section>
      <div className="mx-auto mt-10 max-w-7xl space-y-10 px-4">
        <SkillValueMatrixTool />
        <FaqAccordion items={tool.faqs} />
      </div>
    </div>
  );
}
