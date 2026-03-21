"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { localeList } from "@/app/lib/locale-list";

interface LocalePickerProps {
  value: string;
  onChange: (locale: string) => void;
}

export default function LocalePicker({ value, onChange }: LocalePickerProps) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const ref = useRef<HTMLDivElement>(null);

  const filtered = localeList.filter(
    (l) =>
      l.code.toLowerCase().includes(search.toLowerCase()) ||
      l.label.toLowerCase().includes(search.toLowerCase())
  );

  const selectedLabel =
    localeList.find((l) => l.code === value)?.label ?? value;

  const handleClickOutside = useCallback((e: MouseEvent) => {
    if (ref.current && !ref.current.contains(e.target as Node)) {
      setOpen(false);
    }
  }, []);

  useEffect(() => {
    if (!open) return;
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open, handleClickOutside]);

  return (
    <div ref={ref} className="relative">
      <label className="mb-1.5 block text-xs font-medium text-zinc-400">
        Locale
      </label>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between rounded-xl border border-border bg-zinc-800 px-4 py-2.5 text-sm text-foreground transition-all duration-200 hover:border-zinc-600"
      >
        <span>
          {value}{" "}
          <span className="text-zinc-500">— {selectedLabel}</span>
        </span>
        <svg
          className={`h-4 w-4 text-zinc-500 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {open && (
        <div className="absolute z-50 mt-2 w-full rounded-xl border border-border bg-zinc-900 shadow-2xl">
          <div className="p-2">
            <input
              type="text"
              placeholder="Search locales..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-lg border border-border bg-zinc-800 px-3 py-2 text-sm text-foreground placeholder:text-zinc-500 focus:border-accent focus:outline-none"
              autoFocus
            />
          </div>
          <ul className="max-h-60 overflow-y-auto px-2 pb-2">
            {filtered.map((locale) => (
              <li key={locale.code}>
                <button
                  type="button"
                  onClick={() => {
                    onChange(locale.code);
                    setOpen(false);
                    setSearch("");
                  }}
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm transition-all duration-200 ${
                    value === locale.code
                      ? "bg-accent/15 text-accent-hover"
                      : "text-zinc-300 hover:bg-zinc-800"
                  }`}
                >
                  <span className="font-mono text-xs text-zinc-500">
                    {locale.code}
                  </span>
                  <span>{locale.label}</span>
                </button>
              </li>
            ))}
            {filtered.length === 0 && (
              <li className="px-3 py-2 text-sm text-zinc-500">
                No locales found
              </li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
