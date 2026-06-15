# `src/types/` — Global Shared Types

This document covers the architecture, conventions, decision rules, and best practices for the `src/types/` folder. It is intended for anyone writing or maintaining types in this codebase.

---

## Folder Structure

```
src/types/
├── index.ts                     ← root barrel — single import entry point
│
├── api/
│   ├── request.types.ts         ← query params, request payloads
│   ├── response.types.ts        ← API response shapes (IMeta, IGenericResponse, etc.)
│   └── index.ts
│
├── ui/
│   ├── form.types.ts            ← form field component props
│   ├── table.types.ts           ← table + table modal types
│   ├── modal.types.ts           ← modal component props
│   ├── pagination.types.ts      ← pagination component props
│   ├── components.types.ts      ← tabs, tooltip, button, and other shared UI
│   └── index.ts
│
├── navigation/
│   └── index.ts                 ← nav link shapes used in layout/sidebar
│
└── errors/
    ├── codes.types.ts           ← ErrorCode union type
    ├── classes.ts               ← AppError and all typed error subclasses
    └── index.ts
```

---

## The Golden Rule: One Import Path

All consumers import exclusively from the root barrel:

```ts
import type { IQueryParams, IModal, IGenericResponse } from "@/types";
```

Never import from a sub-path like `@/types/ui/form.types`. The barrel is the public API of the types folder. Sub-paths are internal implementation details.

---

## Naming Conventions

| Convention | Rule | Example |
|---|---|---|
| File names | `<concern>.types.ts` (always plural) | `form.types.ts`, `response.types.ts` |
| Interfaces | `I` prefix + PascalCase | `IModal`, `IQueryParams` |
| Type aliases | No prefix, PascalCase | `ErrorCode`, `TImageInput` |
| Generic types | Type param `T` at end of name | `ICustomTable<T>`, `IGenericResponse<T>` |
| Error classes | No prefix, PascalCase + `Error` suffix | `NotFoundError`, `ServerError` |

> Use `type` aliases for unions and primitives. Use `interface` for object shapes — interfaces are extendable and produce cleaner error messages.

---

## Where Types Live: The Two-Layer System

This codebase uses a **two-layer type system**:

### Layer 1 — `src/types/` (this folder)
Types that are **shared across multiple features or modules**. If a type is used in 2 or more unrelated places, it belongs here.

### Layer 2 — `src/modules/<name>/types/`
Types that belong to a **single feature domain**. If a type is only used within the `blog` module, it lives in `src/modules/blog/types/blog.type.ts` and is never put in `src/types/`.

```
src/
├── types/               ← shared: IModal, IQueryParams, IGenericResponse
└── modules/
    └── blog/
        └── types/
            └── blog.type.ts    ← domain-specific: IBlog, BlogStatus
```

**Decision rule:** Ask "is this type consumed outside its own module?" If yes → `src/types/`. If no → module's local `types/` folder.

---

## `api/` — API Contract Types

These types represent the shape of data exchanged with the backend.

### `IMeta` — Pagination Metadata from API

```ts
import type { IMeta } from "@/types";

const meta: IMeta = response.meta;
const totalPages = meta?.totalPages ?? 1;
```

Use `IMeta` when you receive paginated API responses and need to read pagination state from the response object.

### `IGenericResponse<T>` — Typed API Response Wrapper

```ts
import type { IGenericResponse } from "@/types";

const { data } = useGet<IGenericResponse<IProduct[]>>(PRODUCT_API.paths.ALL);
const products = data?.data ?? [];
```

`IGenericResponse<T>` types the outer wrapper (`success`, `statusCode`, `message`, `data`). The `T` parameter types the actual payload inside `data`.

### `IGenericErrorResponse` — Structured API Error

```ts
import type { IGenericErrorResponse } from "@/types";

onError: (error: IGenericErrorResponse) => {
  toast.error(error.message);
}
```

All axios error interceptors and React Query `onError` handlers use this type. Never use `any` or plain `Error` for API errors.

### `IQueryParams` — Paginated Request Parameters

```ts
import type { IQueryParams } from "@/types";

export interface IProductQueryParams extends IQueryParams {
  categoryIds?: string;
  sortBy?: "createdAt" | "basePrice";
}
```

Extend `IQueryParams` to add feature-specific filters. The base includes `page`, `limit`, `search`, and `sortOrder`.

---

## `ui/` — Component Prop Types

