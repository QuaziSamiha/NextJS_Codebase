# Environment Configuration

This document covers the environment file structure, variable conventions, runtime validation, `next/image` remote pattern selection, and npm scripts for this codebase. It is the single source of truth for anything related to `.env` files.

---

## File Structure

```
NextJS_Codebase/
├── .env.development              ← shared dev baseline — committed to git (no real secrets)
├── .env.development.local        ← Developer A personal machine — git-ignored
├── .env.development.office       ← Office shared server profile — git-ignored
└── .env.production               ← Production placeholders — committed (secrets commented out)
```

### What each file is for

| File | Who uses it | Committed | How it's loaded |
|---|---|---|---|
| `.env.development` | Developer B / shared baseline | ✅ yes | Next.js auto-loads during `next dev` |
| `.env.development.local` | Developer A — localhost backend | ❌ git-ignored | `dotenv-cli -e` via `npm run dev:local` |
| `.env.development.office` | Office shared server 192.168.100.242 | ❌ git-ignored | `dotenv-cli -e` via `npm run dev:office` |
| `.env.production` | Production deployment | ✅ yes (secrets commented) | Next.js auto-loads during `next build` / `next start` |

> `.env.development.local` and `.env.development.office` are never auto-loaded by Next.js. They are explicitly injected by `dotenv-cli` before Next.js starts. This gives full control over which profile is active without relying on `NODE_ENV`.

---

## The `NEXT_PUBLIC_APP_ENV` Signal

This is the key variable that drives environment-specific behaviour across the entire app. It is **not** `NODE_ENV`.

```
NEXT_PUBLIC_APP_ENV=local       ← .env.development.local   (personal machine)
NEXT_PUBLIC_APP_ENV=development ← .env.development          (shared dev baseline)
NEXT_PUBLIC_APP_ENV=office      ← .env.development.office   (office server)
NEXT_PUBLIC_APP_ENV=production  ← .env.production           (live)
```

`NODE_ENV` is always `development` during `next dev` and `production` during `next build` — it cannot distinguish between `local`, `office`, and shared dev. `NEXT_PUBLIC_APP_ENV` fills that gap.

In `next.config.ts`, the remote pattern selection reads `NEXT_PUBLIC_APP_ENV` first:

```ts
const appEnv = process.env.NEXT_PUBLIC_APP_ENV ?? process.env.NODE_ENV ?? "development";
const isProd = appEnv === "production";
```

---

## Runtime Validation — `src/config/env.config.ts`

All environment variables are validated at build time using `@t3-oss/env-nextjs` + Zod. The app throws immediately if a required variable is missing or malformed — not at runtime when a user hits a page.

```ts
import { env } from "@/config/env.config";

env.NEXT_PUBLIC_API_BASE_URL   // string, URL
env.GOOGLE_CLIENT_ID           // server-only, string
```

### Server vs client split

| Variable | Side | Reason |
|---|---|---|
| `GOOGLE_CLIENT_ID` | server | OAuth secret — must never reach the browser bundle |
| `GOOGLE_CLIENT_SECRET` | server | same |
| `NEXTAUTH_SECRET` | server | session signing key |
| `NEXTAUTH_URL` | server | NextAuth internal callback base URL |
| `NEXT_PUBLIC_API_BASE_URL` | client | read by axios in browser-side data fetching |
| `NEXT_PUBLIC_APP_ENV` | client | read by `next.config.ts` and front-end feature flags |
| `NEXT_PUBLIC_IMAGE_HOST` | client | used in image URL construction |

### Skipping validation in CI

If your CI pipeline runs `next build` without secrets available (e.g., you inject secrets at deploy time, not build time), set:

```bash
SKIP_ENV_VALIDATION=1 next build
```

---

## `next.config.ts` — Remote Image Patterns

`next/image` blocks external hostnames unless explicitly allowed. The config selects the correct `remotePatterns` based on `NEXT_PUBLIC_APP_ENV` at build time:

```ts
const appEnv = process.env.NEXT_PUBLIC_APP_ENV ?? process.env.NODE_ENV ?? "development";
const isProd = appEnv === "production";

const localPatterns   = [{ protocol: "http", hostname: "localhost",       port: "5001", pathname: "/uploads/**" }];
const officePatterns  = [{ protocol: "http", hostname: "192.168.100.242", port: "5001", pathname: "/uploads/**" },
                         { protocol: "http", hostname: "192.168.100.223", port: "5001", pathname: "/uploads/**" },
                         { protocol: "http", hostname: "192.168.0.221",   port: "5001", pathname: "/uploads/**" }];
const productionPatterns = [{ protocol: "https", hostname: "api.thaihealth.com", pathname: "/uploads/**" }];

function getRemotePatterns() {
  if (isProd)              return productionPatterns;
  if (appEnv === "office") return [...localPatterns, ...officePatterns];
  return localPatterns;
}
```

**Why `unoptimized: !isProd`:** The Next.js image optimizer cannot reach private LAN IPs (192.168.x.x) from the optimizer process. In dev/office mode, images are served directly by the browser, bypassing the optimizer.

---

## npm Scripts

