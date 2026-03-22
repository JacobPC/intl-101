"use client";

import { useState, useMemo } from "react";
import PlaygroundShell from "@/app/components/playground-shell";
import LocalePicker from "@/app/components/locale-picker";
import OptionControl from "@/app/components/option-control";

const styleOptions = [
  { value: "long", label: "long" },
  { value: "short", label: "short" },
  { value: "narrow", label: "narrow" },
  { value: "digital", label: "digital" },
];

export function DurationFormatPlayground() {
  const [locale, setLocale] = useState("en-US");
  const [hours, setHours] = useState(1);
  const [minutes, setMinutes] = useState(45);
  const [seconds, setSeconds] = useState(30);
  const [style, setStyle] = useState("long");

  const { result, code } = useMemo(() => {
    try {
      const duration = { hours, minutes, seconds };
      // @ts-expect-error DurationFormat may not have types yet
      const formatter = new Intl.DurationFormat(locale, { style });
      const formatted = formatter.format(duration);
      const durationStr = JSON.stringify(duration, null, 2);
      const codeStr = `new Intl.DurationFormat("${locale}", { style: "${style}" })\n  .format(${durationStr});\n// → "${formatted}"`;
      return { result: formatted, code: codeStr };
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      if (
        msg.includes("not a constructor") ||
        msg.includes("is not defined") ||
        msg.includes("DurationFormat")
      ) {
        return {
          result: "Intl.DurationFormat is not supported in this browser",
          code: `// Intl.DurationFormat is not yet supported in this environment.\n// It is a Stage 3 proposal — try in a newer browser.`,
        };
      }
      return { result: `Error: ${msg}`, code: `// Error: ${msg}` };
    }
  }, [locale, hours, minutes, seconds, style]);

  return (
    <PlaygroundShell
      title="Intl.DurationFormat"
      description="Format time durations for any locale"
      result={result}
      code={code}
    >
      <LocalePicker value={locale} onChange={setLocale} />

      <OptionControl label="Hours" type="number" value={hours} onChange={setHours} />
      <OptionControl label="Minutes" type="number" value={minutes} onChange={setMinutes} />
      <OptionControl label="Seconds" type="number" value={seconds} onChange={setSeconds} />

      <OptionControl
        label="style"
        type="select"
        options={styleOptions}
        value={style}
        onChange={setStyle}
      />
    </PlaygroundShell>
  );
}
