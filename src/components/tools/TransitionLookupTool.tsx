"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock3, GraduationCap } from "lucide-react";
import { GRADE_ROADMAPS } from "@/data/transition";

export function TransitionLookupTool() {
  const [selectedId, setSelectedId] = useState("7");
  const current = GRADE_ROADMAPS.find((g) => g.gradeId === selectedId) ?? GRADE_ROADMAPS[0];
  const isTymmActive = current.current2026Status === "TYMM Aktif";

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-[#D6DEE1] bg-white p-6 shadow-xs">
        <p className="text-xs font-bold tracking-wider text-[#DD3209] uppercase">
          2026-2027 Eğitim Öğretim Yılı Sınıf Seçimi
        </p>
        <p className="mt-1 text-sm text-[#555E6B]">
          Öğrencinin şu an (2026-2027 döneminde) okuduğu sınıf düzeyini seçin:
        </p>
        <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-5 md:grid-cols-7">
          {GRADE_ROADMAPS.map((grade) => {
            const active = grade.gradeId === selectedId;
            return (
              <button
                key={grade.gradeId}
                type="button"
                onClick={() => setSelectedId(grade.gradeId)}
                className={`rounded-xl border px-3 py-2.5 text-xs font-bold transition-all ${
                  active
                    ? "border-[#DD3209] bg-[#DD3209] text-white shadow-xs"
                    : "border-[#D6DEE1] bg-[#F6F8FC] text-[#102A49] hover:border-[#DD3209]/60"
                }`}
              >
                {grade.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Result card */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-[#D6DEE1] bg-[#FCF8F4] p-6 lg:col-span-5">
          <div className="flex items-center justify-between gap-2">
            <span className="rounded-full bg-[#102A49] px-3 py-1 text-xs font-bold text-white">
              {current.level}
            </span>
            <span
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold ${
                isTymmActive
                  ? "bg-emerald-100 text-emerald-800"
                  : "bg-amber-100 text-amber-800"
              }`}
            >
              {isTymmActive ? (
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              {current.current2026Status}
            </span>
          </div>

          <h2 className="mt-4 font-display text-2xl font-bold text-[#102A49]">
            {current.label} Durum Özeti
          </h2>

          <dl className="mt-4 space-y-3 text-sm">
            <div className="rounded-xl border border-[#D6DEE1] bg-white p-3.5">
              <dt className="text-xs font-medium text-[#555E6B]">TYMM Başlangıç Yılı</dt>
              <dd className="mt-0.5 font-bold text-[#102A49]">{current.startedTymmYear}</dd>
            </div>
            <div className="rounded-xl border border-[#D6DEE1] bg-white p-3.5">
              <dt className="flex items-center gap-1.5 text-xs font-medium text-[#555E6B]">
                <GraduationCap className="h-3.5 w-3.5 text-[#DD3209]" aria-hidden="true" />
                Merkezi Sınav Etkisi ({current.examType})
              </dt>
              <dd className="mt-1 leading-relaxed text-[#273444]">{current.examImpact}</dd>
            </div>
          </dl>

          <div className="mt-5 flex flex-wrap gap-2">
            <Link
              href="/programlar"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#102A49] px-4 py-2 text-xs font-bold text-white hover:bg-[#DD3209]"
            >
              Ders Programlarını Gör
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/rehber/veliler-icin-yeni-mufredat-ve-evde-destek-rehberi"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#D6DEE1] bg-white px-4 py-2 text-xs font-bold text-[#102A49] hover:border-[#DD3209]"
            >
              Veli Rehberi
            </Link>
          </div>
        </div>

        <div className="rounded-2xl border border-[#D6DEE1] bg-white p-6 lg:col-span-7">
          <h3 className="font-display text-xl font-bold text-[#102A49]">
            Yıllara Göre Müfredat Yol Haritası
          </h3>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-[#102A49] text-white">
                  <th className="rounded-tl-lg px-4 py-2.5 text-left font-semibold">
                    Eğitim Yılı
                  </th>
                  <th className="px-4 py-2.5 text-left font-semibold">Sınıf</th>
                  <th className="px-4 py-2.5 text-left font-semibold">Müfredat</th>
                  <th className="rounded-tr-lg px-4 py-2.5 text-left font-semibold">Not</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D6DEE1]">
                {current.yearlyPlan.map((row) => (
                  <tr key={`${row.academicYear}-${row.gradeLabel}`} className="even:bg-[#F6F8FC]">
                    <td className="px-4 py-3 font-mono text-xs font-semibold text-[#102A49]">
                      {row.academicYear}
                    </td>
                    <td className="px-4 py-3 font-semibold text-[#273444]">{row.gradeLabel}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-bold ${
                          row.curriculum === "TYMM"
                            ? "bg-[#DD3209]/10 text-[#AE191B]"
                            : "bg-slate-200 text-slate-700"
                        }`}
                      >
                        {row.curriculum === "TYMM" ? "Maarif Modeli" : "Eski Müfredat"}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs text-[#555E6B]">{row.note || "-"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 rounded-xl bg-[#F6F8FC] p-3.5 text-xs leading-relaxed text-[#555E6B]">
            Not: Kademeli geçiş takvimi MEB resmî açıklamalarına göre hazırlanmıştır. Merkezi
            sınav soru dağılımı ve uygulama detayları için her yıl yayımlanan MEB/ÖSYM
            kılavuzları esas alınmalıdır.
          </p>
        </div>
      </div>
    </div>
  );
}
