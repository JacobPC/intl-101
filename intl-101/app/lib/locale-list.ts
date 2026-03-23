export interface LocaleEntry {
  code: string;
  label: string;
}

export const localeList: LocaleEntry[] = [
  { code: "en-US", label: "English (US)" },
  { code: "fr-FR", label: "French (France)" },
  { code: "es-MX", label: "Spanish (Mexico)" },
  { code: "ja-JP", label: "Japanese (Japan)" },     // Segmenter: spaceless word splitting
  { code: "ar-EG", label: "Arabic (Egypt)" },        // PluralRules: 6 forms / NumberFormat: Arabic numerals
];
