import { v } from "./_version";

export const BLOG_API = {
  paths: {
    ALL: v("/blog/all-blogs"),
    BY_SLUG: (slug: string) => v(`/blog/blog-by-slug/${slug}`),
    CREATE: v("/blog/create-blog"),
    UPDATE: (id: string | number) => v(`/blog/update-blog/${id}`),
  },
  keys: {
    ALL: ["blogs"] as const,
    BY_SLUG: (slug: string) => ["blogs", "detail", slug] as const,
  },
} as const;
