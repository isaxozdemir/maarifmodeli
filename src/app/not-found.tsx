import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-24 text-center">
      <span className="rounded-full bg-[#FCF8F4] px-4 py-1 font-mono text-sm font-bold text-[#DD3209]">
        404
      </span>
      <h1 className="mt-4 font-display text-3xl font-bold text-[#102A49]">
        Aradığınız sayfa bulunamadı
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-[#555E6B]">
        Sayfa adresi değişmiş veya kaldırılmış olabilir. Ana sayfaya dönebilir ya da site içi
        aramayı kullanabilirsiniz.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="rounded-lg bg-[#DD3209] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#AE191B]"
        >
          Anasayfaya Dön
        </Link>
        <Link
          href="/arama"
          className="rounded-lg border border-[#D6DEE1] bg-white px-5 py-2.5 text-sm font-semibold text-[#102A49] hover:border-[#102A49]"
        >
          Site İçi Arama
        </Link>
      </div>
    </div>
  );
}
