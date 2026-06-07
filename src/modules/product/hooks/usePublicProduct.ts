import { useGetAll } from "@/hooks/api/useGetAll";
import { IQueryParams } from "@/types/common.types";
import { IMeta } from "@/types/response.type";
import { IProduct } from "../types/product.type";

export interface IProductQueryParams extends IQueryParams {
  categoryIds?: string;
  productType?: string;
  sortBy?: "createdAt" | "basePrice" | "name";
}

export function useGetPublishedProducts(params: IProductQueryParams) {
  return useGetAll<{ data: IProduct[]; meta: IMeta }>(
    "product/published-products",
    [
      "publishedProducts",
      String(params.page),
      String(params.limit),
      params.search ?? "",
      params.sortBy ?? "",
      params.sortOrder ?? "",
      params.categoryIds ?? "",
      params.productType ?? "",
    ],
    params,
  );
}

export function useGetProductBySlug(slug: string) {
  return useGetAll<{ data: IProduct }>(
    `product/slug/${slug}`,
    ["productBySlug", slug],
    undefined,
    undefined,
    Boolean(slug),
  );
}
