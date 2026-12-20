import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { buildBreadcrumbSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { TRANSITION_PHASES } from "@/data/transition";

export const metadata = buildMetadata({
  title: "Türkiye Yüzyılı Maarif Modeli Çerçevesi",
  description:
    "Temel yaklaşım, öğrenci profili, Erdem-Değer-Eylem Çerçevesi, Beceriler Çerçevesi, ölçme-değerlendirme ve 2024-2028 kademeli geçiş takvimi.",
  path: "/model",
});

const MODEL_CARDS = [
  {
    href: "/model/temel-yaklasim",
    tag: "01 · Felsefe",
    title: "Temel Yaklaşım",
    desc: "Sadeleştirilmiş kapsam, beceri temelli öğrenme ve bütüncül eğitim vizyonu.",
  },
  {
    href: "/model/ogrenci-profili",
    tag: "02 · Hedef",
    title: "Öğrenci Profili: Yetkin ve Erdemli İnsan",
    desc: "4 bütünlük alanı ve 10 temel profil niteliğinin sınıf içi göstergeleri.",
  },
  {
    href: "/model/erdem-deger-eylem",
    tag: "03 · Değerler",
    title: "Erdem-Değer-Eylem Çerçevesi",
    desc: "Adalet, Saygı ve Sorumluluk çatı değerleri etrafında 20 değerin tamamı.",
  },
  {
    href: "/model/beceriler",
    tag: "04 · Beceriler",
    title: "Beceriler Çerçevesi",
    desc: "KB1-KB3 Kavramsal Beceriler, SDB1-SDB3, 9 Okuryazarlık ve Eğilimler.",
  },
  {
    href: "/model/olcme-degerlendirme",
    tag: "05 · Ölçme",
    title: "Ölçme ve Değerlendirme",
    desc: "Ön değerlendirme, köprü kurma, öğrenme kanıtları, rubrik ve farklılaştırma.",
  },
];

export default function ModelIndexPage() {
  return (
    <div className="pb-16">
      <JsonLd
        data={buildBreadcrumbSchema([{ name: "Model Çerçevesi", path: "/model" }])}
      />
      <section className="border-b border-[#D6DEE1] bg-[#FCF8F4] py-10">
        <div className="mx-auto max-w-7xl px-4">
          <Breadcrumbs items={[{ name: "Model Çerçevesi", path: "/model" }]} />
          <span className="home-eyebrow">Ortak Metin Mimarisi</span>
          <h1 className="font-display text-3xl font-bold text-[#102A49] md:text-4xl">
            Türkiye Yüzyılı Maarif Modeli Çerçevesi
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#555E6B]">
            Millî Eğitim Bakanlığının tüm ders programlarını tek bir pedagojik omurgada
            buluşturan beş ana bileşeni ve 2024-2028 kademeli geçiş takvimi.
          </p>
        </div>
      </section>

      <section className="mx-auto mt-10 max-w-7xl px-4">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {MODEL_CARDS.map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className="group flex flex-col justify-between rounded-2xl border border-[#D6DEE1] bg-white p-6 transition-all hover:border-[#DD3209]/60 hover:shadow-md"
            >
              <div>
                <span className="font-mono text-xs font-bold text-[#DD3209]">{card.tag}</span>
                <h2 className="mt-2 font-display text-xl font-bold text-[#102A49] group-hover:text-[#DD3209]">
                  {card.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#555E6B]">{card.desc}</p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#AE191B]">
                Detaylı İncele
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-14 max-w-7xl px-4">
        <span className="home-eyebrow">Yıllara Göre Uygulama</span>
        <h2 className="home-title">2024-2028 Kademeli Geçiş Takvimi</h2>
        <div className="mt-6 overflow-x-auto rounded-2xl border border-[#D6DEE1] bg-white shadow-xs">
          <table className="w-full min-w-[680px] border-collapse text-sm">
            <thead>
              <tr className="bg-[#102A49] text-white">
                <th className="px-4 py-3 text-left font-semibold">Yıl / Aşama</th>
                <th className="px-4 py-3 text-left font-semibold">Durum</th>
                <th className="px-4 py-3 text-left font-semibold">TYMM Aktif Sınıflar</th>
                <th className="px-4 py-3 text-left font-semibold">Eski Müfredat</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D6DEE1]">
              {TRANSITION_PHASES.map((p) => (
                <tr key={p.year} className={p.status === "Aktif Dönem" ? "bg-[#FCF8F4]" : "even:bg-[#F6F8FC]"}>
                  <td className="px-4 py-3.5">
                    <span className="block font-mono text-xs font-bold text-[#102A49]">{p.year}</span>
                    <span className="text-xs text-[#555E6B]">{p.phaseLabel}</span>
                  </td>
                  <td className="px-4 py-3.5">
                    <span
                      className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-bold ${
                        p.status === "Aktif Dönem"
                          ? "bg-[#DD3209] text-white"
                          : p.status === "Tamamlandı"
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-[#102A49]/10 text-[#102A49]"
                      }`}
                    >
                      {p.status}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-[#273444]">{p.activeGrades.join(", ")}</td>
                  <td className="px-4 py-3.5 text-[#555E6B]">{p.legacyGrades.join(", ")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
