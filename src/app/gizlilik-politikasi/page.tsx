import { Breadcrumbs } from "@/components/Breadcrumbs";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Gizlilik Politikası",
  description: "maarifmodeli.org çerez, analitik ve yerel araç verisi gizlilik politikası.",
  path: "/gizlilik-politikasi",
});

export default function GizlilikPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 pb-16">
      <Breadcrumbs items={[{ name: "Gizlilik Politikası", path: "/gizlilik-politikasi" }]} />
      <h1 className="font-display text-3xl font-bold text-[#102A49]">Gizlilik Politikası</h1>
      <div className="article-prose mt-6">
        <h2>İnteraktif Araçlarda Veri İşleme</h2>
        <p>
          Ders Planı Oluşturucu, Rubrik Oluşturucu, Geçiş Takvimi Sorgulama, Beceri-Değer
          Matrisi, Müfredat Karşılaştırma ve Okuryazarlık Öz Değerlendirme araçlarında girdiğiniz
          tüm bilgiler yalnızca kendi tarayıcınızda işlenir ve hiçbir sunucuya gönderilmez.
        </p>
        <h2>Analitik ve Çerezler</h2>
        <p>
          Platformun performansını ölçmek ve hangi rehberlerin daha faydalı olduğunu anlamak
          amacıyla Google Analytics 4 anonimleştirilmiş istatistiksel ölçümleme (reklam çerezleri
          kapalı, Consent Mode v2 uyumlu) kullanılabilir.
        </p>
        <h2>İletişim</h2>
        <p>
          Gizlilikle ilgili sorularınız için <strong>iletisim@maarifmodeli.org</strong> adresine
          yazabilirsiniz.
        </p>
      </div>
    </div>
  );
}
