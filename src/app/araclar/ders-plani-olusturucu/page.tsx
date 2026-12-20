import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { LessonPlanBuilderTool } from "@/components/tools/LessonPlanBuilderTool";
import { getToolBySlug } from "@/data/tools";
import { buildBreadcrumbSchema, buildFaqSchema, buildWebAppSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

const tool = getToolBySlug("ders-plani-olusturucu")!;

export const metadata = buildMetadata({
  title: tool.title,
  description: tool.description,
  path: `/araclar/${tool.slug}`,
  tags: ["TYMM ders planı oluşturucu", "öğrenme çıktısı ders planı", "maarif modeli plan"],
});

export default function DersPlaniPage() {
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
      <section className="border-b border-[#D6DEE1] bg-[#FCF8F4] py-10 no-print">
        <div className="mx-auto max-w-7xl px-4">
          <Breadcrumbs
            items={[
              { name: "Araçlar", path: "/araclar" },
              { name: tool.shortTitle, path: `/araclar/${tool.slug}` },
            ]}
          />
          <span className="home-eyebrow">Öğretmen Aracı</span>
          <h1 className="font-display text-3xl font-bold text-[#102A49] md:text-4xl">
            {tool.title}
          </h1>
          <p className="mt-2 max-w-3xl text-base text-[#555E6B]">{tool.description}</p>
        </div>
      </section>
      <div className="mx-auto mt-10 max-w-7xl space-y-10 px-4">
        <LessonPlanBuilderTool />
        <div className="no-print">
          <FaqAccordion items={tool.faqs} />
        </div>
      </div>
    </div>
  );
}
