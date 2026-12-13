# Multi-author / multi-translator / multi-category Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** একটা বইয়ে একাধিক লেখক, একাধিক অনুবাদক আর একাধিক ক্যাটাগরি রাখা যাবে, আর সাইটের সব জায়গায় সব নাম দেখাবে।

**Architecture:** `Product`-এ তিনটে নতুন array field (`authorIds`, `categoryIds`, `translatorIds` — ২৪-অক্ষরের hex string, `[String]`)। aggregation-এর common অংশ একটা reusable module-এ (`lib/productLookup.js`), যেটা তিনটে product API ব্যবহার করবে। প্রতিটা API দুই সেট key পাঠায়: পূর্ণ `authors`/`categories`/`translators` array (single book page-এর জন্য), আর পুরনো `authorBnName`/`categoryBnName` scalar key-তে `", "` দিয়ে জোড়া সব নাম (যাতে ১৫+ পুরনো component অপরিবর্তিত থাকে)। পুরনো `authorId`/`categoryId`/`translator` field schema-তে থাকবে কিন্তু কোড আর ছোঁবে না।

**Tech Stack:** Next.js 16.5.0 (App Router, route handlers), Mongoose 8 / MongoDB aggregation, zod, react-hook-form, TanStack Query, `node --test` (Node 24-এর built-in runner, নতুন dependency নেই)।

**Spec:** [docs/superpowers/specs/2026-12-09-multi-author-category-translator-design.md](../specs/2026-12-09-multi-author-category-translator-design.md)

## Global Constraints

- Field গুলো ObjectId নয়, **24-char hex string**: `{ type: [String], default: [] }`।
- পুরনো `authorId`, `categoryId`, `translator` — schema-তে থাকবে, `required` থাকবে না, কোনো কোড পড়বে বা লিখবে **না**। `$unset` করবেন user, Compass থেকে।
- API-র query param-এর নাম বদলাবে **না**: `?authorId=`, `?categoryId=` আগের মতোই থাকবে।
- Response-এর এই key গুলোর নাম বদলাবে **না**: `authorBnName`, `authorEnName`, `authorSlug`, `authorPhoto`, `authorGender`, `gender`, `categoryBnName`, `categoryEnName`, `categorySlug`।
- জোড়ার separator হুবহু `", "` (comma + একটা space)। খালি array হলে ফলাফল `""`, কোনো leading/trailing comma নয়।
- নামের ক্রম = admin যে ক্রমে বেছেছেন = `authorIds` array-র ক্রম। `$lookup`-এর ফেরত ক্রম নয়।
- `$toObjectId` ব্যবহার নিষেধ; `$convert` + `onError: null` + null বাদ।
- author/category/translator lookup-এ `$unwind` ব্যবহার নিষেধ।
- `publisherId` single-ই থাকবে।
- `lib/zodSchema.js` ছোঁয়া যাবে না (ওখানকার `authorId` reader→author এর জন্য)।
- `app/books/sitemap.js` আর `app/sitemap/[name]/route.js` — কোনো বদল নেই (Task 9-এ শুধু যাচাই)।
- `authorIds`/`categoryIds`/`translatorIds`-এর index তৈরি এই plan-এর কাজ নয় — user Compass-এ চালাবেন (migration ফাইলের STEP 5)।
- Commit message শেষে: `Co-Authored-By: Claude Opus 5 <noreply@anthropic.com>`

## Review Focus

স্পেক যে ইনপুট গুলোর কথা ধরে নিয়েছে কিন্তু আলাদা করে বলেনি — প্রতিটার test যে task-এ code আছে সেখানেই যোগ করা হয়েছে:

1. **খালি বা অনুপস্থিত `authorIds`** (migrate না হওয়া পুরনো বই): বইটা listing আর single page থেকে হারিয়ে যাওয়া বা 500 দেওয়া চলবে না → Task 1 (`$unwind` নেই), Task 8 (UI guard)।
2. **array-র ভেতরে অবৈধ id** (`"not-provided"`): পুরো aggregation ভেঙে পড়া চলবে না → Task 1 (`$convert` + `onError: null`)।
3. **বাছার ক্রম**: admin লেখক২ তারপর লেখক১ বাছলে নামও সেই ক্রমে দেখাবে → Task 1 (`pickInOrder`)।
4. **খালি `translatorIds`** (বেশিরভাগ বই): "অনুবাদক" সারি বা এলোমেলো comma দেখানো চলবে না → Task 1 (`joinNames([]) === ""`), Task 8।
5. **একই id দুবার**: একই নাম দুবার দেখানো চলবে না → Task 2 (zod dedupe)।

