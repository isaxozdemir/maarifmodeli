export interface IntegrityArea {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  indicators: string[];
}

export interface ProfileTrait {
  name: string;
  summary: string;
  classroomSign: string;
}

export interface ValueItem {
  code: string;
  name: string;
  umbrella: "Adalet" | "Saygı" | "Sorumluluk";
  isUmbrella?: boolean;
  description: string;
  actions: string[];
}

export interface SkillGroup {
  code: string;
  name: string;
  category: "Kavramsal" | "SDB" | "Eğilim";
  description: string;
  items: Array<{ code: string; name: string; detail: string }>;
}

export interface LiteracyItem {
  code: string;
  name: string;
  shortName: string;
  description: string;
  awareness: string;
  functionality: string;
  action: string;
  activityIdea: string;
}

export const INTEGRITY_AREAS: IntegrityArea[] = [
  {
    id: "ontolojik",
    title: "Ontolojik Bütünlük",
    subtitle: "Ruh ve Beden Bütünlüğü",
    description:
      "İnsanın yalnızca zihinsel bir varlık değil; bedensel, duygusal ve ruhsal boyutlarıyla bir bütün olarak ele alınmasını ifade eder.",
    indicators: [
      "Sağlıklı yaşam ve öz bakım alışkanlıkları geliştirme",
      "Duygularını fark etme, adlandırma ve dengeli yönetme",
      "Zamanı, dikkati ve dijital araçları bilinçli kullanma",
    ],
  },
  {
    id: "epistemolojik",
    title: "Epistemolojik Bütünlük",
    subtitle: "Bilgi ve Bilgelik",
    description:
      "Bilginin ezberlenen ham veri olmaktan çıkıp sorgulama, uygulama ve bilgelik düzeyinde anlamlandırılmasını esas alır.",
    indicators: [
      "Kanıt temelli düşünme ve kaynak doğrulama",
      "Bilgiyi farklı disiplin ve yaşam durumlarına transfer etme",
      "Kavramsal becerileri alan becerileriyle birlikte işletme",
    ],
  },
  {
    id: "zamansal",
    title: "Zamansal Bütünlük",
    subtitle: "Köklerden Geleceğe Eğitim",
    description:
      "Geçmişin kültürel ve bilimsel birikimini bugünün gereksinimleriyle birleştirerek geleceği şekillendiren bilinçli bir duruş kazandırır.",
    indicators: [
      "Tarihsel ve kültürel mirası eleştirel farkındalıkla tanıma",
      "Toplumsal sorunlara sürdürülebilir çözümler üretme",
      "Yaşam boyu öğrenme alışkanlığını sürdürme",
    ],
  },
  {
    id: "aksiyolojik",
    title: "Aksiyolojik Olgunluk",
    subtitle: "Değerler, Ahlaki Bilinç ve Estetik",
    description:
      "İyi, doğru, faydalı ve güzel olanı ayırt etme ve bu ilkeleri günlük eylemlere yansıtabilme olgunluğudur.",
    indicators: [
      "Hak ve sorumluluk dengesinde adil davranma",
      "Sanat ve doğa karşısında estetik duyarlılık geliştirme",
      "Kişisel çıkar ile kamu yararını dengeli değerlendirme",
    ],
  },
];

