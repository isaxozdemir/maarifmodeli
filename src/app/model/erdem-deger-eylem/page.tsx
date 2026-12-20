import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { UMBRELLA_VALUES, VALUES_20 } from "@/data/framework";
import { buildBreadcrumbSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Erdem-Değer-Eylem Çerçevesi: 3 Çatı Değer ve 20 Değer",
  description:
    "Türkiye Yüzyılı Maarif Modeli Erdem-Değer-Eylem Çerçevesinde yer alan Adalet, Saygı, Sorumluluk çatı değerleri ve D1-D20 tam değer listesi.",
  path: "/model/erdem-deger-eylem",
});

export default function ErdemDegerEylemPage() {
  return (
    <div className="pb-16">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Model Çerçevesi", path: "/model" },
          { name: "Erdem-Değer-Eylem", path: "/model/erdem-deger-eylem" },
        ])}
      />
      <section className="border-b border-[#D6DEE1] bg-[#FCF8F4] py-10">
        <div className="mx-auto max-w-7xl px-4">
          <Breadcrumbs
            items={[
              { name: "Model Çerçevesi", path: "/model" },
              { name: "Erdem-Değer-Eylem", path: "/model/erdem-deger-eylem" },
            ]}
          />
          <span className="home-eyebrow">Değerler Mimarisi</span>
          <h1 className="font-display text-3xl font-bold text-[#102A49] md:text-4xl">
            Erdem-Değer-Eylem Çerçevesi
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#555E6B]">
            Eylemlerden değerlere, değerlerden erdemli insana ve nihai olarak &ldquo;Huzurlu
            İnsan&rdquo;, &ldquo;Huzurlu Aile ve Toplum&rdquo; ile &ldquo;Yaşanabilir
            Çevre&rdquo;ye ulaşmayı hedefleyen 20 değerlik bütünleşik çerçeve.
          </p>
        </div>
      </section>

      <div className="mx-auto mt-10 max-w-7xl space-y-12 px-4">
        <section>
          <span className="home-eyebrow">Merkezde Yer Alan</span>
          <h2 className="home-title">3 Çatı Değer</h2>
          <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
            {UMBRELLA_VALUES.map((name) => {
              const item = VALUES_20.find((v) => v.name === name)!;
              return (
                <div
                  key={item.code}
                  className="rounded-2xl border-2 border-[#DD3209] bg-white p-6 shadow-sm"
                >
                  <span className="rounded bg-[#DD3209] px-2.5 py-0.5 font-mono text-xs font-bold text-white">
                    {item.code} · Çatı Değer
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-bold text-[#102A49]">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#273444]">
                    {item.description}
                  </p>
                  <ul className="mt-4 space-y-1.5 border-t border-[#F0EFEB] pt-3 text-xs text-[#555E6B]">
                    {item.actions.map((a) => (
                      <li key={a}>• {a}</li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>

        <section>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="home-eyebrow">Tam Liste</span>
              <h2 className="home-title">20 Değer ve Gözlemlenebilir Eylemler</h2>
            </div>
            <Link
              href="/araclar/beceri-deger-matrisi"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#102A49] px-4 py-2 text-xs font-bold text-white hover:bg-[#DD3209]"
            >
              Beceri-Değer Matrisinde Ara
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES_20.map((v) => (
              <div
                key={v.code}
                className="rounded-2xl border border-[#D6DEE1] bg-[#F6F8FC] p-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded bg-[#102A49] px-2 py-0.5 font-mono text-[11px] font-bold text-white">
                    {v.code}
                  </span>
                  <span className="text-[11px] font-bold text-[#AE191B]">
                    {v.isUmbrella ? "Çatı" : v.umbrella}
                  </span>
                </div>
                <h3 className="mt-2 font-display text-lg font-bold text-[#102A49]">{v.name}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#273444]">{v.description}</p>
                <ul className="mt-3 space-y-1 border-t border-[#D6DEE1] pt-2 text-[11px] text-[#555E6B]">
                  {v.actions.map((a) => (
                    <li key={a}>- {a}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
