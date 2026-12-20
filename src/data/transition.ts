export interface TransitionPhase {
  year: string;
  phaseLabel: string;
  status: "Tamamlandı" | "Aktif Dönem" | "Planlanan Tam Geçiş";
  activeGrades: string[];
  legacyGrades: string[];
  summary: string;
}

export interface GradeRoadmap {
  gradeId: string;
  label: string;
  level: "Okul Öncesi" | "İlkokul" | "Ortaokul" | "Lise";
  current2026Status: "TYMM Aktif" | "Eski Müfredat";
  startedTymmYear: string;
  examImpact: string;
  examType: "Yok" | "LGS" | "YKS";
  yearlyPlan: Array<{
    academicYear: string;
    gradeLabel: string;
    curriculum: "TYMM" | "Eski";
    note?: string;
  }>;
}

export const TRANSITION_PHASES: TransitionPhase[] = [
  {
    year: "2024-2025",
    phaseLabel: "1. Aşama (Başlangıç)",
    status: "Tamamlandı",
    activeGrades: ["Okul Öncesi", "1. Sınıf", "5. Sınıf", "Lise Hazırlık", "9. Sınıf"],
    legacyGrades: ["2, 3, 4", "6, 7, 8", "10, 11, 12"],
    summary: "Model ilk kez kademe başlangıç sınıflarında uygulamaya alındı.",
  },
  {
    year: "2025-2026",
    phaseLabel: "2. Aşama",
    status: "Tamamlandı",
    activeGrades: [
      "Okul Öncesi",
      "1-2. Sınıflar",
      "5-6. Sınıflar",
      "Lise Hazırlık",
      "9-10. Sınıflar",
    ],
    legacyGrades: ["3, 4", "7, 8", "11, 12"],
    summary: "Bir üst sınıfların katılımıyla geçişin yarısı tamamlandı.",
  },
  {
    year: "2026-2027",
    phaseLabel: "3. Aşama (Mevcut Yıl)",
    status: "Aktif Dönem",
    activeGrades: [
      "Okul Öncesi",
      "1, 2 ve 3. Sınıflar",
      "5, 6 ve 7. Sınıflar",
      "Lise Hazırlık",
      "9, 10 ve 11. Sınıflar",
    ],
    legacyGrades: ["4. Sınıf", "8. Sınıf (2027 LGS)", "12. Sınıf (2027 YKS)"],
    summary:
      "Yalnızca kademe son sınıfları (4, 8 ve 12) eski müfredatla devam etmektedir.",
  },
  {
    year: "2027-2028",
    phaseLabel: "4. Aşama (Tam Geçiş)",
    status: "Planlanan Tam Geçiş",
    activeGrades: ["Okul Öncesi ve 1-12 Tüm Sınıflar"],
    legacyGrades: ["Yok (Geçiş Tamamlanır)"],
    summary:
      "4, 8 ve 12. sınıfların da dahil olmasıyla 2028 LGS ve 2028 YKS ilk kez tamamen TYMM tabanlı kohortla yapılır.",
  },
];