export const PROFILE_TRAITS: ProfileTrait[] = [
  {
    name: "Ahlaklı",
    summary: "Doğru ile yanlışı ayırt ederek ilke temelli karar alır ve tutarlı davranır.",
    classroomSign: "Ödev ve grup çalışmalarında dürüstlüğe ve emeğe saygı gösterir.",
  },
  {
    name: "Bilge",
    summary: "Bilgiyi yaşam tecrübesi ve sağduyuyla birleştirerek hikmetli kararlar verir.",
    classroomSign: "Acele yargıya varmadan farklı bakış açılarını dinler ve sentezler.",
  },
  {
    name: "Cesaretli",
    summary: "Zorluklar ve belirsizlikler karşısında yapıcı girişimde bulunur, hakkı savunur.",
    classroomSign: "Sınıf içi tartışmalarda gerekçeli fikir sunar, hata yapmaktan çekinmez.",
  },
  {
    name: "Estetik",
    summary: "Doğada, sanatta ve günlük yaşamda denge, uyum ve güzelliği fark eder.",
    classroomSign: "Ürettiği projelerde görsel düzen, dil özeni ve özgünlük gözetir.",
  },
  {
    name: "İradeli",
    summary: "Hedefleri doğrultusunda dikkatini toplar, dürtülerini ve zamanını yönetir.",
    classroomSign: "Uzun soluklu performans görevlerini planlı adımlarla zamanında tamamlar.",
  },
  {
    name: "Merhametli",
    summary: "İnsanlara ve tüm canlılara şefkatle yaklaşır, yardımlaşmayı önemser.",
    classroomSign: "Akranlarının zorlandığı anlarda destekleyici ve kapsayıcı tutum sergiler.",
  },
  {
    name: "Sağlıklı",
    summary: "Bedensel, zihinsel ve ruhsal sağlığını korumak için düzenli alışkanlıklar edinir.",
    classroomSign: "Beslenme, uyku, hareket ve ekran süresi dengesine dikkat eder.",
  },
  {
    name: "Sorgulayıcı",
    summary: "Merak duygusuyla soru sorar, kanıt arar ve bilgiyi doğrular.",
    classroomSign: "Bir iddiayı kabul etmeden önce kaynağını, verisini ve mantığını inceler.",
  },
  {
    name: "Üretken",
    summary: "Edindiği bilgi ve becerileri somut ürün, çözüm veya projeye dönüştürür.",
    classroomSign: "Gerçek yaşam problemleri için uygulanabilir taslak ve prototip geliştirir.",
  },
  {
    name: "Vatansever",
    summary: "Ülkesinin kültürüne, değerlerine, doğasına ve ortak geleceğine sahip çıkar.",
    classroomSign: "Okul ve çevre sorumluluklarına aktif katılır, kamu malını korur.",
  },
];

export const UMBRELLA_VALUES = ["Adalet", "Saygı", "Sorumluluk"] as const;

