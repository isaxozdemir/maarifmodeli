import { Breadcrumbs } from "@/components/Breadcrumbs";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Hakkımızda",
  description:
    "maarifmodeli.org bağımsız Türkiye Yüzyılı Maarif Modeli rehberlik, öğretim programı özeti ve öğretmen/veli araçları platformudur.",
  path: "/hakkimizda",
});

export default function HakkimizdaPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 pb-16">
      <Breadcrumbs items={[{ name: "Hakkımızda", path: "/hakkimizda" }]} />
      <h1 className="font-display text-3xl font-bold text-[#102A49]">Hakkımızda</h1>
      <div className="article-prose mt-6">
        <p>
          <strong>maarifmodeli.org</strong>, Türkiye Yüzyılı Maarif Modeli (TYMM) kapsamındaki
          öğretim programlarını, beceri ve değer çerçevelerini, kademeli geçiş takvimini ve
          sınıf içi ölçme yaklaşımlarını öğretmen, veli ve öğrenciler için sade, doğrulanmış ve
          uygulanabilir biçimde sunan bağımsız bir eğitim platformudur.
        </p>
        <h2>Bağımsızlık Bildirimi</h2>
        <p>
          Bu platform T.C. Millî Eğitim Bakanlığının resmî web sitesi değildir. Resmî mevzuat,
          güncel ders kitapları ve öğretim programı PDF dosyaları için her zaman{" "}
          <a href="https://tymm.meb.gov.tr" target="_blank" rel="noopener noreferrer">
            tymm.meb.gov.tr
          </a>{" "}
          adresi esas alınmalıdır.
        </p>
        <h2>Neler Sunuyoruz?</h2>
        <ul>
          <li>Okul öncesinden 12. sınıfa kadar 18 ders programı için yapılandırılmış özetler</li>
          <li>6 ücretsiz, tarayıcı tabanlı uygulama aracı (ders planı, rubrik, matris, sorgulama)</li>
          <li>42 kavramlık TYMM sözlüğü ve kategorilere ayrılmış SSS arşivi</li>
          <li>Düzenli olarak güncellenen sıfır kopya rehber, blog ve haber içerikleri</li>
        </ul>
      </div>
    </div>
  );
}
