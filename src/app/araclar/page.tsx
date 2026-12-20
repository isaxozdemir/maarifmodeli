import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Calendar,
  ClipboardList,
  GitCompare,
  LayoutGrid,
  Table2,
} from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { TOOLS } from "@/data/tools";
import { buildBreadcrumbSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import type { ToolMeta } from "@/types/content";

export const metadata = buildMetadata({
  title: "Ücretsiz TYMM Uygulama Araçları",
  description:
    "Öğretmen, veli ve öğrenciler için 6 ücretsiz Türkiye Yüzyılı Maarif Modeli aracı: geçiş takvimi sorgulama, ders planı ve rubrik oluşturucu, beceri matrisi ve karşılaştırma.",
  path: "/araclar",
});

function ToolIcon({ icon }: { icon: ToolMeta["icon"] }) {
  const cls = "h-6 w-6 text-white";
  switch (icon) {
    case "calendar":
      return <Calendar className={cls} />;
    case "clipboard":
      return <ClipboardList className={cls} />;
    case "table":
      return <Table2 className={cls} />;
    case "grid":
      return <LayoutGrid className={cls} />;
    case "compare":
      return <GitCompare className={cls} />;
    case "chart":
      return <BarChart3 className={cls} />;
  }
}

export default function AraclarPage() {
  return (
    <div className="pb-16">
      <JsonLd data={buildBreadcrumbSchema([{ name: "Araçlar", path: "/araclar" }])} />
      <section className="border-b border-[#D6DEE1] bg-[#FCF8F4] py-10">
        <div className="mx-auto max-w-7xl px-4">
          <Breadcrumbs items={[{ name: "Araçlar", path: "/araclar" }]} />
          <span className="home-eyebrow">Ücretsiz Web Araçları</span>
          <h1 className="font-display text-3xl font-bold text-[#102A49] md:text-4xl">
            TYMM İnteraktif Uygulama Araçları
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#555E6B]">
            Üyelik gerektirmeyen, doğrudan tarayıcınızda çalışan 6 pratik araç. Verileriniz
            sunucuya kaydedilmez.
          </p>
        </div>
      </section>

      <section className="mx-auto mt-10 grid max-w-7xl grid-cols-1 gap-6 px-4 md:grid-cols-2 lg:grid-cols-3">
        {TOOLS.map((tool) => (
          <Link
            key={tool.slug}
            href={`/araclar/${tool.slug}`}
            className="group flex flex-col justify-between rounded-2xl border border-[#D6DEE1] bg-white p-6 transition-all hover:border-[#DD3209]/60 hover:shadow-md"
          >
            <div>
              <div className="flex items-center justify-between">
                <span
                  className="flex h-12 w-12 items-center justify-center rounded-xl"
                  style={{ backgroundColor: tool.accentColor }}
                >
                  <ToolIcon icon={tool.icon} />
                </span>
                <span className="rounded-full bg-[#F6F8FC] px-2.5 py-0.5 text-[11px] font-bold text-[#102A49]">
                  {tool.audience}
                </span>
              </div>
              <h2 className="mt-4 font-display text-xl font-bold text-[#102A49] group-hover:text-[#DD3209]">
                {tool.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#555E6B]">{tool.description}</p>
              <ul className="mt-4 space-y-1 border-t border-[#F0EFEB] pt-3 text-xs text-[#273444]">
                {tool.featureList.map((f) => (
                  <li key={f}>• {f}</li>
                ))}
              </ul>
            </div>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#DD3209]">
              Aracı Kullan
              <ArrowRight className="h-4 w-4" />
            </span>
          </Link>
        ))}
      </section>
    </div>
  );
}
