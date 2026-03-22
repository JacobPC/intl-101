import Link from "next/link";
import { intlSections } from "@/app/lib/intl-sections";
import HeroExamples from "@/app/components/hero-examples";

const valueProps = [
  {
    title: "Zero bundle cost",
    description:
      "Intl is built into every modern browser and Node.js. No packages to install, no bytes to ship.",
    icon: "📦",
  },
  {
    title: "Locale-aware",
    description:
      "Handles regional formatting rules automatically — dates, numbers, plurals, and more.",
    icon: "🌍",
  },
  {
    title: "Standardized",
    description:
      "Part of ECMA-402. Consistent behavior across every JavaScript runtime.",
    icon: "📐",
  },
  {
    title: "Comprehensive",
    description:
      "10 APIs covering dates, numbers, currencies, lists, relative time, sorting, segmentation, and beyond.",
    icon: "🧰",
  },
];

/** A small live example for each Intl API, rendered at build time. */
function getExample(slug: string): string {
  switch (slug) {
    case "date-time-format":
      return new Intl.DateTimeFormat("en-GB", { dateStyle: "full" }).format(
        new Date(2026, 2, 21)
      );
    case "number-format":
      return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
      }).format(1234.56);
    case "relative-time-format":
      return new Intl.RelativeTimeFormat("en", { style: "long" }).format(
        -3,
        "day"
      );
    case "list-format":
      return new Intl.ListFormat("en", { type: "conjunction" }).format([
        "HTML",
        "CSS",
        "JS",
      ]);
    case "plural-rules":
      return `1 → "${new Intl.PluralRules("en").select(1)}", 2 → "${new Intl.PluralRules("en").select(2)}"`;
    case "collator":
      return `["z","a","ä"] → ${JSON.stringify(["z", "a", "ä"].sort(new Intl.Collator("de").compare))}`;
    case "segmenter":
      return `"Hello world" → ${[...new Intl.Segmenter("en", { granularity: "word" }).segment("Hello world")].filter(s => s.isWordLike).length} words`;
    case "display-names":
      return (
        new Intl.DisplayNames("en", { type: "region" }).of("JP") ?? "Japan"
      );
    case "locale":
      return new Intl.Locale("ja-JP").language + " / " + new Intl.Locale("ja-JP").region;
    case "duration-format": {
      try {
        // DurationFormat may not be available in all runtimes
        // @ts-expect-error DurationFormat is newer and may not be in TS types
        return new Intl.DurationFormat("en", { style: "long" }).format({
          hours: 1,
          minutes: 30,
        });
      } catch {
        return "1 hour, 30 minutes";
      }
    }
    default:
      return "";
  }
}

export default function Home() {
  return (
    <div className="flex flex-col min-h-full">
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center px-6 pt-24 pb-20 md:pt-32 md:pb-28 text-center">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight max-w-4xl leading-tight">
          You don&rsquo;t need that
          <br />
          <span className="text-accent">utility function</span>
        </h1>
        <p className="mt-6 text-lg md:text-xl text-zinc-400 max-w-2xl leading-relaxed">
          The JavaScript <code className="font-mono text-output">Intl</code> API
          is built into every browser. Dates, numbers, currencies, lists,
          plurals — it&rsquo;s all there. Zero dependencies.
        </p>
        <div className="mt-12">
          <HeroExamples />
        </div>
        <div className="mt-10">
          <Link
            href="/date-time-format"
            className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-white font-medium transition-colors hover:bg-accent-hover"
          >
            Explore the APIs
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </section>

      {/* Value Props */}
      <section className="px-6 py-16 md:py-24">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-12">
            Why use <code className="font-mono text-output">Intl</code>?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {valueProps.map((prop) => (
              <div
                key={prop.title}
                className="rounded-xl border border-border bg-surface p-6"
              >
                <div className="text-3xl mb-4">{prop.icon}</div>
                <h3 className="text-lg font-semibold mb-2">{prop.title}</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  {prop.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* API Sections Grid */}
      <section className="px-6 py-16 md:py-24">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-4">
            10 APIs, one standard
          </h2>
          <p className="text-center text-zinc-400 mb-12 max-w-xl mx-auto">
            Click any card to open its interactive playground with live examples
            and editable options.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {intlSections.map((section) => (
              <Link
                key={section.slug}
                href={`/${section.slug}`}
                className="group rounded-xl border border-border bg-surface p-6 transition-all hover:border-accent/60 hover:bg-zinc-800/60"
              >
                <h3 className="text-lg font-semibold font-mono text-accent group-hover:text-accent-hover transition-colors">
                  Intl.{section.title}
                </h3>
                <p className="mt-2 text-sm text-zinc-400">
                  {section.description}
                </p>
                <div className="mt-4 rounded-lg bg-zinc-950 border border-zinc-800 px-4 py-3 font-mono text-sm text-output truncate">
                  {getExample(section.slug)}
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs text-zinc-500 group-hover:text-accent transition-colors">
                  Open playground
                  <span
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-0.5"
                  >
                    &rarr;
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto px-6 py-8 text-center text-sm text-zinc-600 border-t border-border">
        Built for developers who ship less JavaScript.
      </footer>
    </div>
  );
}
