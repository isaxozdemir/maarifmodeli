import { Mail } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { buildMetadata } from "@/lib/seo";
import { SITE_EMAIL } from "@/types/content";

export const metadata = buildMetadata({
  title: "İletişim",
  description: "maarifmodeli.org editör masasına öneri, düzeltme ve iş birliği mesajları için iletişim bilgileri.",
  path: "/iletisim",
});

export default function IletisimPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 pb-16">
      <Breadcrumbs items={[{ name: "İletişim", path: "/iletisim" }]} />
      <h1 className="font-display text-3xl font-bold text-[#102A49]">İletişim</h1>
      <p className="mt-3 text-base text-[#555E6B]">
        İçerik düzeltme talepleri, yeni araç önerileri veya kurumsal iş birlikleri için bize
        e-posta üzerinden ulaşabilirsiniz.
      </p>
      <div className="mt-6 rounded-2xl border border-[#D6DEE1] bg-[#FCF8F4] p-6">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#DD3209] text-white">
            <Mail className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs font-semibold text-[#555E6B]">Editör Masası</p>
            <a
              href={`mailto:${SITE_EMAIL}`}
              className="font-display text-lg font-bold text-[#102A49] hover:text-[#DD3209]"
            >
              {SITE_EMAIL}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
