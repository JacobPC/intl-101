"use client";

import { useState, useMemo } from "react";
import PlaygroundShell from "@/app/components/playground-shell";
import LocalePicker from "@/app/components/locale-picker";
import OptionControl from "@/app/components/option-control";

const typeOptions = [
  { value: "cardinal", label: "cardinal" },
  { value: "ordinal", label: "ordinal" },
];

// Per-locale ordinal suffix maps — the pattern that makes PluralRules practical
const ordinalSuffixMap: Record<string, Record<string, string>> = {
  en: { one: "st", two: "nd", few: "rd", other: "th" },
  fr: { one: "er", other: "e" },
  es: { other: ".º" },
  ja: { other: "番目" },
  ar: { other: "." },
};

export function PluralRulesPlayground() {
  const [locale, setLocale] = useState("en-US");
  const [value, setValue] = useState(1);
  const [type, setType] = useState("cardinal");

  const options = useMemo(() => {
    return { type: type as Intl.PluralRulesOptions["type"] };
  }, [type]);

  // Find the suffix map for the current locale (match "en" from "en-US")
  const langKey = locale.split("-")[0];
  const suffixMap = ordinalSuffixMap[langKey];

  const { result, code, category } = useMemo(() => {
    try {
      const cat = new Intl.PluralRules(locale, options).select(value);
      const optsStr = JSON.stringify(options, null, 2);
      const codeStr = `new Intl.PluralRules("${locale}", ${optsStr})\n  .select(${value});\n// → "${cat}"`;
      return { result: cat, code: codeStr, category: cat };
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      return { result: `Error: ${msg}`, code: `// Error: ${msg}`, category: "" };
    }
  }, [locale, options, value]);

  // Generate ordinal examples for a range of numbers using the current locale
  const ordinalExamples = useMemo(() => {
    if (type !== "ordinal" || !suffixMap) return null;
    const pr = new Intl.PluralRules(locale, { type: "ordinal" });
    const nums = [1, 2, 3, 4, 5, 10, 11, 12, 13, 21, 22, 23, 100, 101, 102, 103];
    return nums.map((n) => {
      const cat = pr.select(n);
      const suffix = suffixMap[cat] ?? suffixMap["other"] ?? "";
      // For CJK prefix-style ordinals
      const formatted = langKey === "zh" ? `${suffix}${n}` : `${n}${suffix}`;
      return { n, cat, suffix, formatted };
    });
  }, [locale, type, suffixMap, langKey]);

  return (
    <PlaygroundShell
      title="Intl.PluralRules"
      description="Determine plural categories for a locale"
      result={result}
      code={code}
    >
      {/* Real-world use cases */}
      <div className="rounded-xl border border-border bg-zinc-800/50 p-4 -mt-1">
        <p className="text-xs font-semibold text-accent uppercase tracking-wider mb-2">Why use this?</p>
        <ul className="space-y-2 text-sm text-zinc-300">
          <li><span className="text-output font-medium">Dynamic UI messages</span> — <code className="text-xs font-mono text-zinc-400">&quot;1 item&quot;</code> vs <code className="text-xs font-mono text-zinc-400">&quot;5 items&quot;</code> is simple in English, but Arabic has 6 plural forms (zero, one, two, few, many, other). PluralRules tells you which form to use.</li>
          <li><span className="text-output font-medium">Ordinal suffixes</span> — Generate &quot;1st&quot;, &quot;2nd&quot;, &quot;3rd&quot;, &quot;4th&quot; without hardcoding rules. Works for any locale, not just English.</li>
          <li><span className="text-output font-medium">i18n message selection</span> — Libraries like ICU MessageFormat use PluralRules under the hood. Understanding it helps you write correct plural messages.</li>
          <li><span className="text-output font-medium">Replacing <code className="text-xs font-mono text-zinc-400">n === 1 ? &quot;item&quot; : &quot;items&quot;</code></span> — That ternary breaks in every language except English. PluralRules is the correct, universal solution.</li>
        </ul>
      </div>

      <LocalePicker value={locale} onChange={setLocale} />

      <OptionControl label="Number" type="number" value={value} onChange={setValue} />
      <OptionControl label="type" type="select" options={typeOptions} value={type} onChange={setType} />

      {/* Plural category result */}
      <div className="rounded-xl border border-border bg-zinc-800/50 p-4">
        <p className="text-xs font-medium text-zinc-400 mb-2">Plural Category for {value}</p>
        <p className="text-2xl font-bold text-emerald-400">&quot;{category}&quot;</p>
      </div>

      {/* Live ordinal suffix demo */}
      {type === "ordinal" && ordinalExamples && (
        <div className="rounded-xl border border-accent/30 bg-zinc-800/50 p-4">
          <p className="text-xs font-semibold text-accent uppercase tracking-wider mb-1">Live ordinal demo — {locale}</p>
          <p className="text-xs text-zinc-500 mb-3">
            A suffix map per locale + <code className="font-mono text-zinc-400">PluralRules</code> = correct ordinals everywhere.
          </p>

          {/* The suffix map for this locale */}
          <div className="rounded-lg bg-zinc-900 border border-border p-3 mb-4 font-mono text-sm">
            <p className="text-zinc-500 text-xs mb-1">// Suffix map for &quot;{langKey}&quot;</p>
            <p className="text-zinc-300">
              {`{ `}
              {Object.entries(suffixMap!).map(([cat, suffix], i, arr) => (
                <span key={cat}>
                  <span className="text-accent">{cat}</span>
                  <span className="text-zinc-500">: </span>
                  <span className="text-output">&quot;{suffix}&quot;</span>
                  {i < arr.length - 1 && <span className="text-zinc-500">, </span>}
                </span>
              ))}
              {` }`}
            </p>
          </div>

          {/* Grid showing numbers → category → formatted */}
          <div className="grid grid-cols-4 gap-1 text-xs">
            <div className="text-zinc-500 font-medium px-2 py-1">Number</div>
            <div className="text-zinc-500 font-medium px-2 py-1">Category</div>
            <div className="text-zinc-500 font-medium px-2 py-1">Suffix</div>
            <div className="text-zinc-500 font-medium px-2 py-1">Result</div>
            {ordinalExamples.map(({ n, cat, suffix, formatted }) => (
              <div key={n} className="contents">
                <div className="font-mono text-zinc-300 px-2 py-1 rounded bg-zinc-900/50">{n}</div>
                <div className="font-mono text-accent px-2 py-1 rounded bg-zinc-900/50">{cat}</div>
                <div className="font-mono text-zinc-400 px-2 py-1 rounded bg-zinc-900/50">&quot;{suffix}&quot;</div>
                <div className="font-mono font-semibold text-output px-2 py-1 rounded bg-zinc-900/50">{formatted}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {type === "ordinal" && !suffixMap && (
        <div className="rounded-xl border border-border bg-zinc-800/50 p-4">
          <p className="text-xs text-zinc-500">
            No suffix map defined for &quot;{langKey}&quot; in this demo. The category &quot;{category}&quot; is still correct — you&apos;d add a <code className="font-mono text-zinc-400">{`{ ${category}: "..." }`}</code> entry for this locale.
          </p>
        </div>
      )}
    </PlaygroundShell>
  );
}
