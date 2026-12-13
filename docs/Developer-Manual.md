# Bookmark Developer Manual

> Technical reference for the Bookmark online bookstore, reader community, and administration platform.
>
> Last reviewed against the repository: June 18, 2026

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Technology Stack](#2-technology-stack)
3. [System Architecture](#3-system-architecture)
4. [Installation Instructions](#4-installation-instructions)
5. [Environment Variables](#5-environment-variables)
6. [Database Structure](#6-database-structure)
7. [API Endpoints](#7-api-endpoints)
8. [Authentication and Authorization Flow](#8-authentication-and-authorization-flow)
9. [Folder Structure](#9-folder-structure)
10. [Key Business Logic](#10-key-business-logic)
11. [Deployment Process](#11-deployment-process)
12. [Common Troubleshooting](#12-common-troubleshooting)
13. [Development Workflow](#13-development-workflow)
14. [Dependencies and Packages](#14-dependencies-and-packages)
15. [Known Technical Risks](#15-known-technical-risks)

## 1. Project Overview

Bookmark is a full-stack Bengali-oriented bookstore and reader-community application. A single Next.js application provides:

- A public storefront for books, authors, publishers, categories, collections, pages, blogs, reviews, search, cart, checkout, and bKash payment.
- A reader portal for profiles, addresses, orders, reviews, blog posts, settings, verification, and wishlists.
- An administration panel for catalog management, publishers, authors, categories, collections, content, menus, homepage sections, orders, readers, administrators, roles, media, SMS configuration, and site settings.
- Server-side API route handlers backed by MongoDB.
- Filesystem-based uploads and optional Cloudinary integration.
- Email, SMS, OTP, and bKash integrations.

The codebase uses the Next.js App Router. Frontend pages, server route handlers, database models, and integration code live in the same repository and are deployed as one application.

### Primary user types

| User type       | Main area         | Authentication cookie |
| --------------- | ----------------- | --------------------- |
| Visitor         | Public storefront | None                  |
| Reader/customer | `/reader/*`       | `access_token`        |
| Administrator   | `/admin/*`        | `book_admin_token`    |

### Main domains

- Catalog: products/books, authors, publishers, categories, collections, tags.
- Commerce: cart, shipping, checkout, orders, payments, bKash refunds.
- Community: readers, blogs/stories, reviews, comments, reactions, activity logs.
- Content management: pages, menus, sliders, advertisements, homepage sections.
- Operations: administrators, roles, permissions, media, SMS gateway, site settings.

## 2. Technology Stack

### Runtime and framework

| Technology        | Version    | Purpose                                                            |
| ----------------- | ---------- | ------------------------------------------------------------------ |
| Next.js           | 16.0.1     | App Router, pages, layouts, API route handlers, image optimization |
| React / React DOM | 19.2.0     | User interface                                                     |
| Node.js           | Not pinned | Server runtime and build environment                               |
| JavaScript / JSX  | —          | Application language                                               |
| Tailwind CSS      | 4.x        | Styling                                                            |

No Node.js version is declared in `package.json`. Use a currently supported Node.js release compatible with Next.js 16; Node.js 20.9+ is the practical minimum, and a current Node.js 20 or 22 LTS release is recommended.

### Data and state

| Technology           | Purpose                                                |
| -------------------- | ------------------------------------------------------ |
| MongoDB              | Primary database                                       |
| Mongoose 8           | Schemas, validation, queries, aggregation, indexes     |
| Redux Toolkit        | Authentication, cart, and wishlist client state        |
| Redux Persist        | Persists Redux state to browser local storage          |
| TanStack React Query | Remote-data fetching, caching, mutations, invalidation |

### Forms, validation, and UI

- React Hook Form with Zod resolvers.
- Zod schemas for reader, product, publisher, admin, and content validation.
- Radix UI primitives and local shadcn-style components under `components/ui`.
- Lucide and React Icons.
- Jodit React for rich-text editing.
- React Data Table Component for administration tables.
- React Toastify and React Hot Toast for notifications.
- Framer Motion and React Slick for animation and carousels.

### Server integrations

- `jose` for HS256 JWT signing and verification.
- `bcrypt` for password hashing.
- `nodemailer` for SMTP email.
- `axios` and native `fetch` for HTTP integrations.
- bKash tokenized checkout.
- BulkSMSBD-compatible SMS gateway.
- Local filesystem uploads plus Cloudinary signing/widgets.
- `@react-pdf/renderer` for invoice PDF rendering.

## 3. System Architecture

### High-level request flow

```text
Browser
  |
  +-- Public pages, reader portal, admin panel
  |       |
  |       +-- React components
  |       +-- Redux Persist (auth/cart/wishlist)
  |       +-- TanStack Query / Axios
  |
  +-- Next.js proxy cookie checks
          |
          +-- Next.js App Router pages/layouts
          +-- /api/* route handlers
                    |
                    +-- Zod validation
                    +-- Mongoose models
                    +-- MongoDB: bookmark_db
                    +-- Filesystem / Cloudinary
                    +-- SMTP / SMS / bKash
```

### Application layers

1. **Routing and rendering**
   - `app/(website)` contains public storefront routes.
   - `app/(website)/(reader)` contains authenticated reader routes.
   - `app/(admin)` contains administration routes.
   - `app/api` contains server route handlers.

2. **Presentation**
   - `components/Application/Website` implements storefront features.
   - `components/Application/Reader` implements reader-account features.
   - `components/Application/Admin` implements administration features.
   - `components/ui` contains reusable UI primitives.

3. **Client state and server cache**
   - Redux stores auth, cart, and wishlist state and persists it in local storage.
   - React Query handles API reads and mutations.

4. **Domain and integration services**
   - `lib` contains database connection, validation, uploads, email, SMS, bKash, permissions, formatting, and helper functions.
   - `models` contains Mongoose models.

5. **Persistence**
   - MongoDB database name is explicitly set to `bookmark_db`.
   - Uploaded files are expected under public upload directories or a sibling `public_html` directory in the current production-oriented upload handler.

### Rendering model

The project mixes:

- Server components/pages for initial data loading and metadata.
- Client components for interactive forms, tables, account areas, Redux, React Query, and browser storage.
- Route handlers for database and third-party operations.

### Global providers

`components/Application/GlobalProvider.jsx` installs:

- TanStack `QueryClientProvider`
- Redux `Provider`
- Redux `PersistGate`
- React Query Devtools
- React Toastify container

The admin layout adds the sidebar/top bar and performs client-side permission matching. The website layout adds the header, footer, and a reader-token consistency check.

## 4. Installation Instructions

### Prerequisites

- Node.js 20.9+; Node.js 20 or 22 LTS recommended.
- npm, using the committed `package-lock.json`.
- MongoDB, either local or MongoDB Atlas.
- SMTP credentials if email features are used.
- SMS gateway configuration if OTP/order SMS features are used.
- bKash sandbox or production credentials if bKash checkout is used.

### Local setup

```bash
git clone <repository-url>
cd bookmark
npm ci
```

Create `.env.local` in the project root using the variables in the next section.

Start the development server:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

### Validation commands

```bash
npm run lint
npm run build
npm start
```

`npm start` requires a successful production build.

### Initial data requirements

There is no migration or seed script in the repository. A usable installation normally requires manually created or imported data for:

- At least one administrator in the `users` collection.
- Roles and permissions for non-super-admin users.
- Site settings.
- SMS gateway settings when OTP/SMS is enabled.
- Catalog records such as publishers, authors, categories, and products.
- Homepage settings, menus, sliders, and default images as needed.

The code contains a hard-coded privileged role ID in `AdminProvider.jsx`. A database restored into a different environment may not contain that same role ID; see [Known Technical Risks](#15-known-technical-risks).

## 5. Environment Variables

Never commit `.env.local`. The repository's `.gitignore` excludes `.env*`.

### Required core variables

| Variable                     | Scope         | Description                                                                      | Example                     |
| ---------------------------- | ------------- | -------------------------------------------------------------------------------- | --------------------------- |
| `MONGO_URI`                  | Server        | MongoDB connection URI. The code selects database `bookmark_db`.                 | `mongodb://127.0.0.1:27017` |
| `SECRET_KEY`                 | Server        | Secret used to sign and verify reader/admin HS256 JWTs. Use a long random value. | `openssl-random-secret`     |
| `NEXT_PUBLIC_BASE_URL`       | Client/server | Absolute application origin used by server fetches and some browser requests.    | `http://localhost:3000`     |
| `NEXT_PUBLIC_IMAGE_BASE_URL` | Client/server | Origin from which uploaded/public images are served.                             | `http://localhost:3000`     |
| `NODE_ENV`                   | Runtime       | Usually assigned by Next.js. Controls secure cookies and error logging.          | `development`               |

### Email

| Variable     | Scope  | Description                  |
| ------------ | ------ | ---------------------------- |
| `EMAIL_HOST` | Server | SMTP hostname                |
| `EMAIL_PORT` | Server | SMTP port                    |
| `EMAIL_USER` | Server | SMTP user and message sender |
| `EMAIL_PASS` | Server | SMTP password/app password   |

The mail transport currently sets `secure: true`; use an SMTP port/provider compatible with implicit TLS, commonly port 465.

### bKash

| Variable             | Scope  | Description                                                   |
| -------------------- | ------ | ------------------------------------------------------------- |
| `BKASH_BASE_URL`     | Server | bKash tokenized checkout API base URL                         |
| `BKASH_USERNAME`     | Server | bKash API username                                            |
| `BKASH_PASSWORD`     | Server | bKash API password                                            |
| `BKASH_APP_KEY`      | Server | bKash application key                                         |
| `BKASH_APP_SECRET`   | Server | bKash application secret                                      |
| `BKASH_CALLBACK_URL` | Server | Public callback route, normally `<origin>/api/bkash/callback` |

Use sandbox credentials and URLs outside production. The callback URL must be reachable by bKash.

### Cloudinary

These variables are referenced by the source but are not present in the inspected `.env.local`:

| Variable                            | Scope         | Description                                      |
| ----------------------------------- | ------------- | ------------------------------------------------ |
| `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` | Client/server | Cloudinary cloud name                            |
| `NEXT_PUBLIC_CLOUDINARY_API_KEY`    | Client/server | Cloudinary API key                               |
| `NEXT_PUBLIC_CLOUDINARY_PRESET`     | Client        | Upload preset used by the admin upload component |
| `CLOUDINARY_SECRET_KEY`             | Server only   | Cloudinary API secret used for signatures        |

Do not expose `CLOUDINARY_SECRET_KEY` through a `NEXT_PUBLIC_` variable.

### Suggested `.env.local` template

```dotenv
MONGO_URI=mongodb://127.0.0.1:27017
SECRET_KEY=replace-with-a-long-random-secret

NEXT_PUBLIC_BASE_URL=http://localhost:3000
NEXT_PUBLIC_IMAGE_BASE_URL=http://localhost:3000

EMAIL_HOST=
EMAIL_PORT=465
EMAIL_USER=
EMAIL_PASS=

BKASH_BASE_URL=
BKASH_USERNAME=
BKASH_PASSWORD=
BKASH_APP_KEY=
BKASH_APP_SECRET=
BKASH_CALLBACK_URL=http://localhost:3000/api/bkash/callback

NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=
NEXT_PUBLIC_CLOUDINARY_API_KEY=
NEXT_PUBLIC_CLOUDINARY_PRESET=
CLOUDINARY_SECRET_KEY=
```

SMS credentials are not loaded from environment variables. They are stored in the `smsgateways` MongoDB collection and returned by `/api/smsgateway`.

## 6. Database Structure

### Connection behavior

`lib/DatabaseConnection.jsx`:

- Reads `MONGO_URI`.
- Connects through Mongoose.
- Forces database name `bookmark_db`.
- Disables Mongoose command buffering.
- Caches the connection globally to avoid reconnecting during development hot reloads and repeated server requests.

### Relationship conventions

The data model uses a mixture of:

- Real `ObjectId` fields, for example `Order.readerId` and `User.role`.
- String fields containing MongoDB IDs, for example `Product.authorId`, `Product.publisherId`, and `Product.categoryId`.
- Embedded snapshots, for example order products and addresses.

Several APIs convert ID strings to `ObjectId` inside aggregation pipelines. Invalid or missing referenced IDs can therefore break queries or cause records to disappear after `$unwind`.

### Collections and schemas

| Model / collection                     | Important fields and purpose                                                                                                                      |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Actions` / `actions`                  | Permission/action definitions: `userdefinedname`, `actionname`, `status`. Source filename is misspelled `Actioin.model.js`.                       |
| `ActivitiesLog` / `activitieslogs`     | Reader activity events with `readerId` and enumerated `acivityType`. Both “activity” field/class spellings contain legacy typos.                  |
| `Ads` / `ads`                          | Advertisements: title, link, image, description, numeric status.                                                                                  |
| `Author` / `authors`                   | Bengali/English names, unique `authorSlug`, biography, photo, contact details, gender, optional linked reader.                                    |
| `Blog` / `blogs`                       | Reader/admin stories: `uid`, unique slug, title, category, tags, reactions, embedded comments, image, rich content, status, related posts, views. |
| `BlogCategory` / `blogcategories`      | Blog category title and unique slug.                                                                                                              |
| `Blogtag` / `blogtags`                 | Blog tags with type and usage count.                                                                                                              |
| `BookReview` / `bookreviews`           | Reader review, rating, moderation status, and denormalized book metadata.                                                                         |
| `Cart` / `carts`                       | Reader cart rows with product snapshot, quantity, price, and `confirm` checkout-selection flag.                                                   |
| `Category` / `categories`              | Names, unique slug, type, hierarchy, image/template, ordering, icon/front-page flags, status.                                                     |
| `Collection` / `collections`           | Named book collection with unique slug, image, array of book ObjectIds, and status.                                                               |
| `Comment` / `comments`                 | Reader comments linked to blog/review/reply entities, with moderation status.                                                                     |
| `ContactAddress` / `contactaddresses`  | Reader delivery addresses, district/city/postcode, and default-address flag.                                                                      |
| `DefaultImages` / `defaultimages`      | Default image filenames for author, publisher, book, category, reader, and library entities.                                                      |
| `Homepagesetting` / `homepagesettings` | Hero/minislider references and ordered homepage section definitions.                                                                              |
| `Library` / `libraries`                | Library directory details, facilities, geolocation, images, and status.                                                                           |
| `Media` / `media`                      | Uploaded media metadata: entity, filename, MIME type, purpose, dimensions, size.                                                                  |
| `Menu` / `menus`                       | Menu item, type, route, placement, parent, active state, and position.                                                                            |
| `Order` / `orders`                     | Numeric order ID, reader, embedded product/address snapshots, totals, bKash identifiers, payment and delivery statuses.                           |
| `OTP` / `otps`                         | Phone/email OTP with `expiresAt`; TTL index automatically deletes expired records.                                                                |
| `Pages` / `pages`                      | CMS page with title, unique URL slug, image, description, excerpt, template, and status.                                                          |
| `Payment` / `payments`                 | Generic payment-provider transaction fields. Current bKash flow primarily updates `orders` directly.                                              |
| `Product` / `products`                 | Book metadata, string references to author/publisher/category, pricing, stock, media, sale mode, related books, tags, and status.                 |
| `Publisher` / `publishers`             | Publication names, unique slug, contact/profile data, discounts, front-page flag, status, and legacy login fields.                                |
| `Reaction` / `reactions`               | Reader reaction to a blog, with `like`, `heart`, or `wow`.                                                                                        |
| `Reader` / `readers`                   | Customer identity, hashed password, profile/contact data, verification, author claim, status, and preferences.                                    |
| `ReaderMedia` / `readermedias`         | Reader-owned media metadata.                                                                                                                      |
| `Role` / `roles`                       | Role name, array of permitted admin route strings, and status.                                                                                    |
| `SiteSetting` / `sitesettings`         | Branding, contact/social links, footer configuration, and Dhaka/outside-Dhaka delivery charges.                                                   |
| `Slider` / `sliders`                   | Slider content, button, image, category, alt text, and numeric status.                                                                            |
| `SmsGateway` / `smsgateways`           | SMS API credentials and sender ID.                                                                                                                |
| `Subscription` / `subscriptions`       | Subscriber email and active status.                                                                                                               |
| `SystemToken` / `systemToken`          | Cached external tokens such as bKash, with TTL expiry.                                                                                            |
| `Tag` / `tags`                         | Product/content tags with type and count.                                                                                                         |
| `User` / `users`                       | Administrator identity, hashed password, profile, admin flag, and referenced role.                                                                |

### Important enums and status values

- `Order.transectionstatus`: `Pending`, `Complete`, `Failed`, `Refunded`.
- `Order.deliverystatus`: `Pending`, `ReadyToShip`, `Shipped`, `Delivered`, `Cancel`.
- `Comment.entity_type`: `blog`, `review`, `reply`.
- `Comment.status`: `published`, `unpublished`, `reported`, `ban`.
- `Reaction.reaction_type`: `like`, `heart`, `wow`.
- Many catalog/content models use numeric status, commonly `0` for unpublished/inactive and `1` for published/active. Slider callers also use `status=0` for the homepage, so verify each model's UI convention before bulk updates.

### Indexes and automatic behavior

- Reader and admin passwords are hashed with bcrypt cost factor 10 in pre-save hooks.
- OTP documents expire through a MongoDB TTL index.
- Cached bKash tokens expire through a MongoDB TTL index.
- Many slugs/emails/usernames/order IDs are unique.

There are no migrations, schema-version records, or seed scripts. Schema changes are applied by application code and MongoDB indexes.

## 7. API Endpoints

All endpoints are Next.js route handlers under `/api`. Unless stated otherwise, payloads are JSON and responses are JSON.

### Response conventions

Many mutation endpoints use:

```json
{
  "success": true,
  "statusCode": 200,
  "message": "Success",
  "data": {}
}
```

List endpoints frequently return:

```json
{
  "data": [],
  "total": 0,
  "page": 1,
  "limit": 10,
  "totalPages": 0
}
```

These conventions are not universal. Some endpoints return raw documents, arrays, provider responses, or redirects.

### Authentication

| Method | Endpoint                 | Purpose                                                                   |
| ------ | ------------------------ | ------------------------------------------------------------------------- |
| `POST` | `/api/auth/register`     | Create reader, send phone OTP, issue `access_token`.                      |
| `POST` | `/api/auth/login`        | Reader email/password login; returns persisted cart rows.                 |
| `POST` | `/api/auth/otp`          | Reader phone/OTP login; consumes the OTP.                                 |
| `POST` | `/api/auth/resend-otp`   | Generate and resend OTP.                                                  |
| `POST` | `/api/auth/send-otp`     | Send OTP for verification/security flows.                                 |
| `POST` | `/api/auth/logout`       | Clear reader authentication cookie.                                       |
| `GET`  | `/api/auth/check`        | Verify reader JWT and return authentication status.                       |
| `POST` | `/api/auth/admin-login`  | Admin username/email and password login; issue `book_admin_token`.        |
| `POST` | `/api/auth/admin-logout` | Clear admin authentication cookie.                                        |
| `POST` | `/api/auth/reset-pass`   | Start password reset flow.                                                |
| `PUT`  | `/api/auth/update-pass`  | Update password.                                                          |
| `POST` | `/api/auth/varify-email` | Email verification. The route name intentionally retains the source typo. |

### Catalog CRUD

The following resources follow a common route pattern:

| Resource          | List                       | Show by ID/slug                          | Add                             | Edit                                | Delete                               |
| ----------------- | -------------------------- | ---------------------------------------- | ------------------------------- | ----------------------------------- | ------------------------------------ |
| Authors           | `GET /api/author`          | `GET /api/author/show/:id_slug`          | `POST /api/author/add`          | `PUT /api/author/edit/:id`          | `DELETE /api/author/delete`          |
| Publishers        | `GET /api/publisher`       | `GET /api/publisher/show/:id_slug`       | `POST /api/publisher/add`       | `PUT /api/publisher/edit/:id`       | `DELETE /api/publisher/delete`       |
| Categories        | `GET /api/category`        | `GET /api/category/show/:id_slug`        | `POST /api/category/add`        | `PUT /api/category/edit/:id`        | `DELETE /api/category/delete`        |
| Collections       | `GET /api/collection`      | `GET /api/collection/show/:id_slug`      | `POST /api/collection/add`      | `PUT /api/collection/edit/:id`      | `DELETE /api/collection/delete`      |
| Products          | `GET /api/products`        | `GET /api/products/show/:id_slug`        | `POST /api/products/add`        | `PUT /api/products/edit/:id`        | `DELETE /api/products/delete`        |
| Blogs             | `GET /api/blog`            | `GET /api/blog/show/:id_slug`            | `POST /api/blog/add`            | `PUT /api/blog/edit/:id`            | `DELETE /api/blog/delete`            |
| Pages             | `GET /api/page`            | `GET /api/page/show/:id_slug`            | `POST /api/page/add`            | `PUT /api/page/edit/:id`            | `DELETE /api/page/delete`            |
| Sliders           | `GET /api/slider`          | `GET /api/slider/show/:id_slug`          | `POST /api/slider/add`          | `PUT /api/slider/edit/:id`          | `DELETE /api/slider/delete`          |
| Roles             | `GET /api/role`            | `GET /api/role/show/:id_slug`            | `POST /api/role/add`            | `PUT /api/role/edit/:id`            | `DELETE /api/role/delete`            |
| Administrators    | `GET /api/administrator`   | `GET /api/administrator/show/:id_slug`   | `POST /api/administrator/add`   | `PUT /api/administrator/edit/:id`   | `DELETE /api/administrator/delete`   |
| SMS gateways      | `GET /api/smsgateway`      | `GET /api/smsgateway/show/:id_slug`      | `POST /api/smsgateway/add`      | `PUT /api/smsgateway/edit/:id`      | `DELETE /api/smsgateway/delete`      |
| Homepage sections | `GET /api/homepagesetting` | `GET /api/homepagesetting/show/:id_slug` | `POST /api/homepagesetting/add` | `PUT /api/homepagesetting/edit/:id` | `DELETE /api/homepagesetting/delete` |

Delete endpoints generally expect an `ids` array in the request body. Show endpoints accept either an ID or slug according to their resource implementation.

Additional catalog endpoints:

| Method | Endpoint                          | Purpose                                                                                                        |
| ------ | --------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `GET`  | `/api/publisher/all`              | Return all publishers without normal pagination.                                                               |
| `GET`  | `/api/products/show-pro/:id_slug` | Alternate product detail lookup.                                                                               |
| `GET`  | `/api/tag`                        | Paginated product/content tags.                                                                                |
| `GET`  | `/api/blogtag`                    | Paginated blog tags.                                                                                           |
| `GET`  | `/api/blogcategory`               | Blog categories.                                                                                               |
| `GET`  | `/api/library`                    | Paginated/filterable library directory.                                                                        |
| `GET`  | `/api/library/show/:id_slug`      | Library detail.                                                                                                |
| `GET`  | `/api/defaultimages`              | Default image configuration.                                                                                   |
| `GET`  | `/api/ads`                        | Advertisements, optionally requiring images.                                                                   |
| `GET`  | `/api/options`                    | Lightweight option lists selected by the `model` query parameter.                                              |
| `GET`  | `/api/serachBySlug/:slug`         | Resolve a shared slug as publisher, author, category, page, or search. Route spelling is retained from source. |

### Important list query parameters

| Endpoint          | Supported query parameters                                                                                                                                                        |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/api/products`   | `page`, `limit`, `sort`, `q`, `status`, `new`, `categoryId`, `authorId`, `publisherId`, `category` (JSON ID array), `min-price`, `max-price`, `categories`, `publishers`, `years` |
| `/api/publisher`  | `page`, `limit`, `q`, `status`, `sort`, `bm_discount`, `publisherSlug`                                                                                                            |
| `/api/author`     | `page`, `limit`, `slug`, `duplicate`, `withphoto`, `status`, `q`                                                                                                                  |
| `/api/category`   | `page`, `limit`, `frontPage`, `icon`, `categorySlug`, `type`, `sort`, `duplicate`, `status`, `q`                                                                                  |
| `/api/blog`       | `page`, `limit`, `q`, `status`, `new`, `uid`                                                                                                                                      |
| `/api/bookreview` | `page`, `limit`, `bookId`, `uid`, `status`                                                                                                                                        |
| `/api/order`      | `page`, `limit`, `q`, `reader`                                                                                                                                                    |
| `/api/options`    | `model`, `authorId`, `categoryId`, `publisherId`, `categoryType`, `type`                                                                                                          |
| `/api/menus/list` | `page`, `limit`, `type`, `status`                                                                                                                                                 |
| `/api/media`      | `page`, `limit`, `type`, `fileFor`, `entity`                                                                                                                                      |
| `/api/comments`   | `page`, `limit`, `status`, `review_id`, `blog_id`, `comment_id`, `reader_id`                                                                                                      |

Common product sort values are `lowToHigh`, `highToLow`, `asc`, `des`, `latest`, `oldest`, and `def`.

### Reader, community, and address APIs

| Method   | Endpoint                            | Purpose                                                    |
| -------- | ----------------------------------- | ---------------------------------------------------------- |
| `GET`    | `/api/readers`                      | Paginated/searchable readers.                              |
| `GET`    | `/api/readers/show/:id`             | Reader profile detail.                                     |
| `PUT`    | `/api/readers/edit/:id`             | Edit reader profile/security fields.                       |
| `PUT`    | `/api/readers/update/:id`           | Alternate reader update path.                              |
| `POST`   | `/api/readers/verify`               | Verify OTP and update reader verification-related data.    |
| `GET`    | `/api/activitylog`                  | Paginated reader activity log.                             |
| `GET`    | `/api/reaction`                     | Paginated reactions.                                       |
| `GET`    | `/api/comments`                     | Filtered/paginated comments and joined reader/entity data. |
| `GET`    | `/api/bookreview`                   | Paginated reviews.                                         |
| `GET`    | `/api/bookreview/show/:id`          | Review detail.                                             |
| `POST`   | `/api/bookreview/add`               | Add a review with rating and book snapshot.                |
| `PUT`    | `/api/bookreview/edit/:id`          | Edit/moderate review.                                      |
| `DELETE` | `/api/bookreview/delete/:id`        | Delete one review.                                         |
| `DELETE` | `/api/bookreview/delete-all`        | Bulk-delete reviews.                                       |
| `GET`    | `/api/contectaddress`               | List addresses. Route spelling is retained from source.    |
| `GET`    | `/api/contectaddress/show/:user_id` | Addresses for a reader.                                    |
| `GET`    | `/api/contectaddress/edit/:id`      | Fetch one address for editing.                             |
| `POST`   | `/api/contectaddress/add`           | Create address.                                            |
| `PUT`    | `/api/contectaddress/update/:id`    | Update address.                                            |
| `DELETE` | `/api/contectaddress/delete`        | Delete address(es).                                        |
| `GET`    | `/api/subscription`                 | Paginated subscribers.                                     |

The current source exposes only `GET` handlers for comments, reactions, and subscriptions. UI or future code requiring create/update actions needs additional route handlers.

### Cart, order, and payment APIs

| Method   | Endpoint                 | Purpose                                                                   |
| -------- | ------------------------ | ------------------------------------------------------------------------- |
| `GET`    | `/api/cart?id=:readerId` | Return the reader's cart.                                                 |
| `POST`   | `/api/cart/add`          | Add one validated cart row; rejects duplicates.                           |
| `POST`   | `/api/cart/add-array`    | Merge guest/local cart items after login.                                 |
| `PUT`    | `/api/cart/update`       | Update cart selection/fields.                                             |
| `PUT`    | `/api/cart/updateqty`    | Change item quantity.                                                     |
| `DELETE` | `/api/cart/delete`       | Delete one or more cart rows.                                             |
| `GET`    | `/api/order`             | List/search orders; optionally filter by reader.                          |
| `POST`   | `/api/order/create`      | Create an order from confirmed cart rows.                                 |
| `POST`   | `/api/order/edit`        | Change delivery state, send SMS, and refund eligible bKash cancellations. |
| `GET`    | `/api/payment`           | Paginated generic payment records.                                        |
| `POST`   | `/api/bkash/create`      | Create bKash tokenized checkout payment.                                  |
| `GET`    | `/api/bkash/callback`    | Execute payment, update order, then redirect to success/failure page.     |

### Menus, settings, permissions, and media

| Method   | Endpoint                | Purpose                                                               |
| -------- | ----------------------- | --------------------------------------------------------------------- |
| `GET`    | `/api/menus`            | Fetch menu tree/items, optionally by active status.                   |
| `GET`    | `/api/menus/list`       | Paginated menu list by type/status.                                   |
| `POST`   | `/api/menus/add`        | Create menu item.                                                     |
| `PUT`    | `/api/menus/edit/:id`   | Update menu item.                                                     |
| `DELETE` | `/api/menus/delete`     | Delete menu item(s).                                                  |
| `GET`    | `/api/siteSetting`      | Fetch site configuration.                                             |
| `PUT`    | `/api/siteSetting/edit` | Update site configuration.                                            |
| `GET`    | `/api/permissions`      | Generate admin route permission options by scanning page directories. |
| `GET`    | `/api/actions`          | Return stored action definitions.                                     |
| `GET`    | `/api/media`            | Filter and paginate media metadata.                                   |
| `GET`    | `/api/readermedia`      | Paginate reader-media metadata.                                       |
| `POST`   | `/api/upload`           | Write multipart file to filesystem and create media record.           |
| `POST`   | `/api/sign-cloudinary`  | Generate a signed Cloudinary upload payload.                          |

### API security note

The proxy protects browser navigation based on cookie presence. Most route handlers do **not** call `isAuthenticated` or independently verify admin/reader authorization. Treat the APIs as insufficiently protected until server-side authentication and permission checks are added to sensitive handlers.

## 8. Authentication and Authorization Flow

### Reader registration

1. Client submits name, username, email, phone, and password to `/api/auth/register`.
2. Zod validates the payload.
3. Existing username/email/phone values are checked.
4. The reader is saved; the Mongoose pre-save hook hashes the password.
5. A phone OTP is stored and sent through the configured SMS gateway.
6. A 24-hour HS256 JWT is issued immediately.
7. JWT is stored in an HTTP-only `access_token` cookie.
8. Reader data is also stored in Redux and persisted to local storage by the client.

Registration currently authenticates the reader before OTP verification; verification state is tracked separately on the reader.

### Reader login

Email/password flow:

1. `/api/auth/login` validates credentials.
2. Reader password is checked with bcrypt.
3. Existing server cart rows are loaded.
4. A 24-hour JWT is set in `access_token`.
5. Redux stores the reader; guest cart items may be merged through `/api/cart/add-array`.

OTP flow:

1. OTP is generated by send/resend endpoint and stored in `otps`.
2. `/api/auth/otp` matches phone and OTP.
3. Reader and cart are loaded.
4. JWT is set and OTP is deleted.

### Admin login

1. `/api/auth/admin-login` accepts username or email plus password.
2. The `users` collection is queried.
3. Password is checked with bcrypt.
4. A 24-hour JWT is stored in the HTTP-only `book_admin_token` cookie.
5. Admin profile data is persisted in the Redux auth slice.

### Cookie settings

Both cookies use:

- `httpOnly: true`
- `sameSite: "lax"`
- `secure: true` in production
- `path: "/"`
- `maxAge: 24 hours`

### Route protection

`proxy.js` performs these redirects:

- `/reader/*` without `access_token` → `/auth/signin`
- `/admin/*` without `book_admin_token` → `/control-admin/signin`
- `/auth/*` with `access_token` → `/reader/myprofile`
- `/control-admin/*` with `book_admin_token` → `/admin/dashboard`

The proxy checks whether a cookie exists; it does not verify the JWT signature or expiry. `/api/auth/check` verifies only the reader token. Sensitive route handlers should verify tokens themselves.

### Client auth synchronization

The website `AuthGuard` calls `/api/auth/check`. If verification fails, it clears reader Redux state. Redux Persist can otherwise retain stale user/admin objects after cookies expire.

### Admin permissions

- Roles store arrays of admin route patterns such as `/admin/author/add`.
- `/api/permissions` scans `app/(admin)/admin` and generates permission options.
- `AdminProvider` fetches the current administrator and checks the current pathname against the role's permitted route patterns.
- A specific hard-coded role ObjectId bypasses all permission checks.

This is client-side access control only. It hides admin page content but does not secure API handlers.

## 9. Folder Structure

```text
bookmark/
├── app/
│   ├── (admin)/admin/              # Administration pages and layout
│   ├── (root)/                     # Reader/admin sign-in and sign-up pages
│   ├── (website)/                  # Public storefront
│   │   └── (reader)/reader/        # Reader account portal
│   ├── api/                        # Next.js route-handler backend
│   ├── globals.css                 # Global styles and Tailwind setup
│   ├── layout.jsx                  # Root metadata and providers
│   ├── loading.jsx                 # Global loading UI
│   └── not-found.jsx               # Global 404 UI
├── components/
│   ├── Application/
│   │   ├── Admin/                  # Admin feature components
│   │   ├── Header/                 # Shared application header
│   │   ├── Reader/                 # Reader portal components
│   │   ├── Website/                # Storefront components
│   │   └── GlobalProvider.jsx      # Query/Redux/toast providers
│   ├── Global/                     # Cross-cutting components and auth guard
│   ├── header/                     # Additional header/search components
│   ├── pdf/                        # Invoice PDF component
│   ├── signin/                     # Authentication forms
│   └── ui/                         # Radix/shadcn-style primitives
├── email/                          # Email HTML/template helpers
├── hooks/                          # React Query, form, media, shipping hooks
├── lib/                            # Database, validation, integrations, helpers
│   └── font/                       # Bundled local fonts
├── models/                         # Mongoose schemas/models
├── public/
│   ├── uploads/                    # Catalog/general uploaded assets
│   └── readersMedia/               # Reader-owned media
├── reducer/                        # Redux auth/cart/wishlist slices
├── routes/                         # Named frontend route constants
├── store/                          # Redux store and persistence
├── proxy.js                        # Next.js 16 route interception/protection
├── next.config.mjs                 # Image remote patterns
├── eslint.config.mjs               # ESLint configuration
├── postcss.config.mjs              # Tailwind PostCSS plugin
├── jsconfig.json                   # `@/*` path alias
└── package.json                    # Scripts and dependencies
```

### Route groups

Parenthesized folders are Next.js route groups and do not appear in URLs:

- `app/(website)/product/page.jsx` maps to `/product`.
- `app/(admin)/admin/product/page.jsx` maps to `/admin/product`.
- `app/(root)/auth/signin/page.jsx` maps to `/auth/signin`.

### Naming caveats

Several source names contain legacy spelling inconsistencies:

- `PublicationTabel`
- `useDeleteMutution`
- `Cludinary`
- `HelperFuncation`
- `Actioin.model`
- `/api/contectaddress`
- `/api/serachBySlug`
- `/api/auth/varify-email`

Do not silently “correct” these in imports or URLs without a coordinated refactor.

## 10. Key Business Logic

### Product discovery

`GET /api/products` builds a MongoDB aggregation that:

- Filters by status, search text, price, direct IDs, category/publisher slugs, and publication year.
- Sorts by price, Bengali name, or creation date.
- Converts string IDs to ObjectIds.
- Joins category, author, and publisher records.
- Projects storefront-ready names, slugs, images, discounts, stock, and sale-mode fields.
- Applies pagination.

Because joins use `$unwind`, products with missing author/category/publisher references can be omitted.

### Homepage composition

The homepage loads products, sliders, publishers, authors, reviews, ads, new products, blogs, icon categories, and homepage settings in parallel.

Homepage settings contain ordered sections. Each section chooses a source type:

- Collection
- Category
- Author
- Publisher

The API expands each section into product data and sorts sections by `listorder`.

### Shared slug routing

The dynamic public route `/:slug` asks `/api/serachBySlug/:slug` to resolve the slug in this priority:

1. Publisher
2. Author
3. Category
4. CMS page
5. Search fallback

Slugs must therefore be managed carefully across these resource types to avoid ambiguous public URLs.

### Cart lifecycle

- Guest cart/wishlist state can live in persisted Redux/local storage.
- Authenticated cart rows live in MongoDB.
- Login/OTP flows can merge guest items through `/api/cart/add-array`.
- Duplicate reader/product combinations are rejected by the single-add endpoint.
- Cart rows include product names, author, cover, prices, quantity, and a `confirm` flag.
- Checkout uses only rows with `confirm: true`.

### Shipping

Site settings store separate delivery charges for Dhaka and outside Dhaka. `useCalShipping.jsx` calculates the client-side charge. The order API accepts `shippingcharge` from the request and includes it in the server total.

For stronger integrity, shipping should be recalculated server-side from trusted site settings and address data.

### Order creation

1. Checkout sends reader, address, payment mode, and shipping charge.
2. Server loads confirmed cart rows.
3. Server calculates item total from cart prices plus the submitted shipping charge.
4. A sequential numeric `orderId` is generated from the current highest order ID, beginning at 1000.
5. Product and address snapshots are embedded in the order.
6. Confirmed cart rows are deleted.
7. For bKash, a payment session is created and its URL is returned.
8. Other payment modes return the created order directly.

Sequential ID generation is not transaction-safe under concurrent order creation.

### bKash payment

- `getBkashToken()` caches the bKash token in `systemToken` for 55 minutes.
- `/api/bkash/create` creates a BDT tokenized checkout payment.
- bKash redirects to `/api/bkash/callback`.
- The callback executes the payment, updates the order, and redirects to the storefront success/failure page.
- Cancelling a completed bKash order can call the refund endpoint.

Order status field names contain a legacy typo: `transectionstatus`.

### Order status notifications

When delivery status changes:

- The order is updated.
- The reader is loaded.
- A localized status message is selected from `orderSmsTemplates`.
- SMS is sent through the configured gateway.

### OTP

- OTPs are random six-digit strings.
- Old OTPs for the phone/email are deleted before a new OTP is stored.
- The model TTL is 10 minutes.
- User-facing SMS text says 120 seconds, so the communicated and database validity periods do not match.

### Uploads and media

The active `/api/upload` handler:

- Receives `multipart/form-data`.
- Selects a folder from `mediaType` and optional entity ID.
- Writes the file synchronously.
- Saves media metadata to MongoDB.

Production-oriented paths currently point to `../public_html`, not the repository's `public` folder. The older `lib/upload.js` multer configuration uses `public/uploads` and `public/readersMedia`, but it is not the active App Router upload implementation.

### Content moderation

- New blogs default to unpublished status.
- New book reviews default to unpublished status.
- Admin list/edit endpoints provide moderation surfaces.
- Comments and reactions have models and read APIs, but mutation handlers are currently incomplete.

## 11. Deployment Process

No Dockerfile, CI workflow, Vercel configuration, process-manager configuration, or deployment script is committed. Deployment must therefore be configured by the hosting environment.

### Production build

```bash
npm ci
npm run lint
npm run build
npm start
```

Set all required environment variables in the hosting platform before building and starting.

### Standard Node.js hosting

1. Provision MongoDB and create/restore `bookmark_db`.
2. Deploy the repository without `.next` and `node_modules`.
3. Configure production environment variables.
4. Run `npm ci`.
5. Run `npm run build`.
6. Start with `npm start`, or a process manager invoking `next start`.
7. Reverse-proxy the public domain to the application port.
8. Enable HTTPS; production auth cookies are secure.
9. Ensure the process has write permission to the configured upload directory.
10. Persist uploaded files across releases and restarts.

### cPanel/shared-hosting indication

The active upload route writes to `../public_html`, which strongly suggests a cPanel-style deployment where:

- The Next.js application runs outside the public web root.
- Uploaded media is written into the sibling `public_html` tree.
- The web server serves those files directly from the main domain.

Verify the exact directory layout before deployment. If the host does not use this structure, change the upload-path strategy or introduce an environment variable such as `UPLOAD_ROOT`.

### Vercel/serverless warning

Filesystem writes are not durable on Vercel and most serverless platforms. To deploy there:

- Move all uploads to Cloudinary or object storage.
- Store only asset metadata/URLs in MongoDB.
- Remove reliance on `../public_html`.

### Production checklist

- Use a strong `SECRET_KEY`.
- Use production MongoDB credentials with least privilege.
- Configure exact public base/image URLs with HTTPS.
- Configure bKash production credentials and callback URL.
- Configure SMTP and SMS credentials.
- Confirm upload storage is persistent and backed up.
- Restrict Cloudinary presets and keep the secret server-only.
- Add server-side authorization to sensitive API handlers.
- Disable or conditionally render React Query Devtools in production.
- Back up MongoDB and uploaded media together.
- Smoke-test reader login, admin login, image upload, checkout, callback, order status SMS, and refund.

## 12. Common Troubleshooting

### `MONGO_URI is not defined`

- Add `MONGO_URI` to `.env.local` or the hosting environment.
- Restart the development server after changing environment variables.
- Confirm the URI allows access to database `bookmark_db`.

### Database connects but data is missing

- The connection forces `dbName: "bookmark_db"` even if another database appears in the URI.
- Verify data was imported into `bookmark_db`.

### Images return 404

- Confirm `NEXT_PUBLIC_IMAGE_BASE_URL`.
- Check filename casing; `authorsphoto` and legacy `authorsPhoto` usage is inconsistent.
- Confirm the file exists under `public/uploads`, `public/readersMedia`, or the production `public_html` path.
- Ensure the web server serves the upload directory.
- Check publisher-specific product paths: `/uploads/:publisherId/:cover`.

### Upload succeeds in MongoDB but file is unavailable

- The route may have written to `../public_html` while local Next.js serves `public`.
- Verify `mediaType` and `id`.
- Check process write permissions.
- Use Cloudinary/object storage on ephemeral/serverless hosts.

### Authentication redirects repeatedly

- Confirm `NEXT_PUBLIC_BASE_URL` matches the browser origin.
- Check that cookies are created for the correct domain.
- Production cookies require HTTPS.
- Clear stale Redux/local-storage state and auth cookies.
- Check `SECRET_KEY` is identical across all application instances.

### Admin sees “Access Denied”

- Confirm Redux contains the logged-in admin ID.
- Confirm `/api/administrator/show/:id` returns the role and permissions.
- Check role permission strings exactly match the current admin pathname.
- Check the hard-coded privileged role ID against the deployed database.

### API returns data in development but not production

- Check environment URL values and HTTPS.
- Check MongoDB network allow-list and credentials.
- Check server filesystem paths and permissions.
- Review errors with production-safe logging; current helper logs full errors only in development.

### OTP is not received

- Confirm a valid SMS gateway document exists.
- Test `/api/smsgateway`.
- Confirm the server can reach the SMS provider.
- Check phone formatting and provider balance/sender approval.
- Note that OTP storage lasts 10 minutes while the message claims 120 seconds.

### bKash checkout or callback fails

- Verify all six bKash variables.
- Confirm callback URL is public and exactly points to `/api/bkash/callback`.
- Ensure `SystemToken` TTL index is active.
- Inspect provider error payloads.
- Verify whether the callback's `orderId` is a MongoDB `_id` or numeric order ID; the current callback updates by `_id`.

### Order cancellation does not mark refund correctly

- The model field is `transectionstatus`.
- Cancellation code checks/sets `transactionStatus` in some places, which is a different field.
- Reconcile these field names before relying on automated refunds.

### Product list aggregation fails

- Validate `authorId`, `publisherId`, and `categoryId` are 24-character MongoDB IDs.
- Ensure referenced records exist.
- Check the `category` query parameter is valid JSON when used.

### Lint errors

Run:

```bash
npm run lint
```

The project enforces Rules of Hooks. Exhaustive hook dependency warnings are disabled.

At the time of this review, lint does not reach source analysis because ESLint 9 throws `TypeError: baseConfig.ignores.concat is not a function` while loading `eslint.config.mjs`. This indicates an incompatible flat-config composition between `defineConfig`, the imported Next.js preset, and `globalIgnores`. Fix the ESLint configuration before treating lint as a working quality gate.

### Port already in use

```bash
npm run dev -- -p 3001
```

Then update the local public base/image URLs to the selected port.

## 13. Development Workflow

### Recommended branch workflow

1. Create a short-lived feature/fix branch.
2. Identify the page, component, API route, model, and validation schema affected.
3. Make the smallest cohesive change.
4. Test both success and failure paths.
5. Run lint and production build.
6. Review environment, database, and upload implications.
7. Submit a pull request with screenshots/API examples and migration notes.

### Adding a new admin CRUD resource

1. Add or update a Mongoose model in `models`.
2. Add Zod validation in `lib`.
3. Add list, show, add, edit, and delete route handlers under `app/api/<resource>`.
4. Add admin pages under `app/(admin)/admin/<resource>`.
5. Add forms/tables under `components/Application/Admin/<Resource>`.
6. Add route constants in `routes/AdminPanelRoute.js`.
7. Add navigation configuration in `lib/AdminMenuItem.jsx` or related menu data.
8. Confirm `/api/permissions` discovers the pages.
9. Add role permissions and server-side authorization.

### Data-fetching conventions

- Use `useGetAll` for paginated list endpoints.
- Include all filters in the React Query key.
- Use `useFormMutation` for form mutation feedback.
- Invalidate the relevant query after create/edit/delete.
- Prefer relative `/api/...` URLs in browser code; absolute URLs are mainly necessary for server-side fetches.

### Validation conventions

- Validate on both client and server.
- Pick only accepted fields from Zod schemas.
- Keep model requirements and Zod requirements aligned.
- Return HTTP status codes in the actual response status, not only in a JSON `statusCode` property.

### Database-change workflow

Because there is no migration framework:

1. Make model changes backward-compatible where possible.
2. Write a reviewed one-time migration script for existing documents.
3. Back up production before running it.
4. Record index changes and wait for index creation.
5. Remove temporary migration code after verification.

### Testing status

No automated test framework or test script is configured. At minimum, manually verify:

- Public page rendering and metadata.
- Product filtering/search.
- Reader registration/login/OTP/logout.
- Admin login and role access.
- Catalog CRUD.
- Upload paths and image rendering.
- Guest-to-reader cart merge.
- Shipping and order totals.
- bKash create/callback/refund.
- SMS and email delivery.

Recommended future additions:

- Vitest or Jest for unit tests.
- React Testing Library for components.
- Playwright for storefront, auth, admin, and checkout flows.
- API integration tests against a disposable MongoDB database.

### Code-quality checks

```bash
npm run lint
npm run build
```

There is no formatter script. Agree on Prettier or another formatter before applying repository-wide formatting.

## 14. Dependencies and Packages

### Framework and build

| Package                                                 | Purpose                              |
| ------------------------------------------------------- | ------------------------------------ |
| `next`, `react`, `react-dom`                            | Application framework and UI runtime |
| `tailwindcss`, `@tailwindcss/postcss`, `tw-animate-css` | Styling and animation utilities      |
| `eslint`, `eslint-config-next`                          | Static analysis                      |

### Data, state, and HTTP

| Package                                                   | Purpose                                       |
| --------------------------------------------------------- | --------------------------------------------- |
| `mongoose`                                                | MongoDB ODM                                   |
| `@tanstack/react-query`, `@tanstack/react-query-devtools` | Server-state cache and development inspection |
| `@reduxjs/toolkit`, `react-redux`, `redux-persist`        | Persisted client state                        |
| `axios`                                                   | HTTP client                                   |

### Authentication and validation

| Package                                         | Purpose                      |
| ----------------------------------------------- | ---------------------------- |
| `jose`                                          | JWT signing and verification |
| `bcrypt`                                        | Password hashing             |
| `zod`, `@hookform/resolvers`, `react-hook-form` | Schema and form validation   |
| `input-otp`                                     | OTP input UI                 |

### UI

| Package group                                        | Purpose                  |
| ---------------------------------------------------- | ------------------------ |
| `@radix-ui/react-*`, `radix-ui`, `cmdk`              | Accessible UI primitives |
| `lucide-react`, `react-icons`                        | Icons                    |
| `class-variance-authority`, `clsx`, `tailwind-merge` | Class composition        |
| `framer-motion`                                      | Motion/animation         |
| `react-slick`, `slick-carousel`                      | Carousels                |
| `react-data-table-component`                         | Data tables              |
| `jodit-react`                                        | Rich-text editor         |
| `react-toastify`, `react-hot-toast`                  | Notifications            |
| `next-themes`                                        | Theme switching          |

### Media, documents, and utilities

| Package                            | Purpose                |
| ---------------------------------- | ---------------------- |
| `cloudinary`, `next-cloudinary`    | Cloudinary integration |
| `multer`, `react-dropzone`         | Upload support         |
| `@react-pdf/renderer`              | Invoice PDF generation |
| `export-to-csv`                    | CSV export             |
| `fuse.js`                          | Fuzzy search           |
| `dayjs`                            | Date handling          |
| `slugify`, `@sindresorhus/slugify` | Slug generation        |
| `nanoid`                           | Unique IDs             |
| `entities`                         | HTML entity processing |
| `react-share`                      | Social sharing         |
| `use-debounce`                     | Debounced input        |

### Dependency maintenance notes

- Two slugify packages are installed; standardize on one.
- Two toast libraries are installed; standardize on one.
- Both individual Radix packages and the `radix-ui` package are installed; review duplication.
- `multer` configuration exists, while the active route uses native `FormData`.
- `@faker-js/faker` is installed but no seed/test workflow is present.
- Use `npm ci` in CI/production to honor `package-lock.json`.

## 15. Known Technical Risks

These findings are important for maintainers and should be prioritized:

1. **Sensitive API handlers lack server-side authorization.** Cookie-based page redirects and client-side permission checks do not protect direct API calls.
2. **Upload paths are deployment-specific.** `/api/upload` writes to `../public_html`, which fails or becomes non-durable on many hosts.
3. **bKash order identifier mismatch.** Order creation passes a numeric `orderId`, while callback updates `{ _id: orderId }`; this may prevent payment completion from updating the order.
4. **Refund status field mismatch.** The schema uses `transectionstatus`, while cancellation code also references `transactionStatus`.
5. **Order IDs are race-prone.** Reading the latest order and adding one can generate duplicate IDs under concurrency.
6. **Shipping charge ispublishersPhoto client-supplied.** It should be recalculated server-side.
7. **Hard-coded super-role ID.** Authorization behavior depends on one environment-specific MongoDB ObjectId.
8. **JWT proxy check verifies presence only.** Expired/invalid cookies may pass routing until a later client check.
9. **Redux stores authentication profile data separately from HTTP-only cookies.** Stale persisted state can diverge from server authentication.
10. **OTP validity mismatch.** Database TTL is 10 minutes; messages claim 120 seconds.
11. **Mixed string/ObjectId references.** Aggregations can fail on malformed IDs and referential integrity is not enforced.
12. **No automated tests, migrations, seed scripts, CI, or documented rollback process.**
13. **Incomplete route/UI alignment.** The UI references coupon and media show/edit APIs that are not present in `app/api`.
14. **Public SMS gateway endpoint exposes operational credentials.** SMS sending should be moved behind a protected server-only service and secrets should not be returned to clients.
15. **Cloudinary client/server configuration is partial.** Referenced variables are absent from the current environment file, and local uploads remain the primary path.
16. **The current ESLint configuration fails during configuration loading.** `npm run lint` currently stops before checking application files.

Before a production security or payment launch, address items 1–5 and 14.
