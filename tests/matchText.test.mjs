import { test } from "node:test";
import assert from "node:assert/strict";
import { AUTO_SELECT_SCORE, bestMatch, isConfident, needsReview, normalizeText, scoreText, STRICT_SCORE } from "./matchText.mjs";

const AUTHORS = [
  { _id: "A1", bn_author: "কাজী নজরুল ইসলাম", en_author: "" },
  { _id: "A2", bn_author: "মোহাম্মদ ইয়াসিন আরাফাত", en_author: "Mohammad Yasin Arafat" },
  { _id: "A3", bn_author: "মোহাম্মদ জাফর ইকবাল", en_author: "Mohammad Zafar Iqbal" },
  { _id: "A4", bn_author: "হক ফারুক", en_author: "Haq Faruk" },
  { _id: "A5", bn_author: "মো. হুমায়ুন কবির", en_author: "Md Humayun Kabir" },
  { _id: "A6", bn_author: "রন রয়", en_author: "Ron Roy" },
];
const F = ["bn_author", "en_author"];
const match = (...names) => bestMatch(AUTHORS, F, names, { preset: "person" });

test("normalize keeps Bengali combining marks intact", () => {
  assert.equal(normalizeText("মোহাম্মদ  ইয়াসিন"), "মোহাম্মদ ইয়াসিন");
  assert.equal(normalizeText("মোঃ হুমায়ুন কবির (আরজে নিরব)"), "মোঃ হুমায়ুন কবির আরজে নিরব");
});

test("empty / undefined candidates never match anything", () => {
  assert.equal(match(undefined, null, "", "   "), null);
});

test("identical name is exact", () => {
  const r = match("মোহাম্মদ জাফর ইকবাল");
  assert.equal(r.record._id, "A3");
  assert.equal(r.status, "exact");
});

test("matches on the English field too", () => {
  assert.equal(match("Haq Faruk").record._id, "A4");
});

test("short Bengali names still match (no >=3 char word filter)", () => {
  assert.equal(match("রন রয়").record._id, "A6");
  assert.equal(match("হক ফারুক").record._id, "A4");
});

test("punctuation and honorific noise still resolve to the right person", () => {
  const r = match("মোঃ হুমায়ুন কবির (আরজে নিরব)");
  assert.equal(r.record._id, "A5");
  assert.ok(r.score >= 0.7, `score was ${r.score}`);
});

test("word order does not matter", () => {
  assert.equal(match("ইকবাল জাফর মোহাম্মদ").record._id, "A3");
});

test("a shared honorific alone is NOT a match", () => {
  // 'মোহাম্মদ' is shared by A2 and A3 but identifies nobody, so nothing matches
  assert.equal(match("মোহাম্মদ সেলিম রেজা"), null);
});

test("an unrelated name does not match", () => {
  assert.equal(match("সুহৃদ স্বাগত"), null);
});

test("a near-tie is still selected, but flagged as ambiguous for review", () => {
  const twins = [
    { _id: "T1", bn_author: "আনিস আহমেদ", en_author: "Anis Ahmed" },
    { _id: "T2", bn_author: "আনিস আহমদ", en_author: "Anis Ahmad" },
  ];
  const r = bestMatch(twins, F, ["আনিস"], { preset: "person" });
  assert.equal(r.status, "ambiguous");
  assert.ok(isConfident(r), "above the bar, so it gets filled in");
  assert.ok(needsReview(r), "and it asks to be checked");
  assert.notEqual(r.status, "exact");
});

test("anything at or above 50% is auto-selected", () => {
  const list = [{ _id: "X1", bn_author: "কাজী নজরুল ইসলাম", en_author: "" }];
  const r = bestMatch(list, F, ["নজরুল ইসলাম"], { preset: "person" });
  assert.ok(r.score >= AUTO_SELECT_SCORE, `score ${r.score}`);
  assert.ok(isConfident(r), `status ${r.status} should be selected`);
});

