"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ChevronDown,
  ExternalLink,
  Menu,
  Search,
  X,
} from "lucide-react";

interface NavDropdown {
  label: string;
  href?: string;
  items: Array<{ label: string; href: string; desc?: string }>;
}

const NAV_ITEMS: Array<NavDropdown | { label: string; href: string }> = [
  { label: "Anasayfa", href: "/" },
  {
    label: "Model Çerçevesi",
    href: "/model",
    items: [
      { label: "Genel Bakış", href: "/model", desc: "Modelin 5 temel direği ve mimarisi" },
      { label: "Temel Yaklaşım", href: "/model/temel-yaklasim", desc: "Felsefe ve bütüncül eğitim" },
      { label: "Öğrenci Profili", href: "/model/ogrenci-profili", desc: "Yetkin ve erdemli insan" },
      { label: "Erdem-Değer-Eylem", href: "/model/erdem-deger-eylem", desc: "3 çatı değer ve 20 değer" },
      { label: "Beceriler Çerçevesi", href: "/model/beceriler", desc: "KB, SDB, 9 okuryazarlık, eğilimler" },
      { label: "Ölçme ve Değerlendirme", href: "/model/olcme-degerlendirme", desc: "Süreç odaklı kanıt ve rubrikler" },
    ],
  },
  { label: "Öğretim Programları", href: "/programlar" },
  {
    label: "Araçlar",
    href: "/araclar",
    items: [
      { label: "Geçiş Takvimi Sorgulama", href: "/araclar/gecis-takvimi-sorgulama", desc: "Sınıfınıza göre TYMM ve LGS/YKS etkisi" },
      { label: "TYMM Ders Planı Oluşturucu", href: "/araclar/ders-plani-olusturucu", desc: "Resmî şablonda yazdırılabilir plan" },
      { label: "Rubrik Oluşturucu", href: "/araclar/rubrik-olusturucu", desc: "Performans görevi puanlama anahtarı" },
      { label: "Beceri ve Değer Matrisi", href: "/araclar/beceri-deger-matrisi", desc: "Kod arama ve etkinlik eşleştirici" },
      { label: "Müfredat Karşılaştırma", href: "/araclar/mufredat-karsilastirma", desc: "Eski ve yeni program yan yana" },
      { label: "Okuryazarlık Öz Değerlendirme", href: "/araclar/okuryazarlik-oz-degerlendirme", desc: "9 okuryazarlık + 3 SDB profil analizi" },
    ],
  },
  { label: "Rehberler", href: "/rehberler" },
  {
    label: "Kaynaklar & Sözlük",
    items: [
      { label: "Resmî Kaynaklar", href: "/kaynaklar", desc: "Ortak Metin, kılavuzlar ve EBA/OGM" },
      { label: "Kavramlar Sözlüğü", href: "/sozluk", desc: "42 temel TYMM terimi" },
      { label: "Sıkça Sorulan Sorular", href: "/sss", desc: "Kategorilere göre 25+ yanıt" },
    ],
  },
  {
    label: "Blog & Haberler",
    items: [
      { label: "Günlük Blog", href: "/blog", desc: "Uygulama, sınıf içi örnek ve analizler" },
      { label: "Güncel Haberler", href: "/haberler", desc: "MEB geçiş ve kılavuz duyuruları" },
    ],
  },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMobileGroup, setOpenMobileGroup] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (!q) return;
    setMobileOpen(false);
    router.push(`/arama?q=${encodeURIComponent(q)}`);
  };

  return (
    <header className="w-full no-print">
      {/* Top crimson utility bar */}
      <div className="bg-[#AE191B] text-white/95">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-1.5 text-xs">
          <div className="flex items-center gap-2 overflow-hidden whitespace-nowrap">
            <span className="inline-block h-2 w-2 shrink-0 rounded-full bg-[#F18826]" />
            <span className="truncate font-medium">
              2026-2027 Aktif Sınıflar: Okul Öncesi, 1-3, 5-7, Hazırlık ve 9-11
            </span>
          </div>
          <div className="hidden items-center gap-4 whitespace-nowrap sm:flex">
            <Link
              href="/araclar/gecis-takvimi-sorgulama"
              className="font-medium text-white/90 transition-colors hover:text-white"
            >
              Geçiş Takvimi
            </Link>
            <Link
              href="/sozluk"
              className="font-medium text-white/90 transition-colors hover:text-white"
            >
              Sözlük
            </Link>
            <a
              href="https://tymm.meb.gov.tr/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded bg-white/15 px-2 py-0.5 font-semibold text-white transition-colors hover:bg-white/25"
            >
              tymm.meb.gov.tr
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Main crimson brand header */}
      <div className="tymm-banner">
        <div className="relative z-10 mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 md:py-5">
          <Link href="/" className="group flex items-center gap-3.5">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/30 bg-white/12 shadow-sm backdrop-blur-xs transition-transform group-hover:scale-[1.03] md:h-14 md:w-14">
              <svg
                viewBox="0 0 48 48"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="h-8 w-8 md:h-9 md:w-9"
                aria-hidden="true"
              >
                <rect
                  x="11"
                  y="11"
                  width="26"
                  height="26"
                  rx="2"
                  stroke="#FFFFFF"
                  strokeWidth="2.4"
                  transform="rotate(45 24 24)"
                />
                <rect
                  x="12"
                  y="12"
                  width="24"
                  height="24"
                  rx="2"
                  stroke="#F18826"
                  strokeWidth="2.2"
                />
                <circle cx="24" cy="24" r="5" fill="#FFFFFF" />
              </svg>
            </span>
            <div>
              <span className="block font-display text-lg leading-tight font-bold tracking-tight text-white md:text-2xl">
                Maarif Modeli
              </span>
              <span className="block text-[11px] font-medium tracking-wide text-white/85 md:text-xs">
                Türkiye Yüzyılı Maarif Modeli Rehber ve Uygulama Merkezi
              </span>
            </div>
          </Link>

          <form
            onSubmit={handleSearch}
            className="hidden w-full max-w-xs items-center overflow-hidden rounded-full border border-white/30 bg-white/15 backdrop-blur-xs md:flex"
            role="search"
          >
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Kavram, ders, rehber veya araç ara..."
              aria-label="Sitede ara"
              className="w-full bg-transparent px-4 py-2 text-sm text-white placeholder-white/75 focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Ara"
              className="px-3.5 py-2 text-white/90 transition-colors hover:text-white"
            >
              <Search className="h-4 w-4" />
            </button>
          </form>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Menüyü kapat" : "Menüyü aç"}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/30 bg-white/10 text-white lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Desktop navigation strip inside crimson banner */}
        <nav
          aria-label="Ana menü"
          className="relative z-20 hidden border-t border-white/20 bg-black/15 lg:block"
        >
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4">
            <ul className="flex items-center gap-0.5">
              {NAV_ITEMS.map((item) => {
                if (!("items" in item)) {
                  return (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        className="inline-flex items-center px-3.5 py-3 text-[13.5px] font-semibold whitespace-nowrap text-white/95 transition-colors hover:bg-white/12 hover:text-white"
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                }

                return (
                  <li key={item.label} className="group relative">
                    {item.href ? (
                      <Link
                        href={item.href}
                        className="inline-flex items-center gap-1 px-3.5 py-3 text-[13.5px] font-semibold whitespace-nowrap text-white/95 transition-colors hover:bg-white/12 hover:text-white"
                      >
                        <span>{item.label}</span>
                        <ChevronDown className="h-3.5 w-3.5 opacity-85" aria-hidden="true" />
                      </Link>
                    ) : (
                      <button
                        type="button"
                        className="inline-flex items-center gap-1 px-3.5 py-3 text-[13.5px] font-semibold whitespace-nowrap text-white/95 transition-colors hover:bg-white/12 hover:text-white"
                      >
                        <span>{item.label}</span>
                        <ChevronDown className="h-3.5 w-3.5 opacity-85" aria-hidden="true" />
                      </button>
                    )}

                    <div className="invisible absolute left-0 top-full w-72 translate-y-1 rounded-b-xl border border-[#D6DEE1] bg-white p-2 opacity-0 shadow-xl transition-all duration-150 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                      {item.items.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          className="block rounded-lg px-3 py-2.5 transition-colors hover:bg-[#FCF8F4]"
                        >
                          <span className="block text-sm font-semibold text-[#102A49]">
                            {sub.label}
                          </span>
                          {sub.desc && (
                            <span className="mt-0.5 block text-xs text-[#555E6B]">
                              {sub.desc}
                            </span>
                          )}
                        </Link>
                      ))}
                    </div>
                  </li>
                );
              })}
            </ul>

            <Link
              href="/araclar/ders-plani-olusturucu"
              className="my-1.5 inline-flex items-center rounded-full bg-white px-3.5 py-1.5 text-xs font-bold whitespace-nowrap text-[#AE191B] shadow-xs transition-colors hover:bg-[#FCF8F4]"
            >
              Ders Planı Oluştur
            </Link>
          </div>
        </nav>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="border-b border-[#D6DEE1] bg-white shadow-lg lg:hidden">
          <div className="mx-auto max-w-7xl px-4 py-4">
            <form onSubmit={handleSearch} className="mb-3 flex items-center gap-2">
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Kavram, ders veya rehber ara..."
                className="flex-1 rounded-lg border border-[#D6DEE1] bg-[#F6F8FC] px-3 py-2 text-sm text-[#102A49] focus:border-[#DD3209] focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-lg bg-[#DD3209] px-3.5 py-2 text-sm font-semibold text-white"
              >
                Ara
              </button>
            </form>

            <ul className="divide-y divide-[#F0EFEB]">
              {NAV_ITEMS.map((item) => {
                if (!("items" in item)) {
                  return (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="block py-3 text-sm font-semibold text-[#102A49]"
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                }
                const expanded = openMobileGroup === item.label;
                return (
                  <li key={item.label}>
                    <button
                      type="button"
                      onClick={() => setOpenMobileGroup(expanded ? null : item.label)}
                      className="flex w-full items-center justify-between py-3 text-sm font-semibold text-[#102A49]"
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-4 w-4 text-[#DD3209] transition-transform ${
                          expanded ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {expanded && (
                      <ul className="mb-2 space-y-1 rounded-lg bg-[#F6F8FC] p-2">
                        {item.items.map((sub) => (
                          <li key={sub.href}>
                            <Link
                              href={sub.href}
                              onClick={() => setMobileOpen(false)}
                              className="block rounded-md px-3 py-2 text-sm font-medium text-[#273444] hover:bg-white hover:text-[#DD3209]"
                            >
                              {sub.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      )}
    </header>
  );
}
