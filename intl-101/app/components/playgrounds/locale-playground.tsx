"use client";

import { useState, useMemo } from "react";
import PlaygroundShell from "@/app/components/playground-shell";

const quickPicks = [
  { value: "en-US", label: "en-US" },
  { value: "ja-JP-u-ca-japanese", label: "ja-JP (Japanese calendar)" },
  { value: "ar-EG-u-nu-arab", label: "ar-EG (Arabic numerals)" },
  { value: "th-TH-u-ca-buddhist-nu-thai", label: "th-TH (Buddhist + Thai)" },
  { value: "zh-CN-u-co-pinyin", label: "zh-CN (Pinyin collation)" },
];

interface LocaleProperty {
  label: string;
  value: string | boolean | undefined;
}

export function LocalePlayground() {
  const [input, setInput] = useState("en-US");

  const { result, code, properties } = useMemo(() => {
    try {
      const loc = new Intl.Locale(input);
      const props: LocaleProperty[] = [
        { label: "language", value: loc.language },
        { label: "script", value: loc.script },
        { label: "region", value: loc.region },
        { label: "baseName", value: loc.baseName },
        { label: "calendar", value: loc.calendar },
        { label: "collation", value: loc.collation },
        { label: "hourCycle", value: loc.hourCycle },
        { label: "numberingSystem", value: loc.numberingSystem },
        { label: "numeric", value: loc.numeric },
        { label: "caseFirst", value: loc.caseFirst },
      ];
      const formatted = loc.baseName;
      const codeStr = `const locale = new Intl.Locale("${input}");\nlocale.language   // "${loc.language}"\nlocale.region     // ${loc.region ? `"${loc.region}"` : "undefined"}\nlocale.baseName   // "${loc.baseName}"`;
      return { result: formatted, code: codeStr, properties: props };
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      return {
        result: `Error: ${msg}`,
        code: `// Error: ${msg}`,
        properties: [] as LocaleProperty[],
      };
    }
  }, [input]);

  return (
    <PlaygroundShell
      title="Intl.Locale"
      description="Parse and manipulate locale identifiers"
      result={result}
      code={code}
    >
      {/* Text input */}
      <div>
        <label className="mb-1.5 block text-xs font-medium text-zinc-400">
          Locale String
        </label>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="w-full rounded-xl border border-border bg-zinc-800 px-4 py-2.5 text-sm text-foreground transition-all duration-200 hover:border-zinc-600 focus:border-accent focus:outline-none"
        />
      </div>

      {/* Quick-pick buttons */}
      <div>
        <label className="mb-1.5 block text-xs font-medium text-zinc-400">
          Quick Picks
        </label>
        <div className="flex flex-wrap gap-2">
          {quickPicks.map((qp) => (
            <button
              key={qp.value}
              type="button"
              onClick={() => setInput(qp.value)}
              className={`rounded-lg border px-3 py-1.5 text-xs font-mono transition-all duration-200 ${
                input === qp.value
                  ? "border-accent bg-accent/15 text-accent-hover"
                  : "border-border bg-zinc-800 text-zinc-400 hover:border-zinc-600 hover:text-zinc-200"
              }`}
            >
              {qp.label}
            </button>
          ))}
        </div>
      </div>

      {/* Properties table */}
      {properties.length > 0 && (
        <div>
          <label className="mb-1.5 block text-xs font-medium text-zinc-400">
            Resolved Properties
          </label>
          <div className="rounded-xl border border-border bg-zinc-900 overflow-hidden">
            {properties.map((prop) => (
              <div
                key={prop.label}
                className="flex items-center justify-between border-b border-border px-4 py-2.5 last:border-b-0"
              >
                <span className="text-xs font-mono text-zinc-400">
                  {prop.label}
                </span>
                <span className="text-sm font-mono text-zinc-200">
                  {prop.value === undefined
                    ? "undefined"
                    : typeof prop.value === "boolean"
                      ? String(prop.value)
                      : prop.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </PlaygroundShell>
  );
}
