import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ExternalLink } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { PROGRAMS, getProgramBySlug } from "@/data/programs";
import { buildBreadcrumbSchema, buildFaqSchema, buildProgramSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return PROGRAMS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const program = getProgramBySlug(slug);
  if (!program) return {};
  return buildMetadata({
    title: `${program.name} - TYMM Rehberi`,
    description: program.description,
    path: `/programlar/${program.slug}`,
    tags: [program.shortName, program.kademeLabel, "TYMM", "Türkiye Yüzyılı Maarif Modeli"],
  });
}

export default async function ProgramDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const program = getProgramBySlug(slug);
  if (!program) notFound();

  return (
    <div className="pb-16">
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Öğretim Programları", path: "/programlar" },
            { name: program.shortName, path: `/programlar/${program.slug}` },
          ]),
          buildProgramSchema(program),
          buildFaqSchema(program.faqs),
        ]}
      />

      <section className="border-b border-[#D6DEE1] bg-[#FCF8F4] py-10">
        <div className="mx-auto max-w-7xl px-4">
          <Breadcrumbs
            items={[
              { name: "Öğretim Programları", path: "/programlar" },
              { name: program.shortName, path: `/programlar/${program.slug}` },
            ]}
          />
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded bg-[#102A49] px-2.5 py-0.5 font-mono text-xs font-bold text-white">
              {program.code}
            </span>
            <span className="rounded-full bg-[#DD3209] px-3 py-0.5 text-xs font-bold text-white">
              {program.kademeLabel}
            </span>
          </div>
          <h1 className="mt-3 font-display text-3xl font-bold text-[#102A49] md:text-4xl">
            {program.name}
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#273444]">
            {program.description}
          </p>

          <dl className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3 max-w-3xl">
            <div className="rounded-xl border border-[#D6DEE1] bg-white p-3.5">
              <dt className="text-xs text-[#555E6B]">Kapsam</dt>
              <dd className="mt-0.5 text-sm font-bold text-[#102A49]">{program.grades}</dd>
            </div>
            <div className="rounded-xl border border-[#D6DEE1] bg-white p-3.5">
              <dt className="text-xs text-[#555E6B]">2026-2027 Aktif</dt>
              <dd className="mt-0.5 text-sm font-bold text-[#AE191B]">
                {program.activeGrades2026}
              </dd>
            </div>
            <div className="rounded-xl border border-[#D6DEE1] bg-white p-3.5">
              <dt className="text-xs text-[#555E6B]">Sonraki Geçiş</dt>
              <dd className="mt-0.5 text-sm font-bold text-[#102A49]">
                {program.pendingGrades2027}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <div className="mx-auto mt-10 max-w-7xl space-y-10 px-4">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="rounded-2xl border border-[#D6DEE1] bg-[#F6F8FC] p-5">
            <h2 className="font-display text-base font-bold text-[#102A49]">Alan Becerileri</h2>
            <ul className="mt-3 space-y-1.5 text-sm text-[#273444]">
              {program.fieldSkills.map((s) => (
                <li key={s}>• {s}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-[#D6DEE1] bg-[#F6F8FC] p-5">
            <h2 className="font-display text-base font-bold text-[#102A49]">Ana Temalar</h2>
            <ul className="mt-3 space-y-1.5 text-sm text-[#273444]">
              {program.themes.map((t) => (
                <li key={t}>• {t}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-[#D6DEE1] bg-[#FCF8F4] p-5">
            <h2 className="font-display text-base font-bold text-[#102A49]">
              Okuryazarlık ve Değer Odağı
            </h2>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {program.literacyFocus.map((l) => (
                <span
                  key={l}
                  className="rounded-md bg-white px-2.5 py-1 text-xs font-semibold text-[#102A49] border border-[#D6DEE1]"
                >
                  {l}
                </span>
              ))}
              {program.valueFocus.map((v) => (
                <span
                  key={v}
                  className="rounded-md bg-[#DD3209]/10 px-2.5 py-1 text-xs font-semibold text-[#AE191B]"
                >
                  {v}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Sample Outcome */}
        <section className="rounded-2xl border border-[#DD3209]/30 bg-white p-6">
          <span className="font-mono text-xs font-bold text-[#DD3209]">
            Örnek Öğrenme Çıktısı · {program.sampleOutcome.code}
          </span>
          <h2 className="mt-1.5 font-display text-xl font-bold text-[#102A49]">
            {program.sampleOutcome.title}
          </h2>
          <p className="mt-3 text-xs font-bold tracking-wider text-[#555E6B] uppercase">
            Süreç Bileşenleri
          </p>
          <ol className="mt-2 space-y-2 text-sm text-[#273444]">
            {program.sampleOutcome.components.map((comp, i) => (
              <li key={comp} className="flex gap-2.5">
                <span className="font-mono text-xs font-bold text-[#AE191B]">{i + 1}.</span>
                <span>{comp}</span>
              </li>
            ))}
          </ol>
        </section>

        {/* Comparison Table */}
        <section>
          <h2 className="font-display text-2xl font-bold text-[#102A49]">
            Önceki Müfredat ile TYMM Karşılaştırması
          </h2>
          <div className="mt-4 overflow-x-auto rounded-2xl border border-[#D6DEE1] bg-white shadow-xs">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-[#102A49] text-white">
                  <th className="px-4 py-3 text-left font-semibold">Boyut</th>
                  <th className="px-4 py-3 text-left font-semibold">Önceki Program</th>
                  <th className="bg-[#AE191B] px-4 py-3 text-left font-semibold">TYMM</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D6DEE1]">
                {program.comparison.map((row) => (
                  <tr key={row.dimension} className="even:bg-[#F6F8FC]">
                    <td className="px-4 py-3 font-bold text-[#102A49]">{row.dimension}</td>
                    <td className="px-4 py-3 text-[#555E6B]">{row.previous}</td>
                    <td className="px-4 py-3 font-medium text-[#102A49]">{row.tymm}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-[#D6DEE1] bg-[#F6F8FC] p-5">
            <h3 className="font-display text-base font-bold text-[#102A49]">
              Öğretmenler İçin Uygulama Notu
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#273444]">{program.teacherNote}</p>
          </div>
          <div className="rounded-2xl border border-[#D6DEE1] bg-[#FCF8F4] p-5">
            <h3 className="font-display text-base font-bold text-[#AE191B]">
              Veliler İçin Evde Destek Notu
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#273444]">{program.parentNote}</p>
          </div>
        </div>

        <FaqAccordion items={program.faqs} />

        <div className="flex flex-wrap gap-3">
          <Link
            href="/araclar/ders-plani-olusturucu"
            className="inline-flex items-center gap-2 rounded-lg bg-[#DD3209] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#AE191B]"
          >
            Bu Ders İçin Plan Oluştur
            <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href={program.officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-[#D6DEE1] bg-white px-5 py-2.5 text-sm font-semibold text-[#102A49] hover:border-[#102A49]"
          >
            MEB Resmî Programı
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
