// MongoDB Compass — products collection migration
// Date: 2026-12-09
// Run these in Compass's mongosh tab (bottom panel), one block at a time.
// Every block is safe to re-run: it skips documents that already have the array.
// Nothing is deleted here.

// ---------------------------------------------------------------------------
// STEP 1 — authorId (string) -> authorIds (array)
// Only converts a real 24-char ObjectId string. Junk values like
// "not-provided" or "" are skipped on purpose, so they can be fixed by hand.
// ---------------------------------------------------------------------------
db.products.updateMany(
  {
    authorId: { $regex: /^[0-9a-fA-F]{24}$/ },
    authorIds: { $exists: false },
  },
  [{ $set: { authorIds: ["$authorId"] } }],
);

// ---------------------------------------------------------------------------
// STEP 2 — categoryId (string) -> categoryIds (array)
// ---------------------------------------------------------------------------
db.products.updateMany(
  {
    categoryId: { $regex: /^[0-9a-fA-F]{24}$/ },
    categoryIds: { $exists: false },
  },
  [{ $set: { categoryIds: ["$categoryId"] } }],
);

// ---------------------------------------------------------------------------
// STEP 3 — translatorIds (empty array)
// The old `translator` field holds a typed NAME, not an id, so it cannot be
// converted into an id. Books get an empty array and the translator is picked
// from the author dropdown in the admin form.
// ---------------------------------------------------------------------------
db.products.updateMany(
  { translatorIds: { $exists: false } },
  { $set: { translatorIds: [] } },
);

// ---------------------------------------------------------------------------
// STEP 4 — CHECK (run before you unset anything)
// ---------------------------------------------------------------------------
db.products.countDocuments({});                           // total books
db.products.countDocuments({ authorIds: { $exists: true } });
db.products.countDocuments({ categoryIds: { $exists: true } });

// Books the conversion could NOT handle - fix these by hand in the admin form:
db.products.find(
  {
    $or: [
      { authorIds: { $exists: false } },
      { categoryIds: { $exists: false } },
      { authorIds: { $size: 0 } },
      { categoryIds: { $size: 0 } },
    ],
  },
  { bookSlug: 1, nameInBangla: 1, authorId: 1, categoryId: 1 },
);

// Books that still have an old typed translator name (retype these as ids):
db.products.find(
  { translator: { $exists: true, $nin: ["", null] } },
  { bookSlug: 1, nameInBangla: 1, translator: 1 },
);

// ---------------------------------------------------------------------------
// STEP 5 — INDEXES (array fields are queried on every listing / filter page)
// ---------------------------------------------------------------------------
db.products.createIndex({ authorIds: 1 });
db.products.createIndex({ categoryIds: 1 });
db.products.createIndex({ translatorIds: 1 });

// ---------------------------------------------------------------------------
// STEP 6 — YOUR CALL, AFTER the new code is live and the site looks right.
// This removes the old string fields. The app no longer reads them.
// Take a backup / mongodump first.
// ---------------------------------------------------------------------------
// db.products.updateMany(
//   {},
//   { $unset: { authorId: "", categoryId: "", translator: "" } },
// );
