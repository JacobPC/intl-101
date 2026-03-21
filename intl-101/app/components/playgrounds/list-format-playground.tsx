"use client";

import { useState, useMemo } from "react";
import PlaygroundShell from "@/app/components/playground-shell";
import LocalePicker from "@/app/components/locale-picker";
import OptionControl from "@/app/components/option-control";

const typeOptions = [
  { value: "conjunction", label: "conjunction (and)" },
  { value: "disjunction", label: "disjunction (or)" },
  { value: "unit", label: "unit" },
];

const styleOptions = [
  { value: "long", label: "long" },
  { value: "short", label: "short" },
  { value: "narrow", label: "narrow" },
];

export function ListFormatPlayground() {
  const [locale, setLocale] = useState("en-US");
  const [items, setItems] = useState(["JavaScript", "TypeScript", "Rust"]);
  const [newItem, setNewItem] = useState("");
  const [type, setType] = useState("conjunction");
  const [style, setStyle] = useState("long");

  const options = useMemo(() => {
    const opts: Intl.ListFormatOptions = {
      type: type as Intl.ListFormatOptions["type"],
      style: style as Intl.ListFormatOptions["style"],
    };
    return opts;
  }, [type, style]);

  const { result, code } = useMemo(() => {
    try {
      const formatted = new Intl.ListFormat(locale, options).format(items);
      const optsStr = JSON.stringify(options, null, 2);
      const itemsStr = JSON.stringify(items);
      const codeStr = `new Intl.ListFormat("${locale}", ${optsStr})\n  .format(${itemsStr});\n// → "${formatted}"`;
      return { result: formatted, code: codeStr };
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      return { result: `Error: ${msg}`, code: `// Error: ${msg}` };
    }
  }, [locale, options, items]);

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
      title="Intl.ListFormat"
      description="Join lists with proper conjunctions"
      result={result}
      code={code}
    >
      <LocalePicker value={locale} onChange={setLocale} />

      {/* List items */}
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

      <OptionControl label="type" type="select" options={typeOptions} value={type} onChange={setType} />
      <OptionControl label="style" type="select" options={styleOptions} value={style} onChange={setStyle} />
    </PlaygroundShell>
  );
}
