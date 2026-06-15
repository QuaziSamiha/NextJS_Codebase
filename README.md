# Application Name

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 |
| Data Fetching | TanStack Query v5 |
| Tables | TanStack Table v8 |
| HTTP Client | Axios |
| Auth | NextAuth v4 + NestJS JWT (dual-token) |
| i18n | next-intl v4 |
| Forms | React Hook Form + Zod |
| UI Primitives | shadcn/ui + Radix UI |
| Icons | Lucide React |
| Notifications | React Toastify |

---

## Prerequisites

- Node.js 20+
- Yarn

---

## Installation

```bash
yarn install
```

---

## Environment Setup

Copy the appropriate env file before starting:

| File | Purpose |
|---|---|
| `.env.development` | Shared dev config — standard localhost setup |
| `.env.development.local` | Personal local override — not committed |
| `.env.development.office` | Office/internal network — points to internal API server |
| `.env.production` | Production — loaded automatically by Next.js |

See [Environment File Guide](./docs/architecture/ENV_FILE.md) for variable reference and how to add new variables.

---

## Scripts

| Command | Env File | Purpose |
|---|---|---|
| `yarn dev` | `.env.development` | Standard dev server on `localhost:3000` |
| `yarn dev:local` | `.env.development.local` | Personal local config |
| `yarn dev:office` | `.env.development.office` | Office network config |
| `yarn build` | `.env.production` | Production build → `.next/` |
| `yarn build:office` | `.env.development.office` | Office build |
| `yarn start` | _(reads compiled `.next/`)_ | Serve production build — run `yarn build` first |
| `yarn lint` | — | ESLint |

> `yarn start` serves the compiled `.next/` output. Always run `yarn build` before `yarn start`.

---

## Project Structure

