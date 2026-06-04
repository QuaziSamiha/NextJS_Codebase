# Codebase Architecture Upgrade Plan

## Context

This is a Thai Health Product e-commerce full-stack application with two codebases:
- **NextJS_Codebase** — Next.js 16 frontend (React 19, TanStack Query v5, React Hook Form, Zod v4, Tailwind 4, shadcn/ui)
- **NestJS_Codebase** — NestJS backend (PostgreSQL, Prisma, JWT auth, Nodemailer)

The goal is to elevate both codebases to **senior-engineer quality**: consistent patterns, scalable architecture, maintainable modules, no cut corners, no dead code, no loose TypeScript.

---

## Phase 1 — Foundation Fixes

### 1.1 Centralize API Endpoint Constants (NextJS)

`src/constants/api.constants.ts` — single source of truth for all endpoint strings.

### 1.2 Barrel Exports (index.ts)

Every module folder, hooks folder, types folder, and shared component folder gets an `index.ts` re-exporting its public API.

### 1.3 Bug Fixes

- `EditCategory.tsx`: `SubmitButton` label `"Add Category"` → `"Update Category"`
- `EditCategory.tsx` + `AddCategory.tsx`: Cancel buttons have no `onClick` — add `onClick={() => setOpen(false)}`
- `EditCategory.tsx`: Image `defaultValue` was commented out — restored

### 1.4 Remove All console.log / console.error

Removed from all NextJS files. NestJS replaces them with `new Logger(ClassName.name)`.

### 1.5 Environment Variable Validation

- NextJS: `src/config/env.ts` using Zod
- NestJS: `src/config/env.validation.ts` with Joi, wired into `ConfigModule.forRoot`

---

## Phase 2 — Architecture Hardening

### 2.1 Unified Error Handling (NextJS)

- `src/lib/utils/error.utils.ts` — `extractErrorMessage(error)` parses any error shape
- `src/hooks/api/useApiError.ts` — hook that returns a stable error handler using the util

`useGet`, `usePost`, `usePatch`, `useGetAll` use `useApiError` instead of inline error handling.

### 2.2 Type Synchronization

- `src/types/enums.ts` — single-source `const` objects for `CategoryStatus`, `UserRole`, etc.
- `src/types/response.type.ts` — `IResponseSuccess<T>` made generic

### 2.3 NestJS: Transaction Wrapping in Category Service

`createCategory` wraps DB operations in `prisma.$transaction()`, file uploads outside the transaction with cleanup on failure.

### 2.4 NestJS: Centralize Error Messages

`src/common/constants/error-messages.ts` — replaces magic strings in service files.

### 2.5 NestJS: Slug Race Condition Fix

Add `P2002` catch in `createCategory` to retry slug generation with a numeric suffix.

### 2.6 NestJS: Pagination Max-Limit Guard

`src/common/constants/pagination.constants.ts` — `MAX_PAGE_SIZE = 100`, enforced in repository.

---

## Phase 3 — Code Quality

### 3.1 Retry Logic in useGet

`retry: 2`, `retryDelay` with exponential backoff. Mutations keep `retry: false`.

### 3.2 ErrorFallback Component

`src/components/shared/error/ErrorFallback.tsx` — reusable error state with retry button.

### 3.3 Accessibility

- `InputField.tsx`: `id`, `htmlFor`, `aria-invalid`, `aria-describedby`
- `CustomTable.tsx`: `role="region"`, `aria-label`, `aria-sort` on sortable headers

### 3.4 NestJS: Response Interceptor Cleanup

`ResponseInterceptor` applied globally in `main.ts`. Controllers return data directly (no `@Res()` + `sendResponse()`).

### 3.5 NestJS: Remove Try-Catch Boilerplate from Controllers

Let `GlobalExceptionFilter` handle errors. Keep try-catch only for specific recovery logic.

---

## Phase 4 — Testing

### 4.1 NextJS Hook Unit Tests

- `src/hooks/api/__tests__/useGet.test.ts`
- `src/hooks/api/__tests__/usePost.test.ts`
- `src/lib/utils/__tests__/error.utils.test.ts`

### 4.2 NestJS Service Unit Tests

- `src/modules/category/category.service.spec.ts`
- `src/modules/auth/auth.service.spec.ts`

---

## Phase 5 — DX & Observability

### 5.1 Correlation ID Middleware (NestJS)

`src/common/middleware/correlation-id.middleware.ts` — UUID per request, attached to logger context.

### 5.2 Request/Response Logging (NextJS Axios)

Dev-only request/response logger in `axiosInstance.ts` that no-ops in production.

### 5.3 Optimistic Updates (NextJS)

TanStack Query `onMutate` / `onError` / `onSettled` pattern for edit/status-toggle operations.

---

## Files Created

| File | Purpose |
|------|---------|
| `src/constants/api.constants.ts` | Centralized API endpoints |
| `src/constants/index.ts` | Barrel export for constants |
| `src/config/env.ts` | Zod-validated env vars |
| `src/types/enums.ts` | Single-source status enums |
| `src/lib/utils/error.utils.ts` | `extractErrorMessage` helper |
| `src/hooks/api/useApiError.ts` | Unified error hook |
| `src/components/shared/error/ErrorFallback.tsx` | Reusable error state |
| `NestJS: src/common/constants/error-messages.ts` | Centralized error strings |
| `NestJS: src/common/constants/pagination.constants.ts` | MAX_PAGE_SIZE, DEFAULT_PAGE_SIZE |
| `NestJS: src/common/middleware/correlation-id.middleware.ts` | Request tracing |

## Files Modified (Key)

| File | Change |
|------|--------|
| `src/modules/category/dashboard/EditCategory.tsx` | Fix label, cancel button, image default, API constant |
| `src/modules/category/dashboard/AddCategory.tsx` | Fix cancel button, API constant |
| `src/hooks/api/useGet.ts` | Retry logic, `useApiError`, remove dead code |
| `src/hooks/api/usePost.ts` | `useApiError`, remove dead code |
| `src/hooks/api/usePatch.ts` | `useApiError` |
| `src/hooks/api/useGetAll.ts` | `useApiError`, remove dead code |
| `src/types/response.type.ts` | Make `IResponseSuccess<T>` generic |
| `src/components/shared/form/InputField.tsx` | Accessibility |
| `NestJS: category.service.ts` | Transactions, Logger, error messages |
| `NestJS: category.controller.ts` | Remove try-catch boilerplate |
| `NestJS: global-exception.filter.ts` | Logger replacement |

---

## Verification

**Phase 1:**
- `grep -r "console.log" src/` → 0 results
- Cancel buttons close modals
- EditCategory pre-fills image and shows "Update Category"

**Phase 2:**
- Network error → toast shows friendly message, not `[object Object]`
- `category/all-categories?take=99999` → max 100 results returned

**Phase 3:**
- Tab through all forms → all fields reachable and labelled correctly

**Phase 4:**
- `npm test` passes in both codebases