export const VALUES_20: ValueItem[] = [
  {
    code: "D1",
    name: "Adalet",
    umbrella: "Adalet",
    isUmbrella: true,
    description: "Herkese hakkını teslim etme, eşit fırsat gözetme ve tarafsız değerlendirme ilkesi.",
    actions: ["Kuralları herkese eşit uygular", "Haksızlık durumunda yapıcı itirazda bulunur"],
  },
  {
    code: "D2",
    name: "Aile Bütünlüğü",
    umbrella: "Saygı",
    description: "Aile içi dayanışmayı, sevgi bağını ve kuşaklar arası iletişimi koruma bilinci.",
    actions: ["Aile içi görev paylaşımına katılır", "Büyüklerin deneyimlerine değer verir"],
  },
  {
    code: "D3",
    name: "Çalışkanlık",
    umbrella: "Sorumluluk",
    description: "Hedef odaklı, düzenli ve nitelikli emek harcama alışkanlığı.",
    actions: ["Görevi ertelemeden başlatır ve sürdürür", "Geri bildirime göre ürününü geliştirir"],
  },
  {
    code: "D4",
    name: "Dostluk",
    umbrella: "Saygı",
    description: "Güven, vefa ve iyi niyete dayalı sağlıklı ilişkiler kurma ve sürdürme.",
    actions: ["Arkadaşlarının sınırlarına özen gösterir", "Anlaşmazlıkları yapıcı konuşarak çözer"],
  },
  {
    code: "D5",
    name: "Duyarlılık",
    umbrella: "Saygı",
    description: "Çevreye, canlılara ve toplumsal sorunlara karşı farkındalık ve özen gösterme.",
    actions: ["Doğal kaynakları koruyucu davranış seçer", "Toplumsal ihtiyaçlara gönüllü destek verir"],
  },
  {
    code: "D6",
    name: "Dürüstlük",
    umbrella: "Adalet",
    description: "Söz ve davranışlarda açıklık, doğruluk ve güvenilirlik sergileme.",
    actions: ["Kaynak göstermeden alıntı yapmaz", "Hatayı saklamak yerine düzeltmeyi seçer"],
  },
  {
    code: "D7",
    name: "Estetik",
    umbrella: "Saygı",
    description: "Sanatsal, kültürel ve çevresel güzelliği fark etme, koruma ve üretme.",
    actions: ["Çalışma ortamını düzenli ve özenli tutar", "Sunum ve ürünlerinde görsel denge gözetir"],
  },
  {
    code: "D8",
    name: "Mahremiyet",
    umbrella: "Saygı",
    description: "Kişisel sınırları, özel yaşamı ve dijital verileri koruma bilinci.",
    actions: ["Başkalarının kişisel verilerini izinsiz paylaşmaz", "Kendi dijital güvenliğini gözetir"],
  },
  {
    code: "D9",
    name: "Merhamet",
    umbrella: "Adalet",
    description: "Acıyı fark etme, empati kurma ve incitmemeye özen göstererek destek olma.",
    actions: ["Canlılara karşı nazik ve koruyucu davranır", "İhtiyaç duyan akranını dışlamaz"],
  },
  {
    code: "D10",
    name: "Mütevazılık",
    umbrella: "Saygı",
    description: "Başarıları abartmadan paylaşma ve başkalarından öğrenmeye açık olma.",
    actions: ["Farklı fikirleri küçümsemeden dinler", "Grup başarısında emeği ortak görür"],
  },
  {
    code: "D11",
    name: "Özgürlük",
    umbrella: "Adalet",
    description: "Başkalarının haklarını gözeterek düşünebilme, ifade edebilme ve sorumlu seçim yapma.",
    actions: ["Özgün düşüncelerini gerekçesiyle açıklar", "Başkalarının ifade hakkını korur"],
  },
  {
    code: "D12",
    name: "Sabır",
    umbrella: "Sorumluluk",
    description: "Zorluklara ve uzun süreçlere karşı metanetini koruyarak istikrarlı ilerleme.",
    actions: ["Sıra bekler ve konuşanın sözünü kesmez", "Karmaşık problemlerde denemeye devam eder"],
  },
  {
    code: "D13",
    name: "Sağlıklı Yaşam",
    umbrella: "Sorumluluk",
    description: "Bedensel ve ruhsal sağlığı korumaya yönelik bilinçli yaşam alışkanlıkları.",
    actions: ["Dengeli beslenme ve hareket rutinini izler", "Teknoloji kullanımına sınır koyar"],
  },
  {
    code: "D14",
    name: "Saygı",
    umbrella: "Saygı",
    isUmbrella: true,
    description: "Kendine, başkalarına, farklılıklara, doğaya ve ortak değerlere özenli tutum.",
    actions: ["Farklı kültür ve görüşlere nezaketle yaklaşır", "Ortak yaşam alanlarını temiz bırakır"],
  },
  {
    code: "D15",
    name: "Sevgi",
    umbrella: "Saygı",
    description: "İnsanlara, doğaya, vatana ve öğrenmeye içten bağlılık ve değer verme.",
    actions: ["İletişimde yapıcı ve kırmayan dil kullanır", "Canlı ve çevre bakımına gönüllü katılır"],
  },
  {
    code: "D16",
    name: "Sorumluluk",
    umbrella: "Sorumluluk",
    isUmbrella: true,
    description: "Üstlendiği görevlerin gereklerini yerine getirme ve kararlarının sonucunu sahiplenme.",
    actions: ["Verilen görevi zamanında teslim eder", "Grup içi rolünün gereğini aksatmadan yapar"],
  },
  {
    code: "D17",
    name: "Tasarruf",
    umbrella: "Sorumluluk",
    description: "Zaman, enerji, su, gıda ve maddi kaynakları israf etmeden dengeli kullanma.",
    actions: ["Su ve enerji kullanımını okulda ve evde denetler", "Geri dönüşüm ve yeniden kullanımı tercih eder"],
  },
  {
    code: "D18",
    name: "Temizlik",
    umbrella: "Sorumluluk",
    description: "Kişisel hijyen, çevre temizliği ve zihinsel-duygusal arınmaya özen gösterme.",
    actions: ["Sınıf ve ortak alan temizliğine katkı sunar", "Günlük öz bakım kurallarını uygular"],
  },
  {
    code: "D19",
    name: "Vatanseverlik",
    umbrella: "Sorumluluk",
    description: "Ülkenin tarihi, kültürel varlıkları, bağımsızlığı ve gelişimi için bilinçli çaba gösterme.",
    actions: ["Ortak tarih ve kültürel mirası korur", "Kamu malına özenli davranır"],
  },
  {
    code: "D20",
    name: "Yardımseverlik",
    umbrella: "Adalet",
    description: "Karşılık beklemeden paylaşma, dayanışma ve toplumsal katkıda bulunma.",
    actions: ["Akran öğrenmesine gönüllü destek verir", "Topluma hizmet etkinliklerine katılır"],
  },
];

