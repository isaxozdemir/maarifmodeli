import { Breadcrumbs } from "@/components/Breadcrumbs";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Editoryal İlkeler ve Doğrulama Politikası",
  description:
    "maarifmodeli.org içeriklerinde resmî kaynak doğrulama, özgünlük, güncellik ve şeffaflık standartları.",
  path: "/editoryal-ilke",
});

export default function EditoryalIlkePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 pb-16">
      <Breadcrumbs items={[{ name: "Editoryal İlkeler", path: "/editoryal-ilke" }]} />
      <h1 className="font-display text-3xl font-bold text-[#102A49]">
        Editoryal İlkeler ve Doğrulama Politikası
      </h1>
      <div className="article-prose mt-6">
        <h2>1. Yalnızca Resmî Kaynakla Doğrulama</h2>
        <p>
          Müfredat tarihleri, sınıf geçişleri, değer/beceri kodları ve ölçme esasları yalnızca
          <code>tymm.meb.gov.tr</code>, <code>meb.gov.tr</code>, <code>ttkb.meb.gov.tr</code>{" "}
          ve <code>osym.gov.tr</code> gibi resmî <code>.gov.tr</code> kaynaklarıyla çapraz
          kontrol edilerek yayımlanır.
        </p>
        <h2>2. Açıklanmamış Bilgide Tahmin Yasağı</h2>
        <p>
          Henüz MEB veya ÖSYM tarafından ilan edilmemiş sınav formatı, kontenjan veya takvim
          detayları kesin bilgi gibi sunulmaz; açıkça resmî kılavuzun beklendiği belirtilir.
        </p>
        <h2>3. Özgün ve Uygulanabilir Dil</h2>
        <p>
          Tüm yazılar kopya veya yüzeysel dolgu metinlerden uzak, doğrudan öğretmen ve velinin
          işini kolaylaştıran tablolar, somut örnekler ve net yanıtlarla hazırlanır.
        </p>
        <h2>4. Düzeltme ve Güncelleme</h2>
        <p>
          Bir yönetmelik değişikliği veya hatalı ifade tespit edildiğinde ilgili içerik aynı gün
          güncellenir ve değişiklik tarihi üst bilgide gösterilir.
        </p>
      </div>
    </div>
  );
}
