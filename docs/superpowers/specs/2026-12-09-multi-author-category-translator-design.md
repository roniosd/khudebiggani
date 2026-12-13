# Design: multi-author, multi-translator, multi-category books

Date: 2026-12-09
Status: approved 2026-12-09
Area: `models/Product.model.js`, `lib/bookZodSchema.js`, new `lib/productLookup.js`,
`app/api/products/*`, `app/api/serachBySlug/[slug]`, `app/api/options`,
`app/api/homepagesetting`, `app/api/order`, `components/Application/Admin/Product/*`,
`components/Application/Website/Product/*`, `components/Application/Admin/Collection/*`

---

## 1. Intent and the why

একটা বই একজনের বেশি লেখক মিলে লিখতে পারেন, একই বইয়ের একাধিক অনুবাদক থাকতে পারেন,
আর একটা বই একাধিক ক্যাটাগরিতে পড়তে পারে। আজকের model-এ তিনটেই single value:

```js
authorId:   { type: String, required: true },   // একটাই লেখক
categoryId: { type: String, required: true },   // একটাই ক্যাটাগরি
translator: { type: String },                   // টাইপ করা নাম, id নয়
```

ফলে যুগ্ম-লেখকের বই ঠিকভাবে তোলা যায় না: দ্বিতীয় লেখকের নাম কোথাও বসে না, তাঁর
author page-এ বইটা দেখা যায় না, filter-এ তাঁর নামে বইটা আসে না।

এই কাজের পরে তিনটেই array হবে, আর সাইটের সব জায়গায় সব নাম দেখাবে।

## 2. Goals

- `authorIds`, `categoryIds`, `translatorIds` — তিনটে array, add আর edit দুই জায়গায়।
- অনুবাদক আলাদা collection নয়: `authors` collection-এরই id, একই dropdown থেকে বাছা।
- যেখানে নাম দেখানো হয় (SEO title, JSON-LD, admin panel, book card, order view)
  সেখানে **সব নাম comma দিয়ে** এক লাইনে।
- **Single book page**: প্রতিটি লেখকের আলাদা নাম, আলাদা ছবি, আলাদা link — সবগুলো।
- **Author profile page**: আগের মতোই শুধু ওই একজন লেখকের নিজের তথ্য।
- Listing, filter, sort, pagination, homepage section, collection — সব array দিয়ে চলবে।

## 3. Non-goals

- পুরনো `authorId` / `categoryId` / `translator` field এই কাজে **মুছব না**।
  Schema-তে থাকবে, কিন্তু app code আর ওদের পড়বে না বা লিখবে না। ডেটা থেকে
  `$unset` করবেন আপনি নিজে, Compass থেকে, নতুন code live হওয়ার পরে।
- ডেটা migration কোনো route বা script লিখে নয় — আপনি Compass query চালাবেন
  (`2026-12-09-multi-author-category-translator-compass.js`)।
- `RelatedBooks`-এর `/${authorId}` link ধরা হবে না। `serachBySlug` id আর slug
  দুটোই নেয় (`findBySlugOrId`), তাই ওটা কাজ করে।
- Author profile page-এ multi-author দেখানো — ওটা একজনেরই পাতা, বদলাবে না।
- লেখকপ্রতি আলাদা role (কে লেখক, কে সম্পাদক) — `isEditor` আগের মতোই পুরো
  বইয়ের একটা flag থাকবে।
- Search (Bangla fuzzy) আর `addnobobook` import route — আলাদা কাজ, এখানে নয়।
- `lib/zodSchema.js` ছোঁব না। ওটা সবার জন্য একটা বড় শেয়ার করা schema; ওর
  `authorId` / `categoryId` key গুলো reader→author যুক্ত করার route ব্যবহার করে
  (`api/readers/edit`), বইয়ের সাথে সম্পর্ক নেই। বইয়ের validation শুধু
  `lib/bookZodSchema.js`-এ। *(builder-check-এ যাচাই করা।)*

