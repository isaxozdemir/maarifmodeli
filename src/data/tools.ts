import type { ToolMeta } from "@/types/content";

export const TOOLS: ToolMeta[] = [
  {
    slug: "gecis-takvimi-sorgulama",
    title: "TYMM Kademeli Geçiş Takvimi Sorgulama",
    shortTitle: "Geçiş Takvimi Sorgulama",
    description:
      "2026-2027 sınıf düzeyinizi veya doğum yılınızı seçerek öğrencinizin hangi yıl hangi müfredatta olacağını, 2027-2028 tam geçişini ve LGS/YKS etkisini görün.",
    audience: "Veli, Öğrenci, Öğretmen",
    icon: "calendar",
    accentColor: "#DD3209",
    featureList: [
      "Okul öncesinden 12. sınıfa tek tıkla durum sorgulama",
      "Yıllara göre TYMM ve eski müfredat yol haritası",
      "2027-2028 LGS ve YKS kohort etkisi özeti",
    ],
    faqs: [
      {
        question: "2026-2027 eğitim yılında hangi sınıflar TYMM kapsamındadır?",
        answer:
          "Okul öncesi, ilkokul 1, 2 ve 3. sınıflar, ortaokul 5, 6 ve 7. sınıflar ile lise hazırlık, 9, 10 ve 11. sınıflar Türkiye Yüzyılı Maarif Modeli kapsamındadır. 4, 8 ve 12. sınıflar mevcut müfredatla devam etmektedir.",
      },
      {
        question: "TYMM tabanlı ilk LGS ve YKS ne zaman yapılacak?",
        answer:
          "Kademeli takvime göre 2027-2028 yılında 8 ve 12. sınıfların da geçişiyle 2028 LGS ve 2028 YKS ilk tam TYMM kohort sınavları olacaktır. Sınav formatına dair resmî ayrıntılar MEB ve ÖSYM tarafından ilan edilecektir.",
      },
    ],
  },
  {
    slug: "ders-plani-olusturucu",
    title: "TYMM Ders Planı Oluşturucu",
    shortTitle: "Ders Planı Oluşturucu",
    description:
      "Öğrenme çıktısı, kavramsal beceri, SDB, okuryazarlık, değer, köprü kurma, farklılaştırma (zenginleştirme/destekleme) ve öğrenme kanıtlarını içeren yazdırılabilir ders planı hazırlayın.",
    audience: "Öğretmen",
    icon: "clipboard",
    accentColor: "#102A49",
    featureList: [
      "TYMM resmî ders planı başlıklarına uygun yapı",
      "Hazır beceri, değer ve okuryazarlık seçicileri",
      "Markdown kopyalama, düz metin ve PDF/Yazdır çıktısı",
    ],
    faqs: [
      {
        question: "TYMM ders planında klasik kazanım yerine ne yazılır?",
        answer:
          "Klasik kazanım ifadesi yerine Öğrenme Çıktısı kodu/ifadesi ve altındaki Süreç Bileşenleri yazılır. Ayrıca köprü kurma, ön değerlendirme ve farklılaştırma adımları eklenir.",
      },
      {
        question: "Oluşturduğum ders planını kaydedebilir veya yazdırabilir miyim?",
        answer:
          "Evet. Sağdaki canlı ön izleme tablosunu tek tıkla Markdown olarak kopyalayabilir, düz metin alabilir veya Yazdır / PDF düğmesiyle doğrudan çıktıya dönüştürebilirsiniz.",
      },
    ],
  },
  {
    slug: "rubrik-olusturucu",
    title: "TYMM Performans Görevi ve Rubrik Oluşturucu",
    shortTitle: "Rubrik Oluşturucu",
    description:
      "Araştırma raporu, sunum, deney veya grup projesi için 4 düzeyli (Başlangıç, Gelişmekte, Yetkin, İleri) ağırlıklı dereceli puanlama anahtarı oluşturun ve canlı puanlayın.",
    audience: "Öğretmen",
    icon: "table",
    accentColor: "#AE191B",
    featureList: [
      "5 hazır TYMM performans görevi şablonu",
      "Ağırlıklı ölçüt ekleme/çıkarma ve 100 üzerinden canlı puan hesabı",
      "CSV indirme, Markdown kopyalama ve yazdırma",
    ],
    faqs: [
      {
        question: "Süreç odaklı değerlendirmede rubrik neden kullanılır?",
        answer:
          "Dereceli puanlama anahtarı (rubrik), öğrenciye görevin ölçütlerini önceden görünür kılar ve puanlamayı öznel yargıdan uzaklaştırıp somut öğrenme kanıtlarına dayandırır.",
      },
      {
        question: "Ölçüt ağırlıklarının toplamı kaç olmalıdır?",
        answer:
          "Toplam ağırlık %100 olarak ayarlandığında canlı puanlama hesaplayıcısı doğrudan 100 üzerinden nihai notu verir. Farklı toplam girildiğinde araç orantılı olarak uyarır.",
      },
    ],
  },
  {
    slug: "beceri-deger-matrisi",
    title: "Beceri, Değer ve Okuryazarlık Matrisi",
    shortTitle: "Beceri-Değer Matrisi",
    description:
      "3 çatı değer, 20 değer, KB1-KB3 kavramsal beceriler, SDB1-SDB3 sosyal-duygusal beceriler, 9 okuryazarlık ve eğilimleri arayın; kombinasyon seçerek sınıf içi etkinlik önerisi üretin.",
    audience: "Öğretmen, Program Geliştirici",
    icon: "grid",
    accentColor: "#445890",
    featureList: [
      "Resmî kodlara göre (D1, KB2.4, SDB1.2, OB3, E3.1) anlık filtreleme",
      "Değer + Okuryazarlık + Kavramsal Beceri eşleştirme sihirbazı",
      "Ders içi köprü kurma ve performans görevi fikirleri",
    ],
    faqs: [
      {
        question: "Programlar arası bileşenler ne anlama gelir?",
        answer:
          "Sosyal-Duygusal Öğrenme Becerileri (SDB), Erdem-Değer-Eylem Çerçevesi ve 9 Okuryazarlık Becerisi tek bir derse ait değildir; tüm derslerin öğrenme süreçlerine kaynaşık olarak işlenir.",
      },
    ],
  },
  {
    slug: "mufredat-karsilastirma",
    title: "Eski Müfredat ve TYMM Karşılaştırma Aracı",
    shortTitle: "Müfredat Karşılaştırma",
    description:
      "Kademe ve ders seçerek 2018 dönemi öğretim programı ile Türkiye Yüzyılı Maarif Modeli arasındaki kapsam, terminoloji, beceri ve ölçme farklarını yan yana inceleyin.",
    audience: "Öğretmen, Veli, Öğrenci",
    icon: "compare",
    accentColor: "#F18826",
    featureList: [
      "18 temel öğretim programı için yan yana karşılaştırma",
      "Sadeleştirilen konular ve yeni eklenen tematik vurgular",
      "Öğretmen ve veliler için pratik uygulama notları",
    ],
    faqs: [
      {
        question: "TYMM müfredatta ne kadar sadeleştirme yaptı?",
        answer:
          "MEB tarafından paylaşılan genel çerçevede içerik yoğunluğu ve mükerrer kazanımlarda yaklaşık %35 oranında sadeleştirme yapıldığı, buna karşılık derinleşme ve beceri uygulamasının artırıldığı belirtilmektedir.",
      },
    ],
  },
  {
    slug: "okuryazarlik-oz-degerlendirme",
    title: "9 Okuryazarlık ve SDB Öz Değerlendirme Aracı",
    shortTitle: "Okuryazarlık Testi",
    description:
      "Öğrenci, veli veya öğretmen rolünü seçin; 18 kısa ifadeyi yanıtlayarak 9 okuryazarlık alanı ve 3 SDB kümesi için anlık görsel profil ve gelişim önerileri alın.",
    audience: "Öğrenci, Veli, Öğretmen",
    icon: "chart",
    accentColor: "#102A49",
    featureList: [
      "Rol bazlı öz değerlendirme (Öğrenci / Veli / Öğretmen)",
      "Bilgi, Dijital, Finansal, Görsel, Kültür, Vatandaşlık, Veri, Sürdürülebilirlik ve Sanat analizi",
      "Öncelikli gelişim alanları için somut günlük öneriler",
    ],
    faqs: [
      {
        question: "Bu test not veya resmî değerlendirme yerine geçer mi?",
        answer:
          "Hayır. Bu araç kişisel farkındalık ve çalışma yönlendirmesi amaçlıdır; verileriniz yalnızca tarayıcınızda işlenir, sunucuya gönderilmez.",
      },
    ],
  },
];

export function getToolBySlug(slug: string): ToolMeta | undefined {
  return TOOLS.find((t) => t.slug === slug);
}