---

### Task 1: Reusable aggregation module

**Files:**
- Create: `lib/productLookup.js`
- Test: `lib/productLookup.test.mjs`

**Interfaces:**
- Consumes: কিছুই নয়। কোনো import নেই, pure object builder।
- Produces:
  - `toObjectIdArray(field: string) => object` — array field-এর প্রতিটা string-কে ObjectId করে, অবৈধ গুলো বাদ দেয়।
  - `joinNames(field: string) => object` — string array-কে `", "` দিয়ে জোড়ে।
  - `pickInOrder(idsField: string, docsField: string) => object` — `docsField`-এর doc গুলোকে `idsField`-এর ক্রমে সাজায়, না-পাওয়া গুলো বাদ।
  - `productRelationStages() => object[]` — `$addFields` + `$lookup` × ৪ + ক্রম রক্ষা, পুরো stage array।
  - `productRelationProjection() => object` — `$project`-এ বসানোর জন্য relation key গুলো।

- [ ] **Step 1: Write the failing test** — `lib/productLookup.test.mjs`

```js
import test from "node:test";
import assert from "node:assert/strict";
import {
  toObjectIdArray,
  joinNames,
  pickInOrder,
  productRelationStages,
  productRelationProjection,
} from "./productLookup.js";

test("toObjectIdArray converts with $convert, never $toObjectId", () => {
  const expr = JSON.stringify(toObjectIdArray("$authorIds"));
  assert.ok(expr.includes("$convert"), "must use $convert");
  assert.ok(!expr.includes("$toObjectId"), "$toObjectId throws on bad ids");
  assert.ok(expr.includes('"onError":null'), "bad id must become null");
  assert.ok(expr.includes("$ifNull"), "missing field must become []");
  assert.ok(expr.includes("$filter"), "nulls must be filtered out");
});

test("joinNames joins with comma-space and no leading separator", () => {
  const expr = joinNames("$authors.bn_author");
  assert.equal(expr.$reduce.initialValue, "");
  assert.equal(JSON.stringify(expr).includes('", "'), true);
  assert.ok(JSON.stringify(expr.$reduce.in).includes("$cond"));
});

test("pickInOrder maps over the ids field, so selection order wins", () => {
  const expr = pickInOrder("$authorIds", "$authorDocs");
  assert.equal(expr.$filter.input.$map.input.$ifNull[0], "$authorIds");
  assert.ok(JSON.stringify(expr).includes("$toString"));
});

test("relation stages never unwind authors, categories or translators", () => {
  const stages = productRelationStages();
  const unwound = stages
    .filter((stage) => stage.$unwind)
    .map((stage) => stage.$unwind.path ?? stage.$unwind);
  assert.deepEqual(unwound, ["$publisher"]);
  assert.equal(
    stages.find((stage) => stage.$unwind)?.$unwind
      ?.preserveNullAndEmptyArrays,
    true,
  );
});

test("relation stages look up authors twice and categories once", () => {
  const from = productRelationStages()
    .filter((stage) => stage.$lookup)
    .map((stage) => stage.$lookup.from);
  assert.deepEqual(from, ["authors", "authors", "categories", "publishers"]);
});

test("projection keeps the old scalar key names", () => {
  const projection = productRelationProjection();
  for (const key of [
    "authorBnName",
    "authorEnName",
    "authorSlug",
    "authorPhoto",
    "authorGender",
    "gender",
    "categoryBnName",
    "categoryEnName",
    "categorySlug",
    "translatorBnName",
    "authors",
    "categories",
    "translators",
  ]) {
    assert.ok(key in projection, `${key} missing from projection`);
  }
  assert.ok(JSON.stringify(projection.authorSlug).includes("$arrayElemAt"));
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test lib/productLookup.test.mjs`
Expected: FAIL — `Cannot find module ... productLookup.js`

- [ ] **Step 3: Implement `lib/productLookup.js`**

