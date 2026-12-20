import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import {
  CONCEPTUAL_SKILL_GROUPS,
  DISPOSITION_GROUPS,
  LITERACIES_9,
  SDB_GROUPS,
} from "@/data/framework";
import { buildBreadcrumbSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Beceriler Çerçevesi: Kavramsal, SDB, 9 Okuryazarlık ve Eğilimler",
  description:
    "TYMM KB1-KB3 Kavramsal Beceriler, SDB1-SDB3 Sosyal-Duygusal Öğrenme Becerileri, 9 Okuryazarlık Becerisi ve Eğilimler tam rehberi.",
  path: "/model/beceriler",
});

export default function BecerilerPage() {
  return (
    <div className="pb-16">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Model Çerçevesi", path: "/model" },
          { name: "Beceriler Çerçevesi", path: "/model/beceriler" },
        ])}
      />
      <section className="border-b border-[#D6DEE1] bg-[#FCF8F4] py-10">
        <div className="mx-auto max-w-7xl px-4">
          <Breadcrumbs
            items={[
              { name: "Model Çerçevesi", path: "/model" },
              { name: "Beceriler Çerçevesi", path: "/model/beceriler" },
            ]}
          />
          <span className="home-eyebrow">Sarmal Beceri Sistemi</span>
          <h1 className="font-display text-3xl font-bold text-[#102A49] md:text-4xl">
            Beceriler Çerçevesi
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#555E6B]">
            Kavramsal beceriler, sosyal-duygusal öğrenme becerileri (SDB), 9 okuryazarlık
            alanı ve eğilimler okul öncesinden liseye kadar birbirini besleyen tek bir yapı
            olarak kurgulanmıştır.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href="/araclar/beceri-deger-matrisi"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#DD3209] px-4 py-2 text-xs font-bold text-white hover:bg-[#AE191B]"
            >
              İnteraktif Matrisi Aç
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/araclar/okuryazarlik-oz-degerlendirme"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#D6DEE1] bg-white px-4 py-2 text-xs font-bold text-[#102A49] hover:border-[#102A49]"
            >
              Okuryazarlık Öz Değerlendirme
            </Link>
          </div>
        </div>
      </section>

      <div className="mx-auto mt-10 max-w-7xl space-y-14 px-4">
        <section>
          <span className="home-eyebrow">KB1 - KB3</span>
          <h2 className="home-title">Kavramsal Beceriler</h2>
          <div className="mt-6 space-y-5">
            {CONCEPTUAL_SKILL_GROUPS.map((group) => (
              <div key={group.code} className="rounded-2xl border border-[#D6DEE1] bg-white p-6">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded bg-[#102A49] px-2.5 py-0.5 font-mono text-xs font-bold text-white">
                    {group.code}
                  </span>
                  <h3 className="font-display text-xl font-bold text-[#102A49]">{group.name}</h3>
                </div>
                <p className="mt-1.5 text-sm text-[#555E6B]">{group.description}</p>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {group.items.map((item) => (
                    <div key={item.code} className="rounded-xl border border-[#D6DEE1] bg-[#F6F8FC] p-3.5">
                      <span className="font-mono text-xs font-bold text-[#DD3209]">{item.code}</span>
                      <p className="mt-0.5 text-sm font-bold text-[#102A49]">{item.name}</p>
                      <p className="mt-1 text-xs text-[#555E6B]">{item.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <span className="home-eyebrow">Programlar Arası</span>
          <h2 className="home-title">9 Okuryazarlık Becerisi</h2>
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            {LITERACIES_9.map((lit) => (
              <div key={lit.code} className="rounded-2xl border border-[#D6DEE1] bg-white p-5">
                <span className="rounded bg-[#DD3209] px-2 py-0.5 font-mono text-xs font-bold text-white">
                  {lit.code}
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-[#102A49]">{lit.name}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#273444]">{lit.description}</p>
                <dl className="mt-3 space-y-1.5 border-t border-[#F0EFEB] pt-3 text-[11px] text-[#555E6B]">
                  <div>
                    <dt className="inline font-bold text-[#102A49]">Farkındalık: </dt>
                    <dd className="inline">{lit.awareness}</dd>
                  </div>
                  <div>
                    <dt className="inline font-bold text-[#102A49]">İşlevsellik: </dt>
                    <dd className="inline">{lit.functionality}</dd>
                  </div>
                  <div>
                    <dt className="inline font-bold text-[#102A49]">Eylemsellik: </dt>
                    <dd className="inline">{lit.action}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>
        </section>

        <section>
          <span className="home-eyebrow">SDB1 - SDB3</span>
          <h2 className="home-title">Sosyal-Duygusal Öğrenme Becerileri</h2>
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
            {SDB_GROUPS.map((group) => (
              <div key={group.code} className="rounded-2xl border border-[#D6DEE1] bg-[#F6F8FC] p-5">
                <span className="rounded bg-[#445890] px-2.5 py-0.5 font-mono text-xs font-bold text-white">
                  {group.code}
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-[#102A49]">{group.name}</h3>
                <p className="mt-1 text-xs text-[#555E6B]">{group.description}</p>
                <ul className="mt-4 space-y-2.5">
                  {group.items.map((item) => (
                    <li key={item.code} className="rounded-xl border border-[#D6DEE1] bg-white p-3">
                      <span className="font-mono text-[11px] font-bold text-[#DD3209]">
                        {item.code}
                      </span>
                      <p className="text-xs font-bold text-[#102A49]">{item.name}</p>
                      <p className="mt-0.5 text-[11px] text-[#555E6B]">{item.detail}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section>
          <span className="home-eyebrow">E1 - E3 Tetikleyiciler</span>
          <h2 className="home-title">Eğilimler</h2>
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
            {DISPOSITION_GROUPS.map((group) => (
              <div key={group.code} className="rounded-2xl border border-[#D6DEE1] bg-white p-5">
                <span className="rounded bg-[#F18826] px-2.5 py-0.5 font-mono text-xs font-bold text-white">
                  {group.code}
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-[#102A49]">{group.name}</h3>
                <ul className="mt-3 space-y-2 text-xs">
                  {group.items.map((item) => (
                    <li key={item.code} className="border-b border-[#F0EFEB] pb-2 last:border-0">
                      <span className="font-mono font-bold text-[#102A49]">{item.code}</span>{" "}
                      <strong className="text-[#AE191B]">{item.name}</strong>
                      <span className="block text-[#555E6B]">{item.detail}</span>
                    </li>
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
