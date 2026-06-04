# Middleware → Proxy Migration

## What Changed

In Next.js 16, the `middleware` file convention was deprecated and replaced with `proxy`. The functionality is identical — only the naming convention changed.

## Files Changed

| Action | File |
|--------|------|
| Deleted | `src/middleware.ts` |
| Created | `src/proxy.ts` |

## Code Diff

**Before (`src/middleware.ts`)**
```ts
export default function middleware(req: NextRequest) {
  // ...
}
```

**After (`src/proxy.ts`)**
```ts
export function proxy(req: NextRequest) {
  // ...
}
```

Two things changed:
1. File renamed from `middleware.ts` → `proxy.ts`
2. Function changed from `export default function middleware` → `export function proxy` (named export, not default)

Everything else — RBAC logic, i18n setup, route checks, cookie handling, and matcher config — remained exactly the same.

## What the Proxy Does

The `src/proxy.ts` file runs before every matched request and handles:

### Internationalization (i18n)
Initializes `next-intl` middleware to handle multi-language routing between English (`/en`) and Thai (`/th`).

### Authentication
Reads `accessToken` and `refreshToken` from cookies. Decodes the JWT to extract the user's `role` and expiry (`exp`).

### Role-Based Access Control (RBAC)

| Rule | Condition | Action |
|------|-----------|--------|
| 1 | Logged-in user visits an auth page (`/signin`, `/signup`) | Redirect ADMIN → `/dashboard/admin-dashboard`, CUSTOMER → `/my-account` |
| 2 | Access token expired but refresh token exists | Allow through (client handles refresh) |
| 3 | Route is public | Allow through |
| 4 | ADMIN or CUSTOMER visits `/` | Redirect to their respective home |
| 5 | Non-ADMIN visits an admin route | Redirect to `/` |
| 6 | (Optional, commented out) Non-logged-in visits customer route | Redirect to `/login` |

### Matcher Config

```ts
export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)",
    "/",
    "/(th|en)/:path*",
  ],
};
```

Runs on all routes except API routes, Next.js internals, and static files.

## Reference

- Next.js 16 proxy docs: `node_modules/next/dist/docs/01-app/01-getting-started/16-proxy.md`
- Official deprecation notice: https://nextjs.org/docs/messages/middleware-to-proxy
