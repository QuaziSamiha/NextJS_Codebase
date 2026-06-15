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
src/
├── app/                  Next.js App Router
│   └── [locale]/
│       ├── (auth)/       Auth pages — signin, signup, forgot-password, otp
│       ├── (admin)/      Admin dashboard — protected, ADMIN role only
│       ├── (customer)/   Authenticated customer pages
│       ├── (public)/     Public storefront — products, blog, cart
│       └── (error-pages)/  Error pages — 401, 403, 404, 429, 500, 503
├── components/           Shared UI components
├── modules/              API-backed domain modules (auth, product, user, blog, …)
│   └── <module>/
│       ├── public/       Customer-facing views
│       ├── admin/        Admin-facing views
│       ├── hooks/
│       ├── types/
│       ├── schemas/
│       └── services/
├── features/             Client-only features — no backend module (cart, wishlist, checkout)
│   └── <feature>/
│       ├── public/       Feature views
│       ├── hooks/
│       └── types/
├── constants/            App-wide constants and API path registry
├── hooks/                Shared React hooks
├── lib/                  Third-party client setup (axios, storage adapters)
├── config/               Typed environment variable access (T3 Env)
├── types/                Shared TypeScript types
├── i18n/                 next-intl routing config
├── messages/             Translation files per locale
├── providers/            React context providers
└── proxy.ts              Auth + i18n middleware (Next.js 16)
```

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
