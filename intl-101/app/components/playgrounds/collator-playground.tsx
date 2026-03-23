"use client";

import { useState, useMemo } from "react";
import PlaygroundShell from "@/app/components/playground-shell";
import LocalePicker from "@/app/components/locale-picker";
import OptionControl from "@/app/components/option-control";

const modeOptions = [
  { value: "compare", label: "Compare two strings" },
  { value: "sort", label: "Sort a list" },
];

const sensitivityOptions = [
  { value: "base", label: "base" },
  { value: "accent", label: "accent" },
  { value: "case", label: "case" },
  { value: "variant", label: "variant" },
];

const caseFirstOptions = [
  { value: "false", label: "false" },
  { value: "upper", label: "upper" },
  { value: "lower", label: "lower" },
];

const usageOptions = [
  { value: "sort", label: "sort" },
  { value: "search", label: "search" },
];

export function CollatorPlayground() {
  const [locale, setLocale] = useState("en-US");
  const [mode, setMode] = useState("compare");
  const [stringA, setStringA] = useState("ä");
  const [stringB, setStringB] = useState("z");
  const [sensitivity, setSensitivity] = useState("variant");
  const [numeric, setNumeric] = useState(false);
  const [caseFirst, setCaseFirst] = useState("false");
  const [usage, setUsage] = useState("sort");

  // Sort mode list
  const [items, setItems] = useState(["banana", "ångström", "apple", "Éclair", "cherry"]);
  const [newItem, setNewItem] = useState("");

  const options = useMemo(() => {
    const opts: Intl.CollatorOptions = {
      sensitivity: sensitivity as Intl.CollatorOptions["sensitivity"],
      numeric,
      caseFirst: caseFirst as Intl.CollatorOptions["caseFirst"],
      usage: usage as Intl.CollatorOptions["usage"],
    };
    return opts;
  }, [sensitivity, numeric, caseFirst, usage]);

  const { result, code } = useMemo(() => {
    try {
      const collator = new Intl.Collator(locale, options);
      const optsStr = JSON.stringify(options, null, 2);

      if (mode === "compare") {
        const cmp = collator.compare(stringA, stringB);
        const explanation =
          cmp < 0
            ? `"${stringA}" comes before "${stringB}"`
            : cmp > 0
              ? `"${stringA}" comes after "${stringB}"`
              : `"${stringA}" and "${stringB}" are equal`;
        const codeStr = `new Intl.Collator("${locale}", ${optsStr})\n  .compare("${stringA}", "${stringB}");\n// → ${cmp}  (${explanation})`;
        return { result: `${cmp}  —  ${explanation}`, code: codeStr };
      } else {
        const sorted = [...items].sort(collator.compare);
        const itemsStr = JSON.stringify(items);
        const codeStr = `const collator = new Intl.Collator("${locale}", ${optsStr});\n${itemsStr}\n  .sort(collator.compare);\n// → ${JSON.stringify(sorted)}`;
        return { result: sorted.join(", "), code: codeStr };
      }
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      return { result: `Error: ${msg}`, code: `// Error: ${msg}` };
    }
  }, [locale, options, mode, stringA, stringB, items]);

  const addItem = () => {
    const trimmed = newItem.trim();
    if (trimmed) {
      setItems((prev) => [...prev, trimmed]);
      setNewItem("");
    }
  };

  const removeItem = (index: number) => {
    setItems((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <PlaygroundShell
      title="Intl.Collator"
      description="Compare and sort strings by locale rules"
      result={result}
      code={code}
    >
      {/* Real-world use cases */}
      <div className="rounded-xl border border-border bg-zinc-800/50 p-4 -mt-1">
        <p className="text-xs font-semibold text-accent uppercase tracking-wider mb-2">Why use this?</p>
        <ul className="space-y-2 text-sm text-zinc-300">
          <li><span className="text-output font-medium">Sorting user-facing lists</span> — <code className="text-xs font-mono text-zinc-400">.sort()</code> puts &quot;ä&quot; after &quot;z&quot; in German, but Collator sorts it correctly next to &quot;a&quot;.</li>
          <li><span className="text-output font-medium">Natural number sorting</span> — With <code className="text-xs font-mono text-zinc-400">numeric: true</code>, &quot;file2&quot; sorts before &quot;file10&quot; instead of after it. No more regex hacks.</li>
          <li><span className="text-output font-medium">Accent-insensitive search</span> — With <code className="text-xs font-mono text-zinc-400">sensitivity: &quot;base&quot;</code>, searching &quot;cafe&quot; matches &quot;café&quot;. Replaces custom normalize + strip-diacritics functions.</li>
          <li><span className="text-output font-medium">Case-aware sorting</span> — Control whether &quot;A&quot; sorts before &quot;a&quot; or vice versa, per locale convention.</li>
        </ul>
      </div>

      <LocalePicker value={locale} onChange={setLocale} />

      <OptionControl label="Mode" type="select" options={modeOptions} value={mode} onChange={setMode} />

      {mode === "compare" ? (
        <>
          <OptionControl label="String A" type="text" value={stringA} onChange={setStringA} />
          <OptionControl label="String B" type="text" value={stringB} onChange={setStringB} />
        </>
      ) : (
        <div>
          <label className="mb-1.5 block text-xs font-medium text-zinc-400">
            List Items
          </label>
          <div className="flex flex-wrap gap-2 mb-3">
            {items.map((item, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-zinc-800 px-3 py-1.5 text-sm text-zinc-200"
              >
                {item}
                <button
                  type="button"
                  onClick={() => removeItem(i)}
                  className="text-zinc-500 transition-colors hover:text-red-400"
                  aria-label={`Remove ${item}`}
                >
                  <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </span>
            ))}
            {items.length === 0 && (
              <span className="text-sm text-zinc-500">No items — add some below</span>
            )}
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              value={newItem}
              onChange={(e) => setNewItem(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  addItem();
                }
              }}
              placeholder="Add item..."
              className="flex-1 rounded-xl border border-border bg-zinc-800 px-4 py-2.5 text-sm text-foreground placeholder:text-zinc-500 transition-all duration-200 hover:border-zinc-600 focus:border-accent focus:outline-none"
            />
            <button
              type="button"
              onClick={addItem}
              className="rounded-xl border border-border bg-zinc-800 px-4 py-2.5 text-sm font-medium text-zinc-300 transition-all duration-200 hover:border-zinc-600 hover:text-zinc-100"
            >
              Add
            </button>
          </div>
        </div>
      )}

      <OptionControl label="sensitivity" type="select" options={sensitivityOptions} value={sensitivity} onChange={setSensitivity} />
      <OptionControl label="numeric" type="checkbox" value={numeric} onChange={setNumeric} />
      <OptionControl label="caseFirst" type="select" options={caseFirstOptions} value={caseFirst} onChange={setCaseFirst} />
      <OptionControl label="usage" type="select" options={usageOptions} value={usage} onChange={setUsage} />
    </PlaygroundShell>
  );
}
