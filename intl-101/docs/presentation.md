# Intl-101 Presentation Guide

## 1. DateTimeFormat

### Demo sequence
1. Start with `en-US`, dateStyle `full` — show the default
2. Switch to `fr-FR` — "Same code, one string change, perfect French formatting"
3. Switch to `ja-JP` — "2026年3月21日 — year/month/day characters, correct order, zero effort"
4. Toggle dateStyle from `full` → `short` — "You get 4 built-in length presets for free"
5. Clear dateStyle, set individual options: weekday `long`, month `long`, day `numeric` — "Or go granular when you need a custom format"
6. Set timeZone to `Asia/Tokyo` and add hour/minute — "Timezone conversion built in — no moment.js, no date-fns-tz"

### Talking points
- dateStyle/timeStyle vs individual options are **mutually exclusive** (the app enforces this) — mention it, it's a common gotcha
- The Moon Landing preset (1969) works perfectly — Intl handles historical dates
- hour12 toggle — "The browser knows that `fr-FR` defaults to 24h and `en-US` to 12h — you only override when needed"
- **Kill shot:** "How many of you have a `formatDate()` utility in your codebase? This is one line."

---

## 2. RelativeTimeFormat

### Demo sequence
1. Default: value `-3`, unit `day`, numeric `auto` — "3 days ago"
2. Change value to `-1` — "yesterday" (not "1 day ago" — because `numeric: auto` is smart)
3. Change numeric to `always` — "1 day ago" — show the difference
4. Change value to `0`, unit `day` — "today" with auto, "in 0 days" with always
5. Change to positive `2`, unit `hour` — "in 2 hours"
6. Switch to `fr-FR` — "il y a 3 jours" — localized automatically
7. Toggle style: `long` → `short` → `narrow` — show progressive abbreviation

### Talking points
- `numeric: auto` is the magic — it knows "yesterday", "today", "tomorrow", "last week" etc.
- This replaces every `timeAgo()` / `fromNow()` utility you've ever written
- It doesn't calculate the relative time for you (you still pass the number) — it just formats it. Pair with simple date math.
- **Kill shot:** "Next time you `npm install timeago.js`, remember this exists."

---

## 3. DurationFormat

### Demo sequence
1. Default: 1h 45m 30s, style `long` — "1 hour, 45 minutes, 30 seconds"
2. Switch style to `digital` — "1:45:30" — perfect for timers/stopwatches
3. Switch style to `short` — "1 hr, 45 min, 30 sec"
4. Switch style to `narrow` — "1h 45m 30s"
5. Switch to `fr-FR` — all styles localize correctly

### Talking points
- This is the **newest** Intl API (Stage 3 proposal) — may not work in all browsers yet
- `digital` style is gold for video players, timer UIs, workout apps
- No more `${hours}h ${minutes}m ${seconds}s` string concatenation
- **Caveat to mention:** Browser support is still catching up — show the graceful fallback if it fails

---

## 4. NumberFormat

