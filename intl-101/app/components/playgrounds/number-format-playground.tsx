"use client";

import { useState, useMemo } from "react";
import PlaygroundShell from "@/app/components/playground-shell";
import LocalePicker from "@/app/components/locale-picker";
import OptionControl from "@/app/components/option-control";

const NONE = "__none__";

const styleOptions = [
  { value: "decimal", label: "decimal" },
  { value: "currency", label: "currency" },
  { value: "percent", label: "percent" },
  { value: "unit", label: "unit" },
];

const currencyOptions = [
  { value: "USD", label: "USD — US Dollar" },
  { value: "EUR", label: "EUR — Euro" },
  { value: "JPY", label: "JPY — Japanese Yen" },
  { value: "GBP", label: "GBP — British Pound" },
  { value: "CNY", label: "CNY — Chinese Yuan" },
  { value: "KRW", label: "KRW — Korean Won" },
  { value: "INR", label: "INR — Indian Rupee" },
  { value: "BRL", label: "BRL — Brazilian Real" },
  { value: "MXN", label: "MXN — Mexican Peso" },
  { value: "CHF", label: "CHF — Swiss Franc" },
];

const currencyDisplayOptions = [
  { value: "symbol", label: "symbol" },
  { value: "narrowSymbol", label: "narrowSymbol" },
  { value: "code", label: "code" },
  { value: "name", label: "name" },
];

const unitOptions = [
  { value: "kilometer", label: "kilometer" },
  { value: "meter", label: "meter" },
  { value: "mile", label: "mile" },
  { value: "celsius", label: "celsius" },
  { value: "fahrenheit", label: "fahrenheit" },
  { value: "liter", label: "liter" },
  { value: "gallon", label: "gallon" },
  { value: "kilogram", label: "kilogram" },
  { value: "pound", label: "pound" },
  { value: "byte", label: "byte" },
  { value: "kilobyte", label: "kilobyte" },
  { value: "megabyte", label: "megabyte" },
];

const unitDisplayOptions = [
  { value: "long", label: "long" },
  { value: "short", label: "short" },
  { value: "narrow", label: "narrow" },
];

const notationOptions = [
  { value: NONE, label: "(not set)" },
  { value: "standard", label: "standard" },
  { value: "scientific", label: "scientific" },
  { value: "engineering", label: "engineering" },
  { value: "compact", label: "compact" },
];

export function NumberFormatPlayground() {
  const [locale, setLocale] = useState("en-US");
  const [inputValue, setInputValue] = useState(1234567.89);
  const [style, setStyle] = useState("decimal");
  const [currency, setCurrency] = useState("USD");
  const [currencyDisplay, setCurrencyDisplay] = useState("symbol");
  const [unit, setUnit] = useState("kilometer");
  const [unitDisplay, setUnitDisplay] = useState("long");
  const [notation, setNotation] = useState(NONE);
  const [minFractionDigits, setMinFractionDigits] = useState(0);
  const [maxFractionDigits, setMaxFractionDigits] = useState(2);

  const options = useMemo(() => {
    const opts: Intl.NumberFormatOptions = { style: style as Intl.NumberFormatOptions["style"] };
    if (style === "currency") {
      opts.currency = currency;
      opts.currencyDisplay = currencyDisplay as Intl.NumberFormatOptions["currencyDisplay"];
    }
    if (style === "unit") {
      opts.unit = unit;
      opts.unitDisplay = unitDisplay as Intl.NumberFormatOptions["unitDisplay"];
    }
    if (notation !== NONE) {
      opts.notation = notation as Intl.NumberFormatOptions["notation"];
    }
    opts.minimumFractionDigits = minFractionDigits;
    opts.maximumFractionDigits = Math.max(maxFractionDigits, minFractionDigits);
    return opts;
  }, [style, currency, currencyDisplay, unit, unitDisplay, notation, minFractionDigits, maxFractionDigits]);

  const { result, code } = useMemo(() => {
    try {
      const formatted = new Intl.NumberFormat(locale, options).format(inputValue);
      const optsStr = JSON.stringify(options, null, 2);
      const codeStr = `new Intl.NumberFormat("${locale}", ${optsStr})\n  .format(${inputValue});\n// → "${formatted}"`;
      return { result: formatted, code: codeStr };
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      return { result: `Error: ${msg}`, code: `// Error: ${msg}` };
    }
  }, [locale, options, inputValue]);

  return (
    <PlaygroundShell
      title="Intl.NumberFormat"
      description="Format numbers, currencies, and percentages"
      result={result}
      code={code}
    >
      <LocalePicker value={locale} onChange={setLocale} />

      <OptionControl label="Number" type="number" value={inputValue} onChange={setInputValue} />

      <OptionControl label="style" type="select" options={styleOptions} value={style} onChange={setStyle} />

      {style === "currency" && (
        <>
          <OptionControl label="currency" type="select" options={currencyOptions} value={currency} onChange={setCurrency} />
          <OptionControl label="currencyDisplay" type="select" options={currencyDisplayOptions} value={currencyDisplay} onChange={setCurrencyDisplay} />
        </>
      )}

      {style === "unit" && (
        <>
          <OptionControl label="unit" type="select" options={unitOptions} value={unit} onChange={setUnit} />
          <OptionControl label="unitDisplay" type="select" options={unitDisplayOptions} value={unitDisplay} onChange={setUnitDisplay} />
        </>
      )}

      <OptionControl label="notation" type="select" options={notationOptions} value={notation} onChange={setNotation} />
      <OptionControl label="minimumFractionDigits" type="number" value={minFractionDigits} onChange={setMinFractionDigits} />
      <OptionControl label="maximumFractionDigits" type="number" value={maxFractionDigits} onChange={setMaxFractionDigits} />
    </PlaygroundShell>
  );
}
