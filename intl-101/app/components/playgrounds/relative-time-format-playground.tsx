"use client";

import { useState, useMemo } from "react";
import PlaygroundShell from "@/app/components/playground-shell";
import LocalePicker from "@/app/components/locale-picker";
import OptionControl from "@/app/components/option-control";

const unitOptions = [
  { value: "second", label: "second" },
  { value: "minute", label: "minute" },
  { value: "hour", label: "hour" },
  { value: "day", label: "day" },
  { value: "week", label: "week" },
  { value: "month", label: "month" },
  { value: "quarter", label: "quarter" },
  { value: "year", label: "year" },
];

const numericOptions = [
  { value: "always", label: "always" },
  { value: "auto", label: "auto" },
];

const styleOptions = [
  { value: "long", label: "long" },
  { value: "short", label: "short" },
  { value: "narrow", label: "narrow" },
];

export function RelativeTimeFormatPlayground() {
  const [locale, setLocale] = useState("en-US");
  const [value, setValue] = useState(-3);
  const [unit, setUnit] = useState("day");
  const [numeric, setNumeric] = useState("auto");
  const [style, setStyle] = useState("long");

  const options = useMemo(() => {
    const opts: Intl.RelativeTimeFormatOptions = {
      numeric: numeric as Intl.RelativeTimeFormatOptions["numeric"],
      style: style as Intl.RelativeTimeFormatOptions["style"],
    };
    return opts;
  }, [numeric, style]);

  const { result, code } = useMemo(() => {
    try {
      const formatted = new Intl.RelativeTimeFormat(locale, options).format(
        value,
        unit as Intl.RelativeTimeFormatUnit
      );
      const optsStr = JSON.stringify(options, null, 2);
      const codeStr = `new Intl.RelativeTimeFormat("${locale}", ${optsStr})\n  .format(${value}, "${unit}");\n// → "${formatted}"`;
      return { result: formatted, code: codeStr };
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      return { result: `Error: ${msg}`, code: `// Error: ${msg}` };
    }
  }, [locale, options, value, unit]);

  return (
    <PlaygroundShell
      title="Intl.RelativeTimeFormat"
      description="Express relative time like '3 days ago'"
      result={result}
      code={code}
    >
      <LocalePicker value={locale} onChange={setLocale} />

      <OptionControl label="Value" type="number" value={value} onChange={setValue} />
      <OptionControl label="Unit" type="select" options={unitOptions} value={unit} onChange={setUnit} />
      <OptionControl label="numeric" type="select" options={numericOptions} value={numeric} onChange={setNumeric} />
      <OptionControl label="style" type="select" options={styleOptions} value={style} onChange={setStyle} />
    </PlaygroundShell>
  );
}
