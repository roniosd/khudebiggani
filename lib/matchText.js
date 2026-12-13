/**
 * Bangla/English aware text matching, shared by the admin "assign metadata"
 * screen and the /api/match-* routes.
 *
 * Why this file exists: the previous matcher split words on `[^\p{L}\p{N}]+`,
 * which does NOT include `\p{M}` (combining marks). Every Bangla vowel sign,
 * hasanta and nukta is a mark, so "মোহাম্মদ ইয়াসিন" was shredded into
 * ["ম","হ","ম","মদ","ইয","স","ন"] and then thrown away by a `length >= 3`
 * filter. Bangla matching was effectively random. Here words are split on
 * whitespace only, after folding punctuation away, so they stay whole.
 */

// Zero-width joiners, BOM, bidi marks and soft hyphens carry no meaning here,
// but they break equality when text is pasted from Word, Excel or a website.
const INVISIBLE = /[\u200B-\u200F\u202A-\u202E\uFEFF\u00AD]/g;
const BENGALI_DIGITS = "০১২৩৪৫৬৭৮৯";

/** Lowercase, fold punctuation to single spaces; keep letters, digits, marks. */
export const normalizeText = (value) =>
  String(value ?? "")
    .normalize("NFC")
    .toLowerCase()
    .replace(INVISIBLE, "")
    .replace(/[০-৯]/g, (digit) => BENGALI_DIGITS.indexOf(digit))
    .replace(/[^\p{L}\p{N}\p{M}]+/gu, " ")
    .replace(/\s+/g, " ")
    .trim();

/**
 * Words that recur across many different names and so identify nobody.
 * Dropping them is what stops "মোঃ করিম" from matching "মোঃ রহিম".
 */
const STOP_WORDS = {
  person: `মো মোঃ মোহাম্মদ মুহাম্মদ মুহম্মদ মহম্মদ md mohammad mohammed muhammad mohd
    ড ডঃ ডা ডাঃ dr prof professor mr mrs ms late অধ্যাপক প্রফেসর শ্রী শ্রীমতী জনাব
    হাফেজ মাওলানা মুফতি আলহাজ আল্লামা সম্পাদিত সম্পাদক অনুবাদ অনুবাদক`,
  topic: `ও এবং অথবা বা এর ই বিষয়ক প্রসঙ্গ সংক্রান্ত বিবিধ অন্যান্য সংকলন সমগ্র
    and or of the misc miscellaneous others collection`,
  none: "",
};

const stopCache = new Map();
const stopWordSet = (preset) => {
  if (!stopCache.has(preset)) {
    const source = STOP_WORDS[preset] ?? STOP_WORDS.none;
    stopCache.set(preset, new Set(normalizeText(source).split(" ").filter(Boolean)));
  }
  return stopCache.get(preset);
};

/**
 * Normalize a string once, up front. Comparing two prepared values costs no
 * regex work, which is what makes matching hundreds of books against
 * thousands of authors fast enough to run in the browser.
 */
const prepare = (value, stops) => {
  const text = normalizeText(value);
  const words = text ? text.split(" ").filter((word) => !stops.has(word)) : [];
  return {
    text,
    words,
    // Stop-word-free form; empty means the value identifies nothing.
    core: words.join(" "),
    mass: words.reduce((total, word) => total + word.length, 0),
  };
};

/** True when `inner` appears inside `outer` as a whole run of words. */
const containsRun = (outer, inner) =>
  outer.length > inner.length && ` ${outer} `.includes(` ${inner} `);

/** 0 (unrelated) … 1 (identical). Symmetric. */
const scorePrepared = (a, b) => {
  if (!a.text || !b.text) return 0;
  if (a.text === b.text) return 1;
  if (!a.words.length || !b.words.length) return 0;
  if (a.core === b.core) return 0.99; // same words, different order or punctuation
  // Bangla compounds get typed both ways: "লোক সংগীত" / "লোকসংগীত".
  if (a.core.replace(/ /g, "") === b.core.replace(/ /g, "")) return 0.97;

  const [small, large] = a.mass <= b.mass ? [a, b] : [b, a];

  // One name sitting whole inside the other is strong evidence — but only when
  // the inner side is substantial. "ইকবাল" inside "জাফর ইকবাল" is not a sure thing.
  if (
    (containsRun(a.core, b.core) || containsRun(b.core, a.core)) &&
    (small.words.length >= 2 || small.mass / large.mass >= 0.6)
  ) {
    return 0.9;
  }

  // Word overlap, weighted by word length: sharing "হুমায়ুন" counts for more
  // than sharing "ও". Duplicates are consumed so they cannot be counted twice.
  const remaining = [...large.words];
  let shared = 0;
  for (const word of small.words) {
    const at = remaining.indexOf(word);
    if (at !== -1) {
      shared += word.length;
      remaining.splice(at, 1);
    }
  }
  if (!shared) return 0;

  const coverage = shared / small.mass; // how fully the shorter name is used
  const overlap = shared / (small.mass + large.mass - shared); // Jaccard
  return Number(Math.min(0.98, 0.5 * coverage + 0.5 * overlap).toFixed(4));
};

