import { v } from "./_version";

export const PRODUCT_API = {
  paths: {
    ALL: v("/product/all-products"),
    BY_SLUG: (slug: string) => v(`/product/product-by-slug/${slug}`),
    CREATE: v("/product/create-product"),
    UPDATE: (id: string | number) => v(`/product/update-product/${id}`),
    DELETE: (id: string | number) => v(`/product/delete-product/${id}`),
  },
  keys: {
    ALL: ["products"] as const,
    BY_SLUG: (slug: string) => ["products", "detail", slug] as const,
  },
} as const;