## 4. Anti-goals — এগুলো হলে কাজটা ব্যর্থ

- যে বইয়ের array খালি বা ভেতরে একটা ভুল id আছে, সেটা listing থেকে **হারিয়ে যাওয়া**।
  (আজ `$unwind` এর কারণে ঠিক এটাই হয়; এই কাজে সেটা সারানো হবে।)
- পুরনো বইয়ের author/category নাম site-এ দেখা বন্ধ হয়ে যাওয়া।
- Admin form খুলে save করলে আগের লেখক/ক্যাটাগরি মুছে যাওয়া।
- Cart বা order-এ বইয়ের লেখকের নাম ফাঁকা হয়ে যাওয়া।

## 5. Constraints

- Field গুলো ObjectId নয়, **24-char hex string** হিসেবেই থাকবে (`[String]`),
  কারণ পুরো codebase এভাবেই লেখা আর aggregation-এ `$toObjectId` করা হয়।
- `publisherId` single-ই থাকবে। একটা বইয়ের একজন প্রকাশক।
- Mongo 4.2+ (pipeline update, `$convert`) — Atlas-এ আছে।
- `authorBnName`, `categoryBnName`, `authorSlug`, `authorPhoto` — এই key গুলো
  ১৫+ জায়গায় ব্যবহৃত (cart item, OTP sign-in, SingleProduct card, SEO title)।
  এগুলোর নাম বদলানো যাবে না, তাই API এগুলো আগের মতোই পাঠাবে।

## 6. Approaches considered

| | কীভাবে | Trade-off |
|---|---|---|
| **(ক) Backfill + array-only code** ✅ | Compass-এ array বসিয়ে দেওয়া হবে, তারপর code শুধু array পড়বে | এক ধাপ ম্যানুয়াল কাজ লাগে, কিন্তু code পরিষ্কার আর দ্রুত |
| (খ) Fallback code | DB-তে কিছু লিখব না; ~২০ জায়গায় "array খালি হলে পুরনো field পড়ো" | কোনো ম্যানুয়াল ধাপ নেই, কিন্তু প্রতিটা query-তে `$or`, code দুগুণ, aggregation ধীর, পরে পরিষ্কার করতে আবার কাজ |
| (গ) আলাদা join collection (`book_authors`) | normalized relation table | এই আকারের catalogue-এ অতিরিক্ত; প্রতিটা listing-এ বাড়তি lookup |

**আপনি (ক) বেছেছেন।** (গ) বাদ কারণ এটা Mongo নয়, SQL-এর ধরন, আর এতে প্রতিটা
listing query-তে একটা বাড়তি join যোগ হত। (খ) বাদ কারণ পুরনো string field আপনি
নিজেই `$unset` করে দেবেন — তখন fallback code মৃত ওজন হয়ে বসে থাকত।

## 7. The shape of the API response (সবচেয়ে গুরুত্বপূর্ণ সিদ্ধান্ত)

প্রতিটা product API দুটোই পাঠাবে:

**(১) পূর্ণ array — single book page-এর জন্য** (ছবি, আলাদা link সব এখান থেকে):

```js
authors:     [{ _id, bn_author, en_author, authorSlug, photo, gender }, ...]
translators: [{ _id, bn_author, en_author, authorSlug, photo, gender }, ...]
categories:  [{ _id, nameinBangla, nameinEnglish, slug }, ...]
```

**(২) পুরনো scalar key গুলো, নতুন মানে** (যাতে ১৫+ component অপরিবর্তিত থাকে):

| key | মান |
|---|---|
| `authorBnName`, `authorEnName` | সব নাম, `", "` দিয়ে জোড়া |
| `translatorBnName` | সব অনুবাদকের নাম, `", "` দিয়ে জোড়া |
| `categoryBnName`, `categoryEnName` | সব ক্যাটাগরি, `", "` দিয়ে জোড়া |
| `authorSlug`, `authorPhoto`, `authorGender`, `gender`, `categorySlug` | **প্রথম** item-এর, কারণ একটা card-এর একটাই link/ছবি হয় |