export const CONCEPTUAL_SKILL_GROUPS: SkillGroup[] = [
  {
    code: "KB1",
    name: "Temel Kavramsal Beceriler",
    category: "Kavramsal",
    description: "Zihinsel süreçlerin yapı taşını oluşturan doğrudan gözlenebilir temel eylemler.",
    items: [
      { code: "KB1.1", name: "Sayma", detail: "Nesne veya olayları belirli ölçütlere göre sıralı belirleme" },
      { code: "KB1.2", name: "Okuma", detail: "Metin veya görsel sembollerden temel anlam çıkarma" },
      { code: "KB1.3", name: "Yazma", detail: "Düşünce ve bulguları anlaşılır biçimde aktarma" },
      { code: "KB1.4", name: "Çizme", detail: "Kavram, ilişki veya nesneleri şematik biçimde görselleştirme" },
    ],
  },
  {
    code: "KB2",
    name: "Bütünleşik Beceriler",
    category: "Kavramsal",
    description: "Birçok temel becerinin bir arada çalıştığı analitik ve sistematik düşünme süreçleri.",
    items: [
      { code: "KB2.2", name: "Gözlemleme", detail: "Nitelik ve değişimleri ölçütlü olarak izleme ve kaydetme" },
      { code: "KB2.3", name: "Özetleme", detail: "Ana fikir ve kritik ilişkileri özlü biçimde ifade etme" },
      { code: "KB2.4", name: "Çözümleme", detail: "Bütünü parçalara ayırıp ilişkileri belirleme" },
      { code: "KB2.5", name: "Sınıflandırma", detail: "Ortak özelliklere göre sistematik gruplandırma yapma" },
      { code: "KB2.6", name: "Bilgi Toplama", detail: "Güvenilir kaynaklardan amaca uygun veri elde etme" },
      { code: "KB2.7", name: "Karşılaştırma", detail: "Benzerlik ve farklılıkları ölçütlere göre ortaya koyma" },
      { code: "KB2.8", name: "Sorgulama", detail: "Merak uyandıran sorular sorup kanıtla sınama" },
      { code: "KB2.10", name: "Çıkarım Yapma", detail: "Gözlem ve veriden mantıksal sonuca ulaşma" },
      { code: "KB2.13", name: "Yapılandırma", detail: "Bilgi parçalarını tutarlı bir modelde birleştirme" },
      { code: "KB2.14", name: "Yorumlama", detail: "Veri ve metinleri bağlamı içinde anlamlandırma" },
      { code: "KB2.16", name: "Muhakeme (Akıl Yürütme)", detail: "Tümevarım, tümdengelim veya analojiyle gerekçelendirme" },
      { code: "KB2.17", name: "Değerlendirme", detail: "Belirlenen ölçütlere göre yargıya varma" },
      { code: "KB2.20", name: "Sentezleme", detail: "Farklı öğelerden özgün bir bütün oluşturma" },
    ],
  },
  {
    code: "KB3",
    name: "Üst Düzey Düşünme Becerileri",
    category: "Kavramsal",
    description: "Karmaşık ve belirsiz gerçek yaşam durumlarında kullanılan stratejik zihinsel süreçler.",
    items: [
      { code: "KB3.1", name: "Karar Verme", detail: "Seçenekleri ölçütlere göre tartarak en uygun eylemi belirleme" },
      { code: "KB3.2", name: "Problem Çözme", detail: "Sorunu tanımlayıp çözüm üretme, uygulama ve sınama" },
      { code: "KB3.3", name: "Eleştirel Düşünme", detail: "İddiaları, varsayımları ve kanıtları nesnel biçimde sorgulama" },
    ],
  },
];

