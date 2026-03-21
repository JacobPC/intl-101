"use client";

import { useState, useMemo } from "react";
import PlaygroundShell from "@/app/components/playground-shell";
import LocalePicker from "@/app/components/locale-picker";
import OptionControl from "@/app/components/option-control";

const typeOptions = [
  { value: "cardinal", label: "cardinal" },
  { value: "ordinal", label: "ordinal" },
];

const ordinalSuffixes: Record<string, string> = {
  one: "st",
  two: "nd",
  few: "rd",
  other: "th",
};

export function PluralRulesPlayground() {
  const [locale, setLocale] = useState("en-US");
  const [value, setValue] = useState(1);
  const [type, setType] = useState("cardinal");

  const options = useMemo(() => {
    return { type: type as Intl.PluralRulesOptions["type"] };
  }, [type]);

  const { result, code, category, example } = useMemo(() => {
    try {
      const cat = new Intl.PluralRules(locale, options).select(value);
      const optsStr = JSON.stringify(options, null, 2);
      const codeStr = `new Intl.PluralRules("${locale}", ${optsStr})\n  .select(${value});\n// → "${cat}"`;

      let exampleStr = "";
      if (type === "ordinal" && locale.startsWith("en")) {
        const suffix = ordinalSuffixes[cat] ?? "th";
        exampleStr = `${value}${suffix}`;
      }

      return { result: cat, code: codeStr, category: cat, example: exampleStr };
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      return { result: `Error: ${msg}`, code: `// Error: ${msg}`, category: "", example: "" };
    }
  }, [locale, options, value, type]);

  return (
    <PlaygroundShell
      title="Intl.PluralRules"
      description="Determine plural categories for a locale"
      result={result}
      code={code}
    >
      <LocalePicker value={locale} onChange={setLocale} />

      <OptionControl label="Number" type="number" value={value} onChange={setValue} />
      <OptionControl label="type" type="select" options={typeOptions} value={type} onChange={setType} />

      {/* Extra info panel */}
      <div className="rounded-xl border border-border bg-zinc-800/50 p-4">
        <p className="text-xs font-medium text-zinc-400 mb-2">Plural Category</p>
        <p className="text-2xl font-bold text-emerald-400">&quot;{category}&quot;</p>
        {example && (
          <div className="mt-3 border-t border-border pt-3">
            <p className="text-xs font-medium text-zinc-400 mb-1">Practical example (English ordinal)</p>
            <p className="text-lg font-semibold text-zinc-200">{example}</p>
          </div>
        )}
        {type === "ordinal" && !locale.startsWith("en") && (
          <div className="mt-3 border-t border-border pt-3">
            <p className="text-xs text-zinc-500">
              Ordinal suffix examples are only shown for English locales. The category &quot;{category}&quot; is still correct for {locale}.
            </p>
          </div>
        )}
      </div>
    </PlaygroundShell>
  );
}
