"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

interface HeroSlide {
  id: string;
  tabLabel: string;
  eyebrow: string;
  title: string;
  points: string[];
  ctaLabel: string;
  ctaHref: string;
  secondaryLabel: string;
  secondaryHref: string;
  accent: string;
  diagram: "hub" | "approach" | "profile" | "values" | "skills" | "holistic";
}

const SLIDES: HeroSlide[] = [
  {
    id: "maarif-modeli",
    tabLabel: "Maarif Modeli",
    eyebrow: "2026-2027 Eğitim Öğretim Yılı",
    title: "Türkiye Yüzyılı Maarif Modeli Rehber ve Uygulama Merkezi",
    points: [
      "Ezber yerine öğrenme çıktısı, süreç bileşenleri ve beceri temelli eğitim yaklaşımı.",
      "2026-2027 döneminde Okul Öncesi, 1-3, 5-7, Hazırlık ve 9-11. sınıflarda aktif uygulama.",
      "Öğretmenler için ders planı ve rubrik oluşturucular, veli ve öğrenciler için sade kılavuzlar.",
    ],
    ctaLabel: "Sınıfımın Durumunu Sorgula",
    ctaHref: "/araclar/gecis-takvimi-sorgulama",
    secondaryLabel: "Ders Planı Oluştur",
    secondaryHref: "/araclar/ders-plani-olusturucu",
    accent: "#DD3209",
    diagram: "hub",
  },
  {
    id: "temel-yaklasim",
    tabLabel: "Temel Yaklaşım",
    eyebrow: "Felsefi Altyapı",
    title: "Öğretim Programlarının Temel Yaklaşımı",
    points: [
      "Millî ve manevi değerlerle evrensel bilgi ve becerileri dengeli biçimde bütünleştirir.",
      "Sadece bilgiyi aktaran değil; sorgulayan, araştıran ve sorumluluk alan nesiller hedefler.",
      "Sadeleştirilmiş (%35 civarı yoğunluk azaltımı) ve derinlemesine öğrenmeyi önceleyen yapı.",
    ],
    ctaLabel: "Temel Yaklaşımı İncele",
    ctaHref: "/model/temel-yaklasim",
    secondaryLabel: "Müfredat Karşılaştır",
    secondaryHref: "/araclar/mufredat-karsilastirma",
    accent: "#102A49",
    diagram: "approach",
  },
  {
    id: "ogrenci-profili",
    tabLabel: "Öğrenci Profili",
    eyebrow: "Nihai Eğitim Hedefi",
    title: "Öğrenci Profili: Yetkin ve Erdemli İnsan",
    points: [
      "Ontolojik bütünlük: Ruh ve beden dengesi içinde sağlıklı gelişim.",
      "Epistemolojik bütünlük: Bilgi, beceri ve bilgelik birlikteliği.",
      "Zamansal bütünlük ve aksiyolojik olgunluk: Köklerden geleceğe değer bilinci.",
    ],
    ctaLabel: "10 Profil Niteliğini Gör",
    ctaHref: "/model/ogrenci-profili",
    secondaryLabel: "Kavramlar Sözlüğü",
    secondaryHref: "/sozluk",
    accent: "#445890",
    diagram: "profile",
  },
  {
    id: "erdem-deger-eylem",
    tabLabel: "Erdem-Değer-Eylem",
    eyebrow: "Değerler Eğitimi",
    title: "Erdem-Değer-Eylem Çerçevesi",
    points: [
      "Üç çatı değer etrafında örgütlenen 20 değer: Adalet, Saygı ve Sorumluluk.",
      "Değerler ayrı bir ders değil, tüm öğretim programlarına kaynaşık olarak işlenir.",
      "Hedef: Eylemlerden değerlere, değerlerden erdemli insana ve huzurlu topluma ulaşmak.",
    ],
    ctaLabel: "20 Değeri Keşfet",
    ctaHref: "/model/erdem-deger-eylem",
    secondaryLabel: "Beceri-Değer Matrisi",
    secondaryHref: "/araclar/beceri-deger-matrisi",
    accent: "#AE191B",
    diagram: "values",
  },
  {
    id: "beceriler",
    tabLabel: "Beceriler",
    eyebrow: "Sarmal Beceri Mimarisi",
    title: "Beceriler Çerçevesi",
    points: [
      "Kavramsal Beceriler (KB) ve Alan Becerileri doğrudan öğrenme çıktılarında yer alır.",
      "Sosyal-Duygusal Öğrenme (SDB) ve 9 Okuryazarlık Becerisi programlar arası bileşendir.",
      "Eğilimler, öğrenme yaşantılarında tüm becerilerin tetikleyicisi olarak çalışır.",
    ],
    ctaLabel: "Beceriler Çerçevesi",
    ctaHref: "/model/beceriler",
    secondaryLabel: "Öz Değerlendirme Testi",
    secondaryHref: "/araclar/okuryazarlik-oz-degerlendirme",
    accent: "#F18826",
    diagram: "skills",
  },
  {
    id: "butuncul-egitim",
    tabLabel: "Bütüncül Eğitim",
    eyebrow: "Okul, Aile ve Toplum",
    title: "Bütüncül Eğitim ve Süreç Odaklı Ölçme",
    points: [
      "Öğrencinin zihinsel, sosyal, duygusal, fiziksel ve ahlaki gelişimini birlikte destekler.",
      "Zenginleştirme ve destekleme ile her öğrencinin hızına uygun farklılaştırma sunar.",
      "Yalnızca yazılı not değil; performans görevi, rubrik ve öz değerlendirme kanıtlarını kullanır.",
    ],
    ctaLabel: "Ölçme ve Değerlendirme",
    ctaHref: "/model/olcme-degerlendirme",
    secondaryLabel: "Rubrik Oluştur",
    secondaryHref: "/araclar/rubrik-olusturucu",
    accent: "#102A49",
    diagram: "holistic",
  },
];

