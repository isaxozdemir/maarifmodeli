export const SITE_URL = "https://maarifmodeli.org";
export const SITE_NAME = "Maarif Modeli";
export const SITE_TAGLINE =
  "Türkiye Yüzyılı Maarif Modeli Rehber, Müfredat ve Uygulama Merkezi";
export const SITE_DESCRIPTION =
  "Türkiye Yüzyılı Maarif Modeli (TYMM) için bağımsız rehber, öğretim programları, 2024-2028 kademeli geçiş takvimi, ders planı ve rubrik oluşturucular, erdem-değer-eylem ve beceri çerçevesi kaynakları.";
export const SITE_EMAIL = "iletisim@maarifmodeli.org";
export const AUTHOR_DEFAULT = "Maarif Modeli Editör Masası";

export type ArticleType = "blog" | "rehber" | "haber";

export const ALL_TOPICS = [
  "GECIS_TAKVIMI",
  "OGRETMEN_UYGULAMA",
  "FARKLILASTIRMA",
  "OLCME_DEGERLENDIRME",
  "ERDEM_DEGER_EYLEM",
  "BECERI_CERCEVESI",
  "OKURYAZARLIK",
  "VELI_REHBERI",
  "LGS_YKS_ETKISI",
  "OKUL_ONCESI_ILKOKUL",
  "ORTAOKUL_LISE",
  "SDB_EGILIMLER",
] as const;

export type TopicCode = (typeof ALL_TOPICS)[number];

export const TOPIC_LABELS: Record<TopicCode, string> = {
  GECIS_TAKVIMI: "Kademeli Geçiş Takvimi",
  OGRETMEN_UYGULAMA: "Öğretmen ve Ders Planı",
  FARKLILASTIRMA: "Farklılaştırma",
  OLCME_DEGERLENDIRME: "Ölçme ve Değerlendirme",
  ERDEM_DEGER_EYLEM: "Erdem-Değer-Eylem",
  BECERI_CERCEVESI: "Beceriler Çerçevesi",
  OKURYAZARLIK: "Okuryazarlık Becerileri",
  VELI_REHBERI: "Veli Rehberi",
  LGS_YKS_ETKISI: "LGS ve YKS Etkisi",
  OKUL_ONCESI_ILKOKUL: "Okul Öncesi ve İlkokul",
  ORTAOKUL_LISE: "Ortaokul ve Lise",
  SDB_EGILIMLER: "SDB ve Eğilimler",
};

export type Kademe = "okul-oncesi" | "ilkokul" | "ortaokul" | "lise";

export const KADEME_LABELS: Record<Kademe, string> = {
  "okul-oncesi": "Okul Öncesi",
  ilkokul: "İlkokul",
  ortaokul: "Ortaokul",
  lise: "Lise",
};

export interface KeyFact {
  label: string;
  value: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface HowToStep {
  name: string;
  text: string;
}

export interface OfficialLink {
  label: string;
  url: string;
}

export interface TocItem {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface ArticleMeta {
  slug: string;
  type: ArticleType;
  title: string;
  summary: string;
  topicCode: string;
  category: string;
  tags: string[];
  publishedAt: string;
  updatedAt: string;
  authorName: string;
  sourceRef: string;
  relatedTools: string[];
  keyFacts: KeyFact[];
  faqs: FaqItem[];
  howToSteps: HowToStep[];
  officialLinks: OfficialLink[];
  featured: boolean;
  wordCount: number;
  readingMinutes: number;
}

export interface Article extends ArticleMeta {
  content: string;
  html: string;
  toc: TocItem[];
}

export interface ProgramComparisonRow {
  dimension: string;
  previous: string;
  tymm: string;
}

export interface ProgramItem {
  slug: string;
  code: string;
  name: string;
  shortName: string;
  kademe: Kademe;
  kademeLabel: string;
  grades: string;
  activeGrades2026: string;
  pendingGrades2027: string;
  summary: string;
  description: string;
  fieldSkills: string[];
  themes: string[];
  literacyFocus: string[];
  valueFocus: string[];
  sampleOutcome: {
    code: string;
    title: string;
    components: string[];
  };
  comparison: ProgramComparisonRow[];
  teacherNote: string;
  parentNote: string;
  faqs: FaqItem[];
  officialUrl: string;
  updatedAt: string;
}

export interface GlossaryTerm {
  slug: string;
  term: string;
  code?: string;
  category: "Temel Kavramlar" | "Beceriler" | "Değerler" | "Planlama" | "Ölçme";
  shortDefinition: string;
  detail: string;
  example?: string;
  relatedHref?: string;
}

export interface ToolMeta {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  audience: string;
  icon: "calendar" | "clipboard" | "table" | "grid" | "compare" | "chart";
  accentColor: string;
  featureList: string[];
  faqs: FaqItem[];
}

export interface ResourceItem {
  id: string;
  title: string;
  description: string;
  category:
    | "Ortak Metin ve Programlar"
    | "Ders Kitapları ve Materyal"
    | "Kılavuzlar"
    | "Dijital Platformlar"
    | "Veli ve Öğrenci";
  audience: Array<"Öğretmen" | "Veli" | "Öğrenci" | "Yönetici">;
  format: string;
  url: string;
  source: string;
  highlight?: boolean;
}

export function getArticlePath(article: Pick<ArticleMeta, "type" | "slug">): string {
  if (article.type === "rehber") return `/rehber/${article.slug}`;
  if (article.type === "haber") return `/haber/${article.slug}`;
  return `/blog/${article.slug}`;
}

export function formatTrDate(iso: string): string {
  try {
    const d = new Date(iso.includes("T") ? iso : `${iso}T12:00:00Z`);
    return new Intl.DateTimeFormat("tr-TR", {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "Europe/Istanbul",
    }).format(d);
  } catch {
    return iso.slice(0, 10);
  }
}