export const GRADE_ROADMAPS: GradeRoadmap[] = [
  {
    gradeId: "okul-oncesi",
    label: "Okul Öncesi",
    level: "Okul Öncesi",
    current2026Status: "TYMM Aktif",
    startedTymmYear: "2024-2025",
    examImpact: "Merkezi sınav yoktur; oyun, gözlem ve gelişim alanlarına dayalı bütünsel izleme yapılır.",
    examType: "Yok",
    yearlyPlan: [
      { academicYear: "2026-2027", gradeLabel: "Okul Öncesi", curriculum: "TYMM", note: "Aktif" },
      { academicYear: "2027-2028", gradeLabel: "1. Sınıf", curriculum: "TYMM" },
      { academicYear: "2028-2029", gradeLabel: "2. Sınıf", curriculum: "TYMM" },
    ],
  },
  {
    gradeId: "1",
    label: "1. Sınıf",
    level: "İlkokul",
    current2026Status: "TYMM Aktif",
    startedTymmYear: "2024-2025",
    examImpact: "İlkokul boyunca yazılı sınav baskısı yoktur; tüm ortaokul ve lise eğitimi TYMM ile ilerler.",
    examType: "Yok",
    yearlyPlan: [
      { academicYear: "2026-2027", gradeLabel: "1. Sınıf", curriculum: "TYMM", note: "Aktif" },
      { academicYear: "2027-2028", gradeLabel: "2. Sınıf", curriculum: "TYMM" },
      { academicYear: "2028-2029", gradeLabel: "3. Sınıf", curriculum: "TYMM" },
      { academicYear: "2029-2030", gradeLabel: "4. Sınıf", curriculum: "TYMM" },
    ],
  },
  {
    gradeId: "2",
    label: "2. Sınıf",
    level: "İlkokul",
    current2026Status: "TYMM Aktif",
    startedTymmYear: "2025-2026",
    examImpact: "Tüm temel eğitim ve ortaöğretim kademelerini TYMM çerçevesinde tamamlar.",
    examType: "Yok",
    yearlyPlan: [
      { academicYear: "2026-2027", gradeLabel: "2. Sınıf", curriculum: "TYMM", note: "Aktif" },
      { academicYear: "2027-2028", gradeLabel: "3. Sınıf", curriculum: "TYMM" },
      { academicYear: "2028-2029", gradeLabel: "4. Sınıf", curriculum: "TYMM" },
    ],
  },
  {
    gradeId: "3",
    label: "3. Sınıf",
    level: "İlkokul",
    current2026Status: "TYMM Aktif",
    startedTymmYear: "2026-2027",
    examImpact: "2026-2027 itibarıyla TYMM kapsamındadır; 4. sınıfta da yeni programla devam eder.",
    examType: "Yok",
    yearlyPlan: [
      { academicYear: "2026-2027", gradeLabel: "3. Sınıf", curriculum: "TYMM", note: "Bu yıl geçti" },
      { academicYear: "2027-2028", gradeLabel: "4. Sınıf", curriculum: "TYMM" },
      { academicYear: "2028-2029", gradeLabel: "5. Sınıf", curriculum: "TYMM" },
    ],
  },
  {
    gradeId: "4",
    label: "4. Sınıf",
    level: "İlkokul",
    current2026Status: "Eski Müfredat",
    startedTymmYear: "2027-2028 (5. sınıfta)",
    examImpact: "4. sınıfı mevcut programla bitirir; 5. sınıftan itibaren tüm ortaokulu TYMM ile okur.",
    examType: "LGS",
    yearlyPlan: [
      { academicYear: "2026-2027", gradeLabel: "4. Sınıf", curriculum: "Eski", note: "Son eski yıl" },
      { academicYear: "2027-2028", gradeLabel: "5. Sınıf", curriculum: "TYMM" },
      { academicYear: "2030-2031", gradeLabel: "8. Sınıf", curriculum: "TYMM", note: "2031 LGS (TYMM)" },
    ],
  },
  {
    gradeId: "5",
    label: "5. Sınıf",
    level: "Ortaokul",
    current2026Status: "TYMM Aktif",
    startedTymmYear: "2024-2025",
    examImpact: "2030 LGS sınavına baştan sona TYMM öğretim programlarıyla hazırlanır.",
    examType: "LGS",
    yearlyPlan: [
      { academicYear: "2026-2027", gradeLabel: "5. Sınıf", curriculum: "TYMM", note: "Aktif" },
      { academicYear: "2027-2028", gradeLabel: "6. Sınıf", curriculum: "TYMM" },
      { academicYear: "2028-2029", gradeLabel: "7. Sınıf", curriculum: "TYMM" },
      { academicYear: "2029-2030", gradeLabel: "8. Sınıf", curriculum: "TYMM", note: "2030 LGS (TYMM)" },
    ],
  },
  {
    gradeId: "6",
    label: "6. Sınıf",
    level: "Ortaokul",
    current2026Status: "TYMM Aktif",
    startedTymmYear: "2025-2026",
    examImpact: "2029 LGS sınavına tüm ortaokul yıllarını TYMM ile tamamlayarak girer.",
    examType: "LGS",
    yearlyPlan: [
      { academicYear: "2026-2027", gradeLabel: "6. Sınıf", curriculum: "TYMM", note: "Aktif" },
      { academicYear: "2027-2028", gradeLabel: "7. Sınıf", curriculum: "TYMM" },
      { academicYear: "2028-2029", gradeLabel: "8. Sınıf", curriculum: "TYMM", note: "2029 LGS (TYMM)" },
    ],
  },
  {
    gradeId: "7",
    label: "7. Sınıf",
    level: "Ortaokul",
    current2026Status: "TYMM Aktif",
    startedTymmYear: "2026-2027",
    examImpact: "2028 LGS bu sınıftaki öğrenciler için TYMM tabanlı ilk tam 8. sınıf kohortudur.",
    examType: "LGS",
    yearlyPlan: [
      { academicYear: "2026-2027", gradeLabel: "7. Sınıf", curriculum: "TYMM", note: "Bu yıl geçti" },
      { academicYear: "2027-2028", gradeLabel: "8. Sınıf", curriculum: "TYMM", note: "2028 LGS (İlk TYMM)" },
    ],
  },
  {
    gradeId: "8",
    label: "8. Sınıf",
    level: "Ortaokul",
    current2026Status: "Eski Müfredat",
    startedTymmYear: "2027-2028 (9. sınıfta)",
    examImpact: "2027 LGS mevcut 8. sınıf müfredatından yapılır; liseye geçtiğinde (9. sınıf) TYMM başlar.",
    examType: "LGS",
    yearlyPlan: [
      { academicYear: "2026-2027", gradeLabel: "8. Sınıf", curriculum: "Eski", note: "2027 LGS (Eski müfredat)" },
      { academicYear: "2027-2028", gradeLabel: "9. Sınıf", curriculum: "TYMM" },
      { academicYear: "2030-2031", gradeLabel: "12. Sınıf", curriculum: "TYMM", note: "2031 YKS (TYMM)" },
    ],
  },
  {
    gradeId: "9",
    label: "9. Sınıf",
    level: "Lise",
    current2026Status: "TYMM Aktif",
    startedTymmYear: "2024-2025",
    examImpact: "2030 YKS için 9-12 tüm lise yılları TYMM kapsamında yürütülür.",
    examType: "YKS",
    yearlyPlan: [
      { academicYear: "2026-2027", gradeLabel: "9. Sınıf", curriculum: "TYMM", note: "Aktif" },
      { academicYear: "2027-2028", gradeLabel: "10. Sınıf", curriculum: "TYMM" },
      { academicYear: "2028-2029", gradeLabel: "11. Sınıf", curriculum: "TYMM" },
      { academicYear: "2029-2030", gradeLabel: "12. Sınıf", curriculum: "TYMM", note: "2030 YKS (TYMM)" },
    ],
  },
  {
    gradeId: "10",
    label: "10. Sınıf",
    level: "Lise",
    current2026Status: "TYMM Aktif",
    startedTymmYear: "2025-2026",
    examImpact: "2029 YKS sınavına 9, 10, 11 ve 12. sınıfta TYMM müfredatıyla hazırlanır.",
    examType: "YKS",
    yearlyPlan: [
      { academicYear: "2026-2027", gradeLabel: "10. Sınıf", curriculum: "TYMM", note: "Aktif" },
      { academicYear: "2027-2028", gradeLabel: "11. Sınıf", curriculum: "TYMM" },
      { academicYear: "2028-2029", gradeLabel: "12. Sınıf", curriculum: "TYMM", note: "2029 YKS (TYMM)" },
    ],
  },
  {
    gradeId: "11",
    label: "11. Sınıf",
    level: "Lise",
    current2026Status: "TYMM Aktif",
    startedTymmYear: "2026-2027",
    examImpact: "2028 YKS, TYMM kapsamındaki ilk tam 12. sınıf mezun kohortunun katılacağı sınavdır. ÖSYM kılavuzu takip edilmelidir.",
    examType: "YKS",
    yearlyPlan: [
      { academicYear: "2026-2027", gradeLabel: "11. Sınıf", curriculum: "TYMM", note: "Bu yıl geçti" },
      { academicYear: "2027-2028", gradeLabel: "12. Sınıf", curriculum: "TYMM", note: "2028 YKS (İlk TYMM)" },
    ],
  },
  {
    gradeId: "12",
    label: "12. Sınıf",
    level: "Lise",
    current2026Status: "Eski Müfredat",
    startedTymmYear: "Kapsam Dışı",
    examImpact: "2027 YKS mevcut öğretim programları üzerinden gerçekleştirilecektir.",
    examType: "YKS",
    yearlyPlan: [
      { academicYear: "2026-2027", gradeLabel: "12. Sınıf", curriculum: "Eski", note: "2027 YKS (Eski müfredat)" },
    ],
  },
];