```
NextJS_Codebase/
│
├── .env.development                   Shared dev config — standard localhost setup
├── .env.development.local             Personal local override — not committed
├── .env.development.office            Office/internal network — points to internal API server
├── .env.production                    Production — loaded automatically by Next.js
├── .gitignore
├── AGENTS.md                          AI agent instructions for this codebase
├── CLAUDE.md                          Claude Code project instructions
├── README.md
├── components.json                    shadcn/ui config
├── eslint.config.mjs
├── next-env.d.ts
├── next.config.ts
├── package.json
├── package-lock.json
├── postcss.config.mjs
├── tsconfig.json
├── tsconfig.tsbuildinfo
├── yarn.lock
│
├── docs/
│   ├── architecture/                  Conventions applicable to any project
│   │   ├── API.md
│   │   ├── ENV_FILE.md
│   │   ├── FOLDER_FILE_NAMING.md
│   │   ├── PUBLIC_FOLDER.md
│   │   ├── ROOT_COMPONENTS_FOLDER.md
│   │   └── ROOT_TYPES_FOLDER.md
│   ├── concepts/                      Tech concepts useful across projects
│   │   ├── barrel-files.md
│   │   ├── security/
│   │   │   ├── JWT.md
│   │   │   └── MIDDLEWARE.md
│   │   └── storage/
│   │       └── STORAGE.md
│   ├── project/                       This codebase's specific documentation
│   │   ├── AUTH.md
│   │   ├── CHANGES.md
│   │   ├── ERROR.md
│   │   ├── auth-code-review.md
│   │   ├── middleware-to-proxy-migration.md
│   │   └── phase-1-audit-report.md
│   └── prompts/                       Reusable AI prompts for this codebase
│       ├── PROMPT.md
│       ├── architecture-upgrade.md
│       ├── folder-structure-architecture.md
│       └── general-instruction.md
│
├── public/
│   └── images/
│       ├── auth/                      Auth page hero images
│       │   ├── auth-hero.png
│       │   └── meditated-man.png
│       ├── blog/                      Blog post cover images
│       │   ├── blog-1.jpg
│       │   ├── blog-2.jpg
│       │   ├── blog-3.jpg
│       │   └── blog-4.jpg
│       ├── brand/                     Logos and brand assets
│       │   ├── logo.png
│       │   └── thp-logo.png
│       ├── categories/                Category card images
│       │   ├── category-1.png
│       │   ├── category-2.png
│       │   ├── category-3.png
│       │   ├── man.png
│       │   └── woman.png
│       ├── home/                      Homepage section images
│       │   ├── frame-banner.png
│       │   ├── hero-image.png
│       │   ├── hero.png
│       │   ├── product-details.png
│       │   ├── product.png
│       │   ├── promo-banner.png
│       │   ├── promo-product-1.png
│       │   ├── promo-product-2.png
│       │   └── rectangle-bg.png
│       ├── products/
│       │   ├── body-spray/            Body spray product images
│       │   ├── combo/                 Combo product images
│       │   └── single-product/        Individual product images
│       └── ui/
│           ├── avatars/               User/feedback avatar images
│           │   ├── feedback-1.jpg
│           │   ├── feedback-2.png
│           │   ├── feedback-3.jpg
│           │   ├── feedback-4.jpg
│           │   └── female-doctor.png
│           ├── illustrations/         Decorative SVG/PNG illustrations
│           │   ├── cologne.png
│           │   └── spray-bottle.png
│           └── placeholders/          Fallback images when real content is missing
│               └── product-placeholder.png
│
└── src/
    ├── proxy.ts                       NextAuth + next-intl middleware (Next.js 16)
    │
    ├── app/                           Next.js App Router entry points
    │   ├── favicon.ico
    │   ├── global-error.tsx           Outermost React error boundary
    │   ├── not-found.tsx              Root 404 page
    │   ├── api/
    │   │   └── auth/
    │   │       └── [...nextauth]/
    │   │           └── route.ts       NextAuth catch-all API route
    │   └── [locale]/                  Locale-scoped routes (en / th)
    │       ├── error.tsx              Locale-level error boundary
    │       ├── layout.tsx             Root locale layout — i18n + providers
    │       ├── loading.tsx
    │       ├── not-found.tsx
    │       ├── (admin)/               Route group — admin dashboard (ADMIN role only)
    │       │   ├── layout.tsx
    │       │   └── dashboard/
    │       │       ├── blog/page.tsx
    │       │       ├── category/page.tsx
    │       │       ├── home/page.tsx
    │       │       ├── order/page.tsx
    │       │       ├── product/page.tsx
    │       │       └── user/page.tsx
    │       ├── (auth)/                Route group — unauthenticated auth flows
    │       │   ├── layout.tsx
    │       │   ├── loading.tsx
    │       │   ├── _components/
    │       │   │   └── AuthHeroPanel.tsx
    │       │   ├── forgot-password/
    │       │   │   └── page.tsx
    │       │   ├── otp-verification/
    │       │   │   └── page.tsx
    │       │   ├── signin/
    │       │   │   └── page.tsx
    │       │   └── signup/
    │       │       └── page.tsx
    │       ├── (customer)/            Route group — authenticated customer self-service
    │       │   ├── layout.tsx
    │       │   ├── my-account/
    │       │   │   └── page.tsx
    │       │   ├── my-order/
    │       │   │   └── page.tsx
    │       │   └── wishlist/
    │       │       └── page.tsx
    │       ├── (error-pages)/         Route group — 401, 403, 429, 500, 503, offline
    │       │   ├── error/page.tsx
    │       │   ├── forbidden/page.tsx
    │       │   ├── maintenance/page.tsx
    │       │   ├── network-error/page.tsx
    │       │   ├── rate-limit/page.tsx
    │       │   └── unauthorized/page.tsx
    │       └── (public)/              Route group — unauthenticated storefront
    │           ├── layout.tsx
    │           ├── page.tsx           Home page
    │           ├── (blog)/
    │           │   ├── blog/
    │           │   │   └── page.tsx
    │           │   └── blog-details/
    │           │       └── [slug]/
    │           │           └── page.tsx
    │           ├── (cart)/
    │           │   ├── checkout/
    │           │   │   └── page.tsx
    │           │   └── my-cart/
    │           │       └── page.tsx
    │           ├── (contact)/         Placeholder — no page yet
    │           └── (product)/
    │               ├── product/
    │               │   └── page.tsx
    │               └── product-details/
    │                   └── [slug]/
    │                       └── page.tsx
    │
    ├── components/                    Shared, domain-agnostic UI components
    │   ├── data-display/
    │   │   ├── carousel/
    │   │   │   ├── ContinuousCarousel.tsx
    │   │   │   └── CustomAutoCarousel.tsx
    │   │   ├── pagination/
    │   │   │   └── CustomPagination.tsx
    │   │   └── table/
    │   │       ├── CustomTable.tsx
    │   │       ├── PaginationSkeleton.tsx
    │   │       ├── TablePagination.tsx
    │   │       └── TableSkeleton.tsx
    │   ├── feedback/
    │   │   ├── errors/                Error boundary + named error page layouts
    │   │   │   ├── index.ts
    │   │   │   ├── ErrorBoundary.tsx
    │   │   │   ├── ErrorPageLayout.tsx
    │   │   │   ├── Forbidden.tsx
    │   │   │   ├── MaintenanceError.tsx
    │   │   │   ├── NetworkError.tsx
    │   │   │   ├── RateLimitError.tsx
    │   │   │   ├── ServerError.tsx
    │   │   │   └── Unauthorized.tsx
    │   │   ├── loading/
    │   │   │   └── LoadingPage.tsx
    │   │   └── placeholders/          "Under development" states
    │   │       ├── UnderDevelopment.tsx
    │   │       └── UnderDevelopmentModal.tsx
    │   ├── form/                      Reusable controlled form field components
    │   │   ├── index.ts
    │   │   ├── file-upload/
    │   │   │   ├── helpers/
    │   │   │   │   └── media.helpers.ts
    │   │   │   ├── MultipleMediaInput.tsx
    │   │   │   └── SingleMediaInput.tsx
    │   │   ├── InputField.tsx
    │   │   ├── PasswordField.tsx
    │   │   ├── SingleSelectSearch.tsx
    │   │   ├── SubmitButton.tsx
    │   │   ├── SwitchField.tsx
    │   │   ├── TextAreaField.tsx
    │   │   └── TextEditor.tsx
    │   ├── layout/                    App-shell chrome components
    │   │   ├── brand/
    │   │   │   └── LogoIcon.tsx
    │   │   ├── footer/
    │   │   │   └── Footer.tsx
    │   │   ├── navbar/
    │   │   │   ├── LanguageSwitcher.tsx
    │   │   │   ├── NavLink.tsx
    │   │   │   ├── Navbar.tsx
    │   │   │   └── SearchProductsDialog.tsx
    │   │   ├── sidebar/
    │   │   │   ├── CustomerSidebar.tsx
    │   │   │   └── DashboardSidebar.tsx
    │   │   └── topbar/
    │   │       └── DashboardNavbar.tsx
    │   ├── primitives/                Higher-level UI building blocks
    │   │   ├── tooltip/
    │   │   │   ├── CustomTooltip.tsx
    │   │   │   └── CustomTooltipPrimary.tsx
    │   │   ├── AddButton.tsx
    │   │   ├── CustomModalPrimary.tsx
    │   │   ├── CustomTabGroup.tsx
    │   │   ├── QuantityCounter.tsx
    │   │   └── UserAccountDropdown.tsx
    │   └── ui/                        shadcn/ui auto-generated primitives (do not edit manually)
    │       ├── accordion.tsx
    │       ├── avatar.tsx
    │       ├── badge.tsx
    │       ├── button.tsx
    │       ├── card.tsx
    │       ├── carousel.tsx
    │       ├── dialog.tsx
    │       ├── dropdown-menu.tsx
    │       ├── input-otp.tsx
    │       ├── input.tsx
    │       ├── pagination.tsx
    │       ├── progress.tsx
    │       ├── select.tsx
    │       ├── separator.tsx
    │       ├── skeleton.tsx
    │       ├── tabs.tsx
    │       ├── textarea.tsx
    │       └── tooltip.tsx
    │
    ├── config/
    │   └── env.config.ts              Typed env access (T3 Env pattern)
    │
    ├── constants/                     App-wide constants and API path registry
    │   ├── common.constants.ts
    │   ├── navigation.constants.ts
    │   ├── routes.constants.ts
    │   └── api/
    │       ├── index.ts               Barrel — single import point for all API paths
    │       ├── _version.ts            Internal — base API version prefix
    │       ├── auth.api.ts
    │       ├── blog.api.ts
    │       ├── category.api.ts
    │       ├── combo.api.ts
    │       ├── contact.api.ts
    │       ├── inventory.api.ts
    │       ├── order.api.ts
    │       ├── product.api.ts
    │       └── user.api.ts
    │
    ├── features/                      Client-only features with no dedicated backend module
    │   ├── cart/
    │   │   ├── hooks/
    │   │   │   └── useCart.ts         Cart state managed in client storage
    │   │   ├── public/
    │   │   │   ├── Cart.tsx
    │   │   │   ├── CartItemRow.tsx
    │   │   │   ├── EmptyCart.tsx
    │   │   │   └── OrderSummary.tsx
    │   │   └── types/
    │   │       └── cart.types.ts
    │   ├── checkout/
    │   │   ├── constants/
    │   │   │   └── checkout.constants.ts
    │   │   ├── public/
    │   │   │   ├── Checkout.tsx
    │   │   │   ├── CheckoutSummary.tsx
    │   │   │   ├── PaymentMethodSelector.tsx
    │   │   │   └── PromoCodeInput.tsx
    │   │   ├── schemas/
    │   │   │   └── checkout.schema.ts
    │   │   └── types/
    │   │       └── checkout.types.ts
    │   └── wishlist/
    │       ├── hooks/
    │       │   └── useWishlist.ts     Wishlist state managed in client storage
    │       ├── public/
    │       │   ├── EmptyWishlist.tsx
    │       │   ├── Wishlist.tsx
    │       │   └── WishlistCard.tsx
    │       └── types/
    │           └── wishlist.types.ts
    │
    ├── hooks/                         Shared React hooks
    │   ├── api/                       Generic TanStack Query wrappers
    │   │   ├── useGet.ts
    │   │   ├── useGetAll.ts
    │   │   ├── usePatch.ts
    │   │   └── usePost.ts
    │   ├── navigation/
    │   │   └── useNavigationMetadata.ts
    │   ├── storage/
    │   │   └── useStorageCollection.ts  Hook over the storage adapter layer
    │   └── table/
    │       └── useTableModals.ts
    │
    ├── i18n/                          next-intl configuration
    │   ├── navigation.ts
    │   ├── request.ts
    │   └── routing.ts
    │
    ├── lib/                           Third-party client setup and low-level utilities
    │   ├── axios/
    │   │   └── axios.instance.ts      Configured Axios instance with interceptors
    │   ├── schemas/
    │   │   └── phone.schema.ts        Shared Zod schema for phone validation
    │   ├── storage/                   Storage adapter layer (cookie / localStorage / sessionStorage)
    │   │   ├── index.ts               Barrel — single entry point
    │   │   ├── storage.types.ts
    │   │   ├── cookie.adapter.ts
    │   │   ├── local-storage.adapter.ts
    │   │   └── session-storage.adapter.ts
    │   └── utils/
    │       ├── index.ts               Barrel — re-exports everything below
    │       ├── cn.utils.ts            clsx + tailwind-merge
    │       ├── cookies.utils.ts
    │       ├── error.utils.ts
    │       ├── string.utils.ts
    │       └── text.utils.ts
    │
    ├── messages/                      i18n translation files
    │   ├── en.json
    │   └── th.json
    │
    ├── modules/                       API-backed domain modules
    │   ├── auth/
    │   │   ├── actions/
    │   │   │   └── auth.actions.ts    Next.js server actions
    │   │   ├── config/
    │   │   │   └── auth.config.ts     NextAuth config
    │   │   ├── constants/
    │   │   │   └── auth.constants.ts
    │   │   ├── hooks/
    │   │   │   ├── useLogin.ts
    │   │   │   ├── useSignUp.ts
    │   │   │   └── useSocialAuth.ts
    │   │   ├── public/                Customer-facing auth views
    │   │   │   ├── forgot-password/
    │   │   │   │   └── ForgotPassword.tsx
    │   │   │   ├── otp-verification/
    │   │   │   │   └── OtpVerification.tsx
    │   │   │   ├── signin/
    │   │   │   │   └── SignIn.tsx
    │   │   │   └── signup/
    │   │   │       └── SignUp.tsx
    │   │   ├── schemas/
    │   │   │   ├── forgot-password.schema.ts
    │   │   │   ├── signin.schema.ts
    │   │   │   └── signup.schema.ts
    │   │   ├── services/
    │   │   │   └── auth.service.ts
    │   │   ├── types/
    │   │   │   ├── auth.types.ts
    │   │   │   └── next-auth.d.ts     NextAuth module augmentation
    │   │   └── utils/
    │   │       ├── auth.utils.ts
    │   │       └── jwt.utils.ts
    │   ├── blog/
    │   │   ├── admin/                 Admin CRUD views + TanStack Table column defs
    │   │   │   ├── AddBlog.tsx
    │   │   │   ├── Blog.tsx
    │   │   │   ├── EditBlog.tsx
    │   │   │   ├── ViewBlog.tsx
    │   │   │   └── blog.columns.tsx
    │   │   ├── public/                Customer-facing blog views
    │   │   │   ├── blog/
    │   │   │   │   └── Blog.tsx
    │   │   │   └── blog-details/
    │   │   │       ├── BlogDetails.tsx
    │   │   │       └── RelatedBlog.tsx
    │   │   ├── schemas/
    │   │   │   └── blog.schema.ts
    │   │   └── types/
    │   │       └── blog.types.ts
    │   ├── category/
    │   │   ├── admin/
    │   │   │   ├── AddCategory.tsx
    │   │   │   ├── Category.tsx
    │   │   │   ├── EditCategory.tsx
    │   │   │   ├── ViewCategory.tsx
    │   │   │   └── category.columns.tsx
    │   │   ├── hooks/
    │   │   │   ├── useCategory.ts
    │   │   │   └── usePublicCategory.ts
    │   │   ├── schemas/
    │   │   │   └── category.schema.ts
    │   │   └── types/
    │   │       └── category.types.ts
    │   ├── home/
    │   │   ├── admin/
    │   │   │   └── Home.tsx
    │   │   ├── data/
    │   │   │   └── home.data.ts       Static/seed data for home sections
    │   │   ├── hooks/
    │   │   │   └── usePublicHome.ts
    │   │   ├── public/
    │   │   │   ├── CustomerFeedback.tsx
    │   │   │   ├── Hero.tsx
    │   │   │   ├── Home.tsx
    │   │   │   ├── HomeBlogs.tsx
    │   │   │   ├── HomeCategories.tsx
    │   │   │   ├── HomeComboProduct.tsx
    │   │   │   ├── HomeProductSection.tsx
    │   │   │   ├── ProductCardSkeleton.tsx
    │   │   │   └── promotion-product/
    │   │   │       ├── PromoProductCard.tsx
    │   │   │       └── PromotionProduct.tsx
    │   │   └── types/
    │   │       └── home.types.ts
    │   ├── product/
    │   │   ├── admin/
    │   │   │   ├── AddProduct.tsx
    │   │   │   ├── EditProduct.tsx
    │   │   │   ├── Product.tsx
    │   │   │   ├── ProductVariant.tsx
    │   │   │   ├── ViewProduct.tsx
    │   │   │   └── product.columns.tsx
    │   │   ├── constants/
    │   │   │   └── product.constants.ts
    │   │   ├── hooks/
    │   │   │   ├── useAdminProduct.ts
    │   │   │   ├── useProductFilter.ts
    │   │   │   └── usePublicProduct.ts
    │   │   ├── public/
    │   │   │   ├── product/           Product listing page components
    │   │   │   │   ├── FilterCheckboxGroup.tsx
    │   │   │   │   ├── MobileFilterDrawer.tsx
    │   │   │   │   ├── Product.tsx
    │   │   │   │   ├── ProductCard.tsx
    │   │   │   │   ├── ProductGrid.tsx
    │   │   │   │   ├── ProductSidebar.tsx
    │   │   │   │   └── SortDropdown.tsx
    │   │   │   └── product-details/   Product detail page components
    │   │   │       ├── ProductAdditionalInformation.tsx
    │   │   │       ├── ProductDescription.tsx
    │   │   │       ├── ProductDetails.tsx
    │   │   │       └── ProductReviews.tsx
    │   │   ├── schemas/
    │   │   │   └── product.schema.ts
    │   │   └── types/
    │   │       └── product.types.ts
    │   └── user/
    │       ├── admin/
    │       │   ├── EditUser.tsx
    │       │   ├── User.tsx
    │       │   ├── ViewUser.tsx
    │       │   └── user.columns.tsx
    │       ├── customer/              Authenticated self-service views
    │       │   ├── MyAccount.tsx
    │       │   ├── PersonalInformation.tsx
    │       │   ├── ProfilePhoto.tsx
    │       │   └── UpdatePassword.tsx
    │       ├── hooks/
    │       │   └── useUser.ts
    │       └── types/
    │           └── user.types.ts
    │
    ├── providers/                     React context providers
    │   ├── NextAuthProvider.tsx
    │   └── QueryProvider.tsx
    │
    ├── services/
    │   └── api.service.ts             Generic Axios CRUD service layer
    │
    ├── styles/
    │   └── globals.css
    │
    └── types/                         Shared TypeScript types
        ├── index.ts                   Barrel
        ├── api/
        │   ├── index.ts
        │   ├── request.types.ts
        │   └── response.types.ts
        ├── errors/
        │   ├── index.ts
        │   ├── codes.types.ts
        │   └── error.classes.ts
        ├── navigation/
        │   └── navigation.types.ts
        └── ui/
            ├── index.ts
            ├── components.types.ts
            ├── form.types.ts
            ├── modal.types.ts
            ├── pagination.types.ts
            └── table.types.ts
```