test("partial overlap on both sides stays under 50% and is NOT selected", () => {
  // Only "সুহৃদ" is shared; each name has words the other does not.
  const list = [{ _id: "Y1", bn_author: "সুহৃদ স্বাগত", en_author: "" }];
  const r = bestMatch(list, F, ["সুহৃদ করিম রহমান"], { preset: "person" });
  assert.ok(r, "it should still surface as a hint");
  assert.ok(r.score < AUTO_SELECT_SCORE, `score ${r.score} should be under the bar`);
  assert.equal(r.status, "weak");
  assert.ok(!isConfident(r), "weak matches are never filled in");
});

test("the 50% bar means: every word of the input is found in the match", () => {
  // Documented consequence of the 0.5 bar — coverage alone floors the score at
  // 0.5, so a fully-contained input is always selected (flagged if it is a tie).
  const list = [{ _id: "Z1", bn_author: "কাজী নজরুল ইসলাম", en_author: "" }];
  const r = bestMatch(list, F, ["নজরুল"], { preset: "person" });
  assert.ok(r.score >= AUTO_SELECT_SCORE, `score ${r.score}`);
  assert.ok(isConfident(r));
});

test("minScore can be raised per matcher (book titles use a stricter bar)", () => {
  const rows = [{ bookBn: "গল্প সমগ্র দুই" }];
  const loose = bestMatch(rows, ["bookBn"], ["গল্প সমগ্র তিন"]);
  const strict = bestMatch(rows, ["bookBn"], ["গল্প সমগ্র তিন"], { minScore: STRICT_SCORE });
  if (loose && loose.score < STRICT_SCORE) {
    assert.ok(isConfident(loose), "selected at the default 50% bar");
    assert.equal(strict.status, "weak", "rejected at the strict bar");
    assert.ok(!isConfident(strict));
  }
});

test("a Bangla compound written with or without a space still matches", () => {
  const cats = [{ nameinBangla: "লোক সংগীত", nameinEnglish: "" }];
  const r = bestMatch(cats, ["nameinBangla", "nameinEnglish"], ["লোকসংগীত"], { preset: "topic" });
  assert.ok(r && isConfident(r), `লোকসংগীত should match লোক সংগীত, got ${r?.status}`);
});

test("exact beats a similar record that sits earlier in the list", () => {
  const list = [
    { _id: "B1", bn_author: "সাকী আহমদ রহমান", en_author: "" },
    { _id: "B2", bn_author: "সাকী আহমদ", en_author: "" },
  ];
  assert.equal(bestMatch(list, F, ["সাকী আহমদ"], { preset: "person" }).record._id, "B2");
});

test("category preset drops generic topic words", () => {
  const cats = [
    { _id: "C1", nameinBangla: "সংগীত বিষয়ক আলোচনা", nameinEnglish: "Music Discussion" },
    { _id: "C2", nameinBangla: "বিবিধ বিষয়ক প্রবন্ধ", nameinEnglish: "Miscellaneous Essays" },
    { _id: "C3", nameinBangla: "সমকালীন উপন্যাস", nameinEnglish: "Contemporary Novel" },
  ];
  const cf = ["nameinBangla", "nameinEnglish"];
  assert.equal(bestMatch(cats, cf, ["সমকালীন উপন্যাস"], { preset: "topic" }).record._id, "C3");
  // 'বিষয়ক' alone must not pull C1 onto an essays row
  const r = bestMatch(cats, cf, ["বিষয়ক"], { preset: "topic" });
  assert.ok(r === null || r.status === "weak", `'বিষয়ক' wrongly matched ${r?.record?.nameinBangla}`);
});

test("scoreText is symmetric and bounded", () => {
  assert.equal(scoreText("abc def", "def abc"), scoreText("def abc", "abc def"));
  for (const [a, b] of [["", "x"], ["x", ""], ["abc", "abc"], ["abc", "xyz"]]) {
    const s = scoreText(a, b);
    assert.ok(s >= 0 && s <= 1, `${a}/${b} -> ${s}`);
  }
});

test("the first candidate that resolves wins over later ones", () => {
  // bn first, en fallback: bn given and correct
  const r = match("মোহাম্মদ জাফর ইকবাল", "Mohammad Yasin Arafat");
  assert.equal(r.record._id, "A3");
});
