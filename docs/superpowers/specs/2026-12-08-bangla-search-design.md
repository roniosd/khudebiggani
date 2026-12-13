# Design: Bangla + English book search

Date: 2026-12-08
Status: awaiting approval
Area: `app/api/products/route.js`, new `lib/search/*`, `components/Application/Website/Search/*`

---

## 1. Intent and the why

Book search on the site is unreliable, and it fails worst on mobile in Bangla.

The reported symptom: a shopper types a Bangla book name on a phone and gets
"কোনো বই পাওয়া যায়নি" for a book that exists. Different Android keyboards
(Ridmik, Gboard, Avro, SwiftKey) emit *different byte sequences for visually
identical Bangla text*, especially around যুক্তবর্ণ. Today's search is a raw
substring regex, so any byte difference is a miss:

| Looks like | Can be stored/typed as | Why |
|---|---|---|
| ড় ঢ় য় | `U+09DC` / `U+09DD` / `U+09DF` **or** base + নুক্তা (`U+09A1 U+09BC`) | These are Unicode *composition exclusions*: NFC will not unify them, so both forms persist forever |
| ক্ত, ন্ত, ক্ষ | with or without ZWNJ `U+200C` / ZWJ `U+200D` between parts | Keyboards disagree on whether to insert a joiner |
| ো, ৌ | single codepoint **or** ে + া (`U+09C7 U+09BE`) | Two-part vowel signs typed as parts |
| ্ (hasanta) | present, absent, or doubled | Phone keyboards drop it in fast typing |

On top of that, ordinary Bangla spelling variance (শ/ষ/স, ন/ণ, ই/ঈ, উ/ঊ, ং/ঙ,
chandrabindu present or absent) means the shopper's spelling and the catalogue's
spelling often differ even when both are "correct".

The goal is search that behaves like Rokomari or Daraz: forgiving, fast, and it
finds the thing whatever the shopper actually typed.

## 2. Current state

`app/api/products/route.js:71-77`:

```js
if (search) {
  const safeSearch = escapeRegex(search);
  matchFilter.$or = [
    { nameInBangla: { $regex: safeSearch, $options: "i" } },
    { nameInEnglish: { $regex: safeSearch, $options: "i" } },
  ];
}
```

Findings:

1. **No normalization on either side.** Root cause of the mobile bug.
2. **Only two fields are searched.** Typing an author, publisher, category,
   series name or ISBN returns nothing.
3. **No index on `nameInBangla` or `nameInEnglish`.** Every keystroke is a full
   collection scan; `countDocuments(matchFilter)` at line 273 scans a second time.
   Two scans per keystroke, debounced at 400 ms.
4. **No relevance ranking.** Default `sortOption = { createdAt: 1 }` (line 128) is
   *ascending* — search results currently lead with the oldest books in the
   catalogue. This is a live bug independent of the Bangla work.
5. **No typo tolerance.**
6. **Query is not URL-encoded** in either caller
   (`SearchBar.jsx:43`, `SearchPage.jsx:24` interpolate `q=${query}` directly), so
   a query containing `&`, `#`, `+` or `%` is silently truncated or corrupted.
7. **No IME composition handling** on the input, so a Bangla keyboard mid-conjunct
   can fire a request on a partial character.

Two callers share the endpoint and must keep working:
- `components/Application/Website/Search/SearchBar.jsx:43` — dropdown suggestions
- `components/Application/Website/Search/SearchPage.jsx:24` — full results page,
  with the filter sidebar, sort and pagination

## 3. Goals

- A Bangla query finds its book regardless of which mobile keyboard typed it, and
  regardless of ZWNJ/ZWJ, nukta form, split kars, or missing hasanta.
- Common Bangla spelling variants match (শ/ষ/স, ন/ণ, ই/ঈ, ং/ঙ, chandrabindu).
- One query matches across: book title (Bangla + English), author, publisher,
  category, series, ISBN, and booktags.
- The dropdown shows entity suggestions above book results, Rokomari-style
  ("লেখক: হুমায়ূন আহমেদ — ১৪২টি বই").
- Results are ordered by relevance, not by age.
- A keystroke costs an index-backed query, not a double collection scan.
- Existing filter, sort and pagination behaviour on the results page is preserved.
- Admins do not have to re-enter or re-save any book.

## 4. Non-goals

- **Roman/English transliteration.** Typing `himu` will not find `হিমু`. Offered
  and declined; deliberately out of scope.
- **Atlas Search / true edit-distance fuzzy matching.** Deferred. The design keeps
  this available as a later upgrade but does not build it.
- Search analytics, trending or popular searches.
- Semantic or vector search.
- Searching blogs, pages, orders or users.
- Changing the admin-side search (`components/Application/Admin/SearchComponent.jsx`).

