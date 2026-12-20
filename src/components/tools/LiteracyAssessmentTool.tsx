"use client";

import { useState } from "react";
import { RotateCcw } from "lucide-react";

interface Statement {
  id: string;
  area: string;
  code: string;
  text: string;
  tip: string;
}

const STATEMENTS: Statement[] = [
  { id: "ob1", area: "Bilgi", code: "OB1", text: "Karşılaştığım bilginin kaynağını ve doğruluğunu kontrol ederim.", tip: "Önemli iddiaları en az iki güvenilir kaynaktan doğrulama alışkanlığı edinin." },
  { id: "ob2", area: "Dijital", code: "OB2", text: "Dijital ortamda gizlilik, telif ve siber güvenlik kurallarına dikkat ederim.", tip: "İçerik paylaşmadan önce kişisel veri ve kaynak gösterme kontrolü yapın." },
  { id: "ob3", area: "Finansal", code: "OB3", text: "İhtiyaç ve istek ayrımı yaparak bütçe ve tasarruf planlarım.", tip: "Haftalık küçük bir harcama veya tasarruf takip listesi tutun." },
  { id: "ob4", area: "Görsel", code: "OB4", text: "Grafik, harita ve şemaların taşıdığı bilgiyi kolayca yorumlarım.", tip: "Okuduğunuz haberlerdeki grafikleri eksen ve birim kontrolüyle inceleyin." },
  { id: "ob5", area: "Kültür", code: "OB5", text: "Kendi kültürümü tanır, farklı kültürlere saygıyla yaklaşırım.", tip: "Aylık bir yerel tarih, müze veya kültürel miras okuması ekleyin." },
  { id: "ob6", area: "Vatandaşlık", code: "OB6", text: "Hak ve sorumluluklarımın farkındayım, ortak kararlara yapıcı katılırım.", tip: "Sınıf veya okul içi gönüllü bir sorumluluk projesine destek verin." },
  { id: "ob7", area: "Veri", code: "OB7", text: "Sayısal iddiaları veri ve tablo desteğiyle değerlendiririm.", tip: "Bir gözlem verisini sade tablo ve sütun grafiğine dönüştürerek yorumlayın." },
  { id: "ob8", area: "Sürdürülebilirlik", code: "OB8", text: "Enerji, su ve atık azaltımına yönelik günlük alışkanlıklarım var.", tip: "Sınıf veya evde bir haftalık kâğıt ve elektrik kullanım hedefi belirleyin." },
  { id: "ob9", area: "Sanat", code: "OB9", text: "Fikir ve duygularımı estetik unsurlar veya sanat yoluyla ifade edebilirim.", tip: "Öğrendiğiniz kavramları kısa bir öykü, afiş veya sunumla görselleştirin." },
  { id: "sdb1", area: "Benlik (SDB1)", code: "SDB1", text: "Güçlü yönlerimi bilir, zamanımı ve duygularımı hedefime göre yönetirim.", tip: "Hafta sonunda 2 cümlelik 'ne iyi gitti, neyi geliştirebilirim?' notu yazın." },
  { id: "sdb2", area: "Sosyal (SDB2)", code: "SDB2", text: "Farklı görüşleri kesmeden dinler, grup çalışmasında rolümü üstlenirim.", tip: "Takım görevlerinde rol paylaşımı ve yapıcı geri bildirim protokolü kullanın." },
  { id: "sdb3", area: "Birleşik (SDB3)", code: "SDB3", text: "Plan değiştiğinde esnek uyum sağlar, etik karar vermeye özen gösteririm.", tip: "Büyük kararlar öncesi olumlu/olumsuz etkileri 2 sütunda listeleyin." },
];