এতে SEO title (`by ${data.authorBnName}`), cart item, book card, order view —
সব কোনো পরিবর্তন ছাড়াই সব নাম comma দিয়ে দেখাবে। আর যেখানে সবগুলো আলাদা করে
দরকার (single book page), সেখানে `authors` array ব্যবহার হবে।

**ক্রম রক্ষা:** `$lookup` ফেরত দেওয়ার ক্রম ধরে রাখে না, তাই lookup-এর পরে
`authorIds` এর উপর `$map` করে প্রতিটা id-র doc বসানো হবে — admin যে ক্রমে
লেখক বেছেছেন, নামও ঠিক সেই ক্রমে দেখাবে। (ঠিক যে pattern এখন
`relatedBooks`-এ আছে, `products/show/[id_slug]/route.js:100-125`।)

## 8. Model change — `models/Product.model.js`

```js
authorIds:     { type: [String], default: [] },
categoryIds:   { type: [String], default: [] },
translatorIds: { type: [String], default: [] },

// পুরনো তিনটে থাকছে, কিন্তু required নয়; app আর পড়বে না
authorId:   { type: String, maxlength: 200 },   // required সরানো হবে
categoryId: { type: String, maxlength: 200 },   // required সরানো হবে
translator: { type: String, maxlength: 200 },
```

`required: true` সরানো **বাধ্যতামূলক** — না সরালে নতুন বই save করার সময়
mongoose ValidationError দেবে, কারণ form আর `authorId` পাঠাবে না।
"কমপক্ষে একজন লেখক / একটা ক্যাটাগরি" — এই নিয়ম zod-এ থাকবে (নিচে), যেখানে
বাকি সব validation আছে।

Index: `authorIds`, `categoryIds`, `translatorIds` — তিনটেতে multikey index
(Compass query-র STEP 5)।

## 9. Validation — `lib/bookZodSchema.js`

```js
authorIds:     z.array(z.string()).min(1, "Author is required"),
categoryIds:   z.array(z.string()).min(1, "Category is required"),
translatorIds: z.array(z.string()).default([]),
```

পুরনো `authorId` / `categoryId` / `translator` key গুলো schema-তে optional
হিসেবে থেকে যাবে, কিন্তু add/edit আর form-এর `.pick()` থেকে বাদ যাবে।

এই ফাইলে এখন `relatedBooks` **দুবার** declare করা আছে (line 59 আর 67) — দ্বিতীয়টা
প্রথমটাকে চুপচাপ overwrite করে। প্রথমটা (`z.string().optional()`) মুছে দেব।
*(আমার সিদ্ধান্ত: একই লাইনের কাছের bug, আলাদা কাজ হিসেবে রাখার মানে নেই।)*

## 10. File-by-file plan

### নতুন: `lib/productLookup.js`
তিনটে API একই কাজ করে, তাই reusable stage/helper এক জায়গায়:
- `toObjectIdArray(field)` — `$map` + `$convert` (`onError: null`), তারপর null বাদ।
  `$toObjectId` ব্যবহার করব **না**: "not-provided" জাতীয় মান পেলে ওটা পুরো
  aggregation ফেলে দেয়।
- `joinNames(field)` — `$reduce` দিয়ে `", "` জোড়া।
- `pickInOrder(idsField, docsField)` — admin-এর বাছা ক্রমে doc সাজানো।
- `productRelationStages()` — `$addFields` + তিনটে `$lookup` + ক্রম রক্ষা।
- `productRelationProjection()` — উপরের ৭ নম্বরের দুই সেট key।