## 5. Anti-goals

Things that would make this a failure even if search "works":

- A two-character query returning a page of unrelated books because aggressive
  matching over-reached.
- Slowing down the non-search product listing, category or author pages.
- Breaking the filter sidebar's counts, the sort dropdown, or pagination.
- Requiring a manual re-save of existing catalogue data.
- Search results that go stale when an admin renames an author or publisher.

## 6. Constraints

- Next.js 16.5 App Router route handlers. **Per `AGENTS.md`, read the relevant
  guide in `node_modules/next/dist/docs/` before writing route handler or caching
  code** — this version's conventions differ from older Next.
- MongoDB Atlas (`mongodb+srv`), Mongoose 8.19. Single shared connection via
  `lib/DatabaseConnection.jsx`, `dbName: "bookmark_db"`.
- JavaScript, not TypeScript. Components are `.jsx`.
- No new npm dependencies. (`fuse.js` is already installed if ever needed, but
  this design does not require it.)
- `lib/cache.js` is a per-process in-memory `Map` — it is not shared between
  serverless instances, so it cannot be relied on for correctness.
- The `GET /api/products` response shape (`{ data, total, page, totalPages }`)
  must stay compatible for both existing callers.

## 7. Approaches considered

### A. Normalized search fields + indexed token match — **chosen**

Normalize Bangla deterministically at write time into dedicated indexed fields,
normalize the query through the exact same function, and match normalized against
normalized in MongoDB.

- Fixes the real cause: byte-level Bangla variance. No search engine fixes that
  for you — Lucene's Bengali analyzer does not strip ZWNJ/ZWJ reliably, so this
  normalization layer is needed under any engine.
- No new infrastructure, no Atlas lock-in, works against a local MongoDB.
- Costs: a one-time backfill over existing products, and write hooks on four models.
- Typo tolerance is good (via folding and a skeleton form) but is not true
  edit-distance.

### B. MongoDB Atlas Search (`$search`)

A search index with `autocomplete`, `fuzzy: { maxEdits: 2 }`, per-field boosts,
`compound.filter` for price/status, and `$searchMeta` facets for sidebar counts.

Rejected for now: Atlas-only, the index must be created and managed in the user's
Atlas account (M0 caps at 3 search indexes), `$search` must be the first pipeline
stage so the whole filter pipeline gets reworked, new books appear only after an
indexing lag, and it still needs the Approach A normalization underneath it.

### C. In-memory Fuse.js index over the whole catalogue

Best typo tolerance and sub-5ms response, but every serverless instance rebuilds
it cold, it goes stale the moment an admin edits a book, and it cannot drive DB
pagination or the filter sidebar. Dropped.

**Decision: A.** It addresses the reported bug at its cause with no new moving
parts, and leaves B as a contained future upgrade.

## 8. The design

### 8.1 Normalization — `lib/search/normalize.js`

Three functions, applied in layers. Every one is **pure, synchronous, and used
identically on stored text and on the query** — that symmetry is the whole point.

**`canonical(text)`** — unify byte-level variance. Lossless in meaning.

1. `text.normalize("NFC")`
2. Strip invisibles: ZWNJ `U+200C`, ZWJ `U+200D`, ZWSP `U+200B`, BOM `U+FEFF`,
   soft hyphen `U+00AD`, and the bidi controls `U+200E`–`U+200F`, `U+202A`–`U+202E`.
3. Unify nukta forms in one direction — compose base + `U+09BC` into the
   precomposed codepoint: ড+় → ড় (`U+09DC`), ঢ+় → ঢ় (`U+09DD`), য+় → য় (`U+09DF`).
   Required because NFC leaves these alone (composition exclusions).
4. Recompose split kars as a safety net: ে+া → ো, ে+ৗ → ৌ.
5. Fold Bengali digits to ASCII: `০১২৩৪৫৬৭৮৯` → `0123456789`.
6. Lowercase, strip punctuation to spaces, collapse whitespace, trim.

**`fold(text)`** — absorb Bangla spelling variance. Lossy, built on `canonical`.

- Sibilants: শ, ষ → স
- Nasals: ণ → ন; ঙ, ং → ং
- Long vowels to short: ঈ → ই, ঊ → উ, ী → ি, ূ → ু
- Drop chandrabindu `ঁ`, visarga `ঃ`
- ৎ → ত; ক্ষ → খ
- Latin side: NFD then drop combining marks (café → cafe), `&` → `and`

**`skeleton(text)`** — maximum recall. Built on `fold`, strips every vowel sign,
hasanta, and nukta, leaving a consonant/independent-vowel spine.
`কম্পিউটার` → `কমপউটর`. This is what rescues a query typed with the wrong kars.

**`tokenize(text)`** — `fold(text)` split on whitespace, deduped, drops tokens
shorter than 2 characters.