---

## File Naming Conventions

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

See [Folder & File Naming Conventions](./docs/architecture/FOLDER_FILE_NAMING.md) for full details.

---

## Module Structure

Each API-backed domain lives under `src/modules/<name>/` and follows the same internal layout. Below is the `auth` module as the canonical example.

```
modules/auth/
│
├── actions/
│   └── auth.actions.ts            Server actions — set/clear access & refresh token cookies (server-only, "use server")
│
├── config/
│   └── auth.config.ts             NextAuth options — registers Google OAuth provider
│
├── constants/
│   └── auth.constants.ts          Token cookie key names and other auth-specific constants
│
├── hooks/
│   ├── useLogin.ts                TanStack mutation — credential login → stores tokens via server action
│   ├── useSignUp.ts               TanStack mutation — register a new account
│   └── useSocialAuth.ts           TanStack mutation — Google / social OAuth flow
│
├── public/                        Customer-facing auth UI (no admin equivalent for auth)
│   ├── forgot-password/
│   │   └── ForgotPassword.tsx     Forgot-password request form
│   ├── otp-verification/
│   │   └── OtpVerification.tsx    OTP code entry screen
│   ├── signin/
│   │   └── SignIn.tsx             Sign-in form — credential + social login buttons
│   └── signup/
│       └── SignUp.tsx             Registration form
│
├── schemas/
│   ├── forgot-password.schema.ts  Zod validation schema for forgot-password form
│   ├── signin.schema.ts           Zod validation schema for sign-in form
│   └── signup.schema.ts           Zod validation schema for sign-up form
│
├── services/
│   └── auth.service.ts            Axios calls — login, register, refresh token, social login
│
├── types/
│   ├── auth.types.ts              Shared auth types — TUserRole, TAuthProvider, IDecodedToken, ILoginCredentials, …
│   └── next-auth.d.ts             NextAuth module augmentation — extends Session & JWT with custom fields
│
└── utils/
    ├── auth.utils.ts              getUserInfo() — decodes access token from cookie → IDecodedToken | null
    └── jwt.utils.ts               getDecodedToken<T>() — generic JWT base64 decode utility
```