export const SDB_GROUPS: SkillGroup[] = [
  {
    code: "SDB1",
    name: "Benlik Becerileri",
    category: "SDB",
    description: "Öğrencinin kendini tanıması, duygularını ve öğrenme sürecini yönetmesi.",
    items: [
      { code: "SDB1.1", name: "Kendini Tanıma (Öz Farkındalık)", detail: "Güçlü yönlerini, duygularını ve sınırlarını fark etme" },
      { code: "SDB1.2", name: "Kendini Düzenleme (Öz Düzenleme)", detail: "Dikkat, zaman ve duygu dengesini hedefe göre yönetme" },
      { code: "SDB1.3", name: "Kendine Uyarlama (Öz Yansıtma)", detail: "Öğrenme deneyimlerinden ders çıkarıp strateji güncelleme" },
    ],
  },
  {
    code: "SDB2",
    name: "Sosyal Yaşam Becerileri",
    category: "SDB",
    description: "Sağlıklı iletişim, empati ve ortak hedef etrafında iş birliği kurabilme.",
    items: [
      { code: "SDB2.1", name: "İletişim", detail: "Etkin dinleme ve açık, saygılı kendini ifade etme" },
      { code: "SDB2.2", name: "İş Birliği", detail: "Ortak sorumlulukla takım çalışması yürütme" },
      { code: "SDB2.3", name: "Sosyal Farkındalık", detail: "Başkalarının bakış açısını ve toplumsal bağlamı anlama" },
    ],
  },
  {
    code: "SDB3",
    name: "Ortak/Birleşik Beceriler",
    category: "SDB",
    description: "Değişen durumlara uyum sağlama ve etik temelli karar verme becerileri.",
    items: [
      { code: "SDB3.1", name: "Uyum", detail: "Yeni koşul ve beklentilere yapıcı biçimde adapte olma" },
      { code: "SDB3.2", name: "Esneklik", detail: "Plan bozulduğunda alternatif çözüm yolları geliştirebilme" },
      { code: "SDB3.3", name: "Sorumlu Karar Verme", detail: "Kişisel ve toplumsal etkileri tartarak bilinçli seçim yapma" },
    ],
  },
];

