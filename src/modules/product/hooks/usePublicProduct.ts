import { useQuery } from "@tanstack/react-query";
import { MOCK_PRODUCTS, MOCK_PRODUCT_META } from "@/mocks/data/product.mock";
import type { IQueryParams, IMeta } from "@/types";
import { IProduct } from "../types/product.types";

export interface IProductQueryParams extends IQueryParams {
  categoryIds?: string;
  productType?: string;
  sortBy?: "createdAt" | "basePrice" | "name";
}

//* ─── MOCK MODE ───────────────────────────────────────────────────────────────
//* BACKEND NOT REQUIRED — returns static mock data immediately.
//* Pagination params are accepted but ignored in mock mode.
//* TO SWITCH TO REAL API: delete both mock exports below and uncomment the
//* REAL API block at the bottom of this file.
//* ─────────────────────────────────────────────────────────────────────────────

export function useGetPublishedProducts(_params: IProductQueryParams) {
  return useQuery<{ data: IProduct[]; meta: IMeta }>({
    queryKey: ["publishedProducts"],
    queryFn: () => Promise.resolve({ data: MOCK_PRODUCTS, meta: MOCK_PRODUCT_META }),
  });
}

export function useGetProductBySlug(slug: string) {
  return useQuery<{ data: IProduct }>({
    queryKey: ["productBySlug", slug],
    queryFn: () =>
      Promise.resolve({
        data: MOCK_PRODUCTS.find((p) => p.slug === slug) ?? MOCK_PRODUCTS[0],
      }),
    enabled: Boolean(slug),
  });
}

//* ─── REAL API — uncomment when backend is available ─────────────────────────
// import { useGetAll } from "@/hooks/api/useGetAll";
// import { PRODUCT_API } from "@/constants/api";
//
// export function useGetPublishedProducts(params: IProductQueryParams) {
//   return useGetAll<{ data: IProduct[]; meta: IMeta }>(
//     PRODUCT_API.paths.PUBLISHED,
//     [
//       "publishedProducts",
//       String(params.page),
//       String(params.limit),
//       params.search ?? "",
//       params.sortBy ?? "",
//       params.sortOrder ?? "",
//       params.categoryIds ?? "",
//       params.productType ?? "",
//     ],
//     params,
//   );
// }
//
// export function useGetProductBySlug(slug: string) {
//   return useGetAll<{ data: IProduct }>(
//     PRODUCT_API.paths.BY_SLUG(slug),
//     ["productBySlug", slug],
//     undefined,
//     undefined,
//     Boolean(slug),
//   );
// }
//* ─────────────────────────────────────────────────────────────────────────────
