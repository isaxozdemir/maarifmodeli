export interface CategorizedFaq {
  category:
    | "Genel ve Felsefe"
    | "Kademeli Geçiş ve Sınıflar"
    | "LGS ve YKS Etkisi"
    | "Öğretmenler ve Ölçme"
    | "Veliler ve Ders Kitapları";
  question: string;
  answer: string;
}

export const ALL_FAQS: CategorizedFaq[] = [
  {
    category: "Genel ve Felsefe",
    question: "Türkiye Yüzyılı Maarif Modeli (TYMM) nedir?",
    answer:
      "Millî Eğitim Bakanlığı tarafından geliştirilen ve 2024-2025 eğitim öğretim yılında kademeli olarak uygulanmaya başlanan beceri temelli, sadeleştirilmiş ve değer bütünlüklü yeni öğretim programları çerçevesidir.",
  },
  {
    category: "Genel ve Felsefe",
    question: "Modelin temel hedefi olan 'Yetkin ve Erdemli İnsan' ne demektir?",
    answer:
      "Yetkinlik bilgi ve beceri hakimiyetini, erdem ise ahlaki olgunluk ve değer bilincini ifade eder. Model, akademik başarıyı ruhsal, bedensel, sosyal ve etik gelişimle birlikte ele alır.",
  },
  {
    category: "Genel ve Felsefe",
    question: "Çatı değerler hangileridir ve toplam kaç değer vardır?",
    answer:
      "Erdem-Değer-Eylem Çerçevesinde üç çatı değer bulunur: Adalet, Saygı ve Sorumluluk. Bu çatı değerler etrafında aile bütünlüğünden tasarrufa, dürüstlükten vatanseverliğe kadar toplam 20 değer yer alır.",
  },
  {
    category: "Genel ve Felsefe",
    question: "Değerler eğitimi ayrı bir ders olarak mı okutuluyor?",
    answer:
      "Hayır. Değerler ayrı bir ders şeklinde değil, tüm derslerin öğretim programlarına ve etkinlik yaşantılarına kaynaşık (entegre) biçimde yerleştirilmiştir.",
  },
  {
    category: "Genel ve Felsefe",
    question: "Modelde kaç okuryazarlık becerisi tanımlanmıştır?",
    answer:
      "Dokuz okuryazarlık becerisi bulunur: Bilgi, Dijital, Finansal, Görsel, Kültür, Vatandaşlık, Veri, Sürdürülebilirlik ve Sanat okuryazarlığı. Her biri farkındalık, işlevsellik ve eylemsellik düzeylerinde geliştirilir.",
  },
  {
    category: "Genel ve Felsefe",
    question: "Ortak Metin nereden incelenebilir?",
    answer:
      "MEB tarafından yayımlanan resmî Ortak Metin belgesine tymm.meb.gov.tr/upload/brosur/ortak_metin.pdf adresinden ücretsiz ulaşılabilir.",
  },
  {
    category: "Kademeli Geçiş ve Sınıflar",
    question: "2026-2027 eğitim öğretim yılında hangi sınıflarda TYMM uygulanıyor?",
    answer:
      "Okul öncesi, ilkokul 1, 2 ve 3. sınıflar, ortaokul 5, 6 ve 7. sınıflar ile lise hazırlık, 9, 10 ve 11. sınıflar yeni müfredat kapsamındadır. Yalnızca 4, 8 ve 12. sınıflar eski müfredatla devam etmektedir.",
  },
  {
    category: "Kademeli Geçiş ve Sınıflar",
    question: "Tüm sınıflarda geçiş ne zaman tamamlanacak?",
    answer:
      "2027-2028 eğitim öğretim yılında ilkokul 4, ortaokul 8 ve lise 12. sınıfların da programa dahil edilmesiyle tüm kademelerde geçiş tamamlanmış olacaktır.",
  },
  {
    category: "Kademeli Geçiş ve Sınıflar",
    question: "Geçiş sürecinde sınıf tekrarları veya nakiller nasıl etkilenir?",
    answer:
      "Nakillerde öğrencinin öğrenim gördüğü sınıf düzeyindeki güncel müfredat esas alınır. Ara sınıf farklarında okulların uyguladığı telafi ve destekleme etkinlikleriyle uyum sağlanır.",
  },
  {
    category: "Kademeli Geçiş ve Sınıflar",
    question: "Maarif Modeli sadece temel dersleri mi kapsıyor?",
    answer:
      "Hayır. Türkçe, Matematik, Fen Bilimleri, Fizik, Kimya, Biyoloji, Tarih, Coğrafya gibi temel derslerin yanında yabancı dil, din kültürü, sanat, spor ve seçmeli dersler de modele uyarlanmıştır.",
  },
  {
    category: "Kademeli Geçiş ve Sınıflar",
    question: "Müfredatta gerçekten %35 sadeleştirme yapıldı mı?",
    answer:
      "MEB açıklamalarına göre mükerrer içerikler ve gereksiz ayrıntılar ayıklanarak müfredat yoğunluğu ortalama %35 oranında azaltılmış; bunun yerine uygulama, muhakeme ve proje derinliği artırılmıştır.",
  },
  {
    category: "LGS ve YKS Etkisi",
    question: "2027 LGS ve 2027 YKS hangi müfredattan yapılacak?",
    answer:
      "2026-2027 yılında 8 ve 12. sınıflar henüz eski öğretim programıyla devam ettiği için 2027 LGS ve 2027 YKS mevcut müfredata göre gerçekleştirilecektir.",
  },
  {
    category: "LGS ve YKS Etkisi",
    question: "Tam TYMM tabanlı ilk LGS ve YKS ne zaman olacak?",
    answer:
      "2027-2028 döneminde 8 ve 12. sınıfların da yeni modele geçmesiyle birlikte 2028 LGS ve 2028 YKS, TYMM tabanlı ilk tam kademe son sınıf sınavları olacaktır.",
  },
  {
    category: "LGS ve YKS Etkisi",
    question: "Sınav soru tarzları nasıl değişebilir?",
    answer:
      "Modelin bağlam temelli öğrenme, okuryazarlık ve muhakeme vurgusu nedeniyle bilgiyi doğrudan ezberleten sorular yerine grafik, veri, metin çözümleme ve çok adımlı akıl yürütme gerektiren soruların öne çıkması beklenir. Kesin kılavuzlar MEB ve ÖSYM tarafından yayımlanır.",
  },
  {
    category: "LGS ve YKS Etkisi",
    question: "YKS veya LGS hazırlığında eski soru bankaları işe yarar mı?",
    answer:
      "Temel kavram ve işlem becerisi için kısmen kullanılabilir; ancak 2026-2027'de 11. sınıf ve 7. sınıflar yeni müfredatta olduğu için konu kapsamı ve öğrenme çıktısı uyumunu kontrol etmek önemlidir.",
  },
  {
    category: "Öğretmenler ve Ölçme",
    question: "Kazanım ile öğrenme çıktısı arasındaki temel fark nedir?",
    answer:
      "Kazanımlar çoğu zaman dar içerik cümlelerini ifade ederken, öğrenme çıktısı öğrencinin bilgiyi hangi kavramsal/alan becerisiyle ve hangi süreç bileşenlerini işleterek ortaya koyacağını açıkça tanımlar.",
  },
  {
    category: "Öğretmenler ve Ölçme",
    question: "Süreç bileşenleri ders planında nasıl kullanılır?",
    answer:
      "Bir öğrenme çıktısının altında sıralanan süreç bileşenleri, öğretmenin dersi aşama aşama tasarlamasını ve hangi adımda hangi öğrenci kanıtını gözlemleyeceğini belirlemesini sağlar.",
  },
  {
    category: "Öğretmenler ve Ölçme",
    question: "Farklılaştırmada zenginleştirme ve destekleme kimlere uygulanır?",
    answer:
      "Zenginleştirme konuyu hızlı kavrayan ve derinleşmek isteyen öğrenciler için ileri düzey görevleri; destekleme ise ek açıklama, somut materyal veya adım adım rehberliğe ihtiyaç duyan öğrenciler için uyarlamaları kapsar.",
  },
  {
    category: "Öğretmenler ve Ölçme",
    question: "Okul temelli planlama nedir?",
    answer:
      "Öğretim programlarında yerel özellikler, okul imkânları, sosyal sorumluluk çalışmaları ve öğrenci ilgilerine göre okul zümrelerince planlanan esnek uygulama süresidir.",
  },
  {
    category: "Öğretmenler ve Ölçme",
    question: "Öğrenme kanıtı ve rubrik kullanımı zorunlu mu?",
    answer:
      "Performans görevleri, proje ve süreç içi değerlendirmelerde nesnel ve şeffaf ölçme sağlamak amacıyla dereceli puanlama anahtarı (rubrik), kontrol listesi ve gözlem formlarının kullanılması önerilir.",
  },
  {
    category: "Öğretmenler ve Ölçme",
    question: "Köprü kurma adımı ne işe yarar?",
    answer:
      "Öğrencinin önceki bilgileri ile günlük yaşam deneyimlerini yeni öğrenme çıktısıyla ilişkilendirerek anlamlı ve kalıcı öğrenmeye zemin hazırlar.",
  },
  {
    category: "Veliler ve Ders Kitapları",
    question: "Yeni müfredatta ders kitapları nasıl değişti?",
    answer:
      "Kitaplar daha az yoğun metin, daha çok bağlamsal etkinlik, görsel/veri okuma, tartışma sorusu ve yansıtma alanı içerecek şekilde yeniden düzenlenmiştir.",
  },
  {
    category: "Veliler ve Ders Kitapları",
    question: "Veliler evde Maarif Modelini nasıl destekleyebilir?",
    answer:
      "Çocuğun ödev sonucundan çok çözüm sürecini sormak, günlük alışverişte bütçe ve tasarruf konuşmak, okuduğu metinler hakkında gerekçeli sohbet etmek ve ekran süresi dengesini birlikte planlamak en etkili destek yollarıdır.",
  },
  {
    category: "Veliler ve Ders Kitapları",
    question: "Performans görevlerini veli mi yapmalı?",
    answer:
      "Hayır. Performans görevi öğrencinin süreç becerilerini ölçer. Velinin rolü malzeme ve zaman planlamasında rehberlik etmek, işi öğrencinin kendisinin yürütmesini sağlamaktır.",
  },
  {
    category: "Veliler ve Ders Kitapları",
    question: "Ödev ve yardımcı kaynak yükü azalıyor mu?",
    answer:
      "Modelin amacı çok sayıda benzer soru çözdürmek değil, az ama nitelikli bağlamsal etkinliklerle derin kavrayış sağlamaktır. Resmî ders kitapları, EBA ve OGM Materyal temel kaynak olarak yeterlidir.",
  },
];
