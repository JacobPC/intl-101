import Link from "next/link";
import NavSidebar from "@/app/components/nav-sidebar";

export default function PlaygroundLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen flex-col">
      {/* Top bar */}
      <header className="flex h-14 shrink-0 items-center gap-4 border-b border-border bg-surface px-6">
        <Link
          href="/"
          className="text-sm font-medium text-zinc-400 transition-colors duration-200 hover:text-zinc-200"
        >
          Home
        </Link>
        <span className="text-zinc-700">/</span>
        <span className="text-sm font-semibold text-foreground">
          Intl-101
        </span>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Fixed left sidebar */}
        <aside className="hidden w-72 shrink-0 overflow-y-auto border-r border-border bg-surface md:block">
          <NavSidebar />
        </aside>

        {/* Scrollable main content */}
        <main className="flex-1 overflow-y-auto p-8">{children}</main>
      </div>
    </div>
  );
}
