import {
  INTEGRITY_AREAS,
  LITERACIES_9,
  PROFILE_TRAITS,
  UMBRELLA_VALUES,
  VALUES_20,
} from "@/data/framework";
import { TRANSITION_PHASES } from "@/data/transition";
import { PROGRAMS } from "@/data/programs";
import { TOOLS } from "@/data/tools";
import { GLOSSARY_TERMS } from "@/data/glossary";
import { SITE_NAME, SITE_URL } from "@/types/content";

export const revalidate = 3600;

export async function GET() {
  const text = `# ${SITE_NAME} - Tam İçerik ve Veri Özeti (GEO)

Kaynak: ${SITE_URL}
Resmî Referans: https://tymm.meb.gov.tr

## 2024-2028 Kademeli Geçiş Takvimi
${TRANSITION_PHASES.map(
  (p) => `- **${p.year} (${p.phaseLabel} - ${p.status})**: Aktif: ${p.activeGrades.join(", ")} | Eski müfredat: ${p.legacyGrades.join(", ")}. ${p.summary}`
).join("\n")}

## Öğrenci Profili: Yetkin ve Erdemli İnsan
Bütünlük Alanları: ${INTEGRITY_AREAS.map((a) => `${a.title} (${a.subtitle})`).join("; ")}.
10 Nitelik: ${PROFILE_TRAITS.map((t) => `${t.name}`).join(", ")}.

## Erdem-Değer-Eylem Çerçevesi
Çatı Değerler: ${UMBRELLA_VALUES.join(", ")}.
20 Değer: ${VALUES_20.map((v) => `${v.code} ${v.name} (${v.umbrella})`).join(", ")}.

## 9 Okuryazarlık Becerisi
${LITERACIES_9.map((l) => `- ${l.code} ${l.name}: ${l.description}`).join("\n")}

## İnteraktif Araçlar
${TOOLS.map((t) => `- ${t.title} (${SITE_URL}/araclar/${t.slug}): ${t.description}`).join("\n")}

## Öğretim Programları (${PROGRAMS.length} Ders)
${PROGRAMS.map((p) => `- ${p.name} [${p.code}] (${SITE_URL}/programlar/${p.slug}): Aktif 2026-2027=${p.activeGrades2026}, Alan Becerileri=${p.fieldSkills.join(", ")}.`).join("\n")}

## Temel Kavramlar Sözlüğü (${GLOSSARY_TERMS.length} Terim)
${GLOSSARY_TERMS.map((g) => `- ${g.term}${g.code ? ` (${g.code})` : ""}: ${g.shortDefinition}`).join("\n")}
`;

  return new Response(text, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=7200",
    },
  });
}
