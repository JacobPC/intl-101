"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { intlSections } from "@/app/lib/intl-sections";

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
            <span className="text-sm font-semibold">{section.title}</span>
            <span className="text-xs text-zinc-500">{section.description}</span>
          </Link>
        );
      })}
    </nav>
  );
}
