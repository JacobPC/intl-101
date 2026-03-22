"use client";

import { useState, useMemo } from "react";
import PlaygroundShell from "@/app/components/playground-shell";
import LocalePicker from "@/app/components/locale-picker";
import OptionControl from "@/app/components/option-control";

const typeOptions = [
  { value: "language", label: "language" },
  { value: "region", label: "region" },
  { value: "script", label: "script" },
  { value: "currency", label: "currency" },
  { value: "calendar", label: "calendar" },
  { value: "dateTimeField", label: "dateTimeField" },
];

const styleOptions = [
  { value: "long", label: "long" },
  { value: "short", label: "short" },
  { value: "narrow", label: "narrow" },
];

const fallbackOptions = [
  { value: "code", label: "code" },
  { value: "none", label: "none" },
];

const codesByType: Record<string, { value: string; label: string }[]> = {
  language: [
    { value: "en", label: "en" },
    { value: "fr", label: "fr" },
    { value: "ja", label: "ja" },
    { value: "ar", label: "ar" },
    { value: "de", label: "de" },
    { value: "zh", label: "zh" },
    { value: "ko", label: "ko" },
    { value: "es", label: "es" },
    { value: "pt", label: "pt" },
    { value: "ru", label: "ru" },
  ],
  region: [
    { value: "US", label: "US" },
    { value: "FR", label: "FR" },
    { value: "JP", label: "JP" },
    { value: "EG", label: "EG" },
    { value: "DE", label: "DE" },
    { value: "CN", label: "CN" },
    { value: "KR", label: "KR" },
    { value: "BR", label: "BR" },
    { value: "MX", label: "MX" },
    { value: "IN", label: "IN" },
  ],
  script: [
    { value: "Latn", label: "Latn" },
    { value: "Arab", label: "Arab" },
    { value: "Cyrl", label: "Cyrl" },
    { value: "Hans", label: "Hans" },
    { value: "Hant", label: "Hant" },
    { value: "Deva", label: "Deva" },
    { value: "Kana", label: "Kana" },
    { value: "Hang", label: "Hang" },
  ],
  currency: [
    { value: "USD", label: "USD" },
    { value: "EUR", label: "EUR" },
    { value: "JPY", label: "JPY" },
    { value: "GBP", label: "GBP" },
    { value: "CNY", label: "CNY" },
    { value: "KRW", label: "KRW" },
    { value: "BRL", label: "BRL" },
    { value: "INR", label: "INR" },
  ],
  calendar: [
    { value: "gregory", label: "gregory" },
    { value: "islamic", label: "islamic" },
    { value: "chinese", label: "chinese" },
    { value: "hebrew", label: "hebrew" },
    { value: "buddhist", label: "buddhist" },
  ],
  dateTimeField: [
    { value: "era", label: "era" },
    { value: "year", label: "year" },
    { value: "quarter", label: "quarter" },
    { value: "month", label: "month" },
    { value: "week", label: "week" },
    { value: "weekday", label: "weekday" },
    { value: "day", label: "day" },
    { value: "dayPeriod", label: "dayPeriod" },
    { value: "hour", label: "hour" },
    { value: "minute", label: "minute" },
    { value: "second", label: "second" },
    { value: "timeZoneName", label: "timeZoneName" },
  ],
};

export function DisplayNamesPlayground() {
  const [locale, setLocale] = useState("en-US");
  const [type, setType] = useState("language");
  const [style, setStyle] = useState("long");
  const [fallback, setFallback] = useState("code");
  const [inputCode, setInputCode] = useState("fr");

  // Reset input code when type changes
  const handleTypeChange = (newType: string) => {
    setType(newType);
    const codes = codesByType[newType];
    if (codes && codes.length > 0) {
      setInputCode(codes[0].value);
    }
  };

  const { result, code } = useMemo(() => {
    try {
      const opts: Intl.DisplayNamesOptions = {
        type: type as Intl.DisplayNamesOptions["type"],
        style: style as Intl.DisplayNamesOptions["style"],
        fallback: fallback as Intl.DisplayNamesOptions["fallback"],
      };
      const dn = new Intl.DisplayNames(locale, opts);
      const displayName = dn.of(inputCode);
      const optsStr = JSON.stringify(opts, null, 2);
      const codeStr = `new Intl.DisplayNames("${locale}", ${optsStr})\n  .of("${inputCode}");\n// → "${displayName}"`;
      return { result: displayName ?? "(undefined)", code: codeStr };
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      return { result: `Error: ${msg}`, code: `// Error: ${msg}` };
    }
  }, [locale, type, style, fallback, inputCode]);

  return (
    <PlaygroundShell
      title="Intl.DisplayNames"
      description="Translate language, region, and script names"
      result={result}
      code={code}
    >
      <LocalePicker value={locale} onChange={setLocale} />

      <OptionControl
        label="type"
        type="select"
        options={typeOptions}
        value={type}
        onChange={handleTypeChange}
      />

      <OptionControl
        label="Code"
        type="select"
        options={codesByType[type] ?? []}
        value={inputCode}
        onChange={setInputCode}
      />

      <OptionControl
        label="style"
        type="select"
        options={styleOptions}
        value={style}
        onChange={setStyle}
      />

      <OptionControl
        label="fallback"
        type="select"
        options={fallbackOptions}
        value={fallback}
        onChange={setFallback}
      />
    </PlaygroundShell>
  );
}
