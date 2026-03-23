"use client";

import { useState, useMemo } from "react";
import PlaygroundShell from "@/app/components/playground-shell";
import LocalePicker from "@/app/components/locale-picker";
import OptionControl from "@/app/components/option-control";

const granularityOptions = [
  { value: "grapheme", label: "grapheme" },
  { value: "word", label: "word" },
  { value: "sentence", label: "sentence" },
];

const COLORS_A = "bg-accent/20 text-accent-hover";
const COLORS_B = "bg-purple-500/20 text-purple-300";

export function SegmenterPlayground() {
  const [locale, setLocale] = useState("en");
  const [inputText, setInputText] = useState(
    "Hello! 你好世界。 Bonjour le monde."
  );
  const [granularity, setGranularity] = useState("word");

  const { result, code, segments } = useMemo(() => {
    try {
      const segmenter = new Intl.Segmenter(locale, {
        granularity: granularity as Intl.SegmenterOptions["granularity"],
      });
      const segs = Array.from(segmenter.segment(inputText));
      const count = segs.length;
      const formatted = `${count} segment${count !== 1 ? "s" : ""} found`;
      const codeStr = `new Intl.Segmenter("${locale}", { granularity: "${granularity}" })\n  .segment(${JSON.stringify(inputText)});\n// → ${count} segments`;
      return { result: formatted, code: codeStr, segments: segs };
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      return {
        result: `Error: ${msg}`,
        code: `// Error: ${msg}`,
        segments: [] as Intl.SegmentData[],
      };
    }
  }, [locale, inputText, granularity]);

  return (
    <PlaygroundShell
      title="Intl.Segmenter"
      description="Split text into words, sentences, or graphemes"
      result={result}
      code={code}
    >
      {/* Real-world use cases */}
      <div className="rounded-xl border border-border bg-zinc-800/50 p-4 -mt-1">
        <p className="text-xs font-semibold text-accent uppercase tracking-wider mb-2">Why use this?</p>
        <ul className="space-y-2 text-sm text-zinc-300">
          <li><span className="text-output font-medium">Search highlighting</span> — Split user queries and highlight matching words in results, even in languages without spaces (Chinese, Japanese, Thai).</li>
          <li><span className="text-output font-medium">Character counters</span> — Count actual characters (graphemes) not code units. <code className="text-xs font-mono text-zinc-400">&quot;👨‍👩‍👧‍👦&quot;.length</code> is 11, but Segmenter correctly says 1.</li>
          <li><span className="text-output font-medium">Text truncation</span> — Truncate text at word or sentence boundaries instead of cutting mid-word: <code className="text-xs font-mono text-zinc-400">&quot;Hello wo...&quot;</code> → <code className="text-xs font-mono text-zinc-400">&quot;Hello...&quot;</code></li>
          <li><span className="text-output font-medium">Word count</span> — Accurate word counts across all languages, including CJK where <code className="text-xs font-mono text-zinc-400">str.split(&quot; &quot;)</code> doesn&apos;t work.</li>
        </ul>
      </div>

      <LocalePicker value={locale} onChange={setLocale} />

      <div>
        <label className="mb-1.5 block text-xs font-medium text-zinc-400">
          Input Text
        </label>
        <textarea
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          rows={3}
          className="w-full rounded-xl border border-border bg-zinc-800 px-4 py-2.5 text-sm text-foreground placeholder:text-zinc-500 transition-all duration-200 hover:border-zinc-600 focus:border-accent focus:outline-none resize-none"
        />
      </div>

      <OptionControl
        label="granularity"
        type="select"
        options={granularityOptions}
        value={granularity}
        onChange={setGranularity}
      />

      {/* Segment visualization */}
      {segments.length > 0 && (
        <div>
          <label className="mb-1.5 block text-xs font-medium text-zinc-400">
            Segments ({segments.length})
          </label>
          <div className="flex flex-wrap gap-0.5 rounded-xl border border-border bg-zinc-900 p-3">
            {segments.map((seg, i) => (
              <span
                key={i}
                className={`inline-block rounded px-1 py-0.5 text-sm font-mono ${
                  i % 2 === 0 ? COLORS_A : COLORS_B
                }`}
                title={`index: ${seg.index}`}
              >
                {seg.segment === " " ? "\u00A0" : seg.segment}
              </span>
            ))}
          </div>
        </div>
      )}
    </PlaygroundShell>
  );
}
