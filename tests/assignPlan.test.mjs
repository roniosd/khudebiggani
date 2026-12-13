import { test } from "node:test";
import assert from "node:assert/strict";
import { buildAssignPlan, isReady, payloadFor, valueFor } from "./assignPlan.mjs";
import { parseAssignRows } from "./assignRows.mjs";

const AUTHORS = [
  { _id: "AU1", bn_author: "সৈয়দ শামসুল হক", en_author: "Syed Shamsul Haq" },
  { _id: "AU2", bn_author: "মোঃ হুমায়ুন কবির", en_author: "Md Humayun Kabir" },
  { _id: "AU3", bn_author: "মোঃ সেলিম রেজা", en_author: "Md Selim Reza" },
  { _id: "AU4", bn_author: "হক ফারুক", en_author: "Haq Faruk" },
];
const CATEGORIES = [
  { _id: "CT1", nameinBangla: "সমকালীন উপন্যাস", nameinEnglish: "Contemporary Novel" },
  { _id: "CT2", nameinBangla: "বাংলা কবিতা", nameinEnglish: "Bangla Poetry" },
  { _id: "CT3", nameinBangla: "বিবিধ বিষয়ক প্রবন্ধ", nameinEnglish: "Miscellaneous Essays" },
];
const BOOKS = [
  { _id: "B1", nameInBangla: "নিষিদ্ধ লোবান", nameInEnglish: "Nishiddho Loban", authorId: null, categoryId: null, bookSlug: "nishiddho-loban" },
  { _id: "B2", nameInBangla: "রক্তে ভেজা মাটি", nameInEnglish: "", authorId: null, categoryId: "CT2", bookSlug: "rokte-veja-mati" },
  { _id: "B3", nameInBangla: "অচেনা বই", nameInEnglish: "", authorId: null, categoryId: null, bookSlug: "ochena" },
];
const JSON_TEXT = JSON.stringify([
  { bookBn: "নিষিদ্ধ লোবান", authorBn: "সৈয়দ শামসুল হক", categoryBn: "সমকালীন উপন্যাস" },
  { bookBn: "রক্তে ভেজা মাটি", authorBn: "মোঃ হুমায়ুন কবির (আরজে নিরব)", categoryBn: "বাংলা কবিতা" },
]);

const rows = parseAssignRows(JSON_TEXT);
const plan = buildAssignPlan({ books: BOOKS, rows, authors: AUTHORS, categories: CATEGORIES });
const ctx = { plan, overrides: {} };
const bookOf = (id) => BOOKS.find((book) => book._id === id);

test("an exact row gives an exact author and category, auto-filled", () => {
  const entry = plan.B1;
  assert.equal(entry.rowHit.status, "exact");
  assert.equal(entry.author.record._id, "AU1");
  assert.equal(entry.author.status, "exact");
  assert.equal(entry.category.record._id, "CT1");
  assert.equal(valueFor(bookOf("B1"), "authorId", ctx), "AU1");
  assert.equal(valueFor(bookOf("B1"), "categoryId", ctx), "CT1");
});

test("honorific + parenthetical noise still resolves the right author", () => {
  assert.equal(plan.B2.author.record._id, "AU2");
  assert.notEqual(plan.B2.author.record._id, "AU3", "must not pick the other মোঃ");
});

test("a field the book already has is left alone and not re-matched", () => {
  assert.equal(plan.B2.category, null);
  // existing categoryId shows through, and a save would not rewrite it
  assert.equal(valueFor(bookOf("B2"), "categoryId", ctx), "CT2");
  assert.deepEqual(payloadFor(bookOf("B2"), ctx), { productId: "B2", authorId: "AU2" });
});

test("a book absent from the JSON is kept, not hidden, and stays empty", () => {
  assert.equal(plan.B3.row, null);
  assert.equal(valueFor(bookOf("B3"), "authorId", ctx), "");
  assert.equal(isReady(bookOf("B3"), ctx), false);
});

test("a manual choice overrides the auto-match", () => {
  const manual = { plan, overrides: { B1: { authorId: "AU4" } } };
  assert.equal(valueFor(bookOf("B1"), "authorId", manual), "AU4");
  assert.equal(valueFor(bookOf("B1"), "categoryId", manual), "CT1", "other field untouched");
});

test("clearing a Select wins over the auto-match instead of snapping back", () => {
  const cleared = { plan, overrides: { B1: { authorId: "" } } };
  assert.equal(valueFor(bookOf("B1"), "authorId", cleared), "");
  assert.equal(isReady(bookOf("B1"), cleared), true, "category alone still makes it savable");
  assert.deepEqual(payloadFor(bookOf("B1"), cleared), { productId: "B1", categoryId: "CT1" });
});

test("re-deriving after a re-paste keeps manual choices (plan holds no state)", () => {
  const again = buildAssignPlan({ books: BOOKS, rows, authors: AUTHORS, categories: CATEGORIES });
  assert.deepEqual(Object.keys(again), Object.keys(plan));
  assert.equal(valueFor(bookOf("B1"), "authorId", { plan: again, overrides: { B1: { authorId: "AU4" } } }), "AU4");
});

test("plan is empty before books load, and JSON order does not matter", () => {
  assert.deepEqual(buildAssignPlan({ books: [], rows, authors: AUTHORS, categories: CATEGORIES }), {});
  const reversed = buildAssignPlan({ books: BOOKS, rows: [...rows].reverse(), authors: AUTHORS, categories: CATEGORIES });
  assert.equal(reversed.B1.author.record._id, "AU1");
  assert.equal(reversed.B2.author.record._id, "AU2");
});

test("with no JSON at all, nothing is auto-filled but every book is listed", () => {
  const bare = buildAssignPlan({ books: BOOKS, rows: [], authors: AUTHORS, categories: CATEGORIES });
  assert.equal(Object.keys(bare).length, 3);
  for (const entry of Object.values(bare)) {
    assert.equal(entry.row, null);
    assert.equal(entry.author, null);
  }
});

test("a generic category word does not get auto-assigned", () => {
  const vague = parseAssignRows(JSON.stringify([{ bookBn: "অচেনা বই", categoryBn: "বিষয়ক" }]));
  const p = buildAssignPlan({ books: [bookOf("B3")], rows: vague, authors: AUTHORS, categories: CATEGORIES });
  assert.ok(!p.B3.category || !["exact", "similar"].includes(p.B3.category.status),
    `wrongly auto-picked ${p.B3.category?.record?.nameinBangla}`);
});
