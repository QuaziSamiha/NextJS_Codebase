# Next.js Architecture Audit — Folder Structure & Naming Convention Reference

> **Scope:** This document covers the complete folder structure audit, all identified issues, the proposed naming convention standard, and the full file-naming system for this codebase. It is a planning document — nothing here has been changed yet. Implement at your own pace.

---

## Table of Contents

1. [Phase 1 — Current Structure Map](#phase-1--current-structure-map)
2. [Issues Detected](#issues-detected)
3. [Naming Convention Standard](#naming-convention-standard)
4. [The Three-Part Filename System](#the-three-part-filename-system)
5. [Applied Examples — Every File Type](#applied-examples--every-file-type)

---

## Phase 1 — Current Structure Map

### Root Level

```
NextJS_Codebase/
├── src/                          ✅ Source root
├── public/images/                ✅ Static assets
├── documentation/                ✅ Project docs
├── claude-info/                  ⚠️  AI assistant files — non-standard folder at root
├── .env.development              ✅
├── .env.development.local        ✅
├── .env.office                   ⚠️  Non-standard env name (not a Next.js convention)
├── .env.production               ✅
├── next.config.ts                ✅ TypeScript config — modern
├── tsconfig.json                 ✅
├── components.json               ✅ shadcn/ui config
├── eslint.config.mjs             ✅
├── postcss.config.mjs            ✅
└── README.md                     ✅
```

---

### src/ — Full Annotated Tree

```
src/
│
├── app/                                         ✅ Next.js App Router root
│   ├── [locale]/                                ✅ i18n dynamic segment (next-intl)
│   │   ├── layout.tsx                           ✅ Root locale layout
│   │   ├── loading.tsx                          ✅ Root loading state
│   │   ├── error.tsx                            ✅ Root error boundary
│   │   ├── not-found.tsx                        ✅ 404 handler
│   │   ├── favicon.ico                          ⚠️  WRONG — belongs at app/ root, not [locale]/
│   │   │
│   │   ├── (auth)/                              ✅ Auth route group
│   │   │   ├── layout.tsx                       ✅
│   │   │   ├── loading.tsx                      ✅
│   │   │   ├── _components/AuthHeroPanel.tsx    ✅ Underscore = non-route collocated component
│   │   │   ├── signin/page.tsx                  ✅
│   │   │   ├── signup/page.tsx                  ✅
│   │   │   ├── forgot-password/page.tsx         ✅
│   │   │   └── otp-verification/page.tsx        ✅
│   │   │
│   │   ├── (public)/                            ✅ Public-facing route group
│   │   │   ├── layout.tsx                       ✅
│   │   │   ├── page.tsx                         ✅ Homepage
│   │   │   ├── (blog)/blog/page.tsx             ✅
│   │   │   ├── (blog)/blog-details/[slug]/page.tsx  ✅
│   │   │   ├── (cart)/my-cart/page.tsx          ✅
│   │   │   ├── (cart)/checkout/page.tsx         ✅
│   │   │   ├── (product)/product/page.tsx       ✅
│   │   │   └── (product)/product-details/[slug]/page.tsx  ✅
│   │   │
│   │   ├── (customer)/                          ✅ Authenticated customer route group
│   │   │   ├── layout.tsx                       ✅
│   │   │   ├── my-account/page.tsx              ✅
│   │   │   ├── my-order/page.tsx                ✅
│   │   │   └── wishlist/page.tsx                ✅
│   │   │
│   │   ├── (dashboard)/                         ✅ Admin route group
│   │   │   ├── layout.tsx                       ✅
│   │   │   └── dashboard/                       ⚠️  REDUNDANT — (dashboard)/dashboard/ doubles the name
│   │   │       ├── blog/page.tsx
│   │   │       ├── category/page.tsx
│   │   │       ├── contact/page.tsx
│   │   │       ├── home/page.tsx
│   │   │       ├── order/page.tsx
│   │   │       ├── product/page.tsx
│   │   │       ├── set-up/page.tsx
│   │   │       └── user/page.tsx
│   │   │
│   │   └── (ErrorPage)/                         ⚠️  PascalCase route group — must be (error-pages)
│   │       ├── error/page.tsx
│   │       ├── forbidden/page.tsx
│   │       ├── maintenance/page.tsx
│   │       ├── network-error/page.tsx
│   │       ├── rate-limit/page.tsx
│   │       └── unauthorized/page.tsx
│   │
│   ├── api/auth/[...nextauth]/route.ts          ✅ NextAuth catch-all
│   ├── favicon.ico                              ✅ Correct location
│   ├── global-error.tsx                         ✅
│   └── not-found.tsx                            ✅
│
├── components/                                  ✅ Shared/reusable UI — separate from modules
│   ├── ui/                                      ✅ shadcn/ui generated — DO NOT RENAME
│   │
│   ├── layout/                                  ✅ Layout shells
│   │   ├── brand/LogoIcon.tsx                   ✅
│   │   ├── footer/Footer.tsx                    ✅
│   │   ├── navbar/Navbar.tsx                    ✅
│   │   ├── navbar/NavLink.tsx                   ✅
│   │   ├── navbar/LanguageSwitcher.tsx           ✅
│   │   ├── navbar/SearchProductsDialog.tsx       ✅
│   │   ├── sidebar/DashboardSidebar.tsx          ✅
│   │   ├── sidebar/CustomerSidebar.tsx           ✅
│   │   └── topbar/DashboardNavbar.tsx            ⚠️  MISMATCH — folder topbar/ but file says DashboardNavbar
│   │
│   ├── form/                                    ✅ Reusable form components
│   │   ├── InputField.tsx
│   │   ├── PasswordField.tsx
│   │   ├── SingleSelectSearch.tsx
│   │   ├── SubmitButton.tsx
│   │   ├── SwitchField.tsx
│   │   ├── TextAreaField.tsx
│   │   ├── TextEditor.tsx
│   │   ├── index.ts                             ✅ Barrel export
│   │   └── file-upload/
│   │       ├── MultipleMediaInput.tsx
│   │       ├── SingleMediaInput.tsx
│   │       └── helpers/mediaHelper.ts           ⚠️  Should be media.helpers.ts (dot-convention)
│   │
│   ├── data-display/
│   │   ├── carousel/ContinuousCarousel.tsx      ✅
│   │   ├── carousel/CustomAutoCarousel.tsx      ✅
│   │   ├── pagination/CustomPagination.tsx      ✅
│   │   └── table/
│   │       ├── CustomTable.tsx                  ✅
│   │       ├── Pagination.tsx                   ⚠️  DUPLICATE — CustomPagination exists in pagination/
│   │       ├── PaginationSkeleton.tsx
│   │       └── TableSkeleton.tsx
│   │
│   ├── primitives/                              ✅ Low-level reusable UI atoms
│   │   ├── AddButton.tsx
│   │   ├── CustomModalPrimary.tsx
│   │   ├── CustomTabGroup.tsx
│   │   ├── QuantityCounter.tsx
│   │   ├── UserAccountDropdown.tsx
│   │   └── tooltip/
│   │       ├── CustomTooltip.tsx
│   │       └── CustomTooltipPrimary.tsx         ⚠️  AMBIGUOUS — two tooltips, naming doesn't explain the difference
│   │
│   └── feedback/                               ✅
│       ├── errors/ErrorBoundary.tsx             ✅
│       ├── errors/ErrorPageLayout.tsx           ✅
│       ├── errors/Forbidden.tsx                 ✅
│       ├── errors/Unauthorized.tsx              ✅
│       ├── errors/index.ts                      ✅
│       ├── loading/LoadingPage.tsx              ✅
│       └── placeholders/UnderDevelopment.tsx    ✅
│
├── modules/                                    ✅ Feature modules — self-contained domain units
│   │
│   ├── auth/                                   ✅ Most complete module
│   │   ├── actions/auth.actions.ts             ✅
│   │   ├── config/auth.config.ts               ✅
│   │   ├── constants/auth.constants.ts         ✅
│   │   ├── hooks/useLogin.ts                   ✅
│   │   ├── hooks/useSignUp.ts                  ✅
│   │   ├── hooks/useSocialAuth.ts              ✅
│   │   ├── schemas/signin.schema.ts            ✅
│   │   ├── schemas/signup.schema.ts            ✅
│   │   ├── schemas/forgot-password.schema.ts   ✅
│   │   ├── services/auth.service.ts            ✅
│   │   ├── types/auth.types.ts                 ✅
│   │   ├── types/next-auth.d.ts                ✅ Type augmentation
│   │   ├── utils/auth.utils.ts                 ✅
│   │   ├── utils/jwt.utils.ts                  ✅
│   │   ├── signin/SignIn.tsx                   ⚠️  Views sit at module root — should be under public/signin/
│   │   ├── signup/SignUp.tsx                   ⚠️  Same issue
│   │   ├── forgot-password/ForgotPassword.tsx  ⚠️  Same issue
│   │   └── otp-verification/OtpVerification.tsx ⚠️  Same issue
│   │
│   ├── blog/
│   │   ├── dashboard/Blog.tsx                  ✅
│   │   ├── dashboard/AddBlog.tsx               ✅
│   │   ├── dashboard/EditBlog.tsx              ✅
│   │   ├── dashboard/ViewBlog.tsx              ✅
│   │   ├── dashboard/blog.columns.tsx          ✅
│   │   ├── public/blog/Blog.tsx                ✅
│   │   ├── public/blog-details/BlogDetails.tsx ✅
│   │   ├── public/blog-details/RelatedBlog.tsx ✅
│   │   ├── schemas/blog.schema.ts              ✅
│   │   └── types/blog.types.ts                 ✅
│   │   MISSING: hooks/ folder
│   │
│   ├── cart/
│   │   ├── hooks/useCart.ts                    ✅
│   │   ├── public/Cart.tsx                     ✅
│   │   ├── public/CartItemRow.tsx              ✅
│   │   ├── public/EmptyCart.tsx                ✅
│   │   ├── public/OrderSummary.tsx             ✅
│   │   └── types/cart.types.ts                 ✅
│   │
│   ├── category/
│   │   ├── dashboard/Category.tsx              ✅
│   │   ├── dashboard/AddCategory.tsx           ✅
│   │   ├── dashboard/EditCategory.tsx          ✅
│   │   ├── dashboard/ViewCategory.tsx          ✅
│   │   ├── dashboard/category.columns.tsx      ✅
│   │   ├── hooks/useCategory.ts               ✅
│   │   ├── hooks/usePublicCategory.ts         ✅
│   │   ├── schemas/category.schema.ts          ✅
│   │   └── types/category.types.ts             ✅
│   │
│   ├── checkout/
│   │   ├── constants/checkout.constants.ts     ✅
│   │   ├── public/Checkout.tsx                 ✅
│   │   ├── public/CheckoutSummary.tsx          ✅
│   │   ├── public/PaymentMethodSelector.tsx    ✅
│   │   ├── public/PromoCodeInput.tsx           ✅
│   │   ├── schemas/checkout.schema.ts          ✅
│   │   └── types/checkout.types.ts             ✅
│   │   MISSING: hooks/ folder
│   │
│   ├── home/
│   │   ├── dashboard/Home.tsx                  ✅
│   │   ├── data/home.data.ts                   ⚠️  data/ is a unique pattern — no other module uses it
│   │   ├── hooks/usePublicHome.ts              ✅
│   │   ├── public/Home.tsx                     ✅
│   │   ├── public/ProductCardSkeleton.tsx      ⚠️  WRONG MODULE — belongs in product/
│   │   ├── public/promotion-product/           ✅
│   │   └── types/home.types.ts                 ✅
│   │
│   ├── order/                                  ⚠️  INCOMPLETE
│   │   ├── dashboard/Order.tsx
│   │   └── public/my-order/MyOrder.tsx
│   │   MISSING: types/, hooks/, schemas/
│   │
│   ├── product/
│   │   ├── constants/product.constants.tsx     ⚠️  Extension wrong — no JSX, should be .ts
│   │   ├── dashboard/Product.tsx               ✅
│   │   ├── dashboard/AddProduct.tsx            ✅
│   │   ├── dashboard/EditProduct.tsx           ✅
│   │   ├── dashboard/ViewProduct.tsx           ✅
│   │   ├── dashboard/ProductVariant.tsx        ✅
│   │   ├── dashboard/product.columns.tsx       ✅
│   │   ├── hooks/useAdminProduct.ts            ✅
│   │   ├── hooks/useProductFilter.ts           ✅
│   │   ├── hooks/usePublicProduct.ts           ✅
│   │   ├── public/product/Product.tsx          ✅
│   │   ├── public/product-details/ProductDetails.tsx ✅
│   │   ├── schemas/product.schema.ts           ✅
│   │   └── types/product.types.ts              ✅
│   │
│   ├── user/
│   │   ├── dashboard/User.tsx                  ✅
│   │   ├── hooks/useUser.ts                    ✅
│   │   ├── my-account/MyAccount.tsx            ⚠️  Should be under public/my-account/
│   │   └── types/user.types.ts                 ✅
│   │   MISSING: schemas/, services/
│   │
│   └── wishlist/
│       ├── hooks/useWishlist.ts                ✅
│       ├── public/Wishlist.tsx                 ✅
│       ├── public/WishlistCard.tsx             ✅
│       ├── public/EmptyWishlist.tsx            ✅
│       └── types/wishlist.types.ts             ✅
│
├── hooks/                                      ✅ Shared global hooks
│   ├── api/useGet.ts                           ✅
│   ├── api/useGetAll.ts                        ✅
│   ├── api/usePatch.ts                         ✅
│   ├── api/usePost.ts                          ✅
│   ├── storage/useStorageCollection.ts         ✅
│   ├── table/useTableModals.ts                 ✅
│   └── useNavigationMetadata.ts               ⚠️  Flat file at root — should be hooks/navigation/
│
├── lib/                                        ✅ Infrastructure / adapters
│   ├── axios/axiosInstance.ts                  ✅
│   ├── schemas/phone.schema.ts                 ⚠️  Shared schema mixed with module schemas — ambiguous location
│   ├── storage/
│   │   ├── cookie.adapter.ts                   ⚠️  DUPLICATE — two cookie adapter files
│   │   ├── cookieStorage.adapter.ts            ⚠️  Same concern
│   │   ├── localStorage.adapter.ts             ✅
│   │   ├── sessionStorage.adapter.ts           ✅
│   │   ├── storage.interface.ts                ✅
│   │   └── index.ts                            ✅
│   ├── utils/cookies.utils.ts                  ✅
│   ├── utils/error.utils.ts                    ✅
│   ├── utils/string.utils.ts                   ✅
│   ├── utils/text.utils.ts                     ✅
│   └── utils.ts                                ✅ shadcn cn() helper — DO NOT RENAME OR MOVE
│
├── config/env.config.ts                        ✅
│
├── constants/
│   ├── api/auth.api.ts                         ⚠️  Missing .constants suffix (see section 4)
│   ├── api/blog.api.ts                         ⚠️  Same
│   ├── api/category.api.ts                     ⚠️  Same
│   ├── api/combo.api.ts                        ⚠️  Same
│   ├── api/contact.api.ts                      ⚠️  Same
│   ├── api/inventory.api.ts                    ⚠️  Same
│   ├── api/order.api.ts                        ⚠️  Same
│   ├── api/product.api.ts                      ⚠️  Same
│   ├── api/user.api.ts                         ⚠️  Same
│   ├── api/version.ts                          ⚠️  Missing domain and suffix
│   ├── api/index.ts                            ✅
│   ├── common.constants.ts                     ✅
│   ├── navigation.constants.ts                 ✅
│   └── routes.constants.ts                     ✅
│
├── providers/
│   ├── NextAuthProvider.tsx                    ✅
│   └── QueryProvider.tsx                       ✅
│
├── services/api.service.ts                     ⚠️  Ambiguous — global service vs module services
│
├── i18n/
│   ├── navigation.ts                           ✅ next-intl router helpers (not a constants file)
│   ├── request.ts                              ✅
│   └── routing.ts                              ✅
│
├── messages/en.json                            ✅
├── messages/th.json                            ✅
├── styles/globals.css                          ✅
│
├── types/                                      ✅ Global shared types
│   ├── index.ts                                ✅
│   ├── api/request.types.ts                    ✅
│   ├── api/response.types.ts                   ✅
│   ├── api/index.ts                            ✅
│   ├── errors/codes.types.ts                   ✅
│   ├── errors/classes.ts                       ⚠️  Should be error-classes.types.ts
│   ├── errors/index.ts                         ✅
│   ├── navigation/index.ts                     ⚠️  Types are inline in index.ts — should have navigation.types.ts
│   ├── ui/components.types.ts                  ✅
│   ├── ui/form.types.ts                        ✅
│   ├── ui/modal.types.ts                       ✅
│   ├── ui/pagination.types.ts                  ✅
│   ├── ui/table.types.ts                       ✅
│   └── ui/index.ts                             ✅
│
└── proxy.ts                                    ⚠️  Loose file at src/ root — needs a home
```

---

## Issues Detected

| # | Severity | Issue | Location |
|---|---|---|---|
| 1 | MINOR | `favicon.ico` in wrong location | `app/[locale]/favicon.ico` |
| 2 | MAJOR | Route group `(ErrorPage)` uses PascalCase | `app/[locale]/(ErrorPage)/` |
| 3 | MAJOR | Redundant double-nesting in dashboard routes | `(dashboard)/dashboard/` |
| 4 | MINOR | Folder `topbar/` but file is `DashboardNavbar.tsx` | `components/layout/topbar/` |
| 5 | MINOR | `mediaHelper.ts` breaks dot-convention | `form/file-upload/helpers/` |
| 6 | MINOR | Two pagination components — unclear split | `data-display/pagination/` vs `table/` |
| 7 | MINOR | Two tooltip components — names don't explain difference | `primitives/tooltip/` |
| 8 | MINOR | `home/data/` is a unique pattern used nowhere else | `modules/home/data/` |
| 9 | MINOR | `ProductCardSkeleton.tsx` lives in wrong module | `modules/home/public/` |
| 10 | CRITICAL | `order` module has no types, hooks, or schemas | `modules/order/` |
| 11 | MINOR | `product.constants.tsx` uses wrong extension | `modules/product/constants/` |
| 12 | MAJOR | `user/my-account/` not wrapped in `public/` | `modules/user/` |
| 13 | MAJOR | Auth views sit at module root, not under `public/` | `modules/auth/` |
| 14 | MINOR | `useNavigationMetadata.ts` is flat in `hooks/` root | `src/hooks/` |
| 15 | MINOR | `lib/schemas/` — shared schema with no consistent home | `src/lib/schemas/` |
| 16 | MAJOR | Duplicate cookie adapter files | `src/lib/storage/` |
| 17 | MINOR | `types/errors/classes.ts` breaks `.types.ts` rule | `src/types/errors/` |
| 18 | MINOR | `types/navigation/index.ts` has no `.types.ts` file | `src/types/navigation/` |
| 19 | MAJOR | All `api/` constant files missing `.constants` suffix | `src/constants/api/` |
| 20 | MAJOR | `services/api.service.ts` — unclear global vs module boundary | `src/services/` |
| 21 | MINOR | `proxy.ts` loose at `src/` root | `src/` |

---

## Naming Convention Standard

### Folder Names — Always kebab-case

```
✅  src/modules/my-account/
✅  src/components/data-display/
✅  src/hooks/api/
❌  src/modules/myAccount/
❌  src/components/DataDisplay/
❌  src/hooks/Api/
```

### File Names — By Category

| File Category | Convention | Example |
|---|---|---|
| React component | `PascalCase.tsx` | `ProductCard.tsx` |
| React hook | `useX.ts` | `useCart.ts` |
| Type definitions | `name.types.ts` | `product.types.ts` |
| Zod schema | `name.schema.ts` | `checkout.schema.ts` |
| Service (API call) | `name.service.ts` | `auth.service.ts` |
| Constants | `name.constants.ts` | `checkout.constants.ts` |
| Utilities | `name.utils.ts` | `text.utils.ts` |
| Adapters | `name.adapter.ts` | `localStorage.adapter.ts` |
| Column defs | `name.columns.tsx` | `product.columns.tsx` |
| Actions (Server) | `name.actions.ts` | `auth.actions.ts` |
| Config | `name.config.ts` | `auth.config.ts` |
| Interfaces | `name.interface.ts` | `storage.interface.ts` |
| Barrel export | `index.ts` | `index.ts` |

### Extension Rule

| Has JSX / returns markup | Use `.tsx` |
|---|---|
| No JSX — pure logic, data, types | Use `.ts` |

```
✅  ProductCard.tsx         (renders JSX)
✅  product.columns.tsx     (column defs contain JSX cells)
✅  useCart.ts              (pure hook, no JSX returned)
✅  product.types.ts        (type definitions only)
❌  product.constants.tsx   (constants never need .tsx)
❌  useCategory.tsx         (hook returns no JSX)
```

---

## The Three-Part Filename System

### The Problem with Two-Part Names

The current `constants/api/` folder has files named like `auth.api.ts`. This tells you:

- `auth` — the domain
- `api` — the category

But it does **not** tell you what kind of file it is. Is it a service? A type? A constants file? You have to open it to know. At scale, across dozens of files in a flat directory, this creates friction.

### The Solution — Three-Part Names

Add a third segment: the **file type suffix**.

```
<domain>.<category>.<filetype>.ts
```

| Part | Meaning | Examples |
|---|---|---|
| `domain` | What entity or area this belongs to | `auth`, `product`, `blog`, `api` |
| `category` | What role it plays in that domain | `api`, `query`, `form`, `table` |
| `filetype` | What kind of file it is | `constants`, `types`, `utils`, `service` |

### Applied to `constants/api/`

| Current Name | Three-Part Name | Why |
|---|---|---|
| `auth.api.ts` | `auth.api.constants.ts` | Domain=auth, Category=api endpoints, Type=constants |
| `blog.api.ts` | `blog.api.constants.ts` | Same pattern |
| `category.api.ts` | `category.api.constants.ts` | Same pattern |
| `combo.api.ts` | `combo.api.constants.ts` | Same pattern |
| `contact.api.ts` | `contact.api.constants.ts` | Same pattern |
| `inventory.api.ts` | `inventory.api.constants.ts` | Same pattern |
| `order.api.ts` | `order.api.constants.ts` | Same pattern |
| `product.api.ts` | `product.api.constants.ts` | Same pattern |
| `user.api.ts` | `user.api.constants.ts` | Same pattern |
| `version.ts` | `api.version.constants.ts` | Domain=api, Category=version, Type=constants |

### When to Use Two-Part vs Three-Part

Use **two-part** (`name.type.ts`) when the file lives inside a typed folder that already communicates the category:

```
modules/auth/
├── constants/auth.constants.ts     ← folder says "constants", filename only needs domain
├── types/auth.types.ts             ← folder says "types", filename only needs domain
├── schemas/auth.schema.ts          ← folder says "schemas", filename only needs domain
└── services/auth.service.ts        ← folder says "services", filename only needs domain
```

Use **three-part** (`domain.category.type.ts`) when the file lives in a **flat or multi-purpose folder** where the folder name does not communicate what's inside:

```
constants/api/
├── auth.api.constants.ts           ← flat folder, three parts needed for clarity
├── product.api.constants.ts
└── api.version.constants.ts
```

### The Golden Rule

> **The filename alone must tell you: what domain, what role, and what kind of file — without opening it.**

---

## Applied Examples — Every File Type

### Module Structure (two-part names — folder communicates category)

```
src/modules/product/
├── types/
│   └── product.types.ts
├── schemas/
│   └── product.schema.ts
├── constants/
│   └── product.constants.ts        ← NOT product.constants.constants.ts
├── services/
│   └── product.service.ts
├── hooks/
│   ├── useAdminProduct.ts
│   ├── usePublicProduct.ts
│   └── useProductFilter.ts
├── utils/
│   └── product.utils.ts
├── actions/
│   └── product.actions.ts
├── public/
│   └── product/
│       └── ProductCard.tsx
└── dashboard/
    ├── Product.tsx
    └── product.columns.tsx
```

### Global Constants (three-part names — flat folder, category must be explicit)

```
src/constants/
├── api/
│   ├── auth.api.constants.ts       ← three-part: domain + category + filetype
│   ├── product.api.constants.ts
│   ├── blog.api.constants.ts
│   ├── category.api.constants.ts
│   ├── order.api.constants.ts
│   ├── user.api.constants.ts
│   ├── combo.api.constants.ts
│   ├── contact.api.constants.ts
│   ├── inventory.api.constants.ts
│   ├── api.version.constants.ts
│   └── index.ts
├── common.constants.ts             ← two-part: domain is "common", type is constants
├── navigation.constants.ts
└── routes.constants.ts
```

### Global Hooks (two-part — subfolder communicates category)

```
src/hooks/
├── api/
│   ├── useGet.ts
│   ├── useGetAll.ts
│   ├── usePost.ts
│   └── usePatch.ts
├── storage/
│   └── useStorageCollection.ts
├── table/
│   └── useTableModals.ts
└── navigation/
    └── useNavigationMetadata.ts    ← moved from root into subfolder
```

### Global Types (two-part — folder communicates domain)

```
src/types/
├── index.ts
├── api/
│   ├── request.types.ts
│   ├── response.types.ts
│   └── index.ts
├── ui/
│   ├── form.types.ts
│   ├── table.types.ts
│   ├── modal.types.ts
│   ├── pagination.types.ts
│   ├── components.types.ts
│   └── index.ts
├── navigation/
│   ├── navigation.types.ts         ← extracted from index.ts
│   └── index.ts
└── errors/
    ├── codes.types.ts
    ├── error-classes.types.ts      ← renamed from classes.ts
    └── index.ts
```

### lib/ Infrastructure (two-part — folder communicates category)

```
src/lib/
├── axios/
│   └── axiosInstance.ts
├── storage/
│   ├── storage.interface.ts
│   ├── cookie.adapter.ts           ← keep one, delete the duplicate
│   ├── localStorage.adapter.ts
│   ├── sessionStorage.adapter.ts
│   └── index.ts
├── utils/
│   ├── cookies.utils.ts
│   ├── error.utils.ts
│   ├── string.utils.ts
│   └── text.utils.ts
└── utils.ts                        ← shadcn cn() helper — NEVER RENAME
```

---

## Summary — The Decision Tree

```
Is the file inside a typed subfolder (types/, schemas/, constants/, hooks/)?
│
├── YES → Two-part name:   <domain>.<filetype>.ts
│         e.g. auth.types.ts, product.schema.ts
│
└── NO  → Three-part name: <domain>.<category>.<filetype>.ts
          e.g. auth.api.constants.ts, product.query.types.ts
```

---

*This document is a planning reference. Nothing has been changed in the codebase. Implement each section independently when ready.*
