# Component Architecture

## Philosophy

Components are organized by **responsibility**, not by reusability. Every folder answers a single, unambiguous question: *what is this component's job?* This eliminates the most common failure mode in large React codebases — the `shared/` or `common/` dump folder that grows without rules and becomes unmaintainable.

The guiding constraint: **a developer who has never seen this codebase should be able to place a new component in the correct folder after reading one sentence per folder, without asking anyone.**

---

## Folder Structure

```
src/components/
│
├── ui/                          # Radix/Shadcn primitives — auto-generated
│
├── form/                        # React Hook Form integrated field components
│   ├── InputField.tsx
│   ├── PasswordField.tsx
│   ├── TextAreaField.tsx
│   ├── TextEditor.tsx
│   ├── SwitchField.tsx
│   ├── SingleSelectSearch.tsx
│   ├── SubmitButton.tsx
│   ├── file-upload/
│   │   ├── SingleMediaInput.tsx
│   │   ├── MultipleMediaInput.tsx
│   │   └── helpers/
│   │       └── mediaHelper.ts
│   └── index.ts                 # Barrel export — single import for all fields
│
├── layout/                      # Structural chrome users see on every page
│   ├── navbar/
│   │   ├── Navbar.tsx
│   │   ├── NavLink.tsx
│   │   ├── LanguageSwitcher.tsx
│   │   └── SearchProductsDialog.tsx
│   ├── footer/
│   │   └── Footer.tsx
│   ├── sidebar/
│   │   ├── DashboardSidebar.tsx
│   │   └── CustomerSidebar.tsx
│   ├── topbar/
│   │   └── DashboardNavbar.tsx
│   └── brand/
│       └── LogoIcon.tsx
│
├── data-display/                # Components whose primary job is rendering structured data
│   ├── table/
│   │   ├── CustomTable.tsx
│   │   ├── Pagination.tsx
│   │   ├── TableSkeleton.tsx
│   │   └── PaginationSkeleton.tsx
│   ├── carousel/
│   │   ├── ContinuousCarousel.tsx
│   │   └── CustomAutoCarousel.tsx
│   └── pagination/
│       └── CustomPagination.tsx
│
├── feedback/                    # Components that communicate system state to users
│   ├── errors/
│   │   ├── ErrorBoundary.tsx
│   │   ├── ErrorPageLayout.tsx
│   │   ├── Forbidden.tsx
│   │   ├── Unauthorized.tsx
│   │   ├── NetworkError.tsx
│   │   ├── ServerError.tsx
│   │   ├── MaintenanceError.tsx
│   │   ├── RateLimitError.tsx
│   │   └── index.ts
│   ├── loading/
│   │   └── LoadingPage.tsx
│   └── placeholders/
│       ├── UnderDevelopment.tsx
│       └── UnderDevelopmentModal.tsx
│
└── primitives/                  # Custom composites with no feature dependency
    ├── AddButton.tsx
    ├── QuantityCounter.tsx
    ├── CustomTabGroup.tsx
    ├── CustomModalPrimary.tsx
    ├── UserAccountDropdown.tsx
    └── tooltip/
        ├── CustomTooltip.tsx
        └── CustomTooltipPrimary.tsx
```

