"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const STEPS = [
  {
    num: 1,
    short: "Temel Yaklaşım",
    title: "Öğretim Programlarının Temel Yaklaşımı",
    summary:
      "Türkiye Yüzyılı Maarif Modeli, bilgiyi yalnızca ezberlenen bir içerik yığını değil; beceri, değer ve eğilimlerle birlikte anlam kazanan bütüncül bir yaşantı olarak kurgular.",
    bullets: [
      "Ezbere dayalı kapsam yerine yaklaşık %35 sadeleştirilmiş derin öğrenme",
      "Köklerden geleceğe anlayışıyla millî kimlik ve evrensel yetkinlik dengesi",
      "Disiplinler arası bağ kurmaya açık tematik ve sarmal program yapısı",
    ],
    href: "/model/temel-yaklasim",
    cta: "Temel Yaklaşımı Oku",
  },
  {
    num: 2,
    short: "Öğrenci Profili",
    title: "Öğrenci Profili: Yetkin ve Erdemli İnsan",
    summary:
      "Modelin nihai çıktısı olan öğrenci profili; zihinsel yetkinliği ahlaki olgunluk, estetik duyarlılık ve toplumsal sorumlulukla buluşturan on temel niteliğe dayanır.",
    bullets: [
      "Dört bütünlük alanı: Ontolojik, Epistemolojik, Zamansal ve Aksiyolojik",
      "10 profil niteliği: Ahlaklı, bilge, cesaretli, estetik, iradeli, merhametli, sağlıklı, sorgulayıcı, üretken ve vatansever",
      "Okul öncesinden 12. sınıfa kadar gelişim dönemine göre kademeli yapı",
    ],
    href: "/model/ogrenci-profili",
    cta: "Öğrenci Profilini İncele",
  },
  {
    num: 3,
    short: "Erdem-Değer-Eylem",
    title: "Erdem-Değer-Eylem Çerçevesi",
    summary:
      "Değerler öğrencinin yalnızca adını bildiği kavramlar olarak kalmaz; gözlemlenebilir eylemlere dönüştürülerek tüm derslerin öğrenme süreçlerine kaynaştırılır.",
    bullets: [
      "3 Çatı Değer: Adalet (D1), Saygı (D14) ve Sorumluluk (D16)",
      "Toplam 20 temel değer ve her birine bağlı eylem göstergeleri",
      "Nihai hedef: Huzurlu İnsan, Huzurlu Aile ve Toplum, Yaşanabilir Çevre",
    ],
    href: "/model/erdem-deger-eylem",
    cta: "20 Değeri Görüntüle",
  },
  {
    num: 4,
    short: "Beceriler",
    title: "Beceriler Çerçevesi",
    summary:
      "Kavramsal beceriler, alan becerileri, sosyal-duygusal öğrenme becerileri, 9 okuryazarlık alanı ve eğilimler tek bir ilişki ağı içinde çalışır.",
    bullets: [
      "KB1-KB3 Kavramsal Beceriler ve derse özgü Alan Becerileri doğrudan çıktıda yer alır",
      "SDB1 Benlik, SDB2 Sosyal Yaşam ve SDB3 Ortak/Birleşik Beceriler",
      "Bilgi, Dijital, Finansal, Görsel, Kültür, Vatandaşlık, Veri, Sürdürülebilirlik ve Sanat okuryazarlığı",
    ],
    href: "/model/beceriler",
    cta: "Beceri Ağını Aç",
  },
  {
    num: 5,
    short: "Bütüncül Eğitim",
    title: "Bütüncül Eğitim ve Süreç Odaklı Ölçme",
    summary:
      "Her öğrencinin hazırbulunuşluğu farklıdır. Farklılaştırma (zenginleştirme ve destekleme) ile süreç odaklı kanıtlar, tek sınav baskısını azaltmayı hedefler.",
    bullets: [
      "Ön değerlendirme ve köprü kurma ile yeni bilgiyi yaşamla ilişkilendirme",
      "Rubrik, performans görevi, öz ve akran değerlendirme formları",
      "Okul temelli planlama ve program dışı etkinliklerle esnek uygulama alanı",
    ],
    href: "/model/olcme-degerlendirme",
    cta: "Ölçme Yaklaşımını İncele",
  },
];

export function OverviewRail() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = STEPS[activeIdx];
  const fillPercent = (activeIdx / (STEPS.length - 1)) * 100;

  return (
    <section className="bg-white py-14 md:py-16" aria-labelledby="genel-bakis-heading">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="home-eyebrow">TÜRKİYE YÜZYILI MAARİF MODELİ&apos;NE</span>
            <h2 id="genel-bakis-heading" className="home-title">
              GENEL BAKIŞ
            </h2>
          </div>
          <Link
            href="/model"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#AE191B] hover:text-[#DD3209]"
          >
            Tüm Çerçeveyi Gör
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Horizontal numbered progress rail */}
        <div className="relative mb-8">
          <div
            className="absolute left-[10%] right-[10%] top-[18px] hidden h-1 overflow-hidden rounded-full bg-[#102A49]/10 sm:block"
            aria-hidden="true"
          >
            <div
              className="h-full bg-[#DD3209] transition-all duration-300"
              style={{ width: `${fillPercent}%` }}
            />
          </div>
          <ol className="relative grid grid-cols-2 gap-3 sm:grid-cols-5">
            {STEPS.map((step, idx) => {
              const isActive = idx === activeIdx;
              const isDone = idx < activeIdx;
              return (
                <li key={step.num}>
                  <button
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    aria-current={isActive ? "step" : undefined}
                    className="group flex w-full flex-col items-center gap-2 text-center"
                  >
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-full border-2 font-mono text-sm font-bold transition-all ${
                        isActive
                          ? "border-[#DD3209] bg-[#DD3209] text-white shadow-sm"
                          : isDone
                            ? "border-[#DD3209] bg-[#FCF8F4] text-[#DD3209]"
                            : "border-[#D6DEE1] bg-white text-[#555E6B] group-hover:border-[#102A49]"
                      }`}
                    >
                      {step.num}
                    </span>
                    <span
                      className={`text-xs font-semibold transition-colors sm:text-[13px] ${
                        isActive ? "text-[#DD3209]" : "text-[#102A49]"
                      }`}
                    >
                      {step.short}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Active step detail card */}
        <div className="grid grid-cols-1 gap-6 rounded-2xl border border-[#D6DEE1] bg-[#F6F8FC] p-6 md:grid-cols-12 md:p-8">
          <div className="md:col-span-7">
            <span className="inline-block rounded-full bg-[#102A49] px-3 py-1 font-mono text-xs font-semibold text-white">
              Adım {current.num} / {STEPS.length}
            </span>
            <h3 className="mt-3 font-display text-2xl font-bold text-[#102A49]">
              {current.title}
            </h3>
            <p className="mt-3 text-[15px] leading-relaxed text-[#273444]">
              {current.summary}
            </p>
            <div className="mt-5">
              <Link
                href={current.href}
                className="inline-flex items-center gap-2 rounded-lg bg-[#102A49] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#DD3209]"
              >
                {current.cta}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="md:col-span-5">
            <div className="h-full rounded-xl border border-[#D6DEE1] bg-white p-5">
              <p className="text-xs font-bold tracking-wider text-[#DD3209] uppercase">
                Öne Çıkan Esaslar
              </p>
              <ul className="mt-3 space-y-3 text-sm leading-relaxed text-[#273444]">
                {current.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-sm bg-[#F18826]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
