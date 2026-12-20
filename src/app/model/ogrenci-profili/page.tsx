import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { INTEGRITY_AREAS, PROFILE_TRAITS } from "@/data/framework";
import { buildBreadcrumbSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Öğrenci Profili: Yetkin ve Erdemli İnsan",
  description:
    "Türkiye Yüzyılı Maarif Modelinde 4 bütünlük alanı (Ontolojik, Epistemolojik, Zamansal, Aksiyolojik) ve 10 öğrenci profil niteliği.",
  path: "/model/ogrenci-profili",
});

export default function OgrenciProfiliPage() {
  return (
    <div className="pb-16">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Model Çerçevesi", path: "/model" },
          { name: "Öğrenci Profili", path: "/model/ogrenci-profili" },
        ])}
      />
      <section className="border-b border-[#D6DEE1] bg-[#FCF8F4] py-10">
        <div className="mx-auto max-w-7xl px-4">
          <Breadcrumbs
            items={[
              { name: "Model Çerçevesi", path: "/model" },
              { name: "Öğrenci Profili", path: "/model/ogrenci-profili" },
            ]}
          />
          <span className="home-eyebrow">Nihai Eğitim Hedefi</span>
          <h1 className="font-display text-3xl font-bold text-[#102A49] md:text-4xl">
            Öğrenci Profili: Yetkin ve Erdemli İnsan
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#555E6B]">
            Modelin hedeflediği insan profili, bilgi ve beceri hakimiyetini (yetkinlik) ahlaki
            olgunluk ve değer bilinciyle (erdem) birleştiren dört bütünlük alanı ve on temel
            nitelikle tanımlanır.
          </p>
        </div>
      </section>

      <div className="mx-auto mt-10 max-w-7xl space-y-12 px-4">
        <section>
          <span className="home-eyebrow">Dört Ana Eksende</span>
          <h2 className="home-title">Bütünlük Alanları</h2>
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
            {INTEGRITY_AREAS.map((area) => (
              <div
                key={area.id}
                className="rounded-2xl border border-[#D6DEE1] bg-white p-6 shadow-xs"
              >
                <span className="text-xs font-bold tracking-wider text-[#DD3209] uppercase">
                  {area.subtitle}
                </span>
                <h3 className="mt-1 font-display text-xl font-bold text-[#102A49]">
                  {area.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#273444]">{area.description}</p>
                <ul className="mt-4 space-y-1.5 border-t border-[#F0EFEB] pt-3 text-xs text-[#555E6B]">
                  {area.indicators.map((ind) => (
                    <li key={ind} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F18826]" />
                      <span>{ind}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section>
          <span className="home-eyebrow">Gözlemlenebilir Özellikler</span>
          <h2 className="home-title">10 Temel Öğrenci Profili Niteliği</h2>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {PROFILE_TRAITS.map((trait, idx) => (
              <div
                key={trait.name}
                className="rounded-2xl border border-[#D6DEE1] bg-[#F6F8FC] p-5"
              >
                <span className="font-mono text-xs font-bold text-[#DD3209]">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-1 font-display text-lg font-bold text-[#102A49]">
                  {trait.name}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#273444]">{trait.summary}</p>
                <p className="mt-3 border-t border-[#D6DEE1] pt-2 text-[11px] text-[#555E6B]">
                  <strong className="text-[#102A49]">Sınıf İzi:</strong> {trait.classroomSign}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
