"use client";

import { useEffect, useState } from "react";

interface Example {
  locale: string;
  label: string;
  output: string;
}

const examples: Example[] = [
  {
    locale: "en-US",
    label: "English (US)",
    output: new Intl.DateTimeFormat("en-US", {
      dateStyle: "long",
    }).format(new Date(2026, 2, 21)),
  },
  {
    locale: "fr-FR",
    label: "French",
    output: new Intl.DateTimeFormat("fr-FR", {
      dateStyle: "long",
    }).format(new Date(2026, 2, 21)),
  },
  {
    locale: "ja-JP",
    label: "Japanese",
    output: new Intl.DateTimeFormat("ja-JP", {
      dateStyle: "long",
    }).format(new Date(2026, 2, 21)),
  },
  {
    locale: "ar-EG",
    label: "Arabic (Egypt)",
    output: new Intl.DateTimeFormat("ar-EG", {
      dateStyle: "long",
    }).format(new Date(2026, 2, 21)),
  },
  {
    locale: "de-DE",
    label: "German",
    output: new Intl.DateTimeFormat("de-DE", {
      dateStyle: "long",
    }).format(new Date(2026, 2, 21)),
  },
  {
    locale: "ko-KR",
    label: "Korean",
    output: new Intl.DateTimeFormat("ko-KR", {
      dateStyle: "long",
    }).format(new Date(2026, 2, 21)),
  },
];

export default function HeroExamples() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout>;
    const interval = setInterval(() => {
      setVisible(false);
      timeoutId = setTimeout(() => {
        setIndex((prev) => (prev + 1) % examples.length);
        setVisible(true);
      }, 400);
    }, 2800);
    return () => {
      clearInterval(interval);
      clearTimeout(timeoutId);
    };
  }, []);

  const current = examples[index];

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="rounded-xl border border-border bg-surface px-8 py-6 font-mono min-h-[88px] flex flex-col items-center justify-center">
        <span
          className={`text-2xl md:text-3xl text-output transition-all duration-300 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
          }`}
        >
          {current.output}
        </span>
      </div>
      <span
        className={`text-sm text-zinc-500 transition-opacity duration-300 ${
          visible ? "opacity-100" : "opacity-0"
        }`}
      >
        Intl.DateTimeFormat &middot; {current.label} ({current.locale})
      </span>
    </div>
  );
}
