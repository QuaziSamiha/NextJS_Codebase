# `public/` — Static Asset Folder

This document covers the architecture, naming conventions, decision rules, and best practices for the `public/` folder. It is written as a scalable reference — the same rules work for a small five-page marketing site and a large multi-tenant e-commerce platform.

---

## The Golden Rule: Type First, Context Second

Organize by **what an asset is**, not **where it appears on screen**.

```
✅  /images/ui/avatars/feedback-1.jpg     — what it is: a user avatar
❌  /images/home/feedback1.jpg            — where it appears: the home page
```

An avatar used on the home page today may also appear on a product review page tomorrow. If it lives in `home/`, that placement breaks down the moment the asset is reused anywhere else.

The only exception is `home/` itself — homepage-specific hero and promo banners that are genuinely scoped to one page and are unlikely to be reused elsewhere.

---

## Naming Convention

| Rule                          | Correct                    | Wrong                                 |
| ----------------------------- | -------------------------- | ------------------------------------- |
| Use kebab-case everywhere     | `blog-post-cover.jpg`      | `blogPostCover.jpg`, `Blog_Cover.jpg` |
| Number sequences with hyphens | `feedback-1.jpg`           | `feedback1.jpg`, `feedbackone.jpg`    |
| Use descriptive slugs         | `combo-product-3.png`      | `Gemini_Generated_Image_9vo3u.png`    |
| No spaces in any name         | `body-spray/`              | `body spray/`                         |
| Folders are always plural     | `categories/`, `products/` | `category/`, `product/`               |
| Prefer `.webp` for photos     | `hero.webp`                | `hero.png` (for large photos)         |
| Use `.svg` for logos/icons    | `logo.svg`                 | `logo.png`                            |

### Why kebab-case everywhere

URLs are case-insensitive on most servers but case-sensitive on Linux. A file named `MyLogo.PNG` works locally on macOS/Windows and silently breaks on a Linux deployment. Kebab-case eliminates the ambiguity entirely. The `next/image` `src` prop value becomes the browser URL — keep it predictable.

---

## Which Folder for Which Asset

| Asset type                 | Folder                     | Notes                                                                   |
| -------------------------- | -------------------------- | ----------------------------------------------------------------------- |
| Web fonts                  | `fonts/`                   | `.woff2` first, `.woff` as fallback. Never `.ttf` or `.eot`             |
| Favicon set                | `icons/`                   | Generate with [RealFaviconGenerator](https://realfavicongenerator.net/) |
| Auth illustrations         | `images/auth/`             | Login panels, signup hero images, onboarding graphics                   |
| Brand marks                | `images/brand/`            | Logo, wordmark, lockup variants — use SVG wherever possible             |
| Blog covers                | `images/blog/`             | One image per post slug: `images/blog/<post-slug>.jpg`                  |
| Category thumbnails        | `images/categories/`       | Named after category slug: `images/categories/beauty.png`               |
| Homepage banners           | `images/home/`             | Hero, promo banners, promotional product shots scoped to home           |
| Product images             | `images/products/`         | Group by category slug: `images/products/body-spray/`                   |
| Review/testimonial avatars | `images/ui/avatars/`       | Not page-scoped — avatars appear everywhere                             |
| Fallback/skeleton images   | `images/ui/placeholders/`  | Shown while real images load or on error                                |
| Decorative UI artwork      | `images/ui/illustrations/` | Empty states, error pages, mascots                                      |
| Open Graph images          | `images/og/`               | Fixed 1200×630px — add this folder when needed                          |
| Video clips                | `videos/`                  | Product demos, hero videos — add this folder when needed                |
| Downloadable docs          | `docs/`                    | PDFs, brochures — add this folder when needed                           |

---

## Scalability Pattern: Start Flat, Add Depth When Needed

Not every project needs every folder on day one. Follow this growth path:

### Small project (under ~30 images)

```
public/
├── icons/
└── images/
    ├── brand/
    ├── home/
    └── ui/
        └── placeholders/
```

### Medium project (30–150 images)

Add folders as content types appear. Never pre-create empty folders speculatively.

```
public/
├── fonts/
├── icons/
└── images/
    ├── auth/
    ├── brand/
    ├── blog/
    ├── categories/
    ├── home/
    ├── products/
    └── ui/
        ├── avatars/
        └── placeholders/
```

### Large project (150+ images, multiple product lines)

Sub-organize `products/` by category slug. Only introduce the sub-folder when a category has more than ~10 images.

```
public/
├── fonts/
├── icons/
└── images/
    ├── auth/
    ├── brand/
    ├── blog/
    ├── categories/
    ├── home/
    ├── og/
    ├── products/
    │   ├── body-spray/
    │   ├── cologne/
    │   ├── combo/
    │   └── skincare/
    └── ui/
        ├── avatars/
        ├── illustrations/
        └── placeholders/
```

---

## Next.js `Image` Component Usage

All paths in `public/` are served from the root URL. A file at `public/images/home/hero.png` is accessed as `/images/home/hero.png`.

```tsx
// Static local image
<Image src="/images/home/hero.png" alt="Hero" fill priority />

// Fallback for API-served images (URL comes from the backend)
const imageUrl = product.images?.[0]?.url ?? "/images/ui/placeholders/product-placeholder.png";
<Image src={imageUrl} alt={product.name} width={300} height={300} />

// Brand logo
<Image src="/images/brand/logo.svg" alt="Logo" width={120} height={40} />
```

### `next.config.ts` — external image domains

Images served from a CDN or external API must be whitelisted in `next.config.ts`. Images in `public/` do not require this — they are local and served directly.

```ts
// next.config.ts
images: {
  remotePatterns: [
    { protocol: "https", hostname: "cdn.yoursite.com" },
  ],
}
```

---

## Product Images: Public Folder vs CDN

In a production e-commerce app, **product images belong in a CDN, not in `public/`**. The public folder is for:

- Static UI assets (placeholders, illustrations, brand marks)
- Images that never change between deploys

Product images change when inventory changes — a new variant, a new photo, a discontinued SKU. If these live in `public/`, every image update requires a redeploy.

The correct production pattern is:

1. Merchant uploads image → stored in cloud storage (S3, Cloudflare R2, etc.)
2. Image URL is saved in the database
3. API returns `product.images[0].url` → a CDN URL
4. `next/image` renders it via `remotePatterns`

The files currently in `public/images/products/` are **development placeholders only**. When the API returns real image URLs, those files are bypassed.

---
