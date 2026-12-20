import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { buildBreadcrumbSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Temel Yaklaşım ve Bütüncül Eğitim Felsefesi",
  description:
    "Türkiye Yüzyılı Maarif Modelinin felsefi temelleri, %35 sadeleştirme ilkesi, Köklerden Geleceğe yaklaşımı ve eski müfredatla karşılaştırması.",
  path: "/model/temel-yaklasim",
});

export default function TemelYaklasimPage() {
  return (
    <div className="pb-16">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Model Çerçevesi", path: "/model" },
          { name: "Temel Yaklaşım", path: "/model/temel-yaklasim" },
        ])}
      />
      <section className="border-b border-[#D6DEE1] bg-[#FCF8F4] py-10">
        <div className="mx-auto max-w-7xl px-4">
          <Breadcrumbs
            items={[
              { name: "Model Çerçevesi", path: "/model" },
              { name: "Temel Yaklaşım", path: "/model/temel-yaklasim" },
            ]}
          />
          <span className="home-eyebrow">Felsefi Altyapı</span>
          <h1 className="font-display text-3xl font-bold text-[#102A49] md:text-4xl">
            Öğretim Programlarının Temel Yaklaşımı
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#555E6B]">
            Bilgiyi tek başına ezberleten içerik yükü yerine; beceri, değer ve eğilimlerle
            desteklenen, yaşamla doğrudan bağ kuran bütüncül eğitim mimarisi.
          </p>
        </div>
      </section>

      <div className="mx-auto mt-10 max-w-5xl space-y-8 px-4">
        <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {[
            {
              title: "Sadeleştirme ve Derinleşme",
              body: "Mükerrer konu ve ayrıntılar ayıklanarak müfredat yoğunluğu yaklaşık %35 azaltılmıştır. Açılan zaman uygulama, tartışma ve proje derinliğine ayrılır.",
            },
            {
              title: "Köklerden Geleceğe",
              body: "Tarihsel ve kültürel birikim ile bilimsel-teknolojik yenilikçilik birbirinin karşıtı değil, birbirini besleyen iki tamamlayıcı eksen olarak ele alınır.",
            },
            {
              title: "Bütüncül Gelişim",
              body: "İnsanın zihinsel, sosyal, duygusal, fiziksel ve ahlaki gelişimi tek bir bütünlük içinde planlanır ve okul-aile iş birliğiyle güçlendirilir.",
            },
          ].map((c) => (
            <div key={c.title} className="rounded-2xl border border-[#D6DEE1] bg-[#F6F8FC] p-6">
              <h2 className="font-display text-lg font-bold text-[#102A49]">{c.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#273444]">{c.body}</p>
            </div>
          ))}
        </section>

        <section className="overflow-x-auto rounded-2xl border border-[#D6DEE1] bg-white shadow-xs">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-[#102A49] text-white">
                <th className="px-4 py-3 text-left font-semibold">Boyut</th>
                <th className="px-4 py-3 text-left font-semibold">Önceki Yaklaşım</th>
                <th className="bg-[#AE191B] px-4 py-3 text-left font-semibold">
                  Maarif Modeli (TYMM)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D6DEE1]">
              {[
                ["Program Dili", "Ayrık kazanım maddeleri", "Öğrenme çıktısı ve süreç bileşenleri"],
                ["İçerik Yoğunluğu", "Geniş ve tekrarlı konu listesi", "Sadeleştirilmiş içerik ve derin uygulama"],
                ["Değerler Eğitimi", "Sınırlı ünite veya afiş düzeyi", "Tüm derslere kaynaşık Erdem-Değer-Eylem"],
                ["Öğrenci Rolü", "Bilgiyi alan ve tekrarlayan", "Sorgulayan, kanıt sunan ve üreten"],
                ["Ölçme", "Tekil yazılı sınav ağırlıklı", "Süreç odaklı öğrenme kanıtları ve rubrik"],
                ["Esneklik", "Merkezi sabit akış", "Zenginleştirme, destekleme ve okul temelli planlama"],
              ].map(([dim, prev, next]) => (
                <tr key={dim} className="even:bg-[#F6F8FC]">
                  <td className="px-4 py-3 font-bold text-[#102A49]">{dim}</td>
                  <td className="px-4 py-3 text-[#555E6B]">{prev}</td>
                  <td className="px-4 py-3 font-medium text-[#102A49]">{next}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/model/ogrenci-profili"
            className="inline-flex items-center gap-2 rounded-lg bg-[#DD3209] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#AE191B]"
          >
            Öğrenci Profiline Geç
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/araclar/mufredat-karsilastirma"
            className="inline-flex items-center gap-2 rounded-lg border border-[#D6DEE1] bg-white px-5 py-2.5 text-sm font-semibold text-[#102A49] hover:border-[#102A49]"
          >
            Ders Bazlı Karşılaştırma Aracı
          </Link>
        </div>
      </div>
    </div>
  );
}