### `app/api/products/route.js` (listing, filter, sort, pagination)
- `matchFilter.categoryId = categoryId` → `matchFilter.categoryIds = categoryId`
  (Mongo scalar-কে array-র element-এর সাথে মেলায়), একইভাবে `authorIds`।
  **Query param-এর নাম (`?authorId=`, `?categoryId=`) বদলাবে না** — ৫টা caller
  page অপরিবর্তিত থাকবে।
- slug filter: `matchFilter.categoryIds = { $in: [...ids] }`, `authorIds` একইভাবে।
- `morebooksByCategory` pipeline: `categoryIds: { $in: JSON.parse(...) }`।
- `$addFields: { $toObjectId }` + `$lookup` + `$unwind` → `productRelationStages()`।
  **`$unwind: "$author"` / `"$category"` উঠে যাবে** — এতে আজকের একটা bug সারে:
  যে বইয়ের authorId ভুল, সেটা এখন listing থেকেই বাদ পড়ে যায়।
- `$project`-এ ৭ নম্বরের দুই সেট key।

### `app/api/products/filters/route.js` (filter sidebar-এর option)
- `distinct("categoryId")` → `distinct("categoryIds")`, `distinct("authorId")` →
  `distinct("authorIds")`। `distinct` array field-এ element গুলো flatten করে দেয়,
  তাই যুগ্ম-লেখকের বইয়ে দুজনেই filter list-এ আসবেন।
- `matchFilter`-এ একই array rename।

### `app/api/products/show/[id_slug]/route.js`
- একই `productRelationStages()` / projection, `$unwind` বাদ।
- `authorIds`, `categoryIds`, `translatorIds` + `authors`, `categories`,
  `translators` — সব project হবে।

### `app/api/serachBySlug/[slug]/route.js` (single book page আসলে এটাই খাওয়ায়)
- তিনটে `findById` → `AuthorModel.find({ _id: { $in: book.authorIds } })`,
  অনুবাদকের জন্য আরেকটা `$in` (একই collection), `CategoryModel.find({ $in })`।
- ফলাফল `authorIds`-এর ক্রমে সাজিয়ে `authors` / `translators` / `categories`
  array, আর জোড়া-নাম scalar গুলো তৈরি।
- related-book fallback: `$or: [{ authorId }, { categoryId }, { publisherId }]` →
  `$or: [{ authorIds: { $in: book.authorIds } }, { categoryIds: { $in: book.categoryIds } }, { publisherId }]`।
- label/score logic (`"লেখকের আরও বই"` / `"এই ক্যাটাগরির আরও বই"`) এখন সমতা
  (`===`) দেখে; array-তে **intersection** দেখবে (একজন লেখক মিললেই যথেষ্ট)।
- related product গুলোর `authorBnName` — এখন একজনের, হবে সব নামের জোড়া।

### `app/api/options/route.js` (admin dropdown + related-book picker)
- `orConditions`: `{ categoryIds: categoryId }`, `{ authorIds: authorId }`।
- product select-এ `authorIds`, `categoryIds`, `translatorIds`।
- ProductForm এখন একটা id পাঠায়, array হলে একাধিক পাঠাতে হবে — comma দিয়ে
  (`?authorId=a,b`), route `split(",")` করে `$in` করবে। একটা id এলেও কাজ করবে।

### `app/api/homepagesetting/route.js`
- `categoryId: item.sectionid` → `categoryIds: item.sectionid`,
  `authorId: item.sectionid` → `authorIds: item.sectionid`।
- `attachAuthorName`: `authorMap[product.authorId]` → `product.authorIds` এর
  সব নাম map করে `", "` জোড়া।

### `app/api/order/route.js`
- product lookup-এর ভেতরের `authorObjectId` (`$regexMatch` + `$toObjectId`) →
  array version; `authorName: "$authorDetails.bn_author"` → সব নামের জোড়া।
  পুরনো field unset হলে order view-তে লেখকের নাম ফাঁকা হয়ে যেত — তাই এটা দরকার।