export const LITERACIES_9: LiteracyItem[] = [
  {
    code: "OB1",
    name: "Bilgi Okuryazarlığı",
    shortName: "Bilgi",
    description: "Bilgi ihtiyacını tanımlama, güvenilir kaynaklara ulaşma, doğrulama ve etik kullanma.",
    awareness: "Bilginin farklı kaynaklarda üretildiğini ve güvenilirlik farkları olduğunu fark eder.",
    functionality: "Birincil ve ikincil kaynakları karşılaştırarak doğru bilgiyi seçer.",
    action: "Kaynak göstererek özgün ve doğrulanmış bir ürün oluşturur.",
    activityIdea: "Aynı haber veya tarihî olay için üç farklı kaynağı doğruluk ölçütleriyle karşılaştırın.",
  },
  {
    code: "OB2",
    name: "Dijital Okuryazarlık",
    shortName: "Dijital",
    description: "Dijital araçları güvenli, etik, verimli ve eleştirel biçimde kullanma yetkinliği.",
    awareness: "Dijital ayak izi, gizlilik ve siber güvenlik kavramlarını tanır.",
    functionality: "Öğrenme amaçlı içerik üretir ve çevrim içi yanıltıcı bilgiyi ayırt eder.",
    action: "Dijital ortamda sorumlu vatandaşlık ve telif ilkelerine uyarak iş birliği yapar.",
    activityIdea: "Sınıf içi bir konuda telifsiz kaynaklarla mini dijital sunum hazırlayıp kaynakça ekletin.",
  },
  {
    code: "OB3",
    name: "Finansal Okuryazarlık",
    shortName: "Finansal",
    description: "Gelir, gider, bütçe, tasarruf ve bilinçli tüketim kararları alabilme becerisi.",
    awareness: "İhtiyaç ve istek ayrımını günlük harcama örneklerinde tanır.",
    functionality: "Basit bir aylık bütçe veya tasarruf planı oluşturup karşılaştırır.",
    action: "Kaynak kullanımında israfı önleyen sorumlu finansal tercihler yapar.",
    activityIdea: "Bir sınıf etkinliği veya okul gezisi için sınırlı bütçeli maliyet tablosu hazırlatın.",
  },
  {
    code: "OB4",
    name: "Görsel Okuryazarlık",
    shortName: "Görsel",
    description: "Fotoğraf, grafik, harita, infografik ve şemaları çözümleme ve anlamlı görsel üretme.",
    awareness: "Görsellerin bilgiyi hızla ilettiğini ve farklı mesajlar taşıyabileceğini fark eder.",
    functionality: "Tablo, harita ve diyagramlardaki eğilim ve çelişkileri okur.",
    action: "Karmaşık bir veriyi sade ve doğru bir infografikle aktarır.",
    activityIdea: "Bir metindeki istatistikleri sınıf tahtasında veya kâğıtta sade bir grafiğe dönüştürün.",
  },
  {
    code: "OB5",
    name: "Kültür Okuryazarlığı",
    shortName: "Kültür",
    description: "Kendi kültür mirasını tanıma ve farklı kültürlere saygılı, eleştirel bakış geliştirme.",
    awareness: "Gelenek, dil, sanat ve yerel mirasın toplumsal kimlikteki yerini fark eder.",
    functionality: "Kültürel öğelerdeki süreklilik ve değişimi örneklerle ilişkilendirir.",
    action: "Kültürel çeşitliliği koruyan ve yaşatan ortak etkinliklere katılır.",
    activityIdea: "Öğrencilerin yöresel bir atasözü veya geleneğin tarihsel bağlamını araştırmasını isteyin.",
  },
  {
    code: "OB6",
    name: "Vatandaşlık Okuryazarlığı",
    shortName: "Vatandaşlık",
    description: "Hak, sorumluluk, hukuk, demokratik katılım ve ortak yaşam ilkelerini kavrama.",
    awareness: "Okul ve toplum kurallarının ortak yarara hizmet ettiğini anlar.",
    functionality: "Toplumsal bir sorun için yasal ve demokratik çözüm yollarını değerlendirir.",
    action: "Gönüllülük ve okul içi karar süreçlerinde yapıcı sorumluluk üstlenir.",
    activityIdea: "Sınıf içi kural belirleme sürecinde gerekçeli öneri ve ortak oylama uygulayın.",
  },
  {
    code: "OB7",
    name: "Veri Okuryazarlığı",
    shortName: "Veri",
    description: "Veri toplama, düzenleme, görselleştirme, analiz etme ve veriye dayalı çıkarım yapma.",
    awareness: "Günlük yaşamda karşılaşılan sayısal iddiaların veriye dayandığını fark eder.",
    functionality: "Anket veya gözlem verisini tablo ve grafiklere dökerek yorumlar.",
    action: "Yanıltıcı grafikleri fark eder ve kararlarını nesnel verilerle gerekçelendirir.",
    activityIdea: "Okulda atık miktarı veya kitap okuma süresi üzerine 1 haftalık gözlem verisi toplayın.",
  },
  {
    code: "OB8",
    name: "Sürdürülebilirlik Okuryazarlığı",
    shortName: "Sürdürülebilirlik",
    description: "Ekosistem, iklim, enerji ve toplumsal adalet arasındaki bağlantıyı kavrayıp eyleme geçme.",
    awareness: "Bireysel alışkanlıkların çevre ve gelecek kuşaklar üzerindeki etkisini görür.",
    functionality: "Bir ürünün yaşam döngüsünü veya karbon/su ayak izini inceler.",
    action: "Okulda enerji, su ve atık azaltımına yönelik uygulanabilir projeler yürütür.",
    activityIdea: "Sınıf içi kâğıt ve elektrik kullanımını ölçüp bir aylık tasarruf hedefi belirleyin.",
  },
  {
    code: "OB9",
    name: "Sanat Okuryazarlığı",
    shortName: "Sanat",
    description: "Sanat eserlerini bağlamında algılama, estetik değerlendirme ve yaratıcı ifade geliştirme.",
    awareness: "Müziğin, resmin, edebiyatın ve sahne sanatlarının duygu ve düşünce aktarımını fark eder.",
    functionality: "Bir sanat eserini tema, teknik ve dönemsel özellikleriyle analiz eder.",
    action: "Kendi fikir ve duygularını estetik öğeler kullanarak ifade eder.",
    activityIdea: "İncelenen bir ünite kavramını şiir, kısa afiş veya öyküleme yoluyla yorumlatın.",
  },
];

