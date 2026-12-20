import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function Breadcrumbs({
  items,
  light = false,
}: {
  items: BreadcrumbItem[];
  light?: boolean;
}) {
  return (
    <nav aria-label="Sayfa yolu" className="mb-4 overflow-x-auto">
      <ol
        className={`flex flex-nowrap items-center gap-1.5 text-xs font-medium whitespace-nowrap ${
          light ? "text-white/80" : "text-[#555E6B]"
        }`}
      >
        <li>
          <Link
            href="/"
            className={`inline-flex items-center gap-1 transition-colors ${
              light ? "hover:text-white" : "hover:text-[#DD3209]"
            }`}
          >
            <Home className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Anasayfa</span>
          </Link>
        </li>
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.path} className="inline-flex items-center gap-1.5">
              <ChevronRight
                className={`h-3.5 w-3.5 shrink-0 ${light ? "text-white/50" : "text-[#8A94A6]"}`}
                aria-hidden="true"
              />
              {isLast ? (
                <span className={light ? "font-semibold text-white" : "font-semibold text-[#102A49]"}>
                  {item.name}
                </span>
              ) : (
                <Link
                  href={item.path}
                  className={`transition-colors ${
                    light ? "hover:text-white" : "hover:text-[#DD3209]"
                  }`}
                >
                  {item.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