ছয়টা export, উপরের signature অনুযায়ী। `productRelationStages()` যে ক্রমে stage দেবে: `$addFields` (চারটে converted id field) → `$lookup` authors → `$lookup` authors (translator) → `$lookup` categories → `$lookup` publishers → `$unwind` publisher (`preserveNullAndEmptyArrays: true`) → `$addFields` (তিনটে `pickInOrder`)। `$lookup`-এর `as` গুলো `authorDocs`, `translatorDocs`, `categoryDocs` রাখবে, তারপর `pickInOrder` দিয়ে `authors`, `translators`, `categories` বানাবে — তাতে `$project`-এর key গুলো পরিষ্কার থাকে।

`productRelationProjection()`-এ `authors`/`translators`-এর ভেতর থেকে `_id, bn_author, en_author, authorSlug, photo, gender` আর `categories`-এর ভেতর থেকে `_id, nameinBangla, nameinEnglish, slug` রাখবে; scalar গুলো Global Constraints-এর তালিকা অনুযায়ী (নাম → `joinNames`, slug/photo/gender → `$arrayElemAt ... 0`)।

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test lib/productLookup.test.mjs`
Expected: PASS — ৬টা test

- [ ] **Step 5: Commit**

```bash
git add lib/productLookup.js lib/productLookup.test.mjs
git commit -m "feat(product): add reusable multi-relation aggregation helpers"
```

---

### Task 2: Model + validation

**Files:**
- Modify: `models/Product.model.js:6-13` (authorId, categoryId, translator)
- Modify: `lib/bookZodSchema.js:12-14` (authorId/publisherId/categoryId), `:59` + `:67` (duplicate relatedBooks)
- Test: `lib/bookZodSchema.test.mjs`

**Interfaces:**
- Produces: `bookzodSchema`-এ তিনটে নতুন key — `authorIds: string[]` (min 1, deduped), `categoryIds: string[]` (min 1, deduped), `translatorIds: string[]` (default `[]`, deduped)। Model-এ একই নামের তিনটে `[String]` field।

- [ ] **Step 1: Write the failing test** — `lib/bookZodSchema.test.mjs`

```js
import test from "node:test";
import assert from "node:assert/strict";
import { bookzodSchema } from "./bookZodSchema.js";

const ids = bookzodSchema.pick({
  authorIds: true,
  categoryIds: true,
  translatorIds: true,
});

test("at least one author is required", () => {
  const result = ids.safeParse({ authorIds: [], categoryIds: ["c1"] });
  assert.equal(result.success, false);
  assert.equal(result.error.issues[0].message, "Author is required");
});

test("at least one category is required", () => {
  const result = ids.safeParse({ authorIds: ["a1"], categoryIds: [] });
  assert.equal(result.success, false);
  assert.equal(result.error.issues[0].message, "Category is required");
});

test("translatorIds defaults to an empty array", () => {
  const result = ids.safeParse({ authorIds: ["a1"], categoryIds: ["c1"] });
  assert.equal(result.success, true);
  assert.deepEqual(result.data.translatorIds, []);
});

test("duplicate ids are removed", () => {
  const result = ids.safeParse({
    authorIds: ["a1", "a1", "a2"],
    categoryIds: ["c1", "c1"],
    translatorIds: ["t1", "t1"],
  });
  assert.deepEqual(result.data.authorIds, ["a1", "a2"]);
  assert.deepEqual(result.data.categoryIds, ["c1"]);
  assert.deepEqual(result.data.translatorIds, ["t1"]);
});

