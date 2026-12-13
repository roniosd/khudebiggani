/**
 * Reads the JSON mapping pasted into the admin "assign book metadata" screen.
 *
 * That JSON is written by hand or generated, so key names vary a lot
 * ("bookBn", "book_bn", "bookNameBangla") and typos happen ("categoyEn").
 * Keys are normalized once, then read through alias lists — specific names
 * first, generic ones last — so a new spelling does not silently read as empty.
 */

const ALIASES = {
  bookBn: ["bookbn", "booknamebn", "booknamebangla", "bookbangla", "nameinbangla", "namebn", "bnname", "bookname", "booktitle", "book", "title", "name", "bangla"],
  bookEn: ["booken", "booknameen", "booknameenglish", "bookenglish", "nameinenglish", "nameen", "enname", "english"],
  authorBn: ["authorbn", "authorbangla", "authornamebn", "authornamebangla", "lekhokbn", "lekhok", "authorname", "author", "writer"],
  authorEn: ["authoren", "authorenglish", "authornameen", "authornameenglish", "authorenname", "writeren", "writerenglish"],
  categoryBn: ["categorybn", "categorybangla", "categorynamebn", "categorynamebangla", "bisoy", "bishoy", "categoryname", "category", "genre", "subject"],
  categoryEn: ["categoryen", "categoryenglish", "categorynameen", "categorynameenglish", "categoyen", "categoryenname", "genreen", "subjecten"],
};

export const ROW_FIELDS = Object.keys(ALIASES);

const normalizeKey = (key) => String(key).toLowerCase().replace(/[^a-z0-9]/g, "");

const readField = (row, aliases) => {
  for (const alias of aliases) {
    const value = row[alias];
    if (typeof value === "string" && value.trim()) return value.trim();
    if (typeof value === "number") return String(value);
    if (Array.isArray(value) && value.length) return String(value[0] ?? "").trim();
  }
  return "";
};

export const readRow = (raw) => {
  const row = Object.fromEntries(
    Object.entries(raw || {}).map(([key, value]) => [normalizeKey(key), value]),
  );
  return Object.fromEntries(
    Object.entries(ALIASES).map(([field, aliases]) => [field, readField(row, aliases)]),
  );
};

/**
 * @throws {Error} with a message meant for the admin, so a bad paste is never
 *   reported as the generic "Invalid JSON" the old screen showed for every
 *   failure — including real bugs inside the matching code.
 */
export const parseAssignRows = (text) => {
  if (!String(text || "").trim()) throw new Error("আগে JSON paste করুন।");

  let parsed;
  try {
    parsed = JSON.parse(text);
  } catch {
    throw new Error("JSON গঠনটি ভুল — বন্ধনী আর কমা মিলিয়ে দেখুন।");
  }

  const list = [parsed?.data, parsed?.rows, parsed?.results, parsed].find(Array.isArray);
  if (!list) throw new Error("JSON-টা array নয়। [ { ... }, { ... } ] এই রকম হতে হবে।");

  const rows = list
    .filter((row) => row && typeof row === "object" && !Array.isArray(row))
    .map(readRow)
    .filter((row) => row.bookBn || row.bookEn);

  if (!rows.length) throw new Error("কোনো row-তে বইয়ের নাম পাওয়া যায়নি। key গুলো দেখুন (bookBn / bookEn)।");
  return rows;
};