export const DISPOSITION_GROUPS: SkillGroup[] = [
  {
    code: "E1",
    name: "Benlik Eğilimleri",
    category: "Eğilim",
    description: "Kişisel merak ve kararlılıkla becerileri harekete geçiren içsel yönelimler.",
    items: [
      { code: "E1.1", name: "Merak", detail: "Bilinmeyeni keşfetme ve soru sorma isteği" },
      { code: "E1.2", name: "Bağımsızlık", detail: "Kendi öğrenme sürecini özerk biçimde yönetme" },
      { code: "E1.3", name: "Azim ve Kararlılık", detail: "Zorluklara rağmen hedefe bağlı kalma" },
      { code: "E1.4", name: "Kendine İnanma (Öz Yeterlilik)", detail: "Başarabileceğine dair gerçekçi güven" },
      { code: "E1.5", name: "Kendine Güvenme (Öz Güven)", detail: "Fikrini çekinmeden ifade edebilme" },
    ],
  },
  {
    code: "E2",
    name: "Sosyal Eğilimler",
    category: "Eğilim",
    description: "Başkalarıyla etkileşimde iş birliği ve duyarlılık gösteren eğilimler.",
    items: [
      { code: "E2.1", name: "Empati", detail: "Başkasının duygu ve perspektifini anlamaya çalışma" },
      { code: "E2.2", name: "Sorumluluk", detail: "Ortak hedeflere katkı verme istekliliği" },
      { code: "E2.3", name: "Girişkenlik", detail: "Yapıcı fikir ve çözümleri hayata geçirme eğilimi" },
      { code: "E2.4", name: "Güven", detail: "İlişkilerde tutarlı ve güvenilir davranma" },
      { code: "E2.5", name: "Oyunseverlik", detail: "Öğrenmeye keyif ve esneklik katma" },
    ],
  },
  {
    code: "E3",
    name: "Entelektüel Eğilimler",
    category: "Eğilim",
    description: "Derin düşünme, analitik değerlendirme ve gerçeği arama alışkanlıkları.",
    items: [
      { code: "E3.1", name: "Uzmanlaşma", detail: "İlgi duyduğu alanda derinleşme çabası" },
      { code: "E3.2", name: "Odaklanma", detail: "Dikkati belirlenen probleme yoğunlaştırma" },
      { code: "E3.3", name: "Yaratıcılık", detail: "Alışılmışın dışında özgün çözüm üretme" },
      { code: "E3.4", name: "Gerçeği Arama", detail: "Önyargısız biçimde doğru kanıtın peşine düşme" },
      { code: "E3.5", name: "Açık Fikirlilik", detail: "Karşıt görüşleri ve yeni kanıtları değerlendirme" },
      { code: "E3.6", name: "Analitiklik", detail: "Sebep-sonuç ve yapısal ilişkileri irdeleme" },
      { code: "E3.7", name: "Sistematik Olma", detail: "Düzenli ve planlı yöntem izleme" },
      { code: "E3.8", name: "Soru Sorma", detail: "Anlamı derinleştiren yerinde sorular yöneltme" },
      { code: "E3.9", name: "Şüphe Duyma", detail: "Doğrulanmamış iddialara ihtiyatla yaklaşma" },
      { code: "E3.10", name: "Eleştirel Bakma", detail: "Çok yönlü ölçütlerle nesnel yargı geliştirme" },
      { code: "E3.11", name: "Özgün Düşünme", detail: "Kendi sentezini ve bakış açısını oluşturma" },
    ],
  },
];
