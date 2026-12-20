import Link from "next/link";
import { ExternalLink } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-[#D6DEE1] bg-[#F0EFEB] text-[#273444] no-print">
      <div className="mx-auto max-w-7xl px-4 py-12 md:py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#DD3209]">
                <svg
                  viewBox="0 0 48 48"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  aria-hidden="true"
                >
                  <rect
                    x="11"
                    y="11"
                    width="26"
                    height="26"
                    rx="2"
                    stroke="#FFFFFF"
                    strokeWidth="2.6"
                    transform="rotate(45 24 24)"
                  />
                  <circle cx="24" cy="24" r="5" fill="#FFFFFF" />
                </svg>
              </span>
              <div>
                <p className="font-display text-base font-bold text-[#102A49]">
                  maarifmodeli.org
                </p>
                <p className="text-xs text-[#555E6B]">TYMM Rehber & Uygulama Portalı</p>
              </div>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-[#555E6B]">
              Türkiye Yüzyılı Maarif Modeli kapsamında öğretmen, veli ve öğrenciler için
              hazırlanmış bağımsız eğitim ve müfredat rehberlik platformudur. T.C. Millî Eğitim
              Bakanlığının resmî sitesi değildir; tüm veriler resmî{" "}
              <a
                href="https://tymm.meb.gov.tr"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#AE191B] hover:underline"
              >
                tymm.meb.gov.tr
              </a>{" "}
              kaynaklarından doğrulanarak sunulur.
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold text-[#102A49]">
              Model & Programlar
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/model" className="text-[#445890] hover:text-[#DD3209]">
                  Genel Bakış
                </Link>
              </li>
              <li>
                <Link href="/model/temel-yaklasim" className="text-[#445890] hover:text-[#DD3209]">
                  Temel Yaklaşım
                </Link>
              </li>
              <li>
                <Link href="/model/ogrenci-profili" className="text-[#445890] hover:text-[#DD3209]">
                  Öğrenci Profili
                </Link>
              </li>
              <li>
                <Link href="/model/erdem-deger-eylem" className="text-[#445890] hover:text-[#DD3209]">
                  Erdem-Değer-Eylem Çerçevesi
                </Link>
              </li>
              <li>
                <Link href="/model/beceriler" className="text-[#445890] hover:text-[#DD3209]">
                  Beceriler Çerçevesi
                </Link>
              </li>
              <li>
                <Link href="/model/olcme-degerlendirme" className="text-[#445890] hover:text-[#DD3209]">
                  Ölçme ve Değerlendirme
                </Link>
              </li>
              <li>
                <Link href="/programlar" className="text-[#445890] hover:text-[#DD3209]">
                  18 Öğretim Programı
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold text-[#102A49]">
              Araçlar & Kaynaklar
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link
                  href="/araclar/gecis-takvimi-sorgulama"
                  className="text-[#445890] hover:text-[#DD3209]"
                >
                  Geçiş Takvimi Sorgulama
                </Link>
              </li>
              <li>
                <Link
                  href="/araclar/ders-plani-olusturucu"
                  className="text-[#445890] hover:text-[#DD3209]"
                >
                  Ders Planı Oluşturucu
                </Link>
              </li>
              <li>
                <Link
                  href="/araclar/rubrik-olusturucu"
                  className="text-[#445890] hover:text-[#DD3209]"
                >
                  Rubrik Oluşturucu
                </Link>
              </li>
              <li>
                <Link
                  href="/araclar/beceri-deger-matrisi"
                  className="text-[#445890] hover:text-[#DD3209]"
                >
                  Beceri ve Değer Matrisi
                </Link>
              </li>
              <li>
                <Link
                  href="/araclar/mufredat-karsilastirma"
                  className="text-[#445890] hover:text-[#DD3209]"
                >
                  Müfredat Karşılaştırma
                </Link>
              </li>
              <li>
                <Link
                  href="/araclar/okuryazarlik-oz-degerlendirme"
                  className="text-[#445890] hover:text-[#DD3209]"
                >
                  Okuryazarlık Öz Değerlendirme
                </Link>
              </li>
              <li>
                <Link href="/sozluk" className="text-[#445890] hover:text-[#DD3209]">
                  Kavramlar Sözlüğü
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold text-[#102A49]">
              Resmî Kaynaklar & Kurumsal
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              {[
                { label: "TYMM Resmî Portalı", href: "https://tymm.meb.gov.tr" },
                { label: "T.C. Millî Eğitim Bakanlığı", href: "https://www.meb.gov.tr" },
                { label: "Talim ve Terbiye Kurulu", href: "https://ttkb.meb.gov.tr" },
                { label: "EBA Eğitim Bilişim Ağı", href: "https://www.eba.gov.tr" },
                { label: "OGM Materyal", href: "https://ogmmateryal.eba.gov.tr" },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#445890] hover:text-[#DD3209]"
                  >
                    {link.label}
                    <ExternalLink className="h-3 w-3 opacity-70" aria-hidden="true" />
                  </a>
                </li>
              ))}
              <li className="pt-2 border-t border-[#D6DEE1]">
                <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs">
                  <Link href="/hakkimizda" className="text-[#555E6B] hover:text-[#DD3209]">
                    Hakkımızda
                  </Link>
                  <Link href="/editoryal-ilke" className="text-[#555E6B] hover:text-[#DD3209]">
                    Editoryal İlkeler
                  </Link>
                  <Link href="/iletisim" className="text-[#555E6B] hover:text-[#DD3209]">
                    İletişim
                  </Link>
                  <Link href="/gizlilik-politikasi" className="text-[#555E6B] hover:text-[#DD3209]">
                    Gizlilik
                  </Link>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[#D6DEE1] pt-6 text-xs text-[#555E6B] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} maarifmodeli.org. Tüm özgün içerik ve araçlar bilgilendirme amaçlıdır.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/sss" className="hover:text-[#DD3209]">
              SSS
            </Link>
            <Link href="/rss.xml" className="hover:text-[#DD3209]">
              RSS
            </Link>
            <Link href="/llms.txt" className="hover:text-[#DD3209]">
              llms.txt
            </Link>
            <Link href="/sitemap.xml" className="hover:text-[#DD3209]">
              Site Haritası
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
