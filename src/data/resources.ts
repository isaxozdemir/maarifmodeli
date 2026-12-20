import type { ResourceItem } from "@/types/content";

export const RESOURCES: ResourceItem[] = [
  {
    id: "ortak-metin",
    title: "Türkiye Yüzyılı Maarif Modeli Ortak Metni",
    description:
      "Modelin felsefesini, öğrenci profilini, Erdem-Değer-Eylem Çerçevesini, beceriler ve ölçme yaklaşımını içeren ana referans doküman.",
    category: "Ortak Metin ve Programlar",
    audience: ["Öğretmen", "Yönetici", "Veli"],
    format: "PDF",
    url: "https://tymm.meb.gov.tr/upload/brosur/ortak_metin.pdf",
    source: "tymm.meb.gov.tr",
    highlight: true,
  },
  {
    id: "ogretim-programlari",
    title: "Öğretim Programları Portalı (Tüm Dersler)",
    description:
      "Okul öncesinden liseye kadar tüm zorunlu ve seçmeli derslerin güncel öğrenme çıktıları, tema içerikleri ve uygulama ilkeleri.",
    category: "Ortak Metin ve Programlar",
    audience: ["Öğretmen", "Yönetici"],
    format: "Web / PDF",
    url: "https://tymm.meb.gov.tr/ogretim-programlari",
    source: "tymm.meb.gov.tr",
    highlight: true,
  },
  {
    id: "ders-kitaplari",
    title: "TYMM Ders Kitapları Arşivi",
    description:
      "Yeni müfredata göre hazırlanmış ve kademeli olarak okutulan sınıf düzeyi ders kitapları ve öğretmen kılavuz kitapları.",
    category: "Ders Kitapları ve Materyal",
    audience: ["Öğretmen", "Öğrenci", "Veli"],
    format: "Dijital Kitap",
    url: "https://tymm.meb.gov.tr/ders-kitaplari",
    source: "tymm.meb.gov.tr",
    highlight: true,
  },
  {
    id: "farklilastirma-kitaplari",
    title: "Farklılaştırma Etkinlik Kitapları",
    description:
      "Sınıf içi zenginleştirme ve destekleme uygulamaları için branşlara göre hazırlanmış örnek etkinlik setleri.",
    category: "Ders Kitapları ve Materyal",
    audience: ["Öğretmen"],
    format: "PDF / Kitap",
    url: "https://tymm.meb.gov.tr/etkinlik-kitaplari",
    source: "tymm.meb.gov.tr",
  },
  {
    id: "program-okuryazarligi",
    title: "Program Okuryazarlığı Kılavuzları",
    description:
      "Öğretmenlerin yeni öğretim programındaki kodları, öğrenme çıktılarını ve süreç bileşenlerini okuma ve planlama kılavuzları.",
    category: "Kılavuzlar",
    audience: ["Öğretmen", "Yönetici"],
    format: "PDF",
    url: "https://tymm.meb.gov.tr/program-okuryazarligi-kilavuzlari",
    source: "tymm.meb.gov.tr",
    highlight: true,
  },
  {
    id: "veli-ogrenci-kilavuzu",
    title: "Veli ve Öğrenci Bilgilendirme Kılavuzları",
    description:
      "Yeni müfredatın evde nasıl destekleneceğini, ölçme yaklaşımındaki değişimi ve okul iş birliğini sade dille açıklayan kılavuzlar.",
    category: "Veli ve Öğrenci",
    audience: ["Veli", "Öğrenci"],
    format: "PDF",
    url: "https://tymm.meb.gov.tr/veli-ogrenci-bilgilendirme-kilavuzlari",
    source: "tymm.meb.gov.tr",
    highlight: true,
  },
  {
    id: "soru-yazim-kilavuzu",
    title: "Çoktan Seçmeli Soru Yazım Kılavuzu",
    description:
      "Beceri ve bağlam temelli çoktan seçmeli madde yazım ilkelerini ve örnek değerlendirme yapılarını açıklayan resmî kılavuz.",
    category: "Kılavuzlar",
    audience: ["Öğretmen", "Yönetici"],
    format: "PDF",
    url: "https://tymm.meb.gov.tr/upload/kilavuz/coktan-secmeli-soru-yazim-kilavuzu.pdf",
    source: "tymm.meb.gov.tr",
  },
  {
    id: "taslak-cerceve-planlari",
    title: "Taslak Çerçeve Planları (Temel Eğitim ve Ortaöğretim)",
    description:
      "Derslere göre yıllık planlamada kullanılabilecek hafta-tema dağılımları ve okul temelli planlama önerileri.",
    category: "Kılavuzlar",
    audience: ["Öğretmen", "Yönetici"],
    format: "Web / Belge",
    url: "https://tymm.meb.gov.tr/taslak-cerceve-planlari/temel-egitim",
    source: "tymm.meb.gov.tr",
  },
  {
    id: "egitim-videolari",
    title: "TYMM Eğitim ve Sınıf İçi Örnek Ders Videoları",
    description:
      "Alan uzmanları tarafından hazırlanan öğretim programı tanıtımları ve gerçek sınıf içi uygulama videoları.",
    category: "Ders Kitapları ve Materyal",
    audience: ["Öğretmen", "Yönetici"],
    format: "Video",
    url: "https://tymm.meb.gov.tr/egitim-videolari",
    source: "tymm.meb.gov.tr",
  },
  {
    id: "eba-platform",
    title: "EBA (Eğitim Bilişim Ağı)",
    description:
      "Ders anlatımları, etkileşimli etkinlikler, alıştırmalar ve öğrenci-öğretmen paylaşım platformu.",
    category: "Dijital Platformlar",
    audience: ["Öğretmen", "Öğrenci", "Veli"],
    format: "Web Platformu",
    url: "https://www.eba.gov.tr/",
    source: "eba.gov.tr",
  },
  {
    id: "ogm-materyal",
    title: "OGM Materyal (Ortaöğretim Genel Müdürlüğü)",
    description:
      "Lise düzeyi etkileşimli kitaplar, konu özetleri, soru bankaları ve deney simülasyonları.",
    category: "Dijital Platformlar",
    audience: ["Öğretmen", "Öğrenci"],
    format: "Web Platformu",
    url: "https://ogmmateryal.eba.gov.tr/",
    source: "ogmmateryal.eba.gov.tr",
  },
  {
    id: "ttkb-kararlar",
    title: "Talim ve Terbiye Kurulu Başkanlığı",
    description:
      "Öğretim programlarının onay kararları, haftalık ders çizelgeleri ve kurul duyurularının resmî kaynağı.",
    category: "Ortak Metin ve Programlar",
    audience: ["Öğretmen", "Yönetici"],
    format: "Resmî Portal",
    url: "https://ttkb.meb.gov.tr/",
    source: "ttkb.meb.gov.tr",
  },
];