### 8.2 Stored fields

On `products` (computed from the product's **own** text only):

| Field | Type | Source |
|---|---|---|
| `titleFold` | String | `fold(nameInBangla + " " + nameInEnglish)` |
| `searchFold` | String | `fold(title bn + title en + series + edition + isbn + sku + translator + booktags[].tagName)` |
| `searchTokens` | [String] | `tokenize(` same source `)` — multikey indexed |
| `searchSkel` | String | `skeleton(` same source `)` |

On `authors`: `nameFold`, `nameTokens`, `nameSkel` from `bn_author + en_author + nickName`.
On `publishers`: same, from `bn_publication + en_publication + publisher`.
On `categories`: same, from `nameinBangla + nameinEnglish`.

**Author, publisher and category names are deliberately NOT copied into the
product documents.** Entity names are resolved at query time instead (§8.4). This
is the author-rename staleness anti-goal: denormalizing names into every product
would mean a rename silently breaks search for that author's whole catalogue
until a re-sync runs. Builder's call, stated here so it can be checked.

### 8.3 Indexes

```
products:   { searchTokens: 1 }                  // multikey — the workhorse
products:   { titleFold: 1 }                     // anchored-prefix regex + name sort
products:   { authorId: 1 }                      // entity-id $in
products:   { publisherId: 1 }
products:   { categoryId: 1 }
products:   { status: 1, salePrice: 1 }          // existing filter path
authors:    { nameTokens: 1 }
publishers: { nameTokens: 1 }
categories: { nameTokens: 1 }
```

Declared on the schemas so they are created on connect. `searchTokens` is the one
that matters: an **anchored** regex (`/^prefix/`) on a multikey string index is
index-backed, which is what makes prefix-as-you-type cheap. Unanchored regex is
not, which drives the tiering below.

### 8.4 Query flow — `lib/search/searchBooks.js`

1. Normalize once: `q` → `{ fold, tokens, skel, lastToken }`.
2. **In parallel**, resolve entities: query `authors`, `publishers`, `categories`
   on their `nameTokens` (exact `$in` + anchored prefix on the last token),
   `limit 5` each. Returns both the IDs for product matching and the suggestion
   chips for the dropdown. One round trip, three small collections.
3. **Tiered product matching.** A single `$or` containing even one unindexed
   branch forces a full scan, so tiers run in order and stop as soon as there are
   enough results:

   | Tier | Match | Indexed |
   |---|---|---|
   | 1 | `searchTokens: { $all: tokens }` + anchored prefix on `lastToken` | yes |
   | 2 | `searchTokens: { $in: tokens }`, or `authorId`/`publisherId`/`categoryId` `$in` resolved IDs | yes |
   | 3 | unanchored `searchFold` substring regex, hard `limit 200` | no, capped |
   | 4 | unanchored `searchSkel` substring regex, hard `limit 200` | no, capped |

   Tiers 1–2 always run. Tiers 3–4 escalate only when tiers 1–2 return fewer than
   the page size, **and** the query is at least 3 characters — this is the guard
   against a 2-character query dragging back the catalogue via skeleton matching.
4. **Score** in `$addFields` with `$switch`, then sort by score:

   | Condition | Score |
   |---|---|
   | `titleFold` equals query fold | 100 |
   | `titleFold` starts with query fold | 80 |
   | `titleFold` contains query fold | 60 |
   | all query tokens present in `searchTokens` | 40 |
   | author-ID match | 30 |
   | publisher or category ID match | 20 |
   | any single token match | 15 |
   | skeleton match only | 5 |

   Plus `+3` when `stock > 0`. Tiebreak `createdAt: -1` (newest), fixing the
   oldest-first bug. `sort=relevance` becomes the default when `q` is present;
   the explicit sort options (`lowToHigh`, `latest`, …) still win when passed.
5. **Count in the same pass** via `$facet` — `{ data: [...], meta: [{ $count }] }`
   — replacing the separate `countDocuments` scan.

### 8.5 API surface

**`GET /api/products?q=…`** — contract unchanged (`{ data, total, page, totalPages }`).
Both existing callers keep working with better results. All existing filters
(`status`, `min-price`, `max-price`, `categories`, `publishers`, `authors`,
`years`, `type`, `new`, `sort`, `page`, `limit`) behave as they do today.

**`GET /api/search/suggest?q=…`** — new, for the dropdown:

```json
{
  "books":      [ { "bookSlug": "...", "nameInBangla": "...", "cover": "...",
                    "publisherId": "...", "salePrice": 0, "authorBnName": "..." } ],
  "authors":    [ { "bn_author": "...", "authorSlug": "...", "photo": "...", "bookCount": 142 } ],
  "publishers": [ { "bn_publication": "...", "publisherSlug": "...", "bookCount": 890 } ],
  "categories": [ { "nameinBangla": "...", "slug": "...", "bookCount": 56 } ]
}
```

8 books, 3 of each entity. One request, so chips and books render together
instead of the two-request flicker. `status: 1` only. Projection is deliberately
narrow — the dropdown does not need the full `$lookup` payload the products
endpoint builds.

### 8.6 Write path

Normalized fields are computed in **Mongoose hooks on the models**, not in the
route handlers, so every write path is covered — including admin bulk operations
and any future importer.

- `pre("save")` and `pre("findOneAndUpdate")` on `Product.model.js`
- The same pair on `Author.model.js`, `Publisher.model.js`, `Category.model.js`

`findByIdAndUpdate` does **not** fire `pre("save")`, which is why both hooks are
needed; `app/api/products/edit/[id]/route.js` uses `findByIdAndUpdate` and
`app/api/products/add/route.js` uses `create`. The hooks must recompute from the
merged result, not from the update payload alone, since edits are partial.

A shared `buildProductSearchFields(doc)` / `buildEntitySearchFields(doc, fields)`
in `lib/search/fields.js` is the single place the field set is defined, used by
both the hooks and the backfill.

### 8.7 Backfill

`scripts/backfill-search.mjs`, run as `npm run search:backfill`:

- Streams `products`, then `authors`, `publishers`, `categories`
- `bulkWrite` in batches of 500
- Idempotent and re-runnable; safe to run against production while serving
- Prints per-collection progress and a final count
- Must be run once after deploy, and again after any change to the normalization
  rules — the rules are a stored-data contract, so a rules change without a
  backfill silently breaks matching. This is called out in the plan as a gate.

### 8.8 Front end

**`SearchBar.jsx`**

- Points at `/api/search/suggest`; **`encodeURIComponent` on the query** (fixes the
  corruption bug), with the request aborted on change via react-query's signal.
- Debounce 400 ms → 250 ms, with a `minLength: 2` guard before firing.
- Grouped dropdown: entity chips first (লেখক / প্রকাশক / বিষয়), then books, then a
  "সব ফলাফল দেখুন" footer row linking to `/${encodeURIComponent(query)}`.
- Keyboard navigation must become a flat index over the grouped render — today's
  `activeIndex` walks `data.data.length` only, and will need to span chips, books
  and the footer row.
- `Enter` with no active item submits to the full results page. Today it does
  nothing when there are no results.
- Mobile input hygiene: `lang="bn"`, `inputMode="search"`, `enterKeyHint="search"`,
  `autoComplete="off"`, `autoCorrect="off"`, `autoCapitalize="off"`,
  `spellCheck={false}`.
- **IME composition handling**: track `onCompositionStart` / `onCompositionEnd` and
  do not fire a request while a composition is in progress, so a Bangla keyboard
  mid-যুক্তবর্ণ does not search on a partial character. This matters specifically
  on the phones where the bug was reported.
- Recent searches in `localStorage`, shown on focus with an empty query.

**`SearchPage.jsx`** — `encodeURIComponent` on the query; no other change needed,
it inherits relevance ordering from the endpoint.

## 9. Verification

The normalization layer is pure functions over strings, so it is directly testable
and that is where the risk is concentrated. The plan should cover, at minimum:

- Each keyboard-variance case in §1 as an explicit equivalence assertion:
  the two byte sequences must produce the same `canonical()` output.
- Each folding rule, asserted individually.
- `skeleton("কম্পিউটার") === "কমপউটর"`.
- Idempotence: `canonical(canonical(x)) === canonical(x)` for all three layers.
- Round-trip: for a sample of real catalogue titles, the title typed in each
  variant form matches the stored document.
- An end-to-end check per §8.4 tier, including that a 2-character query does not
  escalate to tiers 3–4.

A real-device check on an Android phone with Ridmik or Gboard against the
originally failing queries is the acceptance test — the unit tests cannot prove
the bug is gone, only that the known variance classes are handled.

## 10. Left to the builder

- Exact folding set beyond the rules listed in §8.2. More folding means more
  recall and more false positives; the listed set is the floor, additions need a
  reason.
- The result-count threshold that triggers tier escalation, and whether tier 3
  and tier 4 escalate together or in sequence.
- Whether `nickName` and `translator` carry enough signal to be worth indexing, or
  add noise.
- Dropdown markup and spacing for the grouped layout, within the existing
  Tailwind/shadcn conventions already in `SearchBar.jsx`.
- Whether `scripts/backfill-search.mjs` reuses `lib/DatabaseConnection.jsx` or
  opens its own connection (the former needs `MONGO_URI` loaded outside Next).
- Index build strategy on the live cluster (background vs. during a quiet window).
