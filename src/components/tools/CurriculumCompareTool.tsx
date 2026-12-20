"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PROGRAMS } from "@/data/programs";

export function CurriculumCompareTool() {
  const [slug, setSlug] = useState("matematik-lise");
  const program = PROGRAMS.find((p) => p.slug === slug) ?? PROGRAMS[0];

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-[#D6DEE1] bg-white p-6">
        <label className="block text-xs font-bold tracking-wider text-[#DD3209] uppercase">
          Karşılaştırmak İstediğiniz Öğretim Programı
          <select
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            className="mt-2 w-full max-w-lg rounded-lg border border-[#D6DEE1] bg-[#F6F8FC] px-4 py-2.5 text-sm font-semibold text-[#102A49]"
          >
            {PROGRAMS.map((p) => (
              <option key={p.slug} value={p.slug}>
                {p.name} ({p.kademeLabel})
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="rounded-2xl border border-[#D6DEE1] bg-white p-6 shadow-xs">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#F0EFEB] pb-4">
          <div>
            <span className="rounded bg-[#F6F8FC] px-2.5 py-0.5 font-mono text-xs font-bold text-[#102A49]">
              {program.code}
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#102A49]">
              {program.name}
            </h2>
            <p className="mt-1 text-sm text-[#555E6B]">
              2026-2027 Aktif: <strong>{program.activeGrades2026}</strong> · Tamamlanma:{" "}
              <strong>{program.pendingGrades2027}</strong>
            </p>
          </div>
          <Link
            href={`/programlar/${program.slug}`}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#102A49] px-4 py-2 text-xs font-bold text-white hover:bg-[#DD3209]"
          >
            Program Detay Sayfası
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-[#102A49] text-white">
                <th className="w-44 px-4 py-3 text-left font-semibold">Karşılaştırma Boyutu</th>
                <th className="px-4 py-3 text-left font-semibold">Önceki Müfredat</th>
                <th className="bg-[#AE191B] px-4 py-3 text-left font-semibold">
                  Türkiye Yüzyılı Maarif Modeli
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D6DEE1]">
              {program.comparison.map((row) => (
                <tr key={row.dimension} className="align-top even:bg-[#F6F8FC]">
                  <td className="px-4 py-3 font-bold text-[#102A49]">{row.dimension}</td>
                  <td className="px-4 py-3 text-[#555E6B]">{row.previous}</td>
                  <td className="px-4 py-3 font-medium text-[#102A49]">{row.tymm}</td>
                </tr>
              ))}
              <tr className="align-top bg-[#FCF8F4]">
                <td className="px-4 py-3 font-bold text-[#102A49]">Alan Becerileri</td>
                <td className="px-4 py-3 text-[#555E6B]">Genel konu kazanım listesi</td>
                <td className="px-4 py-3 font-medium text-[#102A49]">
                  {program.fieldSkills.join(", ")}
                </td>
              </tr>
              <tr className="align-top">
                <td className="px-4 py-3 font-bold text-[#102A49]">Örnek Öğrenme Çıktısı</td>
                <td className="px-4 py-3 text-[#555E6B]">Tek cümlelik içerik kazanımı</td>
                <td className="px-4 py-3 text-[#273444]">
                  <span className="font-mono text-xs font-bold text-[#DD3209]">
                    {program.sampleOutcome.code}:
                  </span>{" "}
                  {program.sampleOutcome.title}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-[#D6DEE1] bg-[#F6F8FC] p-4">
            <p className="text-xs font-bold text-[#102A49] uppercase">Öğretmen Notu</p>
            <p className="mt-1.5 text-sm text-[#273444]">{program.teacherNote}</p>
          </div>
          <div className="rounded-xl border border-[#D6DEE1] bg-[#FCF8F4] p-4">
            <p className="text-xs font-bold text-[#AE191B] uppercase">Veli Notu</p>
            <p className="mt-1.5 text-sm text-[#273444]">{program.parentNote}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