### Subfolder responsibilities at a glance

| Subfolder | What belongs here |
|---|---|
| `actions/` | `"use server"` functions — cookie writes, server-side side-effects |
| `config/` | Library configuration objects (NextAuth, etc.) |
| `constants/` | Module-scoped string/number constants |
| `hooks/` | TanStack Query mutations and queries that call `services/` |
| `public/` | Customer-facing React components (views) |
| `admin/` | Admin-facing React components — CRUD tables, forms, modals |
| `schemas/` | Zod schemas used by React Hook Form |
| `services/` | Raw Axios calls — no UI, no React, no state |
| `types/` | TypeScript interfaces, types, and module augmentations |
| `utils/` | Pure helper functions — no hooks, no Axios |

---

## Documentation

### Architecture

Conventions and patterns that apply to any project:

- [API Constants Architecture](./docs/architecture/API.md)
- [Environment File Guide](./docs/architecture/ENV_FILE.md)
- [Folder & File Naming Conventions](./docs/architecture/FOLDER_FILE_NAMING.md)
- [Public Folder Structure](./docs/architecture/PUBLIC_FOLDER.md)
- [Root Components Folder](./docs/architecture/ROOT_COMPONENTS_FOLDER.md)
- [Root Types Folder](./docs/architecture/ROOT_TYPES_FOLDER.md)

### Project

Module-specific documentation for this codebase:

- [Auth Module — Technical Docs](./docs/project/AUTH.md)
- [Auth Module — Code Review Notes](./docs/project/auth-code-review.md)
- [Error Handling System](./docs/project/ERROR.md)
- [Middleware → Proxy Migration](./docs/project/middleware-to-proxy-migration.md)
- [Phase 1 Audit Report](./docs/project/phase-1-audit-report.md)
- [Changelog](./docs/project/CHANGES.md)

### Concepts

Tech concepts useful across projects:

- [JWT Decoding](./docs/concepts/security/JWT.md)
- [Middleware & RBAC](./docs/concepts/security/MIDDLEWARE.md)
- [Client-Side Storage System](./docs/concepts/storage/STORAGE.md)
- [Barrel Files (index.ts)](./docs/concepts/barrel-files.md)

### AI Prompts

Reusable prompts for working with this codebase:

- [General Instructions](./docs/prompts/general-instruction.md)
- [Folder Structure & Architecture Prompt](./docs/prompts/folder-structure-architecture.md)
- [Architecture Upgrade Prompt](./docs/prompts/architecture-upgrade.md)
- [QA & Code Review Prompt](./docs/prompts/PROMPT.md)