### `IModal` — Generic Modal Content Props

```ts
import type { IModal } from "@/types";

export default function AddBlog({ setOpen, refetch }: IModal) {
  // ...
}
```

Use `IModal` for any component that renders inside a modal and needs to close itself or trigger a data refetch. This is the standard contract for all Add/Edit/View modal content components.

### `ICustomModalPrimary` — Modal Shell Props

```ts
import type { ICustomModalPrimary } from "@/types";

<CustomModalPrimary open={open} onOpenChange={setOpen} dialogWidth="max-w-2xl">
  <AddBlog setOpen={setOpen} refetch={refetch} />
</CustomModalPrimary>
```

`ICustomModalPrimary` is for the wrapping modal shell component, not the content inside it.

### `ITableModals<T>` — Table Row Action State

```ts
import type { ITableModals } from "@/types";

function ProductColumns({ handleView, handleEdit, handleDelete }: ITableModals<IProduct>) {
  // ...
}
```

`ITableModals<T>` is always created by the `useTableModals<T>()` hook. Never construct it manually. Pass it down to column definitions and modal components.

### `ICustomTable<T>` — Data Table Props

```ts
import type { ICustomTable } from "@/types";

<CustomTable<IProduct>
  data={products}
  columns={columns}
  isLoading={isLoading}
  onPageChange={setPage}
/>
```

### `IPagination` — Standalone Pagination Component

```ts
import type { IPagination } from "@/types";

<CustomPagination
  metaData={{ totalItems, itemCount, itemsPerPage, totalPages, currentPage }}
  onPageChange={setPage}
  isLoading={isLoading}
/>
```

Note: `IPaginationMetaData` (used in `IPagination`) has **required** fields. `IMeta` (from API responses) has **optional** fields. Use `IMeta` for the raw API shape and `IPaginationMetaData` when constructing the UI component's props.

### `IInputField<T, Type>` — Controlled Input Props

```ts
import type { IInputField } from "@/types";

<InputField<ProductFormData, "text">
  name="name"
  control={control}
  labelName="Product Name"
  isRequired
/>
```

The generic `T` is the form's `FieldValues` type (e.g., `ProductFormData`). The `Type` narrows the input to `"text"`, `"number"`, or `"email"` and types the `defaultValue` accordingly.

### `ISingleSelectSearch<T>` — Select with Search

```ts
import type { ISingleSelectSearch } from "@/types";

<SingleSelectSearch<ProductFormData>
  name="categoryId"
  labelName="Category"
  options={categories}
  control={control}
  onSelectionChange={(id, name) => setSelectedCategory({ id, name })}
/>
```

### `TImageInput` — File/Image Union Type

```ts
import type { TImageInput } from "@/types";

type TImageInput =
  | File                                              // new upload from disk
  | string                                            // URL string (CDN path)
  | IImagePreview                                     // existing attachment object
  | { filePath: string; name: string; attachId?: number };
```

Use `TImageInput` anywhere you handle media that could be either a new `File` or an existing server-side attachment. The `mediaHelpers` util provides safe accessors for all four variants.

---

## `errors/` — Typed Error System

### Error Classes

Never throw a plain `Error`. Use the typed hierarchy:

```ts
import {
  NotFoundError,
  UnauthorizedError,
  ForbiddenError,
  NetworkError,
  ServerError,
  RateLimitError,
  MaintenanceError,
} from "@/types";

// In a server action or service:
if (!product) throw new NotFoundError("Product");
if (!session) throw new UnauthorizedError();
if (!hasPermission) throw new ForbiddenError();
```

### Catching Typed Errors

```ts
try {
  await someAction();
} catch (err) {
  if (err instanceof NotFoundError) {
    // show 404 UI
  } else if (err instanceof UnauthorizedError) {
    navigateToErrorPage(401);
  } else if (err instanceof AppError) {
    toast.error(err.message);
  }
}
```

### `ErrorCode` — Routing Without String Parsing

```ts
import type { ErrorCode } from "@/types";

function getErrorMessage(code: ErrorCode): string {
  const map: Record<ErrorCode, string> = {
    NOT_FOUND: "The page you're looking for doesn't exist.",
    UNAUTHORIZED: "Please sign in to continue.",
    FORBIDDEN: "You don't have permission to do this.",
    NETWORK_ERROR: "No internet connection.",
    SERVER_ERROR: "Something went wrong on our end.",
    RATE_LIMIT: "Too many requests. Please wait.",
    MAINTENANCE: "We'll be back shortly.",
    VALIDATION_ERROR: "Please check your input.",
  };
  return map[code];
}
```