```json
"scripts": {
  "dev":          "next dev",
  "dev:local":    "node node_modules/dotenv-cli/cli.js -e .env.development.local -- next dev",
  "dev:office":   "node node_modules/dotenv-cli/cli.js -e .env.development.office -- next dev",
  "build":        "next build",
  "build:office": "node node_modules/dotenv-cli/cli.js -e .env.development.office -- next build",
  "start":        "next start",
  "lint":         "eslint"
}
```

| Command | Env file active | When to use |
|---|---|---|
| `npm run dev` | `.env.development` (auto) | Developer B — shared baseline, no personal overrides |
| `npm run dev:local` | `.env.development.local` | Developer A — personal machine with localhost backend |
| `npm run dev:office` | `.env.development.office` | Working from office, backend at 192.168.100.242 |
| `npm run build` | `.env.production` (auto) | Standard production build |
| `npm run build:office` | `.env.development.office` | Build against office server (QA / staging preview) |
| `npm run start` | — | Serves the last production build — requires `npm run build` first |

### Why `dotenv-cli` and not `env-cmd`

`dotenv-cli` is already installed as a dependency. It injects the specified file into `process.env` **before** Next.js starts its own env loading. Because Next.js does not override already-set environment variables, `dotenv-cli`-injected values take priority.

---

## Variable Reference

| Variable | Required | Server/Client | Description |
|---|---|---|---|
| `NEXT_PUBLIC_APP_ENV` | optional | client | Drives env branching in `next.config.ts` and feature flags |
| `NEXT_PUBLIC_API_BASE_URL` | optional* | client | Base URL for all axios API calls. Defaults to `http://localhost:5001/api/v1` |
| `NEXT_PUBLIC_IMAGE_HOST` | optional | client | Hostname of the image server — used for constructing image URLs |
| `GOOGLE_CLIENT_ID` | required | server | Google OAuth 2.0 client ID |
| `GOOGLE_CLIENT_SECRET` | required | server | Google OAuth 2.0 client secret |
| `NEXTAUTH_SECRET` | required | server | Session signing key — generate with `openssl rand -base64 32` |
| `NEXTAUTH_URL` | required | server | The canonical URL of this app — used by NextAuth for callbacks |

*`NEXT_PUBLIC_API_BASE_URL` has a Zod `.default()` so the build does not fail if omitted. Always set it explicitly in production.

---

## Comment Convention

All `.env` files use `//*` for inline comments, not `#`. This matches the comment style used in `next.config.ts` and is consistent across the project.

```bash
//* ─────────────────────────────────────────────────────
//* SECTION HEADER — group related variables
//* ─────────────────────────────────────────────────────
VARIABLE=value

//* VARIABLE=commented-out-placeholder   ← not yet set or secret
```

**Never leave a variable as an empty string.** Either set a real value or comment it out. An empty string passes Zod's `z.string().min(1)` check and will cause a silent runtime failure.

---

## `.gitignore` Rules

Next.js automatically adds `.local` files to `.gitignore`. The following must never be committed:

```
.env*.local                   ← all local machine overrides
.env.development.local        ← Developer A personal config
.env.development.office       ← office profile (contains internal IPs)
```

`.env.development` and `.env.production` **are** committed. `.env.production` must contain only placeholder-commented secrets — no real values.

---

## Adding a New Environment Variable

1. **Add it to `src/config/env.config.ts`** — in `server` if secret, `client` if `NEXT_PUBLIC_`. Add it to `runtimeEnv` as well.
2. **Add the Zod schema** — `z.string().min(1)` for required, `z.string().optional()` for optional.
3. **Add to all four env files** — real value or `//*`-commented placeholder in each.
4. **Use `env.YOUR_VAR`** in code — never `process.env.YOUR_VAR` directly. The `env` object is the validated single source of truth.
5. **If it affects `next/image` hostnames** — update `getRemotePatterns()` in `next.config.ts`.

---

## Anti-Patterns

| Anti-pattern | Why it's wrong | Correct approach |
|---|---|---|
| `process.env.NEXT_PUBLIC_FOO` in source | Bypasses Zod validation — can be `undefined` silently | `env.NEXT_PUBLIC_FOO` from `@/config/env.config` |
| Real secrets in `.env.production` | Gets committed to git and leaked | Comment with `//*`, inject at deploy time via CI secrets |
| Checking `NODE_ENV === "office"` | `NODE_ENV` can only be `development`, `test`, or `production` | Check `NEXT_PUBLIC_APP_ENV === "office"` |
| Using `domains` in `next.config.ts` | Deprecated since Next.js 13 | Use `remotePatterns` with `protocol`, `hostname`, `port`, `pathname` |
| Empty string values `VAR=""` | Passes `z.string()` but breaks at runtime | Either set a value or comment the line out with `//*` |
| Hardcoding `http://localhost:5001` in source | Breaks in office and production | Always read from `env.NEXT_PUBLIC_API_BASE_URL` |
| Adding a new variable without `runtimeEnv` | Next.js cannot inline client vars without explicit mapping | Always add to both the schema and `runtimeEnv` |

---

## Switching Profiles

When a developer moves between home and office:

```bash
# At home (personal machine, localhost backend)
npm run dev:local

# At office (shared server, 192.168.100.242 backend)
npm run dev:office
```

No manual file renaming or copying needed. `dotenv-cli` handles the injection per command.