- `components/.../Order/OrderForm.jsx:69` আর `OrderForm2.jsx:151`:
  `author: book?.authorId` → `author: book?.authorBnName` (Order model-এ
  `author: String`, আর এটা দেখানোর জন্যই — id রাখার মানে ছিল না)।

### `app/api/products/add/route.js` + `edit/[id]/route.js`
- `.pick()` থেকে `authorId`, `categoryId`, `translator` বাদ; `authorIds`,
  `categoryIds`, `translatorIds` যোগ।
- বাকি সব আগের মতো (activity log, related books validation অপরিবর্তিত)।

### `components/Application/Admin/Product/BasicInfo.jsx`
- Book Category: `name="categoryIds"`, `<Select isMulti />`।
- Author: `name="authorIds"`, `<Select isMulti />`।
- অনুবাদক: text input → `name="translatorIds"`, author list থেকেই
  `<Select isMulti />` (আপনার বলা অনুযায়ী author আর translator একই list)।
- তিনটেই একই `authorsOptions` / `categoryOptions` query ব্যবহার করবে, নতুন
  request যোগ হবে না। `SearchSelect`-এ `isMulti` আগে থেকেই আছে, badge + cross
  সহ — নতুন component লাগবে না।

### `components/Application/Admin/Product/ProductForm.jsx`
- `formSchema.pick()`-এ নতুন তিনটে নাম।
- `defaultValues`: `Object.fromEntries(... "")` সব key-কে `""` দেয় — তিনটে array
  key-কে `[]` দিয়ে override করতে হবে, নাহলে `isMulti` select ভাঙবে।
- `form.reset(book)` — `show-pro` raw doc ফেরত দেয়, তাই array এমনিতেই বসবে;
  তবু `authorIds: book.authorIds || []` ধরনের guard দেব।
- `/api/options` এ পাঠানো `categoryId`/`authorId` → array কে `.join(",")`।
- Success-এ reset: তিনটে array `[]`।

### `components/Application/Admin/Product/AdditonalInfo.jsx`
- `isAuthorMatch: String(book.authorId) === String(authorId)` → দুই array-র
  intersection আছে কি না (`book.authorIds?.some((id) => authorIds?.includes(id))`),
  `isCategoryMatch` একইভাবে। (এটা related-book suggestion sort করে।)

### `components/Application/Admin/Collection/CollectionForm.jsx`
- `product.categoryId === watch.category` → `product.categoryIds?.includes(...)`,
  `product.authorId === watch.author` → `product.authorIds?.includes(...)`।
  (Collection-এর নিজের `books` array অপরিবর্তিত।)

### Single book page — সব নাম, সব ছবি
- `BookAuthorCategory.jsx`: এখন একটা ছবি + একটা নাম। হবে — `authors.map()`
  করে প্রতিজনের ছবি (না থাকলে gender অনুযায়ী default) + নিজের `authorSlug`-এ
  link; একইভাবে `categories.map()` আলাদা link; `translators.map()` আলাদা link
  (আগে plain text ছিল, এখন clickable)। label `isEditor` অনুযায়ী আগের মতোই।
- `BookDetailsCard.jsx`: `authors`, `categories`, `translators` array নিচে pass।
- `BookDetailsBox.jsx`: "লেখক পরিচিতি" tab-এ এখন একটা `AuthorCard`; হবে
  প্রতিজনের জন্য একটা — `authors.map()`। `AuthorCard` নিজে বদলাবে না।
  info row-এ `translator` → `translatorBnName`।
- `BookDetailsBoxV2.jsx`: একই দুটো বদল (এটা variant, একই সারি দেখায়)।
- `BookSinglePage.jsx`: JSON-LD `author` → `authors.map()` থেকে `Person` array
  (schema.org একাধিক author সমর্থন করে); `ReviewsSections`-এ `authorId` →
  `authorIds`।