function SlideDiagram({ type }: { type: HeroSlide["diagram"] }) {
  if (type === "hub") {
    return (
      <svg viewBox="0 0 380 300" className="h-full w-full max-w-sm" role="img" aria-label="TYMM bileşen şeması">
        <defs>
          <linearGradient id="hubGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#DD3209" />
            <stop offset="100%" stopColor="#AE191B" />
          </linearGradient>
        </defs>
        <circle cx="190" cy="150" r="118" fill="none" stroke="#D6DEE1" strokeWidth="1.5" strokeDasharray="5 5" />
        <line x1="190" y1="150" x2="190" y2="42" stroke="#D6DEE1" strokeWidth="2" />
        <line x1="190" y1="150" x2="296" y2="108" stroke="#D6DEE1" strokeWidth="2" />
        <line x1="190" y1="150" x2="264" y2="238" stroke="#D6DEE1" strokeWidth="2" />
        <line x1="190" y1="150" x2="116" y2="238" stroke="#D6DEE1" strokeWidth="2" />
        <line x1="190" y1="150" x2="84" y2="108" stroke="#D6DEE1" strokeWidth="2" />
        <circle cx="190" cy="150" r="52" fill="url(#hubGrad)" />
        <text x="190" y="145" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700">MAARİF</text>
        <text x="190" y="163" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="600">MODELİ</text>
        {[
          { x: 190, y: 42, label: "Temel Yaklaşım", fill: "#102A49" },
          { x: 300, y: 108, label: "Öğrenci Profili", fill: "#445890" },
          { x: 266, y: 240, label: "Erdem-Değer", fill: "#AE191B" },
          { x: 114, y: 240, label: "Beceriler", fill: "#F18826" },
          { x: 80, y: 108, label: "Bütüncül Eğitim", fill: "#102A49" },
        ].map((node) => (
          <g key={node.label}>
            <rect
              x={node.x - 54}
              y={node.y - 18}
              width="108"
              height="36"
              rx="10"
              fill={node.fill}
            />
            <text
              x={node.x}
              y={node.y + 4}
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="10.5"
              fontWeight="600"
            >
              {node.label}
            </text>
          </g>
        ))}
      </svg>
    );
  }

  if (type === "values") {
    return (
      <svg viewBox="0 0 380 300" className="h-full w-full max-w-sm" role="img" aria-label="Çatı değerler şeması">
        <rect x="65" y="42" width="250" height="44" rx="12" fill="#102A49" />
        <text x="190" y="69" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700">
          3 ÇATI DEĞER
        </text>
        {[
          { x: 34, label: "ADALET", sub: "D1", fill: "#DD3209" },
          { x: 140, label: "SAYGI", sub: "D14", fill: "#445890" },
          { x: 246, label: "SORUMLULUK", sub: "D16", fill: "#AE191B" },
        ].map((box) => (
          <g key={box.label}>
            <rect x={box.x} y="108" width="100" height="72" rx="12" fill={box.fill} />
            <text x={box.x + 50} y="138" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="700">
              {box.label}
            </text>
            <text x={box.x + 50} y="158" textAnchor="middle" fill="#FFE7E0" fontSize="11" fontWeight="600">
              {box.sub}
            </text>
          </g>
        ))}
        <rect x="34" y="206" width="312" height="52" rx="12" fill="#FCF8F4" stroke="#D6DEE1" strokeWidth="1.5" />
        <text x="190" y="229" textAnchor="middle" fill="#102A49" fontSize="11.5" fontWeight="700">
          Eylemlerden Değerlere, Değerlerden Erdemli İnsana
        </text>
        <text x="190" y="246" textAnchor="middle" fill="#555E6B" fontSize="10.5">
          Toplam 20 değer tüm derslere kaynaşık işlenir
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 380 300" className="h-full w-full max-w-sm" role="img" aria-label="Beceri katmanları şeması">
      {[
        { y: 34, w: 312, x: 34, bg: "#102A49", label: "ÖĞRENCİ PROFİLİ", sub: "Yetkin ve Erdemli İnsan" },
        { y: 94, w: 276, x: 52, bg: "#DD3209", label: "KAVRAMSAL & ALAN BECERİLERİ", sub: "Doğrudan Öğrenme Çıktılarında" },
        { y: 154, w: 240, x: 70, bg: "#445890", label: "9 OKURYAZARLIK & SDB", sub: "Programlar Arası Bileşenler" },
        { y: 214, w: 204, x: 88, bg: "#F18826", label: "EĞİLİMLER & DEĞERLER", sub: "Tüm Becerilerin Tetikleyicisi" },
      ].map((row) => (
        <g key={row.label}>
          <rect x={row.x} y={row.y} width={row.w} height="48" rx="12" fill={row.bg} />
          <text x="190" y={row.y + 21} textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">
            {row.label}
          </text>
          <text x="190" y={row.y + 37} textAnchor="middle" fill="rgba(255,255,255,0.88)" fontSize="9.8">
            {row.sub}
          </text>
        </g>
      ))}
    </svg>
  );
}

export function HeroShowcase() {
  const [active, setActive] = useState(0);
  const slide = SLIDES[active];

  const prev = () => setActive((i) => (i - 1 + SLIDES.length) % SLIDES.length);
  const next = () => setActive((i) => (i + 1) % SLIDES.length);

  return (
    <section className="relative border-b border-[#D6DEE1] bg-[#FCF8F4]">
      <div className="seljuk-dots">
        <div className="mx-auto max-w-7xl px-4 py-10 md:py-14">
          <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <span className="home-eyebrow">{slide.eyebrow}</span>
              <h1 className="font-display text-3xl leading-[1.15] font-bold tracking-tight text-[#102A49] sm:text-4xl lg:text-[2.75rem]">
                {slide.title}
              </h1>
              <ul className="mt-5 space-y-2.5 text-[15px] leading-relaxed text-[#273444]">
                {slide.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-2 w-2 shrink-0 rounded-full"
                      style={{ backgroundColor: slide.accent }}
                      aria-hidden="true"
                    />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href={slide.ctaHref}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#DD3209] px-5 py-3 text-sm font-bold text-white shadow-xs transition-colors hover:bg-[#AE191B]"
                >
                  {slide.ctaLabel}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href={slide.secondaryHref}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#D6DEE1] bg-white px-5 py-3 text-sm font-semibold text-[#102A49] transition-colors hover:border-[#102A49]"
                >
                  {slide.secondaryLabel}
                </Link>
              </div>
            </div>

            <div className="flex items-center justify-center lg:col-span-5">
              <div className="relative flex w-full max-w-md items-center justify-center rounded-2xl border border-[#D6DEE1] bg-white p-5 shadow-sm">
                <SlideDiagram type={slide.diagram} />
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Önceki slayt"
                  className="absolute left-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-[#D6DEE1] bg-white/95 text-[#102A49] shadow-xs transition-colors hover:border-[#DD3209] hover:text-[#DD3209]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Sonraki slayt"
                  className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-[#D6DEE1] bg-white/95 text-[#102A49] shadow-xs transition-colors hover:border-[#DD3209] hover:text-[#DD3209]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* tymm.meb.gov.tr style hero tabs */}
          <div
            role="tablist"
            aria-label="Maarif Modeli temel bölümler"
            className="mt-8 grid grid-cols-2 gap-2 border-t border-[#D6DEE1] pt-5 sm:grid-cols-3 lg:grid-cols-6"
          >
            {SLIDES.map((item, idx) => {
              const isActive = idx === active;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActive(idx)}
                  className={`rounded-lg border px-3 py-2.5 text-left text-xs font-semibold transition-all ${
                    isActive
                      ? "border-[#DD3209] bg-[#DD3209] text-white shadow-xs"
                      : "border-[#D6DEE1] bg-white text-[#102A49] hover:border-[#DD3209]/60 hover:text-[#DD3209]"
                  }`}
                >
                  <span
                    className={`mr-1.5 font-mono text-[11px] ${
                      isActive ? "text-white/80" : "text-[#8A94A6]"
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  {item.tabLabel}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
