"use client";

import { useState, useMemo } from "react";
import PlaygroundShell from "@/app/components/playground-shell";
import LocalePicker from "@/app/components/locale-picker";
import OptionControl from "@/app/components/option-control";

const DATE_PRESETS: { value: string; label: string; date: string }[] = [
  { value: "now", label: "Now", date: "" },
  { value: "christmas-2025", label: "Christmas 2025", date: "2025-12-25T00:00:00" },
  { value: "new-year-2000", label: "New Year 2000", date: "2000-01-01T00:00:00" },
  { value: "moon-landing", label: "Moon Landing (1969)", date: "1969-07-20T20:17:00" },
  { value: "y2k38", label: "Y2K38 Overflow", date: "2038-01-19T03:14:07" },
  { value: "epoch", label: "Unix Epoch", date: "1970-01-01T00:00:00" },
];

const NONE = "__none__";

const styleOptions = [
  { value: NONE, label: "(not set)" },
  { value: "full", label: "full" },
  { value: "long", label: "long" },
  { value: "medium", label: "medium" },
  { value: "short", label: "short" },
];

const weekdayOptions = [
  { value: NONE, label: "(not set)" },
  { value: "long", label: "long" },
  { value: "short", label: "short" },
  { value: "narrow", label: "narrow" },
];

const yearOptions = [
  { value: NONE, label: "(not set)" },
  { value: "numeric", label: "numeric" },
  { value: "2-digit", label: "2-digit" },
];

const monthOptions = [
  { value: NONE, label: "(not set)" },
  { value: "numeric", label: "numeric" },
  { value: "2-digit", label: "2-digit" },
  { value: "long", label: "long" },
  { value: "short", label: "short" },
  { value: "narrow", label: "narrow" },
];

const dayOptions = [
  { value: NONE, label: "(not set)" },
  { value: "numeric", label: "numeric" },
  { value: "2-digit", label: "2-digit" },
];

const timePartOptions = [
  { value: NONE, label: "(not set)" },
  { value: "numeric", label: "numeric" },
  { value: "2-digit", label: "2-digit" },
];

const timezoneOptions = [
  { value: NONE, label: "(not set)" },
  { value: "UTC", label: "UTC" },
  { value: "America/New_York", label: "America/New_York" },
  { value: "Europe/London", label: "Europe/London" },
  { value: "Europe/Paris", label: "Europe/Paris" },
  { value: "Asia/Tokyo", label: "Asia/Tokyo" },
  { value: "Asia/Shanghai", label: "Asia/Shanghai" },
  { value: "Australia/Sydney", label: "Australia/Sydney" },
];

export function DateTimeFormatPlayground() {
  const [locale, setLocale] = useState("en-US");
  const [preset, setPreset] = useState("now");
  const [dateStyle, setDateStyle] = useState("full");
  const [timeStyle, setTimeStyle] = useState(NONE);
  const [weekday, setWeekday] = useState(NONE);
  const [year, setYear] = useState(NONE);
  const [month, setMonth] = useState(NONE);
  const [day, setDay] = useState(NONE);
  const [hour, setHour] = useState(NONE);
  const [minute, setMinute] = useState(NONE);
  const [second, setSecond] = useState(NONE);
  const [timeZone, setTimeZone] = useState(NONE);
  const [hour12, setHour12] = useState(false);

  const date = useMemo(() => {
    if (preset === "now") return new Date();
    const found = DATE_PRESETS.find((p) => p.value === preset);
    return found ? new Date(found.date) : new Date();
  }, [preset]);

  const options = useMemo(() => {
    const opts: Intl.DateTimeFormatOptions = {};
    if (dateStyle !== NONE) opts.dateStyle = dateStyle as Intl.DateTimeFormatOptions["dateStyle"];
    if (timeStyle !== NONE) opts.timeStyle = timeStyle as Intl.DateTimeFormatOptions["timeStyle"];

    // dateStyle/timeStyle cannot be combined with individual component options
    const hasCompoundStyle = dateStyle !== NONE || timeStyle !== NONE;
    if (!hasCompoundStyle) {
      if (weekday !== NONE) opts.weekday = weekday as Intl.DateTimeFormatOptions["weekday"];
      if (year !== NONE) opts.year = year as Intl.DateTimeFormatOptions["year"];
      if (month !== NONE) opts.month = month as Intl.DateTimeFormatOptions["month"];
      if (day !== NONE) opts.day = day as Intl.DateTimeFormatOptions["day"];
      if (hour !== NONE) opts.hour = hour as Intl.DateTimeFormatOptions["hour"];
      if (minute !== NONE) opts.minute = minute as Intl.DateTimeFormatOptions["minute"];
      if (second !== NONE) opts.second = second as Intl.DateTimeFormatOptions["second"];
      if (hour12) opts.hour12 = true;
    }
    if (timeZone !== NONE) opts.timeZone = timeZone;
    return opts;
  }, [dateStyle, timeStyle, weekday, year, month, day, hour, minute, second, timeZone, hour12]);

  const { result, code } = useMemo(() => {
    try {
      const formatted = new Intl.DateTimeFormat(locale, options).format(date);
      const optsStr = JSON.stringify(options, null, 2);
      const dateStr = preset === "now" ? "new Date()" : `new Date("${DATE_PRESETS.find((p) => p.value === preset)?.date}")`;
      const codeStr = `new Intl.DateTimeFormat("${locale}", ${optsStr})\n  .format(${dateStr});\n// → "${formatted}"`;
      return { result: formatted, code: codeStr };
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      return { result: `Error: ${msg}`, code: `// Error: ${msg}` };
    }
  }, [locale, options, date, preset]);

  const hasCompoundStyle = dateStyle !== NONE || timeStyle !== NONE;

  return (
    <PlaygroundShell
      title="Intl.DateTimeFormat"
      description="Format dates and times for any locale"
      result={result}
      code={code}
    >
      <LocalePicker value={locale} onChange={setLocale} />

      <OptionControl
        label="Date Preset"
        type="select"
        options={DATE_PRESETS.map((p) => ({ value: p.value, label: p.label }))}
        value={preset}
        onChange={setPreset}
      />

      <OptionControl label="dateStyle" type="select" options={styleOptions} value={dateStyle} onChange={setDateStyle} />
      <OptionControl label="timeStyle" type="select" options={styleOptions} value={timeStyle} onChange={setTimeStyle} />

      {!hasCompoundStyle && (
        <>
          <OptionControl label="weekday" type="select" options={weekdayOptions} value={weekday} onChange={setWeekday} />
          <OptionControl label="year" type="select" options={yearOptions} value={year} onChange={setYear} />
          <OptionControl label="month" type="select" options={monthOptions} value={month} onChange={setMonth} />
          <OptionControl label="day" type="select" options={dayOptions} value={day} onChange={setDay} />
          <OptionControl label="hour" type="select" options={timePartOptions} value={hour} onChange={setHour} />
          <OptionControl label="minute" type="select" options={timePartOptions} value={minute} onChange={setMinute} />
          <OptionControl label="second" type="select" options={timePartOptions} value={second} onChange={setSecond} />
          <OptionControl label="hour12" type="checkbox" value={hour12} onChange={setHour12} />
        </>
      )}

      <OptionControl label="timeZone" type="select" options={timezoneOptions} value={timeZone} onChange={setTimeZone} />
    </PlaygroundShell>
  );
}