- `ReviewsSections.jsx` / `ReviewForm`: `authorId` prop টা শুধু পাস হয়ে যায়,
  array নাম বসালেই চলবে — review-র নিজের logic ছুঁইনি।
- `RelatedBooks.jsx` — ভেতরের code বদলাবে না, কিন্তু ওর `authorId` prop আসে
  `BookSinglePage` থেকে, আর সেই field টা তো আর থাকছে না। তাই
  `<RelatedBooks authorId={authorIds?.[0]} />` পাঠাব — না হলে "আরও দেখুন"
  link `/undefined` হয়ে যাবে। id-ই পাঠাচ্ছি, কারণ আপনি বলেছেন ওখানে
  id আর slug একই কাজ করে।
  *(builder-check-এ ধরা পড়েছে।)*

### SEO / sitemap / homepage / collection
- `app/(website)/[slug]/page.jsx` — `data?.authorBnName` এখন জোড়া-নাম, তাই
  title, description, OG, twitter — কোনো code বদল **লাগবে না**। যাচাই করে দেখব।
- `getInitialProducts()` এর `authorId=${data._id}` / `categoryId=${data._id}` —
  param-এর নাম রাখছি, তাই অপরিবর্তিত।
- `AuthorPage.jsx` / `CategoryPage.jsx` — একই param, অপরিবর্তিত। এখন array match
  হওয়ায় যুগ্ম-লেখকের বই **দুজনের** পাতাতেই দেখাবে, যেটাই আসল উদ্দেশ্য।
- `app/books/sitemap.js` শুধু `bookSlug` + `updatedAt` ব্যবহার করে, আর
  `app/sitemap/[name]/route.js` author/category নিজের collection থেকে নেয় —
  **sitemap-এ কোনো বদল দরকার নেই**। আপনার লিস্টে ছিল, তাই যাচাই করে জানালাম।
- Collection: website-এর collection page `collection.books` দিয়ে চলে, তাই
  শুধু admin form-এর filter-টা বদলাবে (উপরে)।

## 11. Verification (claim করার আগে যা চালাব)

1. `npx next build` — সব route compile + lint পরিষ্কার।
2. `npx eslint` পরিবর্তিত ফাইলে।
3. Dev server-এ হাতে পরীক্ষা, এই ক্রমে:
   - Admin → নতুন বই, ২ জন লেখক + ২ অনুবাদক + ২ ক্যাটাগরি → save → edit-এ
     ফিরে ছয়টাই ঠিক আছে কি না।
   - ওই বইয়ের single page: দুটো নাম, দুটো ছবি, আলাদা link, "লেখক পরিচিতি"-তে
     দুটো card, SEO title-এ `by নাম১, নাম২`।
   - দুই লেখকের **দুটো** author page-এ বইটা আছে কি না; দুই ক্যাটাগরি page-এও।
   - Filter sidebar-এ দুজন লেখকই আছেন কি না; filter করলে বইটা আসে কি না।
   - পুরনো (এক লেখকের) বই: card, single page, cart, order — আগের মতোই।
   - Homepage-এর category/author section-এ বই আসছে কি না।
4. আপনার Compass STEP 4 check query গুলো — শূন্য হওয়া উচিত।

## 12. What is left to the builder

- Reusable helper-গুলোর ভেতরের লেখা (`lib/productLookup.js` এর exact signature)।
- Single book page-এ একাধিক লেখক কীভাবে সাজানো হবে — spacing, badge, wrap।
  এখনকার design ভাষাতেই থাকবে, নতুন style আসবে না।
- `", "` জোড়ার কাজটা aggregation-এ `$reduce` দিয়ে, না কি frontend-এ `.join()`
  দিয়ে — যেটা ওই জায়গায় কম code লাগে। প্রতিটা API-র বাইরের আকার একই থাকবে।
