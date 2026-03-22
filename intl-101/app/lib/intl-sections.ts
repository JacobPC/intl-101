export interface IntlSection {
  slug: string;
  title: string;
  description: string;
  icon: string;
}

export const intlSections: IntlSection[] = [
  // --- Dates ---
  {
    slug: "date-time-format",
    title: "DateTimeFormat",
    description: "Format dates and times for any locale",
    icon: "calendar",
  },
  {
    slug: "relative-time-format",
    title: "RelativeTimeFormat",
    description: "Express relative time like '3 days ago'",
    icon: "clock",
  },
  {
    slug: "duration-format",
    title: "DurationFormat",
    description: "Format time durations for any locale",
    icon: "timer",
  },
  // --- Numbers ---
  {
    slug: "number-format",
    title: "NumberFormat",
    description: "Format numbers, currencies, and percentages",
    icon: "hash",
  },
  // --- Words ---
  {
    slug: "list-format",
    title: "ListFormat",
    description: "Join lists with proper conjunctions",
    icon: "list",
  },
  {
    slug: "segmenter",
    title: "Segmenter",
    description: "Split text into words, sentences, or graphemes",
    icon: "scissors",
  },
  {
    slug: "collator",
    title: "Collator",
    description: "Compare and sort strings by locale rules",
    icon: "arrow-down-az",
  },
  {
    slug: "plural-rules",
    title: "PluralRules",
    description: "Determine plural categories for a locale",
    icon: "layers",
  },
  // --- Meta ---
  {
    slug: "display-names",
    title: "DisplayNames",
    description: "Translate language, region, and script names",
    icon: "globe",
  },
];