export function LiteracyAssessmentTool() {
  const [role, setRole] = useState<"Öğrenci" | "Veli" | "Öğretmen">("Öğrenci");
  const [answers, setAnswers] = useState<Record<string, number>>(() =>
    Object.fromEntries(STATEMENTS.map((s) => [s.id, 3]))
  );

  const avg = Math.round(
    (Object.values(answers).reduce((a, b) => a + b, 0) / (STATEMENTS.length * 4)) * 100
  );

  const ranked = [...STATEMENTS]
    .map((s) => ({ ...s, score: answers[s.id] ?? 3 }))
    .sort((a, b) => a.score - b.score);

  const priorities = ranked.slice(0, 3);
  const strengths = ranked.slice(-3).reverse();

  const reset = () => {
    setAnswers(Object.fromEntries(STATEMENTS.map((s) => [s.id, 2])));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#D6DEE1] bg-white p-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-[#555E6B]">Bakış Açısı:</span>
          {(["Öğrenci", "Veli", "Öğretmen"] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRole(r)}
              className={`rounded-full px-4 py-1.5 text-xs font-bold transition-colors ${
                role === r
                  ? "bg-[#DD3209] text-white"
                  : "border border-[#D6DEE1] bg-[#F6F8FC] text-[#102A49] hover:border-[#DD3209]"
              }`}
            >
              {r}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#D6DEE1] px-3 py-1.5 text-xs font-semibold text-[#555E6B] hover:border-[#102A49] hover:text-[#102A49]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Sıfırla
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-7">
          {STATEMENTS.map((s) => {
            const val = answers[s.id] ?? 3;
            return (
              <div
                key={s.id}
                className="rounded-xl border border-[#D6DEE1] bg-white p-4"
              >
                <div className="flex items-center gap-2">
                  <span className="rounded bg-[#102A49] px-2 py-0.5 font-mono text-[11px] font-bold text-white">
                    {s.code}
                  </span>
                  <span className="text-xs font-bold text-[#AE191B]">{s.area}</span>
                </div>
                <p className="mt-1.5 text-sm font-medium text-[#273444]">{s.text}</p>
                <div className="mt-3 grid grid-cols-4 gap-2">
                  {[
                    { v: 1, label: "Nadiren" },
                    { v: 2, label: "Bazen" },
                    { v: 3, label: "Sıklıkla" },
                    { v: 4, label: "Her Zaman" },
                  ].map((opt) => (
                    <button
                      key={opt.v}
                      type="button"
                      onClick={() => setAnswers((p) => ({ ...p, [s.id]: opt.v }))}
                      className={`rounded-lg border py-1.5 text-xs font-semibold transition-colors ${
                        val === opt.v
                          ? "border-[#DD3209] bg-[#DD3209] text-white"
                          : "border-[#D6DEE1] bg-[#F6F8FC] text-[#555E6B] hover:border-[#102A49]"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="space-y-5 lg:col-span-5">
          <div className="sticky top-6 space-y-5">
            <div className="rounded-2xl border border-[#D6DEE1] bg-[#102A49] p-6 text-white">
              <p className="text-xs text-white/75">{role} Öz Değerlendirme Profili</p>
              <p className="mt-1 font-mono text-4xl font-bold">%{avg}</p>
              <p className="mt-2 text-xs text-white/80">
                12 alanın ortalaması (kişisel farkındalık amaçlıdır, veriler tarayıcınızda kalır).
              </p>
            </div>

            <div className="rounded-2xl border border-[#D6DEE1] bg-white p-5">
              <p className="text-xs font-bold tracking-wider text-[#102A49] uppercase">
                Alan Bazlı Dağılım
              </p>
              <div className="mt-4 space-y-2.5">
                {STATEMENTS.map((s) => {
                  const pct = ((answers[s.id] ?? 3) / 4) * 100;
                  return (
                    <div key={s.id}>
                      <div className="flex justify-between text-xs font-medium">
                        <span className="text-[#102A49]">{s.area}</span>
                        <span className="font-mono text-[#555E6B]">{pct}%</span>
                      </div>
                      <div className="mt-1 h-2 overflow-hidden rounded-full bg-[#F0EFEB]">
                        <div
                          className="h-full rounded-full transition-all duration-300"
                          style={{
                            width: `${pct}%`,
                            backgroundColor: pct >= 75 ? "#102A49" : pct >= 50 ? "#F18826" : "#DD3209",
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="rounded-2xl border border-[#D6DEE1] bg-[#FCF8F4] p-5">
              <p className="text-xs font-bold tracking-wider text-[#AE191B] uppercase">
                Öncelikli Gelişim Önerileri
              </p>
              <ul className="mt-3 space-y-3 text-xs leading-relaxed text-[#273444]">
                {priorities.map((p) => (
                  <li key={p.id} className="rounded-lg border border-[#D6DEE1] bg-white p-3">
                    <strong className="text-[#102A49]">
                      {p.code} {p.area}:
                    </strong>{" "}
                    {p.tip}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-[11px] font-semibold text-[#555E6B]">
                Güçlü Alanlar: {strengths.map((x) => x.area).join(", ")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
