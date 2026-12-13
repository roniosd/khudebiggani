/**
 * Works out, for every book missing an author or a category, which pasted JSON
 * row describes it and which author/category record that row points at.
 *
 * Kept out of the page component so it can be tested, and so the whole plan is
 * derived in one place: pasting the JSON before or after loading the books
 * gives the same result, and nothing is cached in state to go stale.
 */

import { createMatcher, isConfident, needsReview, STRICT_SCORE } from "@/lib/matchText";

export const isMissing = (value) => value === null || value === undefined || value === "";

export const AUTHOR_FIELDS = ["bn_author", "en_author"];
export const CATEGORY_FIELDS = ["nameinBangla", "nameinEnglish"];

/**
 * @returns {Record<string, {rowHit, row, author, category}>} keyed by book id.
 *   `row` is set only when the book↔row match is confident; `author`/`category`
 *   hold the full match (status + score + runners-up) so the UI can show how
 *   sure it is, and are null for a field the book already has.
 */
export const buildAssignPlan = ({ books = [], rows = [], authors = [], categories = [] }) => {
  if (!books.length) return {};

  // Held to STRICT_SCORE: a wrong book↔row match would put both the author
  // and the category on the wrong title, which nothing downstream would catch.
  const matchRow = rows.length
    ? createMatcher(rows, ["bookBn", "bookEn"], { minScore: STRICT_SCORE })
    : () => null;
  const matchAuthor = createMatcher(authors, AUTHOR_FIELDS, { preset: "person" });
  const matchCategory = createMatcher(categories, CATEGORY_FIELDS, { preset: "topic" });

  return Object.fromEntries(
    books.map((book) => {
      const rowHit = matchRow([book.nameInBangla, book.nameInEnglish]);
      const row = isConfident(rowHit) ? rowHit.record : null;
      return [
        String(book._id),
        {
          rowHit,
          row,
          author: row && isMissing(book.authorId) ? matchAuthor([row.authorBn, row.authorEn]) : null,
          category: row && isMissing(book.categoryId) ? matchCategory([row.categoryBn, row.categoryEn]) : null,
        },
      ];
    }),
  );
};

/**
 * The author/category a row would get: a manual choice wins, then whatever is
 * already stored on the book, then a confident auto-match. Returns "" when
 * nothing applies, so the Select stays empty for the admin to fill in.
 */
export const valueFor = (book, field, { plan = {}, overrides = {} } = {}) => {
  const manual = overrides[String(book._id)]?.[field];
  if (manual !== undefined) return manual || "";
  if (!isMissing(book[field])) return String(book[field]);
  const match = plan[String(book._id)]?.[field === "authorId" ? "author" : "category"];
  return isConfident(match) ? String(match.record._id) : "";
};

/** What a save would write: only the fields still empty in the database. */
export const payloadFor = (book, context) => {
  const payload = { productId: String(book._id) };
  for (const field of ["authorId", "categoryId"]) {
    const value = valueFor(book, field, context);
    if (isMissing(book[field]) && value) payload[field] = value;
  }
  return payload;
};

export const isReady = (book, context) => Object.keys(payloadFor(book, context)).length > 1;

/** True when something was auto-selected on a near-tie and is worth a look. */
export const wantsReview = (book, plan = {}) => {
  const entry = plan[String(book._id)] || {};
  return needsReview(entry.author) || needsReview(entry.category);
};
