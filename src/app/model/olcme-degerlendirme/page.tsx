import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { buildBreadcrumbSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Ölçme ve Değerlendirme: Süreç Odaklı Kanıt ve Rubrikler",
  description:
    "TYMM ölçme ve değerlendirme yaklaşımı: ön değerlendirme, performans görevi, rubrik, öz ve akran değerlendirme ile farklılaştırma uygulamaları.",
  path: "/model/olcme-degerlendirme",
});

export default function OlcmeDegerlendirmePage() {
  return (
    <div className="pb-16">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Model Çerçevesi", path: "/model" },
          { name: "Ölçme ve Değerlendirme", path: "/model/olcme-degerlendirme" },
        ])}
      />
      <section className="border-b border-[#D6DEE1] bg-[#FCF8F4] py-10">
        <div className="mx-auto max-w-7xl px-4">
          <Breadcrumbs
            items={[
              { name: "Model Çerçevesi", path: "/model" },
              { name: "Ölçme ve Değerlendirme", path: "/model/olcme-degerlendirme" },
            ]}
          />
          <span className="home-eyebrow">Öğrenme Kanıtları</span>
          <h1 className="font-display text-3xl font-bold text-[#102A49] md:text-4xl">
            Süreç Odaklı Ölçme ve Değerlendirme
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#555E6B]">
            Maarif Modelinde ölçme yalnızca dönem sonu not üretmek için değil; öğrencinin
            öğrenme yolculuğunu izlemek, geri bildirim vermek ve öğretimi uyarlamak için
            kullanılır.
          </p>
        </div>
      </section>

      <div className="mx-auto mt-10 max-w-5xl space-y-8 px-4">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {[
            {
              title: "Ön Değerlendirme",
              desc: "Ünite başında öğrencinin hazırbulunuşluğunu ve kavram yanılgılarını belirler; not amaçlı değildir.",
            },
            {
              title: "Süreç İzleme ve Geri Bildirim",
              desc: "Gözlem formu, kontrol listesi, çıkış kartı ve mini tartışmalarla süreç içi ilerleme takip edilir.",
            },
            {
              title: "Performans Görevi ve Rubrik",
              desc: "Gerçek yaşam bağlamındaki ürünler açık ölçütlü dereceli puanlama anahtarıyla nesnel olarak değerlendirilir.",
            },
            {
              title: "Öz ve Akran Değerlendirme",
              desc: "Öğrencinin kendi öğrenme sürecini yansıtmasını ve akranlarına yapıcı geri bildirim sunmasını sağlar.",
            },
          ].map((item) => (
            <div key={item.title} className="rounded-2xl border border-[#D6DEE1] bg-white p-6">
              <h2 className="font-display text-lg font-bold text-[#102A49]">{item.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#555E6B]">{item.desc}</p>
            </div>
          ))}
        </div>

        <section className="rounded-2xl border border-[#D6DEE1] bg-[#102A49] p-6 text-white md:p-8">
          <h2 className="font-display text-2xl font-bold">
            Kendi Rubriğinizi ve Ders Planınızı Hemen Hazırlayın
          </h2>
          <p className="mt-2 text-sm text-white/85">
            Ücretsiz interaktif araçlarla 4 düzeyli ağırlıklı rubrik oluşturabilir, CSV
            indirebilir veya yazdırılabilir PDF çıktısı alabilirsiniz.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href="/araclar/rubrik-olusturucu"
              className="inline-flex items-center gap-2 rounded-lg bg-[#DD3209] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#AE191B]"
            >
              Rubrik Oluşturucu
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/araclar/ders-plani-olusturucu"
              className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/20"
            >
              Ders Planı Oluşturucu
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