### Demo sequence
1. Default decimal `1234567.89` in `en-US` — "1,234,567.89"
2. Switch to `fr-FR` — "1 234 567,89" — French uses spaces for thousands and comma for decimal
3. Switch to `ar-EG` — **Arabic-Indic numerals** (١٬٢٣٤٬٥٦٧٫٨٩) — jaws drop
4. Back to `en-US`, change style to `currency`, pick `JPY` — "¥1,234,568" (no decimals — Yen doesn't use them, Intl knows this)
5. Change currency to `EUR`, currencyDisplay to `name` — "1,234,567.89 euros"
6. Change style to `unit`, unit `celsius` — "1,234,567.89 degrees Celsius"
7. Change notation to `compact` — "1.2M" — built-in human-readable formatting
8. Set style `percent`, input `0.42` — "42%"

### Talking points
- The French formatting demo is the moment people realize why Intl matters — commas vs periods vs spaces are locale-dependent
- **Arabic numerals:** Same `format()` call, completely different numeral system. You can't do this with `toLocaleString` options alone as cleanly
- `notation: compact` replaces every "humanize number" utility (1.2M, 1.2K, etc.)
- JPY with no decimals — "Intl knows the rules of each currency — you don't hard-code decimal places"
- `currencyDisplay: narrowSymbol` is useful for tight UIs — gives you "$" instead of "US$"
- **Kill shot:** "This one API replaces number formatting, currency formatting, percentage formatting, unit formatting, AND compact notation. That's 5 npm packages."

---

## 5. ListFormat

### Demo sequence
1. Default: `["JavaScript", "TypeScript", "Rust"]`, conjunction — "JavaScript, TypeScript, and Rust"
2. Switch to `fr-FR` — "JavaScript, TypeScript et Rust" — no Oxford comma in French, that's correct
3. Switch to `es-MX` — "JavaScript, TypeScript y Rust"
4. Change type to `disjunction` — "JavaScript, TypeScript, or Rust" (en-US)
5. Change type to `unit` — "JavaScript, TypeScript, Rust" — no conjunction word, just commas
6. Add a 4th item, then remove items down to 1 — watch how it handles every count gracefully
7. Toggle style `long` → `narrow` — see formatting tighten

### Talking points
- "How many of you have written `array.join(', ')` and then hacked in an 'and' before the last item?" — everyone
- The Oxford comma is a **locale decision**, not your decision. `en-US` includes it, `fr-FR` doesn't.
- `disjunction` is great for search UIs: "Showing results for JavaScript, TypeScript, or Rust"
- `unit` type is for things like "3 feet, 7 inches" — no conjunction needed
- Edge cases are handled: 1 item = just the item, 2 items = "A and B" (no comma), 3+ = "A, B, and C"
- **Kill shot:** "This handles every edge case of joining a list — the number of items, the locale's conjunction rules, the Oxford comma. One line."

---

## 6. Segmenter

### Demo sequence
1. Default multilingual text, granularity `word` — see segments colored
2. Point out: Chinese characters `你好世界` are correctly split into words even though there are no spaces
3. Change granularity to `sentence` — sentences are highlighted
4. Change granularity to `grapheme` — every character/emoji is a segment
5. **Key demo:** Replace input with `"👨‍👩‍👧‍👦"` (family emoji), granularity `grapheme` — **1 segment**. Then say: `"👨‍👩‍👧‍👦".length` in JS is 11.
6. Try `"cafe\u0301"` with grapheme — 4 segments (even though `"cafe\u0301".length` is 5 because the e is composed with a combining accent)
7. Switch locale to `ja-JP`, input `"今日は天気がいい"`, granularity `word` — proper Japanese word boundaries

### Talking points
- `"Hello world".split(" ")` works for English. It **completely fails** for Chinese, Japanese, Thai, Khmer — languages without spaces
- Grapheme segmentation solves the emoji problem: `"👨‍👩‍👧‍👦".length === 11` but it's visually 1 character. Segmenter knows this.
- **Real use cases:** Twitter/X character counting, search result highlighting, text truncation at word boundaries, accurate word count for CMS
- This replaced ICU4C bindings that used to require native modules
- **Kill shot:** "If you've ever written `.split(' ')` to count words or `.substring()` to truncate text, you've shipped bugs for every non-Latin language. This fixes it."

---

## 7. Collator

### Demo sequence
1. Compare mode: `"a"` vs `"z"` — result depends on locale
2. Switch locale to `fr-FR` — in French, a sorts differently than in Swedish
3. **Key demo:** Switch to Sort mode. Default list has `["banana", "angstrom", "apple", "Eclair", "cherry"]`
4. With sensitivity `variant` — see how accented chars sort
5. Change sensitivity to `base` — `"a"` and `"a"` are now considered equal for sorting
6. **Numeric sorting demo:** Clear list, add `"file1"`, `"file2"`, `"file10"`, `"file20"`, `"file3"`. With numeric OFF — file1, file10, file2, file20, file3 (lexicographic, wrong). Toggle numeric ON — file1, file2, file3, file10, file20 (correct!)
7. Compare mode: `"cafe"` vs `"cafe"`, sensitivity `base` — 0 (equal). Sensitivity `accent` — not equal.

### Talking points
- Default `.sort()` in JS uses UTF-16 code points — `"a"` sorts after `"z"`. That's wrong in every European language.
- `sensitivity: base` is your **accent-insensitive search** — no need for `str.normalize('NFD').replace(/[\u0300-\u036f]/g, '')` (that regex everyone copy-pastes from Stack Overflow)
- `numeric: true` is **natural sort order** — the most requested feature in file managers, table sorting, version comparison
- `usage: search` vs `sort` changes how loose the matching is
- **Kill shot:** "If your app has a search bar or a sorted table, you probably need Collator. `.sort()` is broken for anything beyond ASCII."

---

## 8. PluralRules

### Demo sequence
1. Cardinal mode, `en-US`, type through numbers: 0 → "other", 1 → "one", 2 → "other". Simple — English only has 2 forms.
2. Switch to `ar-EG` — type: 0 → "zero", 1 → "one", 2 → "two", 3 → "few", 6 → "few", 11 → "many", 100 → "other". **Six different categories.** Let that sink in.
3. Switch to `fr-FR`, cardinal — 0 → "one" (French treats 0 as singular!), 1 → "one", 2 → "other"
4. Switch type to `ordinal`, `en-US` — watch the live ordinal table appear
5. Point at the table: 1 → "one" → "st" → **1st**, 2 → "two" → "nd" → **2nd**, 3 → "few" → "rd" → **3rd**, 4 → "other" → "th" → **4th**
6. Note the tricky ones: 11 → "other" → **11th** (not 11st!), 21 → "one" → **21st**
7. Switch to `fr-FR` ordinal — suffix map changes to `{ one: "er", other: "e" }` — 1 → **1er**, 2 → **2e**, 3 → **3e**
8. Switch to `es-MX` — everything is `other` — **1.o, 2.o, 3.o**

### Talking points
- `n === 1 ? "item" : "items"` — this is **wrong** for Arabic, Polish, Russian, Welsh, and dozens of other languages
- Arabic having 6 plural forms is the "aha moment" — you can't ternary your way out of this
- French treating 0 as singular ("0 item" not "0 items") surprises even French speakers who code
- The ordinal suffix map pattern is the **practical takeaway**: PluralRules gives you the category, you provide a per-locale suffix dictionary. Tiny amount of data, correct results everywhere.
- 11th/12th/13th are "other" in English (not "one"/"two"/"few") — these are the exceptions that break hardcoded rules
- **Kill shot:** "Your i18n is broken if you're using ternaries for plurals. PluralRules + a suffix map is the correct pattern, and it's 5 lines of code."

---

## 9. DisplayNames

### Demo sequence
1. Type `language`, code `fr`, locale `en-US` — "French"
2. Switch locale to `fr-FR` — "francais" — the name is localized to the viewer's language
3. Switch locale to `ja-JP` — "フランス語"
4. Type `region`, code `JP` — "Japan" (en-US) / "Japon" (fr-FR) / "日本" (ja-JP)
5. Type `currency`, code `EUR` — "Euro" / "euro" / "ユーロ"
6. Type `dateTimeField`, code `month` — "month" / "mois" / "月"
7. Toggle style from `long` to `narrow` — see abbreviated forms
8. Set fallback to `none`, try an obscure code — returns undefined instead of the code

### Talking points
- Ever built a language picker dropdown? A country selector? You hardcoded a JSON file of translations. This API gives you that for free.
- `currency` type — localized currency names for payment UIs
- `dateTimeField` — localized labels for date picker components ("Month", "Year", "Day")
- This is metadata about codes — it translates ISO codes into human-readable names
- **Kill shot:** "Delete your `countries.json`, your `languages.json`, your `currencies.json`. They're all in the browser already."

---

## General presentation tips

- **Opening move on each page:** Always start in `en-US`, then switch to `fr-FR` to show localization. Then `ar-EG` or `ja-JP` for the wow factor on relevant pages.
- **Thread throughout:** "How many of you have a utility for this?" — make it personal
- **Closing:** Come back to the home page. "9 APIs, zero dependencies, already in your browser."