---

## `navigation/` — Layout Link Types

```ts
import type { IDashboardNavLink, INavLink } from "@/types";

const DASHBOARD_LINKS: IDashboardNavLink[] = [
  { label: "Products", href: "/dashboard/products", icon: BsBox, path: "/products" },
];

const PUBLIC_LINKS: INavLink[] = [
  { href: "/", label: "Home" },
];
```

`IDashboardNavLink` requires an `icon` (from `react-icons`) and an active `path` matcher. `INavLink` is the simpler public nav shape.

---

## Adding New Types: Decision Checklist

Before adding a type anywhere, answer these questions:

1. **Is it used in only one module?**
   - Yes → put it in `src/modules/<name>/types/<name>.type.ts`
   - No → it belongs in `src/types/`

2. **Is it shared UI component props?**
   - Yes → `src/types/ui/`

3. **Is it an API request or response shape?**
   - Yes → `src/types/api/`

4. **Is it an error type or class?**
   - Yes → `src/types/errors/`

5. **Is it a navigation link shape?**
   - Yes → `src/types/navigation/`

6. **Did you add it to the right sub-barrel (`index.ts`)?**
   - The root `src/types/index.ts` re-exports all sub-barrels, so you only need to ensure the file is exported from its own folder's `index.ts`.

---

## Extending Existing Types

### Pattern: Extend a base interface for feature-specific params

```ts
// src/modules/product/hooks/useAdminProduct.ts
import type { IQueryParams } from "@/types";

export interface IProductQueryParams extends IQueryParams {
  categoryIds?: string;
  productType?: "SIMPLE" | "VARIABLE";
  sortBy?: "createdAt" | "basePrice" | "name";
}
```

### Pattern: Narrow a generic response type

```ts
import type { IGenericResponse } from "@/types";
import type { IProduct } from "../types/product.type";

type ProductListResponse = IGenericResponse<IProduct[]>;
type ProductDetailResponse = IGenericResponse<IProduct>;
```

### Pattern: Omit props for a variant component

```ts
import type { IImageInput } from "@/types";

export interface IMediaInput<T extends FieldValues>
  extends Omit<IImageInput<T>, "multiple" | "maxFileSize"> {
  maxFileSize?: number;
  acceptedFileTypes?: string[];
  onRemove?: (media: TImageInput) => void;
}
```

---

## Anti-Patterns

| Anti-pattern | Why it's wrong | Correct approach |
|---|---|---|
| `import { X } from "@/types/ui/form.types"` | Breaks encapsulation — sub-paths are internal | `import type { X } from "@/types"` |
| `import { X } from "@/types/response.type"` | Old flat file path — file no longer exists | `import type { X } from "@/types"` |
| `data: any` | Loses all type safety downstream | Use `IGenericResponse<YourType>` |
| `catch (err: any)` | Prevents typed error routing | Use `err instanceof AppError` checks |
| `throw new Error("Not found")` | Untyped — can't route in catch blocks | `throw new NotFoundError("Product")` |
| Putting a shared UI type inside a module's `types/` folder | Will need to be moved when reused — causes circular deps | Put in `src/types/ui/` from the start |
| Adding a new type file without exporting from `index.ts` | Type becomes unreachable from `@/types` | Always wire up the barrel |

---

## `import type` vs `import`

Always use `import type` when the imported value is **only used as a TypeScript type** (not a value at runtime):

```ts
// CORRECT — only used as a type annotation
import type { IModal, IGenericResponse } from "@/types";

// ALSO CORRECT — error classes are runtime values, not just types
import { NotFoundError, AppError } from "@/types";
```

`import type` is erased at compile time, prevents accidental circular runtime imports, and makes the intent explicit. The only exception is when you instantiate a class or call a function — those require a regular `import`.

---

## File Naming Reference

| What it contains | File name pattern |
|---|---|
| Object shapes (interfaces) | `<concern>.types.ts` |
| Runtime classes | `classes.ts` |
| Union/literal types only | `codes.types.ts` |
| Single-concern barrel | `index.ts` |

All files use `.types.ts` (plural) for consistency. The only exception is `classes.ts` and `index.ts`, which follow their conventional names.
