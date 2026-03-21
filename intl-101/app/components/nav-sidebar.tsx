"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { intlSections } from "@/app/lib/intl-sections";

const iconMap: Record<string, string> = {
  calendar: "\uD83D\uDCC5",
  hash: "#\uFE0F\u20E3",
  clock: "\uD83D\uDD52",
  list: "\uD83D\uDCCB",
  layers: "\uD83C\uDFDA",
  "arrow-down-az": "\uD83D\uDD24",
  scissors: "\u2702\uFE0F",
  globe: "\uD83C\uDF10",
  "map-pin": "\uD83D\uDCCD",
  timer: "\u23F1\uFE0F",
};

export default function NavSidebar() {
  const pathname = usePathname();

  return (
    <nav className="flex flex-col gap-1 p-4">
      {intlSections.map((section) => {
        const href = `/${section.slug}`;
        const isActive = pathname === href;

        return (
          <Link
            key={section.slug}
            href={href}
            className={`flex flex-col gap-0.5 rounded-xl px-4 py-3 transition-all duration-200 ${
              isActive
                ? "bg-accent/15 text-accent-hover"
                : "text-zinc-400 hover:bg-zinc-800/50 hover:text-zinc-200"
            }`}
          >
            <span className="flex items-center gap-2 text-sm font-semibold">
              <span className="text-xs">{iconMap[section.icon] ?? ""}</span>
              {section.title}
            </span>
            <span className="text-xs text-zinc-500">{section.description}</span>
          </Link>
        );
      })}
    </nav>
  );
}