test("relatedBooks is the array shape, not a string", () => {
  const result = bookzodSchema
    .pick({ relatedBooks: true })
    .safeParse({ relatedBooks: ["b1", "b2"] });
  assert.equal(result.success, true);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test lib/bookZodSchema.test.mjs`
Expected: FAIL — `authorIds` key নেই, `pick` throw করবে

- [ ] **Step 3: Implement the schema changes**

`lib/bookZodSchema.js`-এ তিনটে key যোগ: `z.array(z.string()).min(1, "<message>")` সাথে `.transform((ids) => [...new Set(ids)])` (dedupe), `translatorIds`-এ `min` নেই আর `.default([])`। পুরনো `authorId`/`categoryId` দুটো `.optional()` করে রেখে দেবে (অন্য route pick করে না, কিন্তু মোছার দরকারও নেই)। line 59-এর `relatedBooks: z.string().optional()` মুছে দেবে — ওটা line 67-এর array version-কে চুপচাপ overwrite করছিল।

`models/Product.model.js`-এ তিনটে `{ type: [String], default: [] }` field যোগ, আর `authorId`/`categoryId` থেকে `required: true` সরানো (**না সরালে নতুন বই save করলেই ValidationError**)।

- [ ] **Step 4: Run tests to verify they pass**

Run: `node --test lib/bookZodSchema.test.mjs lib/productLookup.test.mjs`
Expected: PASS — ১১টা test

- [ ] **Step 5: Commit**

```bash
git add models/Product.model.js lib/bookZodSchema.js lib/bookZodSchema.test.mjs
git commit -m "feat(product): accept authorIds, categoryIds and translatorIds"
```

---

### Task 3: Write APIs + dropdown options

**Files:**
- Modify: `app/api/products/add/route.js:22-60` (`.pick()`)
- Modify: `app/api/products/edit/[id]/route.js:19-57` (`.pick()`)
- Modify: `app/api/options/route.js:20-56`

**Interfaces:**
- Consumes: Task 2-এর `bookzodSchema` key নাম।
- Produces: `GET /api/options?model=product&authorId=a,b&categoryId=c,d` — comma দিয়ে একাধিক id নেয়, `$in` দিয়ে match করে; product select-এ `authorIds`, `categoryIds`, `translatorIds` ফেরত দেয়।

- [ ] **Step 1: Update both `.pick()` blocks**

add আর edit — দুই জায়গায় `authorId: true`, `categoryId: true`, `translator: true` সরিয়ে `authorIds: true`, `categoryIds: true`, `translatorIds: true`। বাকি সব key, `relatedBooks` extend, activity log — অপরিবর্তিত।

- [ ] **Step 2: Update `app/api/options/route.js`**

`orConditions`-এ `{ categoryIds: { $in: <split> } }` আর `{ authorIds: { $in: <split> } }`; `<split>` = param-কে `","` দিয়ে ভেঙে খালি বাদ দেওয়া array। একটা id এলেও যেন কাজ করে। `model === "product"`-এর `.select()`-এ `authorId`/`categoryId` এর বদলে `authorIds: 1, categoryIds: 1, translatorIds: 1`।

- [ ] **Step 3: Verify**

Run: `npx eslint app/api/products/add/route.js "app/api/products/edit/[id]/route.js" app/api/options/route.js`
Expected: কোনো error নয়
Run: `node --test lib/`
Expected: PASS (regression নেই)

- [ ] **Step 4: Commit**

```bash
git add app/api/products/add/route.js "app/api/products/edit/[id]/route.js" app/api/options/route.js
git commit -m "feat(product): save and filter books by id arrays"
```

---

### Task 4: Listing API + filter sidebar API

**Files:**
- Modify: `app/api/products/route.js:62-66` (match), `:150-175` (slug filters), `:84-120` (morebooks pipeline), `:178-250` (relation stages + projection)
- Modify: `app/api/products/filters/route.js:43-58`

**Interfaces:**
- Consumes: Task 1-এর `productRelationStages()`, `productRelationProjection()`।
- Produces: `GET /api/products` — আগের সব key + `authors`, `categories`, `translators`, `authorIds`, `categoryIds`, `translatorIds`। `total`, `page`, `totalPages` অপরিবর্তিত।

- [ ] **Step 1: Swap the match filters**

`matchFilter.categoryId = categoryId` → `matchFilter.categoryIds = categoryId`; `authorId` → `authorIds` (Mongo scalar-কে array element-এর সাথে মেলায়, তাই `$in` লাগে না)। slug filter দুটোয় `matchFilter.categoryIds = { $in: [...] }`, `matchFilter.authorIds = { $in: [...] }`। `morebooksByCategory` pipeline-এর `$match`-এ `categoryIds: { $in: JSON.parse(...) }`, আর ওর `$project`-এ `categoryId: 1` → `categoryIds: 1`। `publisherId` যেমন আছে তেমন।

- [ ] **Step 2: Replace the relation stages**

`$addFields` + চারটে `$lookup` + তিনটে `$unwind` (line ~178-230) মুছে `...productRelationStages()` বসাবে; `$project`-এর relation অংশ (categoryBnName থেকে readerdiscount পর্যন্ত) মুছে `...productRelationProjection()` বসাবে, সাথে `authorIds: 1, categoryIds: 1, translatorIds: 1` আর publisher-এর key গুলো (`publisherBnName`, `publisherEnName`, `publisherSlug`, `publisherPhoto`, `readerdiscount`) যা projection helper-এই থাকবে। `$sort`, `$skip`, `$limit`, `countDocuments` — অপরিবর্তিত।

- [ ] **Step 3: Update the filter sidebar API**

`app/api/products/filters/route.js`-এ `matchFilter.categoryId` → `categoryIds`, `authorId` → `authorIds`; `ProductModel.distinct("categoryId", ...)` → `distinct("categoryIds", ...)`, `distinct("authorId", ...)` → `distinct("authorIds", ...)`। `distinct` array field-এর element গুলো flatten করে দেয়, তাই যুগ্ম-লেখকের বইয়ে দুজনেই filter list-এ আসবেন। publisher অংশ অপরিবর্তিত।

- [ ] **Step 4: Verify**

Run: `npx eslint app/api/products/route.js app/api/products/filters/route.js`
Expected: কোনো error নয়
Run: `npx next build`
Expected: সফল build, কোনো route error নয়

- [ ] **Step 5: Commit**

```bash
git add app/api/products/route.js app/api/products/filters/route.js
git commit -m "feat(product): list and filter books by author, category arrays"
```

---

### Task 5: Single book payload

**Files:**
- Modify: `app/api/products/show/[id_slug]/route.js:19-50` + `:126-200`
- Modify: `app/api/serachBySlug/[slug]/route.js:37-100`

**Interfaces:**
- Consumes: Task 1-এর দুটো helper।
- Produces: `result.data`-তে `authors`, `translators`, `categories` array (ক্রম রক্ষিত) + জোড়া scalar নাম; `relatedBooks` আগের আকারেই (`{ label, book }`)।

- [ ] **Step 1: Update `products/show/[id_slug]`**

`$addFields` (`$toObjectId` × ৩) আর `$unwind: "$author"` / `"$category"` / `"$publisher"` মুছে `...productRelationStages()`। `relatedBooks` lookup আর `$addFields` map — যেমন আছে তেমন (আলাদা কাজ করে)। `$project`-এ `authorId: 1, categoryId: 1` → `authorIds: 1, categoryIds: 1, translatorIds: 1`, `translator: 1` বাদ, আর relation key গুলোর বদলে `...productRelationProjection()`। review/breakdown অংশ অপরিবর্তিত।

- [ ] **Step 2: Update `serachBySlug`**

তিনটে `findById` → তিনটে `find({ _id: { $in: <ids> } })`: author (`book.authorIds`), translator (`book.translatorIds`, একই `AuthorModel`), category (`book.categoryIds`)। ফলাফল `authorIds`-এর ক্রমে সাজিয়ে `authors`, `translators`, `categories` বানাবে, আর `authorBnName`/`authorEnName`/`translatorBnName`/`categoryBnName`/`categoryEnName`-এ `", "` জোড়া নাম, `authorSlug`/`authorPhoto`/`authorGender`/`categorySlug`-এ প্রথম item। `publisherData` অংশ অপরিবর্তিত।

- [ ] **Step 3: Update the related-book fallback in the same file**

`$or: [{ authorId }, { categoryId }, { publisherId }]` → `$or: [{ authorIds: { $in: book.authorIds ?? [] } }, { categoryIds: { $in: book.categoryIds ?? [] } }, { publisherId: book.publisherId }]`। label/score logic-এর `item.authorId === book.authorId` → দুই array-র intersection আছে কি না (একজন মিললেই `"লেখকের আরও বই"`, না হলে category মিললে `"এই ক্যাটাগরির আরও বই"`, নইলে `"প্রকাশকের আরও বই"`)। related product গুলোর `authorBnName` — `authorIds` থেকে সব নাম `", "` জোড়া (এখনকার `authorNames` Map-টাই ব্যবহার করবে, শুধু array ঘুরিয়ে)।

- [ ] **Step 4: Verify**

Run: `npx eslint "app/api/products/show/[id_slug]/route.js" "app/api/serachBySlug/[slug]/route.js"`
Expected: কোনো error নয়
Run: `npx next build`
Expected: সফল

- [ ] **Step 5: Commit**

```bash
git add "app/api/products/show/[id_slug]/route.js" "app/api/serachBySlug/[slug]/route.js"
git commit -m "feat(product): return all authors, translators and categories for a book"
```

---

### Task 6: Homepage sections + orders

**Files:**
- Modify: `app/api/homepagesetting/route.js:40-45`, `:70-88`
- Modify: `app/api/order/route.js:72-120`
- Modify: `components/Application/Admin/Order/OrderForm.jsx:69`
- Modify: `components/Application/Admin/Order/OrderForm2.jsx:151`

**Interfaces:**
- Produces: homepage section data-তে `authorBnName` = জোড়া নাম; order product details-এ `authorName` = জোড়া নাম।

- [ ] **Step 1: Homepage sections**

`case "category"`-এ `categoryId: item.sectionid` → `categoryIds: item.sectionid`; `case "author"`-এ `authorId` → `authorIds`। `attachAuthorName`: `authorMap[product.authorId]` → `product.authorIds` map করে `authorMap` থেকে নাম তুলে খালি বাদ দিয়ে `", "` জোড়া। author fetch (`AuthorModel.find`) অপরিবর্তিত।

- [ ] **Step 2: Order aggregation**

ভেতরের `$addFields: { authorObjectId: { $cond: [ $regexMatch ... $toObjectId ] } }` → Task 1-এর `toObjectIdArray("$authorIds")`, `$lookup ... as: "authorDetails"` array-ই থাকবে, `$unwind` মুছে যাবে, আর `$project`-এ `authorId: 1` → `authorIds: 1` এবং `authorName: "$authorDetails.bn_author"` → `joinNames("$authorDetails.bn_author")`। (পুরনো field unset হলে order view-তে লেখকের নাম ফাঁকা হয়ে যেত।)

- [ ] **Step 3: Order forms**

দুই ফাইলে `author: book?.authorId` → `author: book?.authorBnName || ""`। `Order` model-এ `author: { type: String }` আর এটা দেখানোর জন্যই — id রাখার কোনো ব্যবহার নেই।

- [ ] **Step 4: Verify**

Run: `npx eslint app/api/homepagesetting/route.js app/api/order/route.js components/Application/Admin/Order/OrderForm.jsx components/Application/Admin/Order/OrderForm2.jsx`
Expected: কোনো error নয়

- [ ] **Step 5: Commit**

```bash
git add app/api/homepagesetting/route.js app/api/order/route.js components/Application/Admin/Order/OrderForm.jsx components/Application/Admin/Order/OrderForm2.jsx
git commit -m "feat(product): show all author names in homepage sections and orders"
```

---

### Task 7: Admin book form

**Files:**
- Modify: `components/Application/Admin/Product/BasicInfo.jsx:55-90`
- Modify: `components/Application/Admin/Product/ProductForm.jsx:28-62`, `:78-90`, `:100-145`
- Modify: `components/Application/Admin/Product/AdditonalInfo.jsx:17-30`
- Modify: `components/Application/Admin/Collection/CollectionForm.jsx:120-126`

**Interfaces:**
- Consumes: Task 2-এর zod key, Task 3-এর `/api/options` comma-separated param।
- Produces: form value `authorIds: string[]`, `categoryIds: string[]`, `translatorIds: string[]`।

- [ ] **Step 1: Three multi-selects in `BasicInfo.jsx`**

"Book Category" → `name="categoryIds"`, `<Select isMulti options={options} />`। "Author" → `name="authorIds"`, `<Select isMulti options={authoroptions} />`। "অনুবাদক / Translator" — text input মুছে `name="translatorIds"` + `<Select isMulti options={authoroptions} />` (একই author list, আপনার বলা অনুযায়ী)। `SearchSelect`-এ `isMulti` আগে থেকেই আছে (badge + cross সহ), নতুন component লাগবে না। `getauthor` query একবারই হয়, author আর translator দুটোতেই সেটাই ব্যবহার হবে।

- [ ] **Step 2: `ProductForm.jsx` — schema, defaults, reset**

`formSchema.pick()`-এ `authorId`/`categoryId`/`translator` → `authorIds`/`categoryIds`/`translatorIds`। `defaultValues`-এ `Object.fromEntries(...)` সব key-কে `""` দেয়, তাই তিনটে array key-কে `[]` দিয়ে override করতে হবে (`relatedBooks: []`-এর পাশে) — নাহলে `isMulti` select `""` পেয়ে ভাঙবে। `form.reset(book)`-এর পরে তিনটে `form.setValue("authorIds", book.authorIds || [])` ধরনের guard, যাতে migrate না হওয়া পুরনো বই edit-এ খুললে `undefined` না যায়। success reset-এও (`isSuccess && !id`) তিনটে `[]`।

- [ ] **Step 3: `/api/options` call**

`const categoryId = form.watch("categoryId")` → `categoryIds` watch করে `useGetAll`-এ `categoryId: categoryIds?.join(",")`, একইভাবে `authorId: authorIds?.join(",")`। `AdditonalInfo`-এ pass করা prop-ও array হবে।

- [ ] **Step 4: Intersection matching**

`AdditonalInfo.jsx`-এ `isAuthorMatch: String(book.authorId) === String(authorId)` → `book.authorIds?.some((id) => authorIds?.includes(id))`, `isCategoryMatch` একইভাবে (এটা related-book suggestion sort করে)। `CollectionForm.jsx`-এ `product.categoryId === watch.category` → `product.categoryIds?.includes(watch.category)`, `product.authorId === watch.author` → `product.authorIds?.includes(watch.author)`।

- [ ] **Step 5: Verify**

Run: `npx eslint components/Application/Admin/Product/ components/Application/Admin/Collection/CollectionForm.jsx`
Expected: কোনো error নয়
Run: `npx next build`
Expected: সফল

- [ ] **Step 6: Commit**

```bash
git add components/Application/Admin/Product/ components/Application/Admin/Collection/CollectionForm.jsx
git commit -m "feat(admin): pick multiple authors, translators and categories"
```

---

### Task 8: Single book page — all names, all photos

**Files:**
- Modify: `components/Application/Website/Product/BookAuthorCategory.jsx:24-78`
- Modify: `components/Application/Website/Product/BookDetailsCard.jsx:8-70`
- Modify: `components/Application/Website/Product/BookDetailsBox.jsx:23-33`, `:103-112`
- Modify: `components/Application/Website/Product/BookDetailsBoxV2.jsx:39-46`
- Modify: `components/Application/Website/Product/BookSinglePage.jsx:8-32`, `:85`

**Interfaces:**
- Consumes: Task 5-এর `authors`, `translators`, `categories` array + জোড়া scalar।

- [ ] **Step 1: `BookAuthorCategory.jsx` — সবগুলো দেখানো**

একটা ছবি + একটা নামের বদলে `authors.map()`: প্রতিজনের ছবি (না থাকলে `gender` অনুযায়ী আজকের দুটো default) আর নিজের `authorSlug`-এ link। `categories.map()` — প্রতিটা আলাদা link, মাঝে `", "`। `translators?.length > 0` হলে `translators.map()` আলাদা link (আগে plain text ছিল)। `authors`/`categories` খালি বা `undefined` হলে ওই সারিটাই render হবে না (আজকের `LabelValue` যেমন `value` ফাঁকা হলে কিছু দেখায় না)। label `isEditor` অনুযায়ী আগের মতোই (`"সম্পাদক"` / `"লেখক"`), সব নামের উপরে একটাই।

- [ ] **Step 2: `BookDetailsCard.jsx` — prop pass**

`authors`, `categories`, `translators` prop হিসেবে নিয়ে `BookAuthorCategory`-তে pass করবে। `authorBnName` এখনও `ShoppingSection`-এ (cart item) যাবে — ওটা জোড়া নাম, অপরিবর্তিত।

- [ ] **Step 3: `BookDetailsBox.jsx` + `BookDetailsBoxV2.jsx`**

info row-এ `{ label: "অনুবাদক", value: translator }` → `value: translatorBnName`। `BookDetailsBox`-এর "লেখক পরিচিতি" tab-এ একটা `AuthorCard`-এর বদলে `authors.map()` করে প্রতিজনের জন্য একটা (`AuthorCard` নিজে বদলাবে না; `authorSlug`, `bn_author`, `photo`, `gender` সরাসরি author doc থেকেই মিলে যায়)।

- [ ] **Step 4: `BookSinglePage.jsx` — JSON-LD + RelatedBooks**

`productSchema.author` → `authors?.length` থাকলে `authors.map((a) => ({ "@type": "Person", name: a.bn_author }))` (schema.org একাধিক author নেয়), না থাকলে key-টা বাদ। `ReviewsSections`-এ `authorId` → `authorIds`। `RelatedBooks`-এ `authorId={authorIds?.[0]}` — **এটা জরুরি**, নাহলে "আরও দেখুন" link `/undefined` হয়ে যাবে (`RelatedBooks.jsx`-এর ভেতরে হাত দেওয়া হবে না)।

- [ ] **Step 5: Verify**

Run: `npx eslint components/Application/Website/Product/`
Expected: কোনো error নয়
Run: `npx next build`
Expected: সফল

- [ ] **Step 6: Commit**

```bash
git add components/Application/Website/Product/
git commit -m "feat(book): show every author, translator and category on the book page"
```

---

### Task 9: Whole-flow verification

**Files:**
- Modify: `docs/superpowers/specs/2026-12-09-multi-author-category-translator-design.md` (Status)
- কোনো নতুন code নয় — এই task যাচাই করে আর যা বাকি তা ঠিক করে।

- [ ] **Step 1: Confirm the no-change files really need no change**

`grep -rn "authorId\|categoryId" app components lib --include=*.js --include=*.jsx | grep -v node_modules` চালিয়ে দেখবে বাকি hit গুলো শুধু এই চারটে শ্রেণির: reader→author verification (`api/readers`, `MakeAsAuthor`, `AuthorPageHeader`, `Reader.model`, `lib/zodSchema.js`), review form-এর pass-through prop, API query param-এর নাম (`?authorId=`), আর `addnobobook` import route। এর বাইরে কিছু থাকলে সেটা বাদ পড়া কাজ — ঠিক করবে।
যাচাই করবে `app/books/sitemap.js` (শুধু `bookSlug`, `updatedAt`), `app/sitemap/[name]/route.js` (author/category নিজের collection থেকে), `app/(website)/[slug]/page.jsx` (`data?.authorBnName` এখন জোড়া নাম, code বদল লাগে না), `AuthorPage.jsx`/`CategoryPage.jsx` (param-এর নাম অপরিবর্তিত) — এগুলোয় হাত পড়বে না।

- [ ] **Step 2: Full build + lint + unit tests**

Run: `node --test lib/` → PASS (১১টা)
Run: `npx eslint` → কোনো error নয়
Run: `npx next build` → সফল

- [ ] **Step 3: Manual run-through on the dev server** (`npm run dev`)

এই ক্রমে, প্রতিটার ফল লিখে রাখবে:
1. Admin → নতুন বই: ২ জন লেখক + ২ অনুবাদক + ২ ক্যাটাগরি → save → edit-এ ফিরে ছয়টাই ঠিক আছে কি না।
2. ওই বইয়ের single page: দুটো নাম, দুটো ছবি, আলাদা link; "লেখক পরিচিতি"-তে দুটো card; `view-source`-এ `by নাম১, নাম২` আর JSON-LD-তে দুটো Person।
3. দুই লেখকের **দুটো** author page আর দুই ক্যাটাগরির **দুটো** category page — দুই জায়গাতেই বইটা আছে কি না।
4. Filter sidebar-এ দুজন লেখকই আছেন কি না; filter করলে বইটা আসে কি না।
5. পুরনো (এক লেখকের) বই: card, single page, cart-এ যোগ, order — আগের মতোই, কোনো trailing comma নেই।
6. খালি array-র একটা বই (Compass-এ হাতে বানানো, বা migrate না হওয়া): single page আর listing — 500 নয়, বইটা দেখা যাচ্ছে, শুধু লেখকের সারি নেই।
7. Homepage-এর category আর author section-এ বই আসছে কি না।

- [ ] **Step 4: Mark the design doc done and commit**

Status line → `Status: implemented 2026-12-09`

```bash
git add docs/superpowers/specs/2026-12-09-multi-author-category-translator-design.md
git commit -m "docs(book): mark multi-author design as implemented"
```