> **Note on `features/`:** This folder is intentionally absent from `src/components/`. Frontend-only features with complex structure (hooks, types, multiple views) — such as **wishlist** and **cart**, which are built on `localStorage` with no backend API — live in `src/modules/` alongside backend-mapped modules. The organizing principle for `src/modules/` is structural complexity, not whether a backend exists. See the [Decision Guide](#decision-guide) for the full rule.

---

## Folder Reference

### `ui/`

**One-line rule:** Did `npx shadcn` or `npx shadcn-ui` generate it?

Radix UI and Shadcn components live here. These are auto-generated and follow Shadcn conventions exactly. **Never hand-edit files in this folder.** If you need a customized version of a Shadcn component, create a wrapper in `primitives/` instead — do not modify `ui/` directly, as it breaks future Shadcn upgrades.

**Naming reason:** `ui/` is the established convention in every Shadcn-based project. Developers know immediately what this folder is.

**Contains today:** accordion, avatar, badge, button, card, carousel, dialog, dropdown-menu, input, input-otp, pagination, progress, select, separator, skeleton, tabs, textarea, tooltip.

---

### `form/`

**One-line rule:** Does it integrate with React Hook Form via `useController`?

Every component in this folder has exactly one contract: it wraps a form field and connects to an RHF form instance via `control` prop and `useController`. This is the qualifying criterion — not "does it look like a form field," but "does it use `useController` from `react-hook-form`."

**Naming reason:** `form/` is explicit and domain-specific. A developer looking for a text input that works with RHF knows exactly where to look.

**Barrel export (`index.ts`):** All fields are re-exported from `form/index.ts`. Every consumer imports from one path:

```ts
import { InputField, SubmitButton, SingleMediaInput } from "@/components/form";
```

**`file-upload/` subfolder:** File and media upload components are separated because they have meaningfully different concerns from text fields — blob URL management, file validation, preview logic, MIME type handling. They share a `helpers/mediaHelper.ts` for URL and name utilities.

**What does NOT belong here:**
- `QuantityCounter` — it does not use `useController`; it belongs in `primitives/`
- A search bar that doesn't connect to RHF — belongs in `primitives/` or `layout/navbar/`
- A styled `<input>` wrapper without RHF — belongs in `ui/` or `primitives/`

**Scaling note:** As forms grow more complex, you may add subfolders:

```
form/
├── fields/        # Text, number, email, password, textarea
├── select/        # All dropdown/select variants
├── file-upload/   # Current file-upload/ folder
├── rich-text/     # TextEditor and future WYSIWYG fields
└── index.ts
```

---

### `layout/`

**One-line rule:** Does it define *where* content appears on the page, not *what* the content is?

Layout components are the structural chrome that wraps page content. They appear on multiple pages (or every page) and define the visual skeleton of a route. The test: if removing this component would make a page structureless rather than just missing content, it belongs in `layout/`.

**Naming reason:** `layout/` is a universal web development term with no ambiguity. Every framework uses it.

**Subfolders:**

| Subfolder | Contains | Rule |
|-----------|----------|------|
| `navbar/` | Public site navigation and its children | Components that form the top navigation bar on public routes |
| `footer/` | Site-wide footer | Any footer variant |
| `sidebar/` | All sidebar variants across all roles | Dashboard admin sidebar + customer account sidebar live together because they are both sidebars |
| `topbar/` | Dashboard header / admin topbar | Distinct from the public `navbar/` because it lives inside the authenticated shell |
| `brand/` | Logo, wordmark, favicon wrappers | Visual identity components used inside layout components |

**Why sidebars for different roles share one folder:** `DashboardSidebar` and `CustomerSidebar` have the same structural responsibility — they define the left navigation rail. Splitting them into `dashboard/` and `customer/` subfolders would scatter components that serve identical UI roles. Role-based logic belongs in the component's content, not its folder location.

**What does NOT belong here:**
- Page-level sections (hero, product grid) — belongs in `modules/` or `features/`
- A modal that wraps navigation — belongs in `primitives/`
- Auth-specific header — belongs in the auth layout in `app/`

**Scaling note:** For large multi-tenant apps with many layout variants:

```
layout/
├── public/        # Navbar, Footer for public routes
│   ├── navbar/
│   └── footer/
├── dashboard/     # Topbar, Sidebar for admin shell
│   ├── topbar/
│   └── sidebar/
├── customer/      # Customer account shell
│   ├── topbar/
│   └── sidebar/
└── brand/
```

---

### `data-display/`

**One-line rule:** Is rendering structured, often dynamic data to the user its primary job?

Tables, carousels, and pagination components exist to present information in structured form. The key distinction from `primitives/` is that data-display components are fundamentally about information architecture — they receive data and render it in a structured layout.

**Naming reason:** `data-display/` is descriptive of function, not technology. It clearly distinguishes these from layout and interactive primitives.

**Subfolders:**

| Subfolder | Contains | Rule |
|-----------|----------|------|
| `table/` | TanStack Table wrapper, table skeleton, pagination | Everything in the table rendering system |
| `carousel/` | All carousel variants | Continuous auto-scroll + manual carousel |
| `pagination/` | Standalone pagination control | Pagination used outside of tables |

**Why `table/Pagination.tsx` and `pagination/CustomPagination.tsx` both exist:** The table folder's `Pagination.tsx` is coupled to the TanStack Table instance (receives table state). `CustomPagination.tsx` is a standalone component that accepts page/count props and works independently of any table. They are related but different components serving different consumers.

**What does NOT belong here:**
- A product card — belongs in `modules/product/` (feature-specific)
- A stats card on a dashboard — belongs in `modules/` or `features/`
- A chart component — should live here if it is purely a data renderer

**Scaling note:** For data-heavy applications (analytics, BI tools):

```
data-display/
├── table/
├── carousel/
├── pagination/
├── charts/        # Bar, line, pie wrappers
├── kanban/        # Kanban board renderer
└── timeline/      # Activity timeline
```

---

### `feedback/`

**One-line rule:** Does it communicate a *system state* (error, loading, maintenance, unavailable) rather than business content?

Feedback components tell users what the system is doing or what went wrong. They are triggered by system conditions, not by business logic decisions. The user sees these when something happens *to* the application, not when they navigate to a business feature.

**Naming reason:** `feedback/` is the established UX term for this category. It maps directly to the question "what feedback is the system giving the user?"

**Subfolders:**

| Subfolder | Contains | Rule |
|-----------|----------|------|
| `errors/` | All HTTP error pages, `ErrorBoundary`, shared layout | Any component whose purpose is communicating a failure state |
| `loading/` | Full-page and inline loading states | Components shown while async work is in progress |
| `placeholders/` | Under-development, empty state, coming-soon UI | Intentional placeholders for features not yet built |

**`errors/index.ts` barrel export:** Error components are frequently imported together or used in similar contexts (`page.tsx` files, error boundaries). The barrel export allows:

```ts
import { Forbidden, Unauthorized, ErrorBoundary } from "@/components/feedback/errors";
```

**Why `ErrorBoundary` lives here and not in `ui/`:** `ErrorBoundary` is a React class component that catches render errors — it's feedback infrastructure, not a UI primitive. It belongs alongside the error states it surfaces.

**What does NOT belong here:**
- A "no results found" state inside a search UI — belongs in the module that owns the search
- A form validation summary — belongs in the form itself
- A success toast notification — belongs in a notification system (likely `primitives/` or a dedicated `notifications/` folder)

**Scaling note:** For larger applications:

```
feedback/
├── errors/
├── loading/
├── placeholders/
├── empty-states/    # "No data yet" states with CTAs
└── toasts/          # Notification system components
```

---

### `primitives/`

**One-line rule:** Is it a hand-crafted, reusable composite with no feature dependency and no structural role?

Primitives are the components that `layout/` and `modules/` compose together. They are more opinionated than `ui/` (they have business-context styling and behaviour), but they have no dependency on any specific feature, module, or page. The test: could you extract this component into a separate npm package without modifying it? If yes, it belongs here.

**Naming reason:** "Primitives" is the standard term in design systems (Radix Primitives, Headless UI). It signals "building block," not "page section."

**What lives here:**
- `AddButton.tsx` — generic action button with plus icon, used in multiple dashboard pages
- `QuantityCounter.tsx` — plus/minus counter, reused across cart and product pages
- `CustomTabGroup.tsx` — tab system built on Radix tabs with custom styling
- `CustomModalPrimary.tsx` — base modal wrapper used throughout the app
- `UserAccountDropdown.tsx` — user menu used in topbar; has role-based link logic but no feature API calls
- `tooltip/` — two tooltip variants used across tables, buttons, and sidebars

**`tooltip/` subfolder:** Two related components warrant a subfolder. A single-component folder (`tooltip/CustomTooltip.tsx` alone) would not — keep single primitives flat in `primitives/`.

**What does NOT belong here:**
- A product card — it has feature-specific data requirements (`module/product/`)
- A dashboard stats widget — feature-specific, belongs in `module/` or `features/`
- A shadcn wrapper — belongs in `ui/`

**Scaling note:** As the design system matures:

```
primitives/
├── buttons/           # Multiple button variants
├── modals/            # Multiple modal variants  
├── tooltip/           # Current tooltip/ subfolder
├── counters/          # QuantityCounter and similar
├── tabs/              # Tab group variants
└── badges/            # Status badges, count badges
```

---

### `src/modules/` — Frontend Features Included

`src/modules/` is not limited to backend-mapped features. The organizing rule is **structural complexity**, not the presence of a backend.

**The real distinction:**

| | `src/modules/` | `src/components/primitives/` |
|---|---|---|
| Has own hooks | Yes | No |
| Has own types | Yes | No |
| Has multiple view components | Yes | No (single component) |
| Example (backend) | `modules/product/` | — |
| Example (frontend-only) | `modules/wishlist/`, `modules/cart/` | `QuantityCounter.tsx` |

**Wishlist and Cart — real examples of frontend feature modules:**

Both `modules/wishlist/` and `modules/cart/` are **100% frontend** — they use `localStorage` via a `LocalStorageAdapter`, with no backend API. Yet they rightfully live in `src/modules/` because each has:

```
modules/wishlist/
├── hooks/
│   └── useWishlist.ts       # Storage reads/writes, toggle, clear
├── public/
│   ├── Wishlist.tsx         # Full page view with hydration guard
│   ├── WishlistCard.tsx     # Per-item card with remove action
│   └── EmptyWishlist.tsx    # Empty state
└── types/
    └── wishlist.type.ts

modules/cart/
├── hooks/
│   └── useCart.ts           # Line items, totals, sale price logic
├── public/
│   ├── Cart.tsx
│   ├── CartItemRow.tsx
│   ├── OrderSummary.tsx
│   └── EmptyCart.tsx
└── types/
    └── cart.type.ts
```

A feature of this complexity — its own hook, multiple views, dedicated types — belongs in `src/modules/` regardless of whether a server is involved.

**Page files import module views directly:**

```ts
// src/app/[locale]/(customer)/wishlist/page.tsx
import Wishlist from "@/modules/wishlist/public/Wishlist";

// src/app/[locale]/(public)/(cart)/my-cart/page.tsx
import Cart from "@/modules/cart/public/Cart";
```

No wrapper component in `components/` should exist in between. A thin wrapper like `components/features/wishlist/Wishlist.tsx` that only renders `<WishlistView />` is **dead indirection** — delete it.

**When would `components/features/` actually be needed?**

Only when a feature UI is too simple to warrant a full module (no own hook, no own types, just JSX composed from primitives). Examples that do not yet exist in this project:

```
components/features/
├── cookie-banner/          # Static UI, no hook needed
│   └── CookieBanner.tsx
└── announcement-bar/       # Dismissible banner from a CMS config value
    └── AnnouncementBar.tsx
```

If a feature in that folder later grows a hook or its own types, promote it to `src/modules/`.

---

## Decision Guide

Use this flowchart when adding any new component:

```
Did npx shadcn generate it?
└─ YES → ui/

Does it use useController from react-hook-form?
└─ YES → form/ (or form/file-upload/ if it handles files)

Is it structural chrome that defines page layout (navbar, footer, sidebar)?
└─ YES → layout/[navbar|footer|sidebar|topbar|brand]/

Is rendering structured data its primary job (table, carousel, chart)?
└─ YES → data-display/[table|carousel|pagination|charts]/

Does it communicate a system state (error, loading, empty, maintenance)?
└─ YES → feedback/[errors|loading|placeholders]/

Is it a reusable composite with no feature dependency?
└─ YES → primitives/ (or primitives/[subfolder]/ if 2+ related)

Does it need its own hook, types, or more than one view component?
└─ YES → src/modules/[name]/
         (true even if it has NO backend — e.g. wishlist, cart use localStorage)

It's a simple feature UI: no own hook, no own types, single component:
└─ components/features/[name]/  (rare — most features grow into modules quickly)
```

---

## Naming Conventions

### Folders — kebab-case

```
data-display/    ✓
file-upload/     ✓
DataDisplay/     ✗  (PascalCase is for files only)
dataDisplay/     ✗  (camelCase is for variables)
```

### Component files — PascalCase

```
CustomTable.tsx        ✓
DashboardNavbar.tsx    ✓
customTable.tsx        ✗
dashboard-navbar.tsx   ✗
```

### Barrel exports — `index.ts`, never `index.tsx`

Barrel files only re-export. They contain no JSX, no logic. If you find yourself writing JSX in an `index.ts`, create a proper component file instead.

### Subfolder threshold — use a subfolder when you have 2+ related files

```
primitives/
├── AddButton.tsx       ← single file, stays flat
├── QuantityCounter.tsx ← single file, stays flat
└── tooltip/            ← TWO related files warrant a subfolder
    ├── CustomTooltip.tsx
    └── CustomTooltipPrimary.tsx
```

---

## Barrel Exports

Only two folders use barrel exports in this codebase:

| File | Reason |
|------|--------|
| `form/index.ts` | All form fields are always imported as a group; single import path enforced |
| `feedback/errors/index.ts` | Error pages are frequently imported together in error boundary contexts |

**Do not add barrel exports to every folder.** Barrel exports add an indirection layer. They are worth it when: (a) a folder has many files imported across many consumers, and (b) the internal structure is likely to change. For single-component folders like `layout/footer/`, a direct import is cleaner.

---

## Scaling for Different Project Types

### B2B SaaS (admin-heavy, many tables and forms)

The current structure already scales well. Likely additions:

```
data-display/
├── table/
├── charts/          # Analytics charts (recharts, visx)
└── kanban/          # Project/task management boards

primitives/
├── filters/         # Filter bar, date range picker, multi-select filter
└── export/          # CSV/PDF export buttons
```

### Consumer E-commerce (current project type)

Current structure is well-fitted. Wishlist and cart already exist as `localStorage`-based modules in `src/modules/`. As the product grows, add more frontend-only modules following the same pattern:

```
src/modules/
├── wishlist/          # Already exists — localStorage, no backend
├── cart/              # Already exists — localStorage, no backend
├── recently-viewed/   # Browser history, same pattern as wishlist/cart
└── product-compare/   # In-memory comparison state, own hook + views
```

Simple UI-only additions (no hook needed) can go in `components/features/`:

```
components/features/
├── cookie-banner/
└── announcement-bar/
```

### Multi-tenant Platform (multiple user roles with different UIs)

Layout variants proliferate. Restructure `layout/`:

```
layout/
├── public/          # Marketing site shell
├── customer/        # Customer account shell
├── vendor/          # Vendor dashboard shell
├── admin/           # Super-admin shell
└── brand/           # Shared logo/wordmark
```

### Documentation / Content Site (Markdown-heavy)

`data-display/` and `primitives/` grow:

```
data-display/
└── mdx/             # MDX component overrides (CodeBlock, Callout, etc.)

primitives/
└── toc/             # Table of contents navigation
```

### Mobile-first / PWA

Add offline and install-prompt feedback:

```
feedback/
├── errors/
├── loading/
├── placeholders/
└── offline/         # Offline indicator, sync pending states
```

---

## Anti-Patterns to Avoid

**1. The `shared/` dump folder**
`shared/` has no qualifying rule. It becomes a catch-all within months. Every component is "shared" with something. Use category names instead.

**2. Micro-folders with one file**
```
buttons/
└── AddButton.tsx    ← just put AddButton.tsx in primitives/ directly
```
A folder with one file adds nesting without value. Create a subfolder only when a second related file joins it.

**3. Nesting beyond three levels**
```
components/layout/public/navbar/mobile/MobileMenu.tsx  ← too deep
components/layout/navbar/MobileMenu.tsx                ← correct
```
Deep nesting means the categorization has broken down. Flatten it.

**4. PascalCase folder names**
```
components/Error/     ← looks like a component, not a folder
components/feedback/errors/  ← correct
```

**5. Feature logic in `primitives/`**
If a primitive makes an API call, it is not a primitive. Move it to `modules/` or `features/`.

**6. Copying `ui/` to customize it**
Do not copy a Shadcn file and modify it. Wrap it in `primitives/` instead. This preserves the ability to upgrade Shadcn.

**7. Thin wrapper components that only re-render a module**
```tsx
// components/features/wishlist/Wishlist.tsx  ← DELETE THIS
import WishlistView from "@/modules/wishlist/public/Wishlist";
export default function Wishlist() {
  return <WishlistView />;   // zero added value
}
```
This pattern adds an import hop with no logic, no props transformation, no context. The page file should import the module view directly. Wrappers are only justified when they add Suspense boundaries, error boundaries, or prop adaptation — write those in the page file or a layout, not a named wrapper component.

---

## Adding a New Component — Checklist

1. **Identify category** using the Decision Guide above.
2. **Check the threshold** — does a new subfolder need to be created, or does the file go flat?
3. **Name the file** in PascalCase, descriptively. `ProductImageCarousel.tsx`, not `Carousel2.tsx`.
4. **Export style** — use a named export if the file will be included in a barrel `index.ts`; use a default export otherwise (Next.js pages and most standalone components).
5. **Update the barrel** if the component belongs to `form/` or `feedback/errors/`.
6. **Update this document** if a new subfolder is created.
