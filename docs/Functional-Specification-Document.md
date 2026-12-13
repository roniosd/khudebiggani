# Functional Specification Document

## Table of Contents

1. [Document Information](#1-document-information)
2. [Project Overview](#2-project-overview)
3. [Scope](#3-scope)
4. [User Roles](#4-user-roles)
5. [Functional Requirements](#5-functional-requirements)
6. [User Journeys](#6-user-journeys)
7. [Business Rules](#7-business-rules)
8. [Screen Specifications](#8-screen-specifications)
9. [API Functional Requirements](#9-api-functional-requirements)
10. [Validation Requirements](#10-validation-requirements)
11. [Notifications](#11-notifications)
12. [Reporting Requirements](#12-reporting-requirements)
13. [Security Requirements](#13-security-requirements)
14. [Non-Functional Requirements](#14-non-functional-requirements)
15. [Assumptions and Constraints](#15-assumptions-and-constraints)
16. [Future Enhancements](#16-future-enhancements)

---

## 1. Document Information

| Item                | Information                                                                            |
| ------------------- | -------------------------------------------------------------------------------------- |
| Project Name        | Bookmark                                                                               |
| Application Type    | Online bookstore, reader community, and content/commerce administration platform       |
| Application Version | 0.1.0                                                                                  |
| Document Version    | 1.0                                                                                    |
| Author              | Prepared from source-code analysis; application metadata identifies Softbin as creator |
| Date                | June 18, 2026                                                                          |
| Source Baseline     | Current Next.js repository implementation                                              |
| Document Status     | Implementation-based functional specification                                          |

### 1.1 Purpose of Document

This Functional Specification Document defines what the Bookmark application currently does from a business and user perspective. It describes implemented users, features, workflows, screens, business rules, validations, notifications, reports, APIs, security behavior, limitations, and potential enhancements.

The specification is based on observable source-code behavior. Features that have only visual placeholders, incomplete routes, missing persistence, or no executable action are identified as limitations and are not represented as fully implemented capabilities.

### 1.2 Intended Audience

- Product owners and business stakeholders
- Client representatives
- Quality-assurance teams
- Project managers
- UI/UX designers
- Developers and maintainers
- Deployment and operations teams

### 1.3 Requirement Terminology

| Term            | Meaning                                                                |
| --------------- | ---------------------------------------------------------------------- |
| Shall           | Behavior implemented or required by the current application flow       |
| May             | Optional behavior exposed by the application                           |
| Not implemented | UI, route, or concept exists without a complete functional flow        |
| Restricted      | Access depends on authentication or an assigned admin route permission |

---

## 2. Project Overview

### 2.1 Business Objective

Bookmark provides a unified digital platform for:

- Presenting and selling books online.
- Organizing books by author, publisher, category, collection, year, and price.
- Allowing registered readers to maintain profiles, addresses, orders, reviews, stories, and wishlists.
- Accepting online payment through bKash.
- Enabling staff to administer catalog, content, orders, users, site navigation, media, and operational settings.
- Supporting Bengali and English catalog information for the Bangladesh book market.

### 2.2 Problem Statement

Book commerce and reader-community operations require coordinated management of catalog data, publication profiles, author profiles, inventory, pricing, customer accounts, delivery addresses, payments, order status, reviews, editorial content, and website presentation.

The system addresses this by placing storefront, reader-account, administration, content-management, payment, and notification functions in one application.

### 2.3 System Purpose

The system serves three primary operational purposes:

1. **Commerce:** Users discover books, add items to a cart, select a delivery address, pay through bKash, and track orders.
2. **Reader engagement:** Registered readers manage profiles, submit reviews, publish stories, maintain wishlists, and view activity-related statistics.
3. **Administration:** Authorized administrators manage catalog records, content, orders, roles, media, menus, homepage sections, readers, subscribers, and system settings.

### 2.4 Target Users

- Unauthenticated website visitors
- Registered readers/customers
- Content and catalog administrators
- Order-management staff
- User/role administrators
- Super administrators with unrestricted admin-page access

### 2.5 Major Functional Areas

| Area                | Purpose                                                            |
| ------------------- | ------------------------------------------------------------------ |
| Storefront          | Product discovery, search, filtering, details, cart, checkout      |
| Reader Account      | Profile, security, addresses, orders, reviews, blogs, wishlist     |
| Content             | Blogs, pages, menus, sliders, ads, homepage sections               |
| Catalog             | Products, categories, authors, publishers, collections             |
| Commerce Operations | Orders, payment status, delivery status, refunds, invoices         |
| Administration      | CRUD management, roles, media, readers, subscribers, settings      |
| Integrations        | bKash, SMS, email, local media storage, partial Cloudinary support |

---

## 3. Scope

### 3.1 In Scope

The following functions are implemented in the current source baseline.

#### 3.1.1 Public Storefront

- Homepage with configured sliders and product/content sections.
- Dynamic header navigation sourced from menu records.
- Category navigation and product search suggestions.
- Product listing with pagination.
- Product sorting by price, name, newest, and oldest.
- Filtering by publisher, category, publication year, and price range.
- Grid, list, and compact product layouts.
- Product detail pages.
- Related-book display.
- Product rating summary and published review display.
- Dynamic public pages resolved by author, publisher, category, CMS page, or search term.
- Author profile/product pages.
- Publisher profile/product pages.
- Category profile/product pages.
- CMS content pages.
- Blog detail display.
- Cart management for authenticated readers.
- Checkout using saved delivery addresses.
- bKash payment initiation and callback handling.
- Payment success and failure pages.

#### 3.1.2 Reader Authentication and Account

- Reader registration.
- Reader email/password login.
- Reader mobile OTP login.
- OTP resend.
- Password reset by generated replacement password.
- Reader logout.
- Reader profile summary.
- Reader personal-information update.
- Profile-photo selection/upload through media.
- Phone verification and alternate-phone verification.
- Password change with current-password verification.
- Address creation, editing, selection, and deletion.
- Reader order history and order detail.
- Invoice PDF download.
- Reader review creation and editing.
- Reader story/blog creation and editing.
- Reader wishlist display and local persistence.

#### 3.1.3 Administration

- Admin login and logout.
- Admin password reset through generated replacement password.
- Admin dashboard presentation and quick links.
- Category create, list, search, export, edit, and delete.
- Author create, list, search, export, edit, and delete.
- Product create, list, search, export, edit, and delete.
- Publisher/publication create, list, search, export, edit, and delete.
- Collection create, list, search, export, edit, and delete.
- CMS page create, list, search, export, edit, and delete.
- Blog list, moderation/editing, search, export, and delete.
- Administrator create, list, search, export, edit, and delete.
- Role create, list, edit, delete, and route-permission assignment.
- Slider create, list, search, export, edit, and delete.
- Homepage section create, list, edit, and delete.
- Menu creation, hierarchy, ordering, route assignment, editing, and deletion.
- Order search, detail display, and delivery-status updates.
- Eligible bKash cancellation/refund request.
- Reader list and search.
- Review list, moderation/editing, and deletion.
- Media browsing by media purpose and publisher/entity folder.
- Media upload.
- Subscriber list.
- SMS gateway configuration.
- Site identity, contact, social, delivery-charge, menu, logo, and favicon settings.
- CSV export from reusable administration data tables.
- Bulk selection and bulk deletion where a delete endpoint is configured.

#### 3.1.4 Notifications and Integrations

- Toast-based success and error feedback.
- OTP by SMS and optionally email.
- Password-reset notification by SMS and email.
- Order delivery-status SMS.
- SMTP email delivery.
- bKash tokenized checkout.
- bKash payment execution callback.
- bKash refund request for eligible cancelled orders.
- Local media-file storage and metadata.
- Cloudinary upload signing and upload-component configuration.

### 3.2 Out of Scope or Not Fully Implemented

The following are not complete functional capabilities in the current implementation.

| Feature                                       | Current evidence/status                                                                                                                                                                             |
| --------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Coupon management                             | Admin pages and components exist, but no coupon model or `/api/coupon` routes are implemented.                                                                                                      |
| Cash on delivery                              | Payment option is present only as commented code and is not selectable.                                                                                                                             |
| Nagad, Rocket, or card payment                | Visual definitions are commented out and no active payment flow exists.                                                                                                                             |
| Live admin dashboard analytics                | Dashboard statistics, chart values, recent orders, and top books are hard-coded demonstration data.                                                                                                 |
| Dashboard report export                       | “Export Report” is displayed without an implemented action.                                                                                                                                         |
| Blog comment submission                       | Input and submit button are displayed, but no submission handler/API mutation is connected.                                                                                                         |
| Blog reaction submission                      | Reaction counts are displayed, but reactions are not interactive.                                                                                                                                   |
| Newsletter self-subscription                  | Subscriber records can be listed, but no public subscription-creation endpoint is implemented.                                                                                                      |
| Media edit                                    | Admin media edit page references APIs that do not exist in the current route tree.                                                                                                                  |
| Admin self-registration                       | `/control-admin/signup` renders the reader registration form and creates a reader, not an administrator.                                                                                            |
| Review add/edit admin pages                   | These pages render the product form rather than a review-management form. Review moderation is available through the review list/edit API path, but the dedicated page composition is inconsistent. |
| Blog add admin page                           | The page renders the category form, not the blog form.                                                                                                                                              |
| Comprehensive customer-service/support module | No ticket, chat, or support-case workflow is implemented.                                                                                                                                           |
| Inventory reservation and stock decrement     | Stock is displayed and editable, but order creation does not reserve or decrement product stock.                                                                                                    |
| Promo codes and discounts at checkout         | Publisher/product discounts are represented in prices; coupon redemption is not functional.                                                                                                         |
| Tax calculation                               | No tax calculation or tax configuration is implemented.                                                                                                                                             |
| Returns workflow                              | An SMS template exists for returns, but return status and return processing are not implemented in order status options.                                                                            |
| Shipment provider tracking                    | “Shipped” notifications link to the reader order page; no courier integration or tracking-number field is implemented.                                                                              |
| Automated tests                               | No unit, integration, or end-to-end test suite is configured.                                                                                                                                       |
| Formal audit reporting                        | Activity logs exist, but no complete audit-report screen is implemented.                                                                                                                            |

---

## 4. User Roles

### 4.1 Role Summary

| Role                         | Authentication                            | Primary Area               |
| ---------------------------- | ----------------------------------------- | -------------------------- |
| Guest User                   | None                                      | Public storefront          |
| Registered Reader / Customer | Reader account                            | Storefront and `/reader/*` |
| Administrator                | Admin account with assigned role          | `/admin/*`                 |
| Super Administrator          | Admin account with the privileged role ID | All admin pages            |

The application does not define separate persisted “Registered User” and “Customer” models. A registered reader is also the purchasing customer.

### 4.2 Guest User

**Responsibilities**

- Browse the public catalog and content.
- Search for books and navigate public pages.
- Decide whether to register or sign in.

**Permissions**

- View homepage content.
- Browse product, category, publisher, author, CMS page, and blog screens.
- Search, sort, and filter products.
- View product details, related books, ratings, and published reviews.
- Access reader registration and login.

**Restrictions**

- Cannot access `/reader/*`.
- Cannot access `/admin/*`.
- The current cart page redirects unauthenticated users to reader sign-in.
- Cannot complete checkout without a reader account.
- Cannot manage addresses, orders, reviews, stories, profile, or password.

### 4.3 Registered Reader / Customer

**Responsibilities**

- Maintain accurate profile and contact information.
- Maintain delivery addresses.
- Select products and complete payments.
- Manage personal reviews and stories.
- Protect account credentials.

**Permissions**

- All guest permissions.
- Access reader profile and settings.
- Add, update, select, and delete delivery addresses.
- Add products to the server-side cart.
- Select cart rows, update quantities, remove rows, and clear cart.
- Proceed to checkout.
- Select bKash and place an order.
- View order history and order details.
- Download invoice PDFs.
- Create and edit reviews.
- Create and edit reader stories/blog posts.
- View and manage the local wishlist.
- Update personal information and profile photo.
- Verify phone information.
- Change password.
- Log out.

**Restrictions**

- Cannot access admin pages.
- Cannot publish a review or story directly when its default moderation status is unpublished.
- Cannot select payment methods other than bKash in the implemented checkout.
- Cannot directly change order delivery or transaction status.

### 4.4 Administrator

**Responsibilities**

- Maintain assigned catalog, content, user, or operational data.
- Process orders within assigned access rights.
- Maintain accurate publication and website data.
- Respect role-based restrictions.

**Permissions**

- Sign in through the admin portal.
- Access admin pages whose URL matches an assigned role permission.
- Use management tables, search, pagination, CSV export, edit, and delete controls for assigned resources.
- Manage orders if `/admin/orders` permission is assigned.
- Configure content and site presentation if corresponding routes are assigned.

**Restrictions**

- Cannot view an admin page when its pathname does not match an assigned permission.
- Client-side access denial is shown for unauthorized pages.
- No distinct field-level permissions are implemented.
- API-level enforcement is not consistently implemented; this is a security limitation rather than an intended permission.

### 4.5 Super Administrator

**Responsibilities**

- Administer all functional areas.
- Create administrators and roles.
- Assign route permissions.
- Maintain security-sensitive settings and integrations.

**Permissions**

- Access all administration pages.
- Perform all administration functions exposed by the application.
- Create and assign roles and administrators.

**Restrictions**

- Super-admin recognition depends on one hard-coded role record ID in the current implementation.
- The system does not provide a separate super-admin model or configurable super-admin flag.

---

## 5. Functional Requirements

### 5.1 Authentication and Account Access

#### Feature ID: FR-001

#### Feature Name: Reader Registration

| Attribute          | Specification                                                                                                                                                                                                                                                                          |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Description        | Creates a new reader account and signs the reader into the application.                                                                                                                                                                                                                |
| Actors             | Guest User                                                                                                                                                                                                                                                                             |
| Preconditions      | User is not already authenticated; submitted email, phone, and username are not already used.                                                                                                                                                                                          |
| Main Flow          | 1. User opens registration. 2. User enters full name, username, email, phone, password, and confirmation. 3. System validates the fields. 4. System creates the reader. 5. System sends an OTP to the phone. 6. System creates a reader session. 7. User is redirected to the profile. |
| Alternate Flow     | User can leave registration and navigate to sign-in.                                                                                                                                                                                                                                   |
| Validation Rules   | Full name 2–100 characters; username at least 3 characters; valid email; phone length 11–15; password 8–128 characters with lowercase, uppercase, number, and special character; password confirmation must match; duplicate email/phone/username is rejected.                         |
| Success Outcome    | Reader account exists; authentication cookie and client reader state are created.                                                                                                                                                                                                      |
| Failure Conditions | Invalid input, duplicate identity fields, database failure, OTP/SMS failure, or unexpected server error.                                                                                                                                                                               |

#### Feature ID: FR-002

#### Feature Name: Reader Email and Password Login

| Attribute          | Specification                                                                                                                                                                                                                                                                       |
| ------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Description        | Authenticates a reader with email and password.                                                                                                                                                                                                                                     |
| Actors             | Registered Reader                                                                                                                                                                                                                                                                   |
| Preconditions      | Reader account exists and has a password.                                                                                                                                                                                                                                           |
| Main Flow          | 1. User selects email login. 2. User enters email and password. 3. System validates credentials. 4. System loads saved cart rows. 5. System creates a 24-hour session. 6. Guest cart rows are submitted for merge when available. 7. User is redirected to callback URL or profile. |
| Alternate Flow     | User selects mobile OTP login or password reset.                                                                                                                                                                                                                                    |
| Validation Rules   | Valid email; password minimum 8 characters for login input.                                                                                                                                                                                                                         |
| Success Outcome    | Reader is authenticated and cart state is synchronized.                                                                                                                                                                                                                             |
| Failure Conditions | Reader not found, incorrect password, invalid input, cart merge failure, or server error.                                                                                                                                                                                           |

#### Feature ID: FR-003

#### Feature Name: Reader Mobile OTP Login

| Attribute          | Specification                                                                                                                                                                                      |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Description        | Authenticates an existing reader using a phone number and six-digit OTP.                                                                                                                           |
| Actors             | Registered Reader                                                                                                                                                                                  |
| Preconditions      | Reader exists with the submitted phone number; SMS gateway is configured.                                                                                                                          |
| Main Flow          | 1. User selects mobile login. 2. User enters phone number. 3. System sends OTP. 4. User enters OTP. 5. System validates OTP and reader. 6. OTP is consumed. 7. Session and cart state are created. |
| Alternate Flow     | User requests OTP resend or returns to email login.                                                                                                                                                |
| Validation Rules   | Phone required; OTP must be exactly six numeric digits.                                                                                                                                            |
| Success Outcome    | Reader is authenticated.                                                                                                                                                                           |
| Failure Conditions | Reader not found, OTP missing/expired/incorrect, SMS failure, or server error.                                                                                                                     |

#### Feature ID: FR-004

#### Feature Name: Password Reset

| Attribute          | Specification                                                                                                                                                                                                                                               |
| ------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Description        | Replaces a reader or administrator password with a generated password and sends it to available contact channels.                                                                                                                                           |
| Actors             | Registered Reader, Administrator                                                                                                                                                                                                                            |
| Preconditions      | Account can be found by submitted email, phone, or admin username as applicable.                                                                                                                                                                            |
| Main Flow          | 1. User selects forgot password. 2. User submits account identifier. 3. System generates a random replacement password. 4. System hashes and saves it. 5. System sends the replacement by SMS and/or email. 6. User is instructed to sign in and change it. |
| Alternate Flow     | Admin can cancel reset and return to admin login.                                                                                                                                                                                                           |
| Validation Rules   | Account identifier is required. Admin reset also submits an admin indicator.                                                                                                                                                                                |
| Success Outcome    | Old password is replaced and a notification is sent.                                                                                                                                                                                                        |
| Failure Conditions | Account not found, invalid input, SMS/email failure, or database error.                                                                                                                                                                                     |

#### Feature ID: FR-005

#### Feature Name: Admin Login and Logout

| Attribute          | Specification                                                                                                                                                                                                                                          |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Description        | Authenticates an administrator and grants access to permitted admin pages.                                                                                                                                                                             |
| Actors             | Administrator, Super Administrator                                                                                                                                                                                                                     |
| Preconditions      | Admin account exists in the administrator user store.                                                                                                                                                                                                  |
| Main Flow          | 1. Admin enters username or email and password. 2. System validates credentials. 3. System creates a 24-hour admin session. 4. Admin profile is stored in client state. 5. User is redirected to dashboard. 6. Logout clears session and client state. |
| Alternate Flow     | Admin selects password reset.                                                                                                                                                                                                                          |
| Validation Rules   | Username minimum 3 characters; password minimum 8 characters.                                                                                                                                                                                          |
| Success Outcome    | Admin session exists and authorized admin pages become available.                                                                                                                                                                                      |
| Failure Conditions | Admin not found, incorrect password, invalid input, or server error.                                                                                                                                                                                   |

#### Feature ID: FR-006

#### Feature Name: Session and Protected-Page Handling

| Attribute          | Specification                                                                                                                                                                  |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Description        | Redirects users based on reader/admin cookie availability and synchronizes reader client state with token validity.                                                            |
| Actors             | Guest, Reader, Administrator                                                                                                                                                   |
| Preconditions      | User requests an authentication, reader, or admin path.                                                                                                                        |
| Main Flow          | Reader/admin protected paths are checked for their corresponding cookie; missing cookies cause sign-in redirects; authenticated users are redirected away from sign-in routes. |
| Alternate Flow     | Reader token verification failure clears reader client state.                                                                                                                  |
| Validation Rules   | Reader and admin sessions use separate cookies.                                                                                                                                |
| Success Outcome    | User remains within the appropriate public, reader, or admin area.                                                                                                             |
| Failure Conditions | Missing, expired, or invalid session; stale persisted client state.                                                                                                            |

### 5.2 Public Catalog and Content

#### Feature ID: FR-007

#### Feature Name: Homepage Content Display

| Attribute          | Specification                                                                                                                                                                     |
| ------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Description        | Presents configured storefront content and discovery sections.                                                                                                                    |
| Actors             | Guest, Reader                                                                                                                                                                     |
| Preconditions      | Relevant catalog/content records exist.                                                                                                                                           |
| Main Flow          | System loads products, sliders, publishers, authors, homepage sections, reviews, ads, new books, blogs, and icon categories; available content is displayed in homepage sections. |
| Alternate Flow     | Missing sections are omitted or rendered without data.                                                                                                                            |
| Validation Rules   | Public listing calls commonly filter for published/active records.                                                                                                                |
| Success Outcome    | User can discover books and content from the homepage.                                                                                                                            |
| Failure Conditions | Data-source failure, empty content, or unavailable media.                                                                                                                         |

#### Feature ID: FR-008

#### Feature Name: Product Search

| Attribute          | Specification                                                                                                                                                                                 |
| ------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Description        | Finds books by Bengali or English name from the header or search-result page.                                                                                                                 |
| Actors             | Guest, Reader                                                                                                                                                                                 |
| Preconditions      | Product records exist.                                                                                                                                                                        |
| Main Flow          | 1. User types a query. 2. Input is debounced. 3. Matching products are requested. 4. Suggestions or paginated results are displayed. 5. User selects a product or continues browsing results. |
| Alternate Flow     | A dynamic slug that does not match author, publisher, category, or page is handled as search.                                                                                                 |
| Validation Rules   | Search text is escaped before database regular-expression matching.                                                                                                                           |
| Success Outcome    | Matching product results are displayed.                                                                                                                                                       |
| Failure Conditions | No match, invalid route, or server error.                                                                                                                                                     |

#### Feature ID: FR-009

#### Feature Name: Product Browse, Sort, Filter, and Pagination

| Attribute          | Specification                                                                                                                                                                                     |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Description        | Allows users to narrow and order catalog results.                                                                                                                                                 |
| Actors             | Guest, Reader                                                                                                                                                                                     |
| Preconditions      | Product listing is accessible.                                                                                                                                                                    |
| Main Flow          | User may filter by categories, publishers, last ten publication years, and price; sort by default, price, alphabetical order, latest, or oldest; select grid/list/compact layout; navigate pages. |
| Alternate Flow     | User clears all filters or opens filters in a mobile side sheet.                                                                                                                                  |
| Validation Rules   | Default price range is 0–90,000 at API level; UI slider uses 0–3,000; pagination defaults to 10 or 12 according to caller.                                                                        |
| Success Outcome    | Matching product subset is displayed with total and pages.                                                                                                                                        |
| Failure Conditions | Invalid filter data, malformed category JSON in the special category query, or missing references.                                                                                                |

#### Feature ID: FR-010

#### Feature Name: Product Detail

| Attribute          | Specification                                                                                                                                                                                             |
| ------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Description        | Displays complete book information and related customer feedback.                                                                                                                                         |
| Actors             | Guest, Reader                                                                                                                                                                                             |
| Preconditions      | Product ID or slug resolves to a product.                                                                                                                                                                 |
| Main Flow          | System displays cover, names, author, publisher, category, price, discount, stock, product attributes, descriptive content, look-inside file when present, ratings, published reviews, and related books. |
| Alternate Flow     | Default images are shown where supported when media is missing.                                                                                                                                           |
| Validation Rules   | Product detail route requires a valid ID or slug match.                                                                                                                                                   |
| Success Outcome    | User can evaluate the book and initiate cart/wishlist actions.                                                                                                                                            |
| Failure Conditions | Product not found, broken related reference, or media unavailable.                                                                                                                                        |

#### Feature ID: FR-011

#### Feature Name: Dynamic Author, Publisher, Category, Page, and Search Routing

| Attribute          | Specification                                                                                                                                        |
| ------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| Description        | Uses a shared public slug route to display the correct entity page.                                                                                  |
| Actors             | Guest, Reader                                                                                                                                        |
| Preconditions      | User navigates to `/:slug`.                                                                                                                          |
| Main Flow          | System checks publisher, author, category, and CMS page in that order; the matching page is rendered; unmatched slug is treated as a product search. |
| Alternate Flow     | Invalid/unresolvable data produces not-found behavior where applicable.                                                                              |
| Validation Rules   | Slug uniqueness is enforced within several individual resources, but not globally across all resource types.                                         |
| Success Outcome    | Appropriate entity or search page is displayed.                                                                                                      |
| Failure Conditions | Conflicting slugs, missing entity, or data retrieval error.                                                                                          |

#### Feature ID: FR-012

#### Feature Name: Blog and Story Viewing

| Attribute          | Specification                                                                                                                                       |
| ------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| Description        | Displays published story/blog content and engagement counts.                                                                                        |
| Actors             | Guest, Reader                                                                                                                                       |
| Preconditions      | Blog slug exists and content is available.                                                                                                          |
| Main Flow          | User opens blog detail; system displays image, author information, date, content, related content, reaction counts, and existing embedded comments. |
| Alternate Flow     | Default blog/reader image is displayed when configured media is absent.                                                                             |
| Validation Rules   | Public lists can request published status.                                                                                                          |
| Success Outcome    | Blog content is readable and shareable through the page context.                                                                                    |
| Failure Conditions | Blog not found or media/data retrieval failure.                                                                                                     |

### 5.3 Cart, Checkout, Payment, and Orders

#### Feature ID: FR-013

#### Feature Name: Add Product to Cart

| Attribute          | Specification                                                                                                                                   |
| ------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| Description        | Adds a selected product snapshot to a reader's cart.                                                                                            |
| Actors             | Registered Reader                                                                                                                               |
| Preconditions      | Reader is authenticated; product data is available.                                                                                             |
| Main Flow          | User selects add-to-cart; system submits reader ID, product ID, name, author, cover, prices, and quantity; row is saved; cart state is updated. |
| Alternate Flow     | Guest/local cart rows may be merged after successful login.                                                                                     |
| Validation Rules   | Reader ID must be a 24-character MongoDB ID; quantity is at least 1; duplicate reader/product pair is rejected by single-add flow.              |
| Success Outcome    | Product is available in cart.                                                                                                                   |
| Failure Conditions | Duplicate item, invalid payload, missing reader, or server error.                                                                               |

#### Feature ID: FR-014

#### Feature Name: Cart Management

| Attribute          | Specification                                                                                                                                                                                                        |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Description        | Allows readers to control cart selection, quantity, and removal before checkout.                                                                                                                                     |
| Actors             | Registered Reader                                                                                                                                                                                                    |
| Preconditions      | Reader is authenticated.                                                                                                                                                                                             |
| Main Flow          | User views cart; selects individual/all items; changes quantities; removes items or clears cart; system recalculates MRP, discount, sale total, and shipping display; user proceeds to checkout with confirmed rows. |
| Alternate Flow     | Empty cart displays an empty state.                                                                                                                                                                                  |
| Validation Rules   | Quantity cannot be lower than 1; checkout button is disabled when no item is selected.                                                                                                                               |
| Success Outcome    | Server cart reflects selected items and quantities.                                                                                                                                                                  |
| Failure Conditions | Update/delete failure, stale local state, or missing cart rows.                                                                                                                                                      |

#### Feature ID: FR-015

#### Feature Name: Delivery Address Management

| Attribute          | Specification                                                                                                                                                  |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Description        | Stores and selects reader delivery addresses.                                                                                                                  |
| Actors             | Registered Reader                                                                                                                                              |
| Preconditions      | Reader is authenticated.                                                                                                                                       |
| Main Flow          | User views addresses; creates or edits an address; selects district and dependent upazila; saves; may select an address for checkout or delete an address.     |
| Alternate Flow     | If no address exists, the creation form is displayed directly.                                                                                                 |
| Validation Rules   | Full name, email, phone, district, city/upazila, street address, and reader ID are required by the active form schema; city list depends on selected district. |
| Success Outcome    | Address is stored and available for checkout.                                                                                                                  |
| Failure Conditions | Invalid fields, address not found, or persistence error.                                                                                                       |

#### Feature ID: FR-016

#### Feature Name: Checkout and Order Creation

| Attribute          | Specification                                                                                                                                                                                                                                                                                         |
| ------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Description        | Creates an order from cart rows selected for checkout.                                                                                                                                                                                                                                                |
| Actors             | Registered Reader                                                                                                                                                                                                                                                                                     |
| Preconditions      | Reader is authenticated; at least one cart row is confirmed; a saved address and payment method are selected.                                                                                                                                                                                         |
| Main Flow          | 1. System displays address selection and summary. 2. User selects an address. 3. System calculates a displayed shipping charge. 4. User selects bKash. 5. User places order. 6. Server loads confirmed cart rows, calculates total, creates order, deletes confirmed rows, and creates bKash payment. |
| Alternate Flow     | For a non-bKash payment-mode value, the API returns the order directly, although only bKash is enabled in the screen.                                                                                                                                                                                 |
| Validation Rules   | Place Order is disabled without payment selection or address ID; server rejects an empty confirmed cart.                                                                                                                                                                                              |
| Success Outcome    | Order exists and user is redirected to bKash.                                                                                                                                                                                                                                                         |
| Failure Conditions | Empty cart, missing address/payment, order creation failure, or bKash creation failure.                                                                                                                                                                                                               |

#### Feature ID: FR-017

#### Feature Name: bKash Payment

| Attribute          | Specification                                                                                                                                                                                             |
| ------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Description        | Collects payment through bKash tokenized checkout.                                                                                                                                                        |
| Actors             | Registered Reader, bKash                                                                                                                                                                                  |
| Preconditions      | Order exists; bKash credentials and callback URL are configured.                                                                                                                                          |
| Main Flow          | System requests a payment session; user is redirected to bKash; bKash returns callback parameters; system executes payment; successful transaction details are saved; user is redirected to success page. |
| Alternate Flow     | Cancelled/failed provider status redirects to failure page.                                                                                                                                               |
| Validation Rules   | Currency is BDT; payment intent is sale; callback requires payment ID, order ID, and success status.                                                                                                      |
| Success Outcome    | Order transaction is marked complete and transaction details are shown.                                                                                                                                   |
| Failure Conditions | Token failure, provider failure, callback failure, order identifier mismatch, or declined/cancelled payment.                                                                                              |

#### Feature ID: FR-018

#### Feature Name: Reader Order History and Invoice

| Attribute          | Specification                                                                                                                                                                                                   |
| ------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Description        | Allows readers to review purchases and download order invoices.                                                                                                                                                 |
| Actors             | Registered Reader                                                                                                                                                                                               |
| Preconditions      | Reader is authenticated.                                                                                                                                                                                        |
| Main Flow          | User opens orders; system loads orders filtered by reader; order cards show order/payment/delivery information and products; user may download a PDF invoice; order query parameter may focus a specific order. |
| Alternate Flow     | Reader may retry bKash initiation from an order card when the UI action is available.                                                                                                                           |
| Validation Rules   | Reader filter must be a valid MongoDB ID for server aggregation.                                                                                                                                                |
| Success Outcome    | Reader sees personal order history and invoice document.                                                                                                                                                        |
| Failure Conditions | No orders, invalid reader ID, or PDF/data error.                                                                                                                                                                |

#### Feature ID: FR-019

#### Feature Name: Administrative Order Processing

| Attribute          | Specification                                                                                                                                                                                                                   |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Description        | Enables authorized administrators to search orders, review details, and change delivery status.                                                                                                                                 |
| Actors             | Administrator, Super Administrator                                                                                                                                                                                              |
| Preconditions      | Admin is authenticated and has order-page permission.                                                                                                                                                                           |
| Main Flow          | Admin searches or pages through orders; expands a row; reviews address, payment, totals, and products; selects Pending, ReadyToShip, Shipped, Delivered, or Cancel; confirms change; system updates order and sends status SMS. |
| Alternate Flow     | Cancelling a completed bKash order attempts a provider refund before final cancellation.                                                                                                                                        |
| Validation Rules   | Order database ID must be valid; status must be one of the available delivery states; refund requires payment ID and transaction ID.                                                                                            |
| Success Outcome    | Delivery status is updated; SMS is sent when reader phone exists.                                                                                                                                                               |
| Failure Conditions | Invalid/missing order, refund rejection, SMS failure, or server error.                                                                                                                                                          |

### 5.4 Reader Community and Profile

#### Feature ID: FR-020

#### Feature Name: Reader Profile Summary

| Attribute          | Specification                                                                                                                                                 |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Description        | Presents reader identity, biography, verification, and participation statistics.                                                                              |
| Actors             | Registered Reader                                                                                                                                             |
| Preconditions      | Reader is authenticated and profile exists.                                                                                                                   |
| Main Flow          | System loads reader profile plus total orders, delivered orders, processing orders, total stories, and total reviews; profile card displays available values. |
| Alternate Flow     | Missing optional profile values are omitted or shown with defaults.                                                                                           |
| Validation Rules   | Reader ID must resolve to a reader.                                                                                                                           |
| Success Outcome    | Reader sees an account overview.                                                                                                                              |
| Failure Conditions | Reader not found or data retrieval error.                                                                                                                     |

#### Feature ID: FR-021

#### Feature Name: Personal Information Management

| Attribute          | Specification                                                                                                                                        |
| ------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| Description        | Allows readers to update profile and personal information.                                                                                           |
| Actors             | Registered Reader                                                                                                                                    |
| Preconditions      | Reader is authenticated.                                                                                                                             |
| Main Flow          | User opens settings; edits name, birth date, gender, username, short bio, addresses, and profile image; submits changes; system updates reader data. |
| Alternate Flow     | User changes profile image using the media-selection dialog.                                                                                         |
| Validation Rules   | Name and username rules apply; short bio maximum is 120 characters; optional fields may be left blank according to active form schema.               |
| Success Outcome    | Updated profile values are persisted and displayed.                                                                                                  |
| Failure Conditions | Invalid input, duplicate username/email where applicable, or update failure.                                                                         |

#### Feature ID: FR-022

#### Feature Name: Phone Verification

| Attribute          | Specification                                                                                                                                                      |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Description        | Verifies a reader phone or records an alternate verified phone.                                                                                                    |
| Actors             | Registered Reader                                                                                                                                                  |
| Preconditions      | Reader exists; OTP can be delivered.                                                                                                                               |
| Main Flow          | User requests OTP; enters six-digit code; system matches phone and OTP; updates primary verification or alternate phone based on submitted reader ID; deletes OTP. |
| Alternate Flow     | OTP can be resent.                                                                                                                                                 |
| Validation Rules   | Phone/email required to request OTP; submitted OTP must match a non-expired record.                                                                                |
| Success Outcome    | Reader verification state or alternate phone is updated.                                                                                                           |
| Failure Conditions | Phone already used during uniqueness check, reader not found, invalid/expired OTP, or SMS failure.                                                                 |

#### Feature ID: FR-023

#### Feature Name: Change Password

| Attribute          | Specification                                                                                                                                                              |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Description        | Allows a reader to replace the current password.                                                                                                                           |
| Actors             | Registered Reader                                                                                                                                                          |
| Preconditions      | Reader is authenticated and knows current password.                                                                                                                        |
| Main Flow          | User enters current password, new password, and confirmation; system validates current password, rejects reuse, saves new hash, and clears reader session cookie.          |
| Alternate Flow     | User uses password reset when current password is unknown.                                                                                                                 |
| Validation Rules   | Current password must match; new password cannot equal current password; confirmation must match in the form; strong-password rules apply in shared validation where used. |
| Success Outcome    | Password changes and user must sign in again.                                                                                                                              |
| Failure Conditions | Reader not found, incorrect current password, reused password, validation error, or update failure.                                                                        |

#### Feature ID: FR-024

#### Feature Name: Book Review Management

| Attribute          | Specification                                                                                                                                                                   |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Description        | Allows readers to submit and edit book ratings and written reviews; admins can moderate review records.                                                                         |
| Actors             | Registered Reader, Administrator                                                                                                                                                |
| Preconditions      | Reader is authenticated; selected book exists.                                                                                                                                  |
| Main Flow          | Reader selects a book, gives rating 1–5, writes review, and submits; review is stored with reader and book snapshot; reader may edit; admin can list, edit/moderate, or delete. |
| Alternate Flow     | Public product page shows published reviews only.                                                                                                                               |
| Validation Rules   | Book selection required; rating 1–5; review required; reader ID must be valid.                                                                                                  |
| Success Outcome    | Review exists with default unpublished status until approved.                                                                                                                   |
| Failure Conditions | Invalid data, missing book/reader, or persistence failure.                                                                                                                      |

#### Feature ID: FR-025

#### Feature Name: Reader Story/Blog Management

| Attribute          | Specification                                                                                                                                                                                        |
| ------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Description        | Allows readers to create and edit Bengali story/blog content.                                                                                                                                        |
| Actors             | Registered Reader, Administrator                                                                                                                                                                     |
| Preconditions      | Reader is authenticated.                                                                                                                                                                             |
| Main Flow          | Reader enters title, category, image, and rich content; slug is generated/used; system checks duplicate slug and saves the story; reader can list and edit own stories; admin can list and moderate. |
| Alternate Flow     | User may select an image from reader media.                                                                                                                                                          |
| Validation Rules   | Title minimum 3 characters; category required; content minimum 100 characters; slug must be unique; reader ID required.                                                                              |
| Success Outcome    | Story exists with default unpublished status.                                                                                                                                                        |
| Failure Conditions | Duplicate slug, invalid content, missing reader, upload failure, or persistence error.                                                                                                               |

#### Feature ID: FR-026

#### Feature Name: Wishlist

| Attribute          | Specification                                                                                                                                                 |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Description        | Displays products saved to the reader's persisted wishlist state.                                                                                             |
| Actors             | Registered Reader                                                                                                                                             |
| Preconditions      | Reader is authenticated and wishlist state contains products.                                                                                                 |
| Main Flow          | Reader opens wishlist; system displays count and a subset of saved books; user can increase the number shown and use product/cart actions available on cards. |
| Alternate Flow     | Empty wishlist displays no saved items.                                                                                                                       |
| Validation Rules   | Wishlist is maintained in persisted client state; no dedicated wishlist API/model is implemented.                                                             |
| Success Outcome    | Saved products remain available in the browser's persisted application state.                                                                                 |
| Failure Conditions | Browser storage cleared, persisted state corrupted, or product data stale.                                                                                    |

### 5.5 Administration and Content Management

#### Feature ID: FR-027

#### Feature Name: Reusable Administration List Management

| Attribute          | Specification                                                                                                                                                                                      |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Description        | Provides common list behavior across admin resources.                                                                                                                                              |
| Actors             | Administrator, Super Administrator                                                                                                                                                                 |
| Preconditions      | Admin has page permission and list API returns data.                                                                                                                                               |
| Main Flow          | Admin views total count and table; searches; changes page size among 20, 50, 100, or 500; pages through results; selects rows; exports selected/all rows to CSV; edits or deletes when configured. |
| Alternate Flow     | Expandable details are shown for order rows.                                                                                                                                                       |
| Validation Rules   | Bulk delete requires selected IDs and confirmation controls; CSV serializes complex values as JSON text.                                                                                           |
| Success Outcome    | Admin can efficiently inspect and operate on records.                                                                                                                                              |
| Failure Conditions | Data load, export, edit, or delete failure.                                                                                                                                                        |

#### Feature ID: FR-028

#### Feature Name: Category Management

| Attribute          | Specification                                                                                                                                                       |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Description        | Maintains catalog/content categories.                                                                                                                               |
| Actors             | Authorized Administrator                                                                                                                                            |
| Preconditions      | Admin has category permission.                                                                                                                                      |
| Main Flow          | Admin enters Bengali and English names, unique slug, category type, status, position, description, and image; saves; can search/list/edit/delete/export categories. |
| Alternate Flow     | Existing image and values are loaded for edit.                                                                                                                      |
| Validation Rules   | Names required; slug at least 3 characters; type required; position numeric and at least 1; status required.                                                        |
| Success Outcome    | Category becomes available according to status and usage.                                                                                                           |
| Failure Conditions | Duplicate slug, invalid fields, delete conflict, or upload/API failure.                                                                                             |

#### Feature ID: FR-029

#### Feature Name: Author Management

| Attribute          | Specification                                                                                                                                                            |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Description        | Maintains author profiles used by books and public author pages.                                                                                                         |
| Actors             | Authorized Administrator                                                                                                                                                 |
| Preconditions      | Admin has author permission.                                                                                                                                             |
| Main Flow          | Admin enters Bengali/English name, slug, gender, status, social/contact details, date of birth, awards, biography, and photo; saves; can search/list/edit/delete/export. |
| Alternate Flow     | Existing author is loaded by ID or slug for editing.                                                                                                                     |
| Validation Rules   | Bengali name, English name, slug, and gender are required; slug unique; optional email/phone/profile fields accepted.                                                    |
| Success Outcome    | Author is available for product assignment and public display according to status.                                                                                       |
| Failure Conditions | Duplicate slug, invalid input, or persistence/media failure.                                                                                                             |

#### Feature ID: FR-030

#### Feature Name: Publisher / Publication Management

| Attribute          | Specification                                                                                                                                                                                                                         |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Description        | Maintains publisher profiles and discount information.                                                                                                                                                                                |
| Actors             | Authorized Administrator                                                                                                                                                                                                              |
| Preconditions      | Admin has publication permission.                                                                                                                                                                                                     |
| Main Flow          | Admin enters Bengali/English publication names, slug, publisher name, established year, website, contact, email, address, awards, description, logo, discount rates, front-page flag, and status; saves; can list/edit/delete/export. |
| Alternate Flow     | Existing publisher values and logo are loaded for editing.                                                                                                                                                                            |
| Validation Rules   | Bengali/English names and email required; slug lowercase letters/numbers/hyphens and unique; phone follows Bangladesh pattern when provided; discount values 0–100.                                                                   |
| Success Outcome    | Publisher is available for product assignment and public display.                                                                                                                                                                     |
| Failure Conditions | Duplicate slug/email, invalid URL/phone/discount, or persistence/media failure.                                                                                                                                                       |

#### Feature ID: FR-031

#### Feature Name: Product / Book Management

| Attribute          | Specification                                                                                                                                                                                                                                                                                                                                                                         |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Description        | Maintains complete book records, pricing, inventory, relationships, and media.                                                                                                                                                                                                                                                                                                        |
| Actors             | Authorized Administrator                                                                                                                                                                                                                                                                                                                                                              |
| Preconditions      | Author, publisher, and category records exist; admin has product permission.                                                                                                                                                                                                                                                                                                          |
| Main Flow          | Admin enters names and slug; selects category, publisher, author, status, and sale type; enters translator, series, pricing, discount, stock, preorder date, descriptions, year, edition, cover attributes, pages, ISBN, related books, SKU, reading age, language, dimensions, weight, country, color, cover image, and look-inside file; saves; can search/list/edit/delete/export. |
| Alternate Flow     | Related books can be filtered by author, publisher, or category before selection.                                                                                                                                                                                                                                                                                                     |
| Validation Rules   | Names, author, publisher, category, cover price, sale price, sale type, and status required; discount 0–100; stock non-negative; maximum three related books.                                                                                                                                                                                                                         |
| Success Outcome    | Product appears in eligible public catalog queries according to status.                                                                                                                                                                                                                                                                                                               |
| Failure Conditions | Invalid relationships, duplicate slug, invalid price/stock, upload failure, or persistence error.                                                                                                                                                                                                                                                                                     |

#### Feature ID: FR-032

#### Feature Name: Collection Management

| Attribute          | Specification                                                                                                                                                                                                |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Description        | Groups selected books into named promotional/editorial collections.                                                                                                                                          |
| Actors             | Authorized Administrator                                                                                                                                                                                     |
| Preconditions      | Products exist; admin has collection permission.                                                                                                                                                             |
| Main Flow          | Admin enters Bengali/English titles and slug; optionally filters product choices by category, publisher, author, and sale type; selects books; chooses image and status; saves; can list/edit/delete/export. |
| Alternate Flow     | Existing collection is loaded for editing.                                                                                                                                                                   |
| Validation Rules   | Titles, slug, status, image field, and selected books are validated by the active schema; book-selection validation requires each selected ID to satisfy configured length rule.                             |
| Success Outcome    | Collection can supply homepage sections and grouped product displays.                                                                                                                                        |
| Failure Conditions | Duplicate slug, no/invalid books, or persistence/media failure.                                                                                                                                              |

#### Feature ID: FR-033

#### Feature Name: CMS Page Management

| Attribute          | Specification                                                                                                               |
| ------------------ | --------------------------------------------------------------------------------------------------------------------------- |
| Description        | Maintains standalone public content pages.                                                                                  |
| Actors             | Authorized Administrator                                                                                                    |
| Preconditions      | Admin has page permission.                                                                                                  |
| Main Flow          | Admin enters title, URL slug, template, status, excerpt, description, and image; saves; can list/search/edit/delete/export. |
| Alternate Flow     | Existing page is loaded for edit.                                                                                           |
| Validation Rules   | Title and URL are required by form/model intent; URL is unique; status required.                                            |
| Success Outcome    | Page can be resolved through the shared public slug route.                                                                  |
| Failure Conditions | Duplicate URL, invalid input, or persistence/media failure.                                                                 |

#### Feature ID: FR-034

#### Feature Name: Slider Management

| Attribute          | Specification                                                                                                                           |
| ------------------ | --------------------------------------------------------------------------------------------------------------------------------------- |
| Description        | Maintains storefront slider records.                                                                                                    |
| Actors             | Authorized Administrator                                                                                                                |
| Preconditions      | Admin has slider permission.                                                                                                            |
| Main Flow          | Admin enters title, button text, redirect URL, accessibility alt text, category, status, and image; saves; can list/edit/delete/export. |
| Alternate Flow     | Existing slider is loaded for edit.                                                                                                     |
| Validation Rules   | Title 3–150; button text 2–50; valid URL; alt text 2–120; category and status required.                                                 |
| Success Outcome    | Slider is eligible for homepage display according to status.                                                                            |
| Failure Conditions | Invalid URL/text, missing media/category, or persistence error.                                                                         |

#### Feature ID: FR-035

#### Feature Name: Homepage Section Management

| Attribute          | Specification                                                                                                                                    |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| Description        | Configures ordered homepage product sections.                                                                                                    |
| Actors             | Authorized Administrator                                                                                                                         |
| Preconditions      | Referenced category, author, publisher, or collection exists.                                                                                    |
| Main Flow          | Admin enters section title, type, referenced entity, number of items, template, list order, and status; saves; sections are listed and editable. |
| Alternate Flow     | Existing section is loaded for edit.                                                                                                             |
| Validation Rules   | Section type determines selectable entity; list order is expected to be unique in the stored homepage document.                                  |
| Success Outcome    | Homepage API expands section into product data and displays sections by list order.                                                              |
| Failure Conditions | Invalid reference, duplicate list order, or persistence error.                                                                                   |

#### Feature ID: FR-036

#### Feature Name: Menu Management

| Attribute          | Specification                                                                                                                                                                                                          |
| ------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Description        | Configures header/footer navigation items and hierarchy.                                                                                                                                                               |
| Actors             | Authorized Administrator                                                                                                                                                                                               |
| Preconditions      | Admin has menu permission.                                                                                                                                                                                             |
| Main Flow          | Admin creates a menu item; selects route type, direct/dynamic route, menu type, parent item, placement, position, and active state; edits or deletes existing items; public header/footer consume active menu records. |
| Alternate Flow     | Item may be a parent with child records or a standalone link.                                                                                                                                                          |
| Validation Rules   | Item, type, and route type required; route may be blank depending on route type; parent optional; position numeric.                                                                                                    |
| Success Outcome    | Navigation changes are reflected in public menus.                                                                                                                                                                      |
| Failure Conditions | Invalid hierarchy/route, duplicate position behavior, or persistence error.                                                                                                                                            |

#### Feature ID: FR-037

#### Feature Name: Administrator and Role Management

| Attribute          | Specification                                                                                                                                                                                                                               |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Description        | Creates admin identities and assigns route-level permissions.                                                                                                                                                                               |
| Actors             | Super Administrator or authorized user/role administrator                                                                                                                                                                                   |
| Preconditions      | Role records exist for administrator assignment.                                                                                                                                                                                            |
| Main Flow          | Role manager creates role name, active status, and multiple admin-route permissions; administrator manager enters identity/contact/password/profile image and selects role; records can be listed, edited, deleted, searched, and exported. |
| Alternate Flow     | Existing admin can be edited without necessarily re-entering password.                                                                                                                                                                      |
| Validation Rules   | Admin full name, username, email, and role required; username/email unique; password rules apply on creation; role name minimum 2 characters; at least one route action expected by shared schema.                                          |
| Success Outcome    | Administrator can sign in and access matching admin routes.                                                                                                                                                                                 |
| Failure Conditions | Duplicate identity, invalid role/permissions, or persistence error.                                                                                                                                                                         |

#### Feature ID: FR-038

#### Feature Name: Site and SMS Configuration

| Attribute          | Specification                                                                                                                                                                                                                                      |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Description        | Maintains website identity, contact, delivery, social, footer, and SMS integration settings.                                                                                                                                                       |
| Actors             | Authorized Administrator                                                                                                                                                                                                                           |
| Preconditions      | Admin has settings/SMS permission.                                                                                                                                                                                                                 |
| Main Flow          | Admin updates site name/title, contacts, email, copyright, address, privacy text, descriptions, social URLs, footer menus, delivery charges, logo, favicon, and footer logo; admin also configures SMS API key, username, password, and sender ID. |
| Alternate Flow     | Existing settings are loaded into forms.                                                                                                                                                                                                           |
| Validation Rules   | Core site name/title/contact/email/copyright/logo/favicon are required by model; SMS credentials are required; delivery charges numeric.                                                                                                           |
| Success Outcome    | Public branding, metadata, footer, shipping display, OTP, and order SMS use configured values.                                                                                                                                                     |
| Failure Conditions | Invalid settings, missing media, bad credentials, or persistence error.                                                                                                                                                                            |

#### Feature ID: FR-039

#### Feature Name: Media Library and Upload

| Attribute          | Specification                                                                                                                                                                                                                      |
| ------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Description        | Allows administrators and forms to browse, upload, and select stored media.                                                                                                                                                        |
| Actors             | Administrator; Reader through reader-media-enabled forms                                                                                                                                                                           |
| Preconditions      | User can access a form/media screen; file storage is writable.                                                                                                                                                                     |
| Main Flow          | User opens media dialog; selects tab/type; may browse publisher folders, all publication media, general uploads, author photos, or reader media; uploads a file; selects image/file; selected path is returned to the parent form. |
| Alternate Flow     | Non-image file is represented by a generic box and filename.                                                                                                                                                                       |
| Validation Rules   | File is required for upload; storage destination depends on media type and entity ID. No explicit file-size or MIME allow-list is implemented.                                                                                     |
| Success Outcome    | File is stored and media metadata is created; form receives selected media.                                                                                                                                                        |
| Failure Conditions | No file, unsupported path context, write permission failure, or metadata failure.                                                                                                                                                  |

#### Feature ID: FR-040

#### Feature Name: Subscriber, Reader, Review, and Blog Administration

| Attribute          | Specification                                                                                                                                  |
| ------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Description        | Provides operational lists for customer/community records.                                                                                     |
| Actors             | Authorized Administrator                                                                                                                       |
| Preconditions      | Admin has corresponding page permission.                                                                                                       |
| Main Flow          | Admin lists and searches readers, reviews, and blogs; exports data; edits/deletes where configured; subscriber list displays email and status. |
| Alternate Flow     | Review and blog records can be filtered through API query parameters used by their pages/components.                                           |
| Validation Rules   | Review status determines public visibility; blog post status determines public visibility.                                                     |
| Success Outcome    | Community and customer data can be monitored and moderated.                                                                                    |
| Failure Conditions | Incomplete add/edit page composition, missing mutations, or API failure.                                                                       |

---

## 6. User Journeys

### 6.1 Reader Registration Journey

1. Guest opens `/auth/signup`.
2. Guest enters name, username, email, phone, password, and confirmation.
3. Client validates the form.
4. Server checks duplicate email, phone, and username.
5. Reader account is created and password is hashed.
6. Phone OTP is generated and sent.
7. Reader session is created immediately.
8. Reader is redirected to `/reader/myprofile`.
9. Reader may later verify phone through the account verification flow.

### 6.2 Reader Email Login Journey

1. Reader opens `/auth/signin`.
2. Reader keeps “Login with Email” selected.
3. Reader enters email and password.
4. Server verifies password.
5. Server returns reader profile and saved cart.
6. Browser stores reader profile in persisted state.
7. Guest/local cart rows, if present, are merged into the server cart.
8. Reader is redirected to a callback route or `/reader/myprofile`.

### 6.3 Reader Mobile Login Journey

1. Reader opens `/auth/signin`.
2. Reader selects “Login with Mobile.”
3. Reader enters phone number.
4. System confirms an account exists and sends OTP.
5. Reader enters six-digit OTP.
6. System verifies and deletes OTP.
7. Reader session and cart state are established.
8. Reader is redirected to the profile or requested callback.

### 6.4 Password Recovery Journey

1. Reader/admin selects forgot password.
2. User submits email, phone, or admin username as supported.
3. System finds account.
4. System generates a replacement password and saves its hash.
5. Replacement password is sent to available phone and email.
6. User signs in with replacement password.
7. Reader is expected to change password from settings.

### 6.5 Product Discovery Journey

1. User enters the homepage or product list.
2. User may use category navigation, menu links, author/publisher links, or header search.
3. User may filter by publisher, category, year, and price.
4. User may sort and change layout.
5. User opens a product.
6. User reviews pricing, availability, metadata, related books, and reviews.
7. Authenticated reader adds product to cart or wishlist.

### 6.6 Purchase and Checkout Journey

1. Reader signs in.
2. Reader adds one or more books to cart.
3. Reader opens `/cart`.
4. Reader selects items for checkout.
5. Reader adjusts quantities if needed.
6. Reader reviews MRP, discount, subtotal, and displayed shipping.
7. Reader selects “Proceed to Checkout.”
8. Reader selects or creates a delivery address.
9. Reader selects bKash.
10. “Place Order” becomes enabled.
11. System creates the order from confirmed cart rows.
12. Selected cart rows are removed.
13. Reader is redirected to bKash.
14. bKash returns to application callback.
15. Application executes payment.
16. Reader sees success or failure page.
17. Reader can review the order under `/reader/order`.

### 6.7 Reader Address Journey

1. Reader opens `/reader/address` or checkout.
2. System loads saved addresses.
3. If none exist, address form is shown.
4. Reader enters recipient name, email, phone, district, upazila, street, and optional title.
5. Upazila options update based on district.
6. Reader saves address.
7. Address list refreshes.
8. During checkout, reader selects an address card.

### 6.8 Review Submission Journey

1. Reader opens `/reader/review`.
2. Reader starts a new review.
3. Reader selects a book.
4. Book information is loaded into the form.
5. Reader selects rating from 1 to 5.
6. Reader writes review content.
7. System creates the review with unpublished status.
8. Admin may edit/moderate the review.
9. Published review appears on product pages.

### 6.9 Reader Story Journey

1. Reader opens `/reader/blog`.
2. Reader opens the story form.
3. Reader enters Bengali title and category.
4. Reader selects/uploads an image.
5. Reader writes at least 100 characters of content.
6. System checks unique slug and saves story.
7. Story remains unpublished by default.
8. Admin reviews/edits publication status.
9. Published story becomes available publicly.

### 6.10 Admin Catalog Management Journey

1. Admin signs in at `/control-admin/signin`.
2. System redirects to `/admin/dashboard`.
3. Admin selects a permitted resource.
4. Admin searches or pages through existing records.
5. Admin selects Add or Edit.
6. Admin completes fields and selects media.
7. Client and server validate data.
8. Record is created or updated.
9. Admin returns to list and may export or delete records.

### 6.11 Admin Order Processing Journey

1. Authorized admin opens `/admin/orders`.
2. Admin searches by order/customer-related text.
3. Admin expands an order.
4. Admin reviews shipping, payment, amounts, and products.
5. Admin selects a new delivery status.
6. Admin confirms the change.
7. For eligible bKash cancellations, system requests refund.
8. System updates order.
9. System sends status SMS to reader.

### 6.12 Role Assignment Journey

1. Super admin opens role management.
2. Super admin creates or edits a role.
3. System provides route-based permission options generated from admin pages.
4. Super admin selects permitted routes and status.
5. Super admin creates/edits an administrator and assigns the role.
6. Administrator signs in.
7. Admin provider compares requested pathname against assigned permissions.
8. Matching pages display; non-matching pages display access denied.

---

## 7. Business Rules

### 7.1 Identity and Authentication Rules

| Rule ID | Business Rule                                                               |
| ------- | --------------------------------------------------------------------------- |
| BR-001  | Reader email and username must be unique.                                   |
| BR-002  | Reader phone is checked for duplication during registration.                |
| BR-003  | Administrator username and email must be unique.                            |
| BR-004  | Passwords are stored as hashes and are not returned to users.               |
| BR-005  | Reader and admin sessions are separate and use separate cookies.            |
| BR-006  | Reader/admin sessions expire after 24 hours.                                |
| BR-007  | Changing reader password invalidates the current reader cookie.             |
| BR-008  | A new password cannot equal the current reader password.                    |
| BR-009  | Password reset replaces the password immediately with a generated password. |
| BR-010  | Reader registration creates a session before OTP verification is completed. |
| BR-011  | OTP records expire automatically; the stored expiry is 10 minutes.          |
| BR-012  | A successfully used OTP is deleted.                                         |

### 7.2 Catalog Rules

| Rule ID | Business Rule                                                                                                                                    |
| ------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| BR-013  | Product must reference an author, publisher, and category.                                                                                       |
| BR-014  | Product must have cover price, sale price, sale type, and status.                                                                                |
| BR-015  | Product discount must be between 0 and 100.                                                                                                      |
| BR-016  | Product stock cannot be negative.                                                                                                                |
| BR-017  | Product can have no more than three related books through the active form schema.                                                                |
| BR-018  | Product public visibility is controlled by numeric status filtering in storefront calls.                                                         |
| BR-019  | Author, publisher, category, collection, product, blog, and page slugs/URLs are expected to identify records uniquely within their own resource. |
| BR-020  | Shared public slug resolution prioritizes publisher, then author, then category, then page, then search.                                         |
| BR-021  | Publisher discount values must be between 0 and 100.                                                                                             |
| BR-022  | Homepage sections are displayed by ascending list order.                                                                                         |
| BR-023  | Homepage section content source is collection, category, author, or publisher.                                                                   |

### 7.3 Cart and Order Rules

| Rule ID | Business Rule                                                                                              |
| ------- | ---------------------------------------------------------------------------------------------------------- |
| BR-024  | One product cannot be added twice through the single-item cart-add endpoint for the same reader.           |
| BR-025  | Cart quantity must be at least one.                                                                        |
| BR-026  | Only cart rows marked confirmed are included in order creation.                                            |
| BR-027  | Checkout requires a selected delivery address and payment method.                                          |
| BR-028  | bKash is the only enabled checkout payment choice.                                                         |
| BR-029  | Order amount equals confirmed cart item price × quantity plus submitted shipping charge.                   |
| BR-030  | Confirmed cart rows are deleted after order creation.                                                      |
| BR-031  | Numeric business order IDs begin at 1000 when no prior order exists.                                       |
| BR-032  | Transaction status defaults to Pending.                                                                    |
| BR-033  | Delivery status defaults to Pending.                                                                       |
| BR-034  | Available delivery status transitions are not formally constrained; admin can select any displayed status. |
| BR-035  | Cancelling a completed bKash order triggers a refund attempt when payment identifiers exist.               |
| BR-036  | Order delivery-status change sends an SMS when the reader has a phone number.                              |
| BR-037  | Product stock is not automatically decremented by order creation.                                          |

### 7.4 Shipping Rules

| Rule ID | Business Rule                                                                                                                                    |
| ------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| BR-038  | Displayed base shipping is 50 for Dhaka, 60 for “Dhaka Sub Urban,” and 90 for other districts when corresponding API response fields are absent. |
| BR-039  | An additional 5 is added for each group of two books beyond the first book, based on persisted cart count.                                       |
| BR-040  | Shipping charge used by order creation is submitted by the client rather than independently recalculated from server settings.                   |

### 7.5 Content and Moderation Rules

| Rule ID | Business Rule                                                                                 |
| ------- | --------------------------------------------------------------------------------------------- |
| BR-041  | New book reviews default to unpublished status.                                               |
| BR-042  | Review rating must be from 1 to 5.                                                            |
| BR-043  | New reader stories/blogs default to unpublished status.                                       |
| BR-044  | Reader story content must contain at least 100 characters under the active shared validation. |
| BR-045  | Reader story title must contain at least 3 characters.                                        |
| BR-046  | Reader story slug must not duplicate an existing blog slug.                                   |
| BR-047  | Public product review display requests published reviews.                                     |
| BR-048  | Public blog listing can request published posts.                                              |

### 7.6 Administration Rules

| Rule ID | Business Rule                                                                                          |
| ------- | ------------------------------------------------------------------------------------------------------ |
| BR-049  | Admin-page access is matched against route patterns stored on the assigned role.                       |
| BR-050  | One hard-coded role ID bypasses route permission checks and is treated as super administrator.         |
| BR-051  | Admin tables support server-side pagination and selectable rows.                                       |
| BR-052  | CSV export exports selected rows when any are selected; otherwise it exports supplied/all loaded data. |
| BR-053  | Bulk deletion is available only when the table is configured with a delete API endpoint.               |
| BR-054  | Active public navigation is generated from menu records.                                               |

### 7.7 Media Rules

| Rule ID | Business Rule                                                                          |
| ------- | -------------------------------------------------------------------------------------- |
| BR-055  | Media storage location is selected from media purpose and optional entity ID.          |
| BR-056  | Publisher book media may be grouped under publisher-specific folders.                  |
| BR-057  | Reader media may be grouped under reader-specific folders.                             |
| BR-058  | Upload creates both a physical file and a media metadata record.                       |
| BR-059  | No explicit file-size limit or MIME allow-list is enforced by the active upload route. |

---

## 8. Screen Specifications

### 8.1 Public and Authentication Screens

| Page Name                  | URL                     | Purpose                                                         | Accessible By          | Inputs / Filters                                                                 | Actions                                                                                      | Outputs                                               |
| -------------------------- | ----------------------- | --------------------------------------------------------------- | ---------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | ----------------------------------------------------- |
| Homepage                   | `/`                     | Main storefront discovery page                                  | Guest, Reader          | Header search; menu/category navigation                                          | Open books, authors, publishers, categories, blogs, configured sections                      | Sliders, sections, product cards, reviews, ads, blogs |
| Reader Sign In             | `/auth/signin`          | Authenticate by email/password or mobile OTP; reset password    | Guest                  | Email/password; phone; OTP; account identifier                                   | Switch login mode, submit, resend OTP, forgot password, register                             | Session, messages, redirect, merged cart              |
| Reader Sign Up             | `/auth/signup`          | Create reader account                                           | Guest                  | Name, username, email, phone, password, confirmation                             | Register, navigate to sign-in                                                                | Reader account and profile redirect                   |
| Admin Sign In              | `/control-admin/signin` | Authenticate administrators                                     | Guest/Admin logged out | Username/email, password; reset identifier                                       | Login, remember checkbox display, forgot password, cancel reset                              | Admin session and dashboard redirect                  |
| Admin Sign Up              | `/control-admin/signup` | Route exists but renders reader registration                    | Guest                  | Reader registration fields                                                       | Register                                                                                     | Creates reader, not admin; functionally inconsistent  |
| Product List               | `/product`              | Browse complete product catalog                                 | Guest, Reader          | Search parameters, category, publisher, year, price, sorting, layout, pagination | Apply/clear filters, change layout/sort/page, open product                                   | Product list and totals                               |
| Product Detail             | `/product/:slug`        | View detailed book information                                  | Guest, Reader          | None; review actions may be offered through components                           | Add to cart/wishlist, open author/publisher/category/related books, view reviews/look-inside | Product details and review summary                    |
| Legacy Product Redirect    | `/products/:slug`       | Redirect legacy product URL                                     | Guest, Reader          | Slug                                                                             | Automatic redirect                                                                           | Canonical product detail                              |
| Dynamic Entity/Search Page | `/:slug`                | Render publisher, author, category, CMS page, or search results | Guest, Reader          | Filters/sort/pagination on entity product lists                                  | Browse products/content                                                                      | Entity profile/content or search results              |
| Blog Detail                | `/blog/:slug`           | Read a story/blog                                               | Guest, Reader          | Comment field is visual only                                                     | View related blog and reaction/comment counts                                                | Blog content, author, date, counts                    |
| Cart                       | `/cart`                 | Manage server cart and checkout selection                       | Reader                 | Item checkboxes, select all, quantities                                          | Remove, clear, select, change quantity, proceed                                              | Item totals, discount, shipping, selected count       |
| Checkout                   | `/checkout`             | Select address/payment and create order                         | Reader                 | Address selection/form, bKash selection                                          | Add/edit/select address, place order                                                         | Order creation, bKash redirect, success dialog        |
| Payment Success            | `/payment/success`      | Confirm successful payment                                      | Reader/payment return  | Transaction/order query values                                                   | Copy transaction value, open orders                                                          | Success confirmation                                  |
| Payment Failure            | `/payment/failure`      | Inform user of failed/cancelled payment                         | Reader/payment return  | Error/order query values                                                         | Navigate to orders                                                                           | Failure message                                       |

### 8.2 Reader Account Screens

| Page Name  | URL                 | Purpose                                   | Inputs                                                                                                    | Actions                                                         | Outputs                                                 |
| ---------- | ------------------- | ----------------------------------------- | --------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------- | ------------------------------------------------------- |
| My Profile | `/reader/myprofile` | Reader account overview                   | None                                                                                                      | Navigate reader menu                                            | Identity, bio, verification and totals                  |
| Settings   | `/reader/setting`   | Update personal profile and security data | Name, DOB, gender, username, bio, addresses, image; password/security fields through contained components | Save profile, select media, request/verify OTP, change password | Updated profile or session logout after password change |
| Addresses  | `/reader/address`   | Maintain delivery addresses               | Title, name, email, phone, district, upazila, street                                                      | Add, edit, delete                                               | Saved address cards                                     |
| Orders     | `/reader/order`     | View personal order history               | Optional order ID query                                                                                   | View details, download invoice, payment retry where available   | Order cards/statistics and PDF invoice                  |
| Reviews    | `/reader/review`    | Maintain reader reviews                   | Book, rating, review                                                                                      | Create/edit review, select book                                 | Reader reviews and review form                          |
| Stories    | `/reader/blog`      | Maintain reader stories                   | Title, category, image, content                                                                           | Create/edit/delete through available controls                   | Story statistics/list and form                          |
| Wishlist   | `/reader/wishlist`  | View locally persisted saved books        | Number-to-show state                                                                                      | Load more, product/cart card actions                            | Saved product list/count                                |

### 8.3 Administration Screens

All admin pages require the `book_admin_token` cookie for navigation and a matching assigned route permission, except the privileged role bypass.

| Page Name              | URL(s)                                                         | Purpose                           | Main Inputs / Filters                                                      | Main Actions / Outputs                                          |
| ---------------------- | -------------------------------------------------------------- | --------------------------------- | -------------------------------------------------------------------------- | --------------------------------------------------------------- |
| Admin Root             | `/admin`                                                       | Entry redirect                    | None                                                                       | Redirects to dashboard                                          |
| Dashboard              | `/admin/dashboard`                                             | Present overview and shortcuts    | Period dropdown is visual                                                  | Static demonstration stats/chart/orders/top books; quick links  |
| Category List          | `/admin/category`                                              | Manage categories                 | Search, pagination, page size, row selection                               | CSV export, add, edit, delete, bulk delete                      |
| Category Add/Edit      | `/admin/category/add`, `/admin/category/edit/:id`              | Create/update category            | Names, slug, type, status, position, description, image                    | Save category                                                   |
| Author List            | `/admin/author`                                                | Manage authors                    | Search, pagination, selection                                              | CSV export, add, edit, delete                                   |
| Author Add/Edit        | `/admin/author/add`, `/admin/author/edit/:id`                  | Create/update author              | Names, slug, social, email, phone, DOB, status, awards, bio, gender, image | Save author                                                     |
| Product List           | `/admin/product`                                               | Manage books                      | Search, pagination, selection                                              | CSV export, add, edit, delete                                   |
| Product Add/Edit       | `/admin/product/add`, `/admin/product/edit/:id`                | Create/update complete book       | Catalog relationships, pricing, inventory, metadata, descriptions, media   | Save product                                                    |
| Publication List       | `/admin/publication`                                           | Manage publishers                 | Search, pagination, selection                                              | CSV export, add, edit, delete                                   |
| Publication Add/Edit   | `/admin/publication/add`, `/admin/publication/edit/:id`        | Create/update publisher           | Names, slug, contact/profile, discounts, status, image                     | Save publisher                                                  |
| Collection List        | `/admin/collection`                                            | Manage collections                | Search, pagination, selection                                              | CSV export, add, edit, delete                                   |
| Collection Add/Edit    | `/admin/collection/add`, `/admin/collection/edit/:id`          | Create/update collection          | Titles, slug, book filters, selected books, image, status                  | Save collection                                                 |
| CMS Page List          | `/admin/page`                                                  | Manage public pages               | Search, pagination, selection                                              | CSV export, add, edit, delete                                   |
| CMS Page Add/Edit      | `/admin/page/add`, `/admin/page/edit/:id`                      | Create/update page                | Title, URL, template, status, excerpt, content, image                      | Save page                                                       |
| Blog List              | `/admin/blog`                                                  | Monitor/moderate blogs            | Search, pagination, selection                                              | CSV export, edit, delete                                        |
| Blog Add               | `/admin/blog/add`                                              | Intended blog creation            | Currently category fields                                                  | Current page renders category form; not a valid blog-add screen |
| Blog Edit              | `/admin/blog/edit/:id`                                         | Edit blog                         | Blog fields/status                                                         | Save blog                                                       |
| Administrator List     | `/admin/administrator`                                         | Manage admin accounts             | Search, pagination, selection                                              | CSV export, add, edit, delete                                   |
| Administrator Add/Edit | `/admin/administrator/add`, `/admin/administrator/edit/:id`    | Create/update admin               | Name, username, phone, email, password/confirmation, role, image           | Save administrator                                              |
| Role List              | `/admin/role`                                                  | Manage roles                      | Search, pagination, selection                                              | CSV export, add, edit, delete                                   |
| Role Add/Edit          | `/admin/role/add`, `/admin/role/edit/:id`                      | Assign route permissions          | Role name, multi-route permission list, status                             | Save role                                                       |
| Slider List            | `/admin/slider`                                                | Manage sliders                    | Search, pagination, selection                                              | CSV export, add, edit, delete                                   |
| Slider Add/Edit        | `/admin/slider/add`, `/admin/slider/edit/:id`                  | Create/update slider              | Title, button, URL, alt, category, status, image                           | Save slider                                                     |
| Homepage Settings      | `/admin/homesetting/add`                                       | Create and list homepage sections | Section type/entity/title/count/template/order/status                      | Save section; list/edit/delete sections                         |
| Homepage Section Edit  | `/admin/homesetting/edit/:id`                                  | Edit section                      | Existing section fields                                                    | Save changes                                                    |
| Menus                  | `/admin/menus`                                                 | Configure navigation              | Menu item, route type/route, type, parent, place, position, active         | Add/edit/delete; paginate                                       |
| Orders                 | `/admin/orders`                                                | Process orders                    | Search, pagination, expandable rows, delivery status                       | View details, update status, refund eligible cancellation       |
| Readers                | `/admin/readers`                                               | Review reader accounts            | Search, pagination                                                         | Export/view list; edit controls depend on table configuration   |
| Reviews                | `/admin/review`                                                | Moderate reviews                  | Pagination/list                                                            | Export, edit/delete where configured                            |
| Review Add/Edit        | `/admin/review/add`, `/admin/review/edit/:id`                  | Intended review management        | Currently product fields                                                   | Current pages render product form; functionally inconsistent    |
| Media                  | `/admin/media`                                                 | Browse and upload media           | Media tab, publisher folder/entity                                         | Upload, browse, select/view                                     |
| Media Edit             | `/admin/media/edit/:id`                                        | Intended media editing            | Alt/media fields                                                           | References missing media show/edit APIs                         |
| Site Settings          | `/admin/setting/update`                                        | Configure site                    | Identity, contacts, footer, social, delivery charges, logos                | Save site settings                                              |
| SMS Gateway            | `/admin/smsgateway/add`, `/admin/smsgateway/edit/:id`          | Configure SMS provider            | API key, username, password, sender                                        | Add/list/edit/delete gateway                                    |
| Subscribers            | `/admin/subscribers`                                           | View subscriber records           | Pagination                                                                 | View/export subscriber list                                     |
| Coupon List/Add/Edit   | `/admin/coupon`, `/admin/coupon/add`, `/admin/coupon/edit/:id` | Intended coupon management        | Code, discount, minimum, validity                                          | UI exists; no backing model/API                                 |

### 8.4 Common Administration Table Controls

- Total record count.
- Search input with clear control.
- CSV download.
- Back button.
- Add/see-all button when configured.
- Server-side pagination.
- Rows-per-page choices: 20, 50, 100, 500.
- Row selection and selected-row count.
- Edit action.
- Single delete.
- Bulk delete when configured.
- Expandable rows for orders.

---

## 9. API Functional Requirements

### 9.1 API Response Expectations

- Mutation APIs commonly return `success`, `statusCode`, `message`, and `data`.
- List APIs commonly return `data`, `total`, `page`, `limit`, and `totalPages`.
- Some APIs return raw arrays/documents or provider payloads.
- bKash callback APIs redirect rather than return a normal JSON result.

### 9.2 Authentication APIs

| Endpoint                      | Purpose                                                | Request Data                                | Response Data                             | Access Control  |
| ----------------------------- | ------------------------------------------------------ | ------------------------------------------- | ----------------------------------------- | --------------- |
| `POST /api/auth/register`     | Register and sign in reader                            | Full name, username, email, phone, password | Reader profile, success message, cookie   | Public          |
| `POST /api/auth/login`        | Reader email login                                     | Email, password                             | Reader profile, carts, cookie             | Public          |
| `POST /api/auth/send-otp`     | Send OTP to existing reader or uniqueness-check target | Phone/email, optional `check`               | Success, message, and currently OTP value | Public          |
| `POST /api/auth/otp`          | Verify OTP and sign in                                 | Phone, OTP                                  | Reader profile, carts, cookie             | Public          |
| `POST /api/auth/resend-otp`   | Resend OTP                                             | Phone/email                                 | Success/message                           | Public          |
| `POST /api/auth/reset-pass`   | Replace password and notify account                    | Account identifier, admin indicator         | Success/message                           | Public          |
| `PUT /api/auth/update-pass`   | Change reader password                                 | Reader ID, old password, new password       | Success/message; clears cookie            | Intended reader |
| `POST /api/auth/logout`       | Clear reader cookie                                    | None                                        | Success/message                           | Reader          |
| `GET /api/auth/check`         | Verify reader token                                    | Cookie                                      | Authentication status                     | Reader cookie   |
| `POST /api/auth/admin-login`  | Authenticate admin                                     | Username/email, password                    | Admin profile and cookie                  | Public          |
| `POST /api/auth/admin-logout` | Clear admin cookie                                     | None                                        | Success/message                           | Admin           |
| `POST /api/auth/varify-email` | Verify email flow                                      | Verification payload                        | Success/message                           | Reader          |

### 9.3 Standard Management APIs

| Resource          | Endpoints                                                                                                           | Functional Request Data                                 | Functional Response                                          | Intended Access                          |
| ----------------- | ------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- | ------------------------------------------------------------ | ---------------------------------------- |
| Authors           | `GET /api/author`; `GET /show/:id_slug`; `POST /add`; `PUT /edit/:id`; `DELETE /delete`                             | Author fields; list filters; IDs for delete             | Author list/detail or mutation result                        | Public reads; admin writes               |
| Publishers        | `GET /api/publisher`; `GET /all`; `GET /show/:id_slug`; `POST /add`; `PUT /edit/:id`; `DELETE /delete`              | Publisher profile/discounts; filters; delete IDs        | Publisher list/detail or mutation result                     | Public reads; admin writes               |
| Categories        | `GET /api/category`; `GET /show/:id_slug`; `POST /add`; `PUT /edit/:id`; `DELETE /delete`                           | Category fields; filters; delete IDs                    | Category list/detail or mutation result                      | Public reads; admin writes               |
| Collections       | `GET /api/collection`; `GET /show/:id_slug`; `POST /add`; `PUT /edit/:id`; `DELETE /delete`                         | Collection fields/book IDs; filters                     | Collection list/detail or mutation result                    | Public reads; admin writes               |
| Products          | `GET /api/products`; `GET /show/:id_slug`; `GET /show-pro/:id_slug`; `POST /add`; `PUT /edit/:id`; `DELETE /delete` | Product data; search/filter/sort/pagination; delete IDs | Joined catalog list, detail, review summary, mutation result | Public reads; admin writes               |
| Blogs             | `GET /api/blog`; `GET /show/:id_slug`; `POST /add`; `PUT /edit/:id`; `DELETE /delete`                               | Blog content/status/owner; filters                      | Blog list/detail or mutation result                          | Public/reader reads; reader/admin writes |
| Pages             | `GET /api/page`; `GET /show/:id_slug`; `POST /add`; `PUT /edit/:id`; `DELETE /delete`                               | Page fields and IDs                                     | Page list/detail or mutation result                          | Public reads; admin writes               |
| Sliders           | `GET /api/slider`; `GET /show/:id_slug`; `POST /add`; `PUT /edit/:id`; `DELETE /delete`                             | Slider fields/status/filter                             | Slider list/detail or mutation result                        | Public reads; admin writes               |
| Homepage settings | `GET /api/homepagesetting`; `GET /show/:id_slug`; `POST /add`; `PUT /edit/:id`; `DELETE /delete`                    | Section fields/reference/order/status                   | Expanded homepage data or mutation result                    | Public read; admin writes                |
| Roles             | `GET /api/role`; `GET /show/:id_slug`; `POST /add`; `PUT /edit/:id`; `DELETE /delete`                               | Role name/actions/status                                | Role list/detail or mutation result                          | Admin                                    |
| Administrators    | `GET /api/administrator`; `GET /show/:id_slug`; `POST /add`; `PUT /edit/:id`; `DELETE /delete`                      | Admin identity/role/password/image                      | Admin list/detail or mutation result                         | Admin                                    |
| SMS Gateway       | `GET /api/smsgateway`; `GET /show/:id_slug`; `POST /add`; `PUT /edit/:id`; `DELETE /delete`                         | SMS credentials                                         | Gateway data or mutation result                              | Intended admin/server                    |

### 9.4 Product Listing Query Requirements

| Query                                   | Function                                                          |
| --------------------------------------- | ----------------------------------------------------------------- |
| `page`, `limit`                         | Pagination                                                        |
| `q`                                     | Bengali/English product-name search                               |
| `status`                                | Publication status                                                |
| `new=true`                              | Newest products                                                   |
| `sort`                                  | `def`, `lowToHigh`, `highToLow`, `asc`, `des`, `latest`, `oldest` |
| `categoryId`, `authorId`, `publisherId` | Direct relation filters                                           |
| `categories`, `publishers`, `years`     | Comma-separated public filters                                    |
| `min-price`, `max-price`                | Sale-price range                                                  |
| `category`                              | JSON array of category IDs for related-category selection         |

### 9.5 Cart, Address, Order, and Payment APIs

| Endpoint                                | Purpose                       | Request Data                                     | Response Data                   | Intended Access               |
| --------------------------------------- | ----------------------------- | ------------------------------------------------ | ------------------------------- | ----------------------------- |
| `GET /api/cart?id=:readerId`            | Load reader cart              | Reader ID query                                  | Cart rows                       | Reader                        |
| `POST /api/cart/add`                    | Add one item                  | Reader/product snapshot and quantity             | Mutation result                 | Reader                        |
| `POST /api/cart/add-array`              | Merge guest cart              | Array of cart rows                               | Mutation result                 | Reader login flow             |
| `PUT /api/cart/update`                  | Select/unselect rows          | Product IDs, confirmation flag, reader context   | Mutation result                 | Reader                        |
| `PUT /api/cart/updateqty`               | Change quantity               | Reader/product and quantity data                 | Mutation result                 | Reader                        |
| `DELETE /api/cart/delete`               | Delete cart rows              | Product IDs and reader context                   | Mutation result                 | Reader                        |
| `GET /api/contectaddress/show/:user_id` | Load reader addresses         | Reader ID path                                   | Address list                    | Reader                        |
| `GET /api/contectaddress/edit/:id`      | Load one address              | Address ID                                       | Address detail                  | Reader                        |
| `POST /api/contectaddress/add`          | Create address                | Address fields                                   | Mutation result                 | Reader                        |
| `PUT /api/contectaddress/update/:id`    | Update address                | Address fields                                   | Mutation result                 | Reader                        |
| `DELETE /api/contectaddress/delete`     | Delete address                | ID(s)                                            | Mutation result                 | Reader                        |
| `GET /api/order`                        | List/search orders            | Pagination, search, reader filter                | Orders, product details, totals | Reader/admin depending filter |
| `POST /api/order/create`                | Create order                  | Reader, selected address, payment mode, shipping | Order or payment URL            | Reader                        |
| `POST /api/order/edit`                  | Change delivery status/refund | Order ID, delivery status                        | Updated order                   | Admin                         |
| `POST /api/bkash/create`                | Create bKash session          | Amount, order ID                                 | Provider payment URL/data       | Order/reader flow             |
| `GET /api/bkash/callback`               | Execute payment               | Provider query parameters                        | Redirect                        | bKash callback                |
| `GET /api/payment`                      | List generic payment records  | Pagination                                       | Payment records                 | Intended admin                |

### 9.6 Reader and Community APIs

| Endpoint                            | Purpose                       | Request/Query                          | Response                              | Intended Access     |
| ----------------------------------- | ----------------------------- | -------------------------------------- | ------------------------------------- | ------------------- |
| `GET /api/readers`                  | Reader administration list    | Search/pagination                      | Reader rows and totals                | Admin               |
| `GET /api/readers/show/:id`         | Reader profile and statistics | Reader ID                              | Reader plus order/story/review totals | Reader/admin        |
| `PUT /api/readers/edit/:id`         | Update reader                 | Profile fields                         | Mutation result                       | Reader/admin        |
| `PUT /api/readers/update/:id`       | Alternate reader update       | Reader fields                          | Mutation result                       | Reader/admin        |
| `POST /api/readers/verify`          | Verify OTP                    | Phone, OTP, optional reader ID         | Verification result                   | Reader              |
| `GET /api/bookreview`               | List reviews                  | Book, reader, status, pagination       | Joined reviews and totals             | Public/reader/admin |
| `GET /api/bookreview/show/:id`      | Review detail                 | Review ID                              | Review                                | Reader/admin        |
| `POST /api/bookreview/add`          | Create review                 | Reader, book snapshot, rating, content | Mutation result                       | Reader              |
| `PUT /api/bookreview/edit/:id`      | Update/moderate review        | Review fields/status                   | Mutation result                       | Reader/admin        |
| `DELETE /api/bookreview/delete/:id` | Delete one review             | Review ID                              | Mutation result                       | Reader/admin        |
| `DELETE /api/bookreview/delete-all` | Bulk-delete reviews           | IDs                                    | Mutation result                       | Admin               |
| `GET /api/comments`                 | Read/filter comments          | Entity/reader/status/pagination        | Joined comments and totals            | Public/admin        |
| `GET /api/reaction`                 | List reaction records         | Pagination                             | Reactions and totals                  | Public/admin        |
| `GET /api/activitylog`              | List reader activities        | Pagination/filter                      | Activity log and reader data          | Intended admin      |

### 9.7 Navigation, Settings, Options, and Media APIs

| Endpoint                                                    | Purpose                          | Request/Query                         | Response                | Intended Access                 |
| ----------------------------------------------------------- | -------------------------------- | ------------------------------------- | ----------------------- | ------------------------------- |
| `GET /api/menus`                                            | Build public menu hierarchy      | Active status                         | Menu tree               | Public                          |
| `GET /api/menus/list`                                       | Admin menu list                  | Type/status/pagination                | Menu rows/totals        | Admin                           |
| `POST /api/menus/add`                                       | Create menu item                 | Menu fields                           | Mutation result         | Admin                           |
| `PUT /api/menus/edit/:id`                                   | Edit menu                        | Menu fields                           | Mutation result         | Admin                           |
| `DELETE /api/menus/delete`                                  | Delete menu                      | IDs                                   | Mutation result         | Admin                           |
| `GET /api/siteSetting`                                      | Load public/operational settings | None                                  | Site settings           | Public/server                   |
| `PUT /api/siteSetting/edit`                                 | Update site settings             | Site fields                           | Mutation result         | Admin                           |
| `GET /api/options`                                          | Load lightweight form options    | Model and relation filters            | Option records          | Admin/forms                     |
| `GET /api/permissions`                                      | Generate admin route choices     | None                                  | Labels and route values | Admin                           |
| `GET /api/actions`                                          | Load stored action definitions   | None                                  | Action records          | Admin                           |
| `GET /api/serachBySlug/:slug`                               | Resolve public slug              | Slug                                  | Entity type and data    | Public                          |
| `GET /api/media`                                            | Browse media metadata            | Type, purpose, entity, pagination     | Media records           | Admin/forms                     |
| `GET /api/readermedia`                                      | Browse reader media metadata     | Pagination                            | Reader media            | Reader/admin                    |
| `POST /api/upload`                                          | Store file and metadata          | Multipart file, entity ID, media type | Media record            | Admin/reader forms              |
| `POST /api/sign-cloudinary`                                 | Sign Cloudinary upload           | Signing parameters                    | Signature data          | Intended authenticated uploader |
| `GET /api/defaultimages`                                    | Load default image settings      | Pagination                            | Default-image records   | Public/admin                    |
| `GET /api/ads`                                              | Load ads                         | Image/filter options                  | Advertisement records   | Public/admin                    |
| `GET /api/library`                                          | List libraries                   | Slug/pagination                       | Library records         | Public                          |
| `GET /api/library/show/:id_slug`                            | Library detail                   | ID/slug                               | Library record          | Public                          |
| `GET /api/subscription`                                     | List subscribers                 | Pagination                            | Subscriber records      | Admin                           |
| `GET /api/tag`, `GET /api/blogtag`, `GET /api/blogcategory` | Load tags/categories             | Pagination where applicable           | Taxonomy records        | Public/admin                    |

### 9.8 Access-Control Qualification

The “Intended Access” column describes the business role implied by pages and workflows. The current implementation does not consistently enforce reader/admin authorization inside every API route. Direct API security therefore does not fully satisfy the intended functional access model.

---

## 10. Validation Requirements

### 10.1 Authentication Validation

| Field            | Rules                                                                                                        |
| ---------------- | ------------------------------------------------------------------------------------------------------------ |
| Full name        | Trimmed; minimum 2 or 3 depending form; maximum 100                                                          |
| Username         | Minimum 3; unique for readers/admins                                                                         |
| Email            | Valid email syntax; reader/admin uniqueness where stored                                                     |
| Phone            | Commonly 11–15 characters; publisher contact uses Bangladesh mobile pattern when supplied                    |
| Password         | 8–128; at least one lowercase, uppercase, number, and special character in registration/shared strong schema |
| Confirm password | Must match password                                                                                          |
| OTP              | Exactly six numeric digits                                                                                   |
| Short bio        | Maximum 120                                                                                                  |

### 10.2 Catalog Validation

| Entity            | Required/Important Rules                                                                |
| ----------------- | --------------------------------------------------------------------------------------- |
| Product           | Bengali/English names; author, publisher, category; cover/sale price; sale type; status |
| Product price     | Non-negative                                                                            |
| Product discount  | 0–100                                                                                   |
| Product stock     | Non-negative                                                                            |
| Related books     | Maximum 3 in product form                                                               |
| Category          | Names, slug, type, status, position                                                     |
| Author            | Bengali/English name, slug, gender                                                      |
| Publisher         | Bengali/English name, slug, email; discounts 0–100                                      |
| Publisher website | Valid URL when provided                                                                 |
| Publisher phone   | Bangladesh phone format when provided                                                   |
| Collection        | Titles, slug, selected books, status; image field included                              |
| Slider            | Title 3–150, button text 2–50, valid URL, alt text 2–120, category/status               |
| Review            | Review text required; rating 1–5                                                        |
| Reader blog       | Title ≥3, category required, content ≥100, unique slug                                  |
| Menu              | Item, type, route type required                                                         |

### 10.3 Address Validation

- Reader ID must be a 24-character hexadecimal MongoDB identifier.
- Full name is required.
- Valid email is required by the active address form.
- Phone is required.
- District is required.
- City/upazila is required.
- Street address is required and must meet shared minimum length.
- Upazila options are constrained to the selected district.

### 10.4 Upload Validation

Current implemented validation:

- A file must be provided.
- Media type determines storage purpose.
- Entity ID may determine subfolder.

Not implemented:

- Maximum file size.
- Allowed MIME types.
- Allowed extensions.
- Image-dimension limits.
- Virus/malware scanning.
- Duplicate filename prevention.
- Sanitized/renamed filename in the active route.

### 10.5 Search and Query Validation

- Search text used by primary searchable APIs is escaped before regular-expression matching.
- Pagination defaults are applied when page or limit is absent.
- Product filter IDs are converted for joins and must contain valid MongoDB IDs.
- Product category relation query expects valid JSON when the special `category` parameter is used.

### 10.6 Validation Consistency Constraints

- Shared Zod schema contains repeated field definitions, and later definitions govern the final schema shape.
- Model requirements and UI validation are not fully aligned for every entity.
- Several endpoints return a business `statusCode` in JSON without always setting the HTTP response status to the same value.

---

## 11. Notifications

### 11.1 Email Notifications

| Event                      | Recipient       | Content                                              |
| -------------------------- | --------------- | ---------------------------------------------------- |
| OTP when email is supplied | Reader          | OTP verification code                                |
| Password reset             | Reader or admin | Generated replacement password and login instruction |

Email is sent through configured SMTP credentials. No order-confirmation, invoice, shipping, marketing, or welcome email is implemented.

### 11.2 SMS Notifications

| Event                                      | Recipient          | Content                                    |
| ------------------------------------------ | ------------------ | ------------------------------------------ |
| Registration/mobile login/verification OTP | Reader phone       | Six-digit OTP                              |
| Password reset                             | Reader/admin phone | Generated replacement password             |
| Ready to ship                              | Reader             | Order confirmed; tracking link will follow |
| Shipped                                    | Reader             | Order shipped and reader-order-page link   |
| Delivered                                  | Reader             | Delivery confirmation                      |
| Cancelled                                  | Reader             | Cancellation confirmation                  |

A “returned” SMS template exists but is not reachable through the implemented delivery-status choices.

### 11.3 System Notifications

- Success toasts after successful form mutations.
- Error toasts after failed operations.
- Upload failure JSON message.
- Confirmation dialogs for deletion, CSV export, and order-status changes.
- Loading states for forms, data tables, media, and navigation.
- Payment success/failure pages.
- Access-denied component for unauthorized admin pages.

### 11.4 Message Constraints

- OTP message states validity of 120 seconds, while stored OTP expiry is 10 minutes.
- Some source messages contain encoding artifacts or spelling inconsistencies.
- SMS sending depends on an SMS gateway record returned by the application.

---

## 12. Reporting Requirements

### 12.1 Implemented Reports and Exports

| Report/Output                                   | Availability | Filters/Selection                      | Export                              |
| ----------------------------------------------- | ------------ | -------------------------------------- | ----------------------------------- |
| Generic admin resource list                     | Implemented  | Search, page, page size; selected rows | CSV                                 |
| Product list                                    | Implemented  | Search/pagination through admin list   | CSV                                 |
| Category list                                   | Implemented  | Search/pagination                      | CSV                                 |
| Author list                                     | Implemented  | Search/pagination                      | CSV                                 |
| Publisher list                                  | Implemented  | Search/pagination                      | CSV                                 |
| Collection list                                 | Implemented  | Search/pagination                      | CSV                                 |
| Blog list                                       | Implemented  | Search/pagination                      | CSV                                 |
| Reader list                                     | Implemented  | Search/pagination                      | CSV                                 |
| Review list                                     | Implemented  | Pagination and API filters             | CSV where table supplies data       |
| Administrator/role/page/slider/subscriber lists | Implemented  | Search/pagination as configured        | CSV                                 |
| Order list                                      | Implemented  | Search/pagination                      | CSV button appears when data exists |
| Reader invoice                                  | Implemented  | Per order                              | PDF                                 |

### 12.2 Reader Statistics

Reader profile APIs calculate:

- Total orders
- Delivered orders
- Orders in processing states
- Total stories
- Total reviews

Reader profile/order/blog headers display these values or derived presentation values.

### 12.3 Dashboard Statistics

The admin dashboard visually presents:

- Total books
- Total orders
- Revenue
- Customers
- Weekly sales chart
- Recent orders
- Top-selling books

These values are hard-coded and are not live reports. The period selector, “View All,” and “Export Report” controls do not execute reporting queries/actions.

### 12.4 Reporting Gaps

Not implemented:

- Live revenue reporting.
- Date-range report filters.
- Sales by product/category/publisher/author.
- Payment reconciliation report.
- Refund report.
- Inventory/low-stock report.
- Tax report.
- Customer cohort or retention report.
- Scheduled reports.
- Server-generated full-dataset CSV beyond the data supplied to the current table.

---

## 13. Security Requirements

### 13.1 Authentication

- Reader and admin credentials shall be checked against separate account collections.
- Passwords shall be hashed using bcrypt.
- Reader and admin JWTs shall be signed with the configured secret.
- Session cookies shall be HTTP-only.
- Production cookies shall be secure.
- Cookies shall use SameSite Lax.
- Session duration shall be 24 hours.

### 13.2 Authorization

- `/reader/*` shall require reader cookie presence for page navigation.
- `/admin/*` shall require admin cookie presence for page navigation.
- Admin page content shall be checked against role route permissions.
- Super-admin role shall bypass normal page permission checks in the current implementation.

### 13.3 Session Handling

- Reader logout clears reader cookie and persisted reader state.
- Admin logout clears admin cookie and persisted admin state.
- Reader password change clears reader cookie.
- Reader authentication check verifies token signature/expiry and clears stale reader state when invalid.

### 13.4 Security Limitations

| Area               | Current Limitation                                                                                |
| ------------------ | ------------------------------------------------------------------------------------------------- |
| API authorization  | Sensitive route handlers do not consistently verify reader/admin token or permissions.            |
| Proxy validation   | Protected-page proxy checks cookie presence, not token validity.                                  |
| Admin RBAC         | Page-level permission check is client-side; API permissions are not consistently enforced.        |
| Super admin        | Privilege depends on a hard-coded database role ID.                                               |
| SMS gateway        | Gateway credentials can be returned by a GET API used by server SMS logic.                        |
| OTP response       | OTP send endpoint currently includes OTP in its JSON response.                                    |
| File uploads       | No size/type/malware controls; original filenames are used.                                       |
| CSRF               | No explicit CSRF token mechanism is implemented.                                                  |
| Rate limiting      | No login, OTP, reset, upload, or API rate limiting is implemented.                                |
| Shipping integrity | Order shipping amount is supplied by client.                                                      |
| Ownership checks   | Reader ID can be supplied in several API requests without consistent token-to-owner verification. |

### 13.5 Required Security Outcome

For production acceptance, the intended access model requires server-side token verification, ownership checks, and role permission checks on every protected mutation and sensitive read endpoint.

---

## 14. Non-Functional Requirements

### 14.1 Performance

Implemented characteristics:

- Product, order, review, reader, and other lists use server-side pagination.
- Homepage data is requested in parallel.
- MongoDB connection is cached across requests.
- React Query caches remote data.
- Search inputs use debouncing in key lists/search interfaces.
- Images use Next.js image handling in many screens.

Constraints:

- Some option APIs load all records without pagination.
- Homepage section expansion may issue multiple database queries.
- Media view requests up to 100 records.
- File writes are synchronous.
- Large page-size option of 500 may increase response/render time.

### 14.2 Availability

- Application availability depends on Next.js server, MongoDB, media storage, and configured integrations.
- Login by OTP depends on SMS provider availability.
- Password reset may depend on SMS and SMTP.
- Checkout depends on bKash.
- No offline mode, queue, retry service, or graceful integration-degradation policy is implemented.

### 14.3 Scalability

- Stateless application sessions are represented by signed cookies.
- MongoDB supports horizontal/managed scaling.
- Local filesystem media creates multi-instance and serverless limitations.
- Sequential order ID generation is not concurrency-safe.
- Mixed string/ObjectId relationships complicate indexing and high-volume aggregation.

### 14.4 Usability

- Responsive public and admin layouts are implemented.
- Product filters move into a mobile side sheet.
- Loading skeletons/spinners are used.
- Toast messages provide immediate feedback.
- Searchable selects support large option lists.
- Bengali and English labels/content are supported.
- Several messages/labels contain spelling or text-encoding artifacts that reduce clarity.

### 14.5 Accessibility

Implemented:

- Many controls use accessible Radix UI primitives.
- Images commonly include alt text.
- Slider administration requires alt text.
- Forms commonly provide labels.

Limitations:

- Some clickable containers are not semantic buttons.
- Some icon-only controls may lack accessible names.
- Color contrast and keyboard behavior have not been verified by automated accessibility tests.
- Rich text and custom media controls require formal WCAG review.

### 14.6 Security

- Password hashing, HTTP-only cookies, secure production cookies, input schemas, and escaped searches are implemented.
- Security is constrained by API authorization, ownership, rate-limit, upload, and secret-exposure issues listed in Section 13.

### 14.7 Maintainability

- Functional areas are divided into route, component, hook, model, and utility folders.
- Reusable data tables and form controls reduce duplication.
- No automated tests, migration system, seed system, or working lint gate is currently available.
- Multiple naming/spelling inconsistencies increase maintenance risk.

---

## 15. Assumptions and Constraints

### 15.1 Evidence-Based Assumptions

1. The primary operating market is Bangladesh, based on BDT currency, bKash, Bangladesh district/upazila data, Bengali content, and Bangladesh phone validation.
2. Administrators are created by existing authorized administrators because no valid admin self-registration flow is implemented.
3. New review and blog records require moderation because their models default to unpublished.
4. Production media may be intended for a sibling `public_html` directory because the active upload route writes there.

### 15.2 Technical and Functional Constraints

1. Database name is fixed as `bookmark_db`.
2. bKash is the only active payment method.
3. Local filesystem storage requires a persistent writable server.
4. Coupon management is incomplete.
5. Admin dashboard data is static.
6. Blog comments and reactions are read/display-only in the current UI.
7. Wishlist is browser-persisted and has no server data model.
8. No automated stock reduction or reservation occurs.
9. No database migration or seed workflow exists.
10. No automated test suite exists.
11. ESLint currently fails while loading configuration, before source validation.
12. No formal deployment or rollback workflow is committed.
13. Several APIs depend on absolute base URL configuration.
14. Some IDs are stored as strings and converted during queries.
15. Missing referenced author/category/publisher records can remove products from joined results.
16. Order numeric ID generation may collide under simultaneous orders.
17. bKash callback order identifier handling may not match the stored order identifier used for update.
18. Refund logic uses inconsistent transaction-status field spelling.
19. OTP response and timing behavior require security correction.
20. Site-setting delivery field names used by the shipping hook do not directly match the model field names, causing fallback charges to be used unless the API maps them.

### 15.3 Data Constraints

- A useful installation requires pre-existing administrators, roles, site settings, SMS gateway, and catalog data.
- Unique indexes can reject duplicate slug, email, username, order ID, or token key values.
- Deleting referenced catalog data may leave invalid string references in products.

### 15.4 Operational Constraints

- SMS provider credentials and balance must remain valid.
- SMTP account must allow configured secure transport.
- bKash callback must be publicly reachable.
- Uploaded files and MongoDB must be backed up together.

---

## 16. Future Enhancements

The following enhancements are consistent with the present system design but are not current requirements.

### 16.1 Security and Platform

1. Enforce JWT verification and ownership/RBAC in all protected APIs.
2. Replace hard-coded super-role ID with configurable role capability.
3. Add rate limiting for authentication, OTP, reset, search, upload, and payment APIs.
4. Stop returning OTP values from API responses.
5. Add CSRF protection for cookie-authenticated mutations.
6. Move SMS credentials to server-only configuration.
7. Add audit logs for admin changes.
8. Add file type/size restrictions, filename sanitization, and malware scanning.

### 16.2 Commerce

1. Complete cash-on-delivery support.
2. Add Nagad, Rocket, and card payments.
3. Implement coupons and promotional-code redemption.
4. Recalculate shipping server-side.
5. Add stock reservation and decrement.
6. Add return, replacement, and refund workflows.
7. Integrate courier tracking.
8. Add order confirmation and invoice email.
9. Add payment reconciliation.

### 16.3 Customer and Community

1. Persist wishlist server-side.
2. Implement blog comment creation, replies, moderation, and reporting.
3. Implement interactive reactions with one reaction per reader.
4. Add reader notifications center.
5. Add verified-author claim workflow screens.
6. Add newsletter subscription and unsubscribe flows.
7. Add account deletion and privacy-data export.

### 16.4 Administration and Reporting

1. Replace dashboard demo data with live statistics.
2. Implement date-range sales and revenue reports.
3. Add inventory and low-stock reporting.
4. Add product, category, author, and publisher performance reports.
5. Add refund and payment reports.
6. Add full-dataset server-side exports.
7. Complete coupon, media-edit, blog-add, and review-edit screens.
8. Add bulk status updates and import workflows.

### 16.5 Quality and Operations

1. Add unit, integration, and end-to-end tests.
2. Repair ESLint configuration and add formatting.
3. Add database migrations and seed scripts.
4. Add CI/CD with build, test, security, and deployment gates.
5. Add structured logging, monitoring, and error tracking.
6. Move media to Cloudinary or object storage for scalable deployment.
7. Add backup, restore, and rollback procedures.
8. Conduct WCAG accessibility testing and remediation.

---

## Approval

| Role                  | Name | Signature | Date |
| --------------------- | ---- | --------- | ---- |
| Client Representative |      |           |      |
| Product Owner         |      |           |      |
| Project Manager       |      |           |      |
| Technical Lead        |      |           |      |