/** Compare two raw strings. Mostly for tests and one-off checks. */
export const scoreText = (first, second, preset = "none") => {
  const stops = stopWordSet(preset);
  return scorePrepared(prepare(first, stops), prepare(second, stops));
};

export const EXACT_SCORE = 1;
/** At or above this, the match is filled in automatically. */
export const AUTO_SELECT_SCORE = 0.5;
/** Matching a book to a JSON row is held to a higher bar: picking the wrong
 *  book would put BOTH the author and the category on the wrong title. */
export const STRICT_SCORE = 0.78;
/** Below AUTO_SELECT_SCORE but at or above this: shown as a hint only. */
export const SUGGEST_SCORE = 0.3;
const TIE_GAP = 0.06; // two candidates this close are a coin flip
const MAX_SUGGESTIONS = 5;

/**
 * Whether the match should be filled into the field. "ambiguous" counts: it is
 * above the threshold, so it gets selected, but it stays flagged in the UI
 * because a near-tie is the kind of pick most worth a second look.
 */
export const isConfident = (match) =>
  match?.status === "exact" || match?.status === "similar" || match?.status === "ambiguous";

/** True when the match was auto-selected but deserves review. */
export const needsReview = (match) => match?.status === "ambiguous";

/**
 * Build a reusable matcher over `records`, comparing the given `fields`.
 * Call the returned function with input strings in priority order
 * (e.g. [banglaName, englishName] — Bangla is tried first).
 *
 * Order of preference, as specified: an exact match on any input wins; then a
 * word-level match at or above `minScore`; otherwise the best remaining hit
 * comes back as a suggestion only.
 *
 * @param {object}  [options]
 * @param {string}  [options.preset]   stop-word list: "person" | "topic" | "none"
 * @param {number}  [options.minScore] score at which a match is auto-selected
 * @returns {(candidates: string[]) => null | {record, score, status, suggestions}}
 *   status: "exact" | "similar" | "ambiguous" (all three get selected)
 *           | "weak" (suggestion only)
 */
export const createMatcher = (
  records = [],
  fields = [],
  { preset = "none", minScore = AUTO_SELECT_SCORE } = {},
) => {
  const stops = stopWordSet(preset);
  const index = records.map((record) => ({
    record,
    sides: fields.map((field) => prepare(record[field], stops)).filter((side) => side.text),
  }));

  const rank = (prepared) =>
    index
      .map(({ record, sides }) => ({
        record,
        score: sides.reduce((best, side) => Math.max(best, scorePrepared(prepared, side)), 0),
      }))
      .filter((entry) => entry.score >= Math.min(SUGGEST_SCORE, minScore))
      .sort((a, b) => b.score - a.score)
      .slice(0, MAX_SUGGESTIONS);

  return (candidates = []) => {
    if (!index.length) return null;

    const ranked = [];
    for (const candidate of candidates) {
      const prepared = prepare(candidate, stops);
      if (!prepared.text) continue; // empty / undefined inputs match nothing
      const list = rank(prepared);
      const [top, next] = list;
      if (!top) continue;
      ranked.push({
        list,
        top,
        ambiguous: Boolean(next && top.score < EXACT_SCORE && top.score - next.score < TIE_GAP),
      });
    }
    if (!ranked.length) return null;

    const build = (entry, status) => ({
      record: entry.top.record,
      score: entry.top.score,
      status,
      suggestions: entry.list,
    });

    const exact = ranked.find((entry) => entry.top.score >= EXACT_SCORE);
    if (exact) return build(exact, "exact");

    // A clear winner above the bar, preferring earlier candidates (Bangla first).
    const clear = ranked.find((entry) => entry.top.score >= minScore && !entry.ambiguous);
    if (clear) return build(clear, "similar");

    const best = [...ranked].sort((a, b) => b.top.score - a.top.score)[0];
    if (best.top.score < minScore) return build(best, "weak");
    // Above the bar but a near-tie: still selected, flagged for review.
    return build(best, "ambiguous");
  };
};

/** One-shot convenience wrapper around {@link createMatcher}. */
export const bestMatch = (records, fields, candidates, options) =>
  createMatcher(records, fields, options)(candidates);
