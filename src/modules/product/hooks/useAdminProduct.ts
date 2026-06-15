import { useQuery } from "@tanstack/react-query";
import { MOCK_PRODUCTS, MOCK_PRODUCT_META } from "@/mocks/data/product.mock";
import { MOCK_OPTION_CATEGORIES } from "@/mocks/data/category.mock";
import { IOptionCategory } from "@/modules/category/types/category.types";
import type { IQueryParams, IMeta, IGenericResponse } from "@/types";
import { IProduct } from "../types/product.types";

export interface IProductOption {
  id: number;
  name: string;
  variants: { id: number; name: string; size: string | null }[];
}

//* ─── MOCK MODE ───────────────────────────────────────────────────────────────
//* BACKEND NOT REQUIRED — returns static mock data immediately.
//* TO SWITCH TO REAL API: delete all mock exports below and uncomment the
//* REAL API block at the bottom of this file.
//* ─────────────────────────────────────────────────────────────────────────────

export function useGetProductOptions() {
  return useQuery<IGenericResponse<IProductOption[]>>({
    queryKey: ["getProductOptions"],
    queryFn: () =>
      Promise.resolve({
        success: true,
        statusCode: 200,
        message: "OK",
        data: MOCK_PRODUCTS.map((p) => ({
          id: p.id,
          name: p.name,
          variants: p.variants.map((v) => ({
            id: v.id,
            name: v.name,
            size: v.size ?? null,
          })),
        })),
      }),
  });
}

export default function useAdminProduct(params?: IQueryParams) {
  const { data: productCategoryData, isLoading: productCategoryLoading } =
    useQuery<IGenericResponse<IOptionCategory[]>>({
      queryKey: ["getAllActiveProductCategory"],
      queryFn: () =>
        Promise.resolve({
          success: true,
          statusCode: 200,
          message: "OK",
          data: MOCK_OPTION_CATEGORIES,
        }),
    });

  const productCategories = productCategoryData?.data ?? [];

  const {
    data: productData,
    isLoading: isAllProductLoading,
    refetch: refetchAllProduct,
  } = useQuery<{ data: IProduct[]; meta: IMeta }>({
    queryKey: [
      "getAllProducts",
      String(params?.page),
      String(params?.limit),
      params?.search ?? "",
      params?.sortOrder ?? "",
    ],
    queryFn: () => Promise.resolve({ data: MOCK_PRODUCTS, meta: MOCK_PRODUCT_META }),
  });

  return {
    productCategories,
    productCategoryLoading,
    productData,
    isAllProductLoading,
    refetchAllProduct,
  };
}

//* ─── REAL API — uncomment when backend is available ─────────────────────────
// import { useGet } from "@/hooks/api/useGet";
// import { useGetAll } from "@/hooks/api/useGetAll";
// import { IOptionCategory } from "@/modules/category/types/category.types";
// import { PRODUCT_API, CATEGORY_API } from "@/constants/api";
//
// export function useGetProductOptions() {
//   return useGet<IGenericResponse<IProductOption[]>>(
//     PRODUCT_API.paths.OPTIONS,
//     ["getProductOptions"],
//   );
// }
//
// export default function useAdminProduct(params?: IQueryParams) {
//   const { data: productCategoryData, isLoading: productCategoryLoading } =
//     useGet<IGenericResponse<IOptionCategory[]>>(CATEGORY_API.paths.PRODUCT_CATEGORIES, [
//       "getAllActiveProductCategory",
//     ]);
//   const productCategories = productCategoryData?.data ?? [];
//
//   const {
//     data: productData,
//     isLoading: isAllProductLoading,
//     refetch: refetchAllProduct,
//   } = useGetAll<{ data: IProduct[]; meta: IMeta }>(
//     PRODUCT_API.paths.ALL,
//     [
//       "getAllProducts",
//       String(params?.page),
//       String(params?.limit),
//       params?.search ?? "",
//       params?.sortOrder ?? "",
//     ],
//     params,
//   );
//
//   return {
//     productCategories,
//     productCategoryLoading,
//     productData,
//     isAllProductLoading,
//     refetchAllProduct,
//   };
// }
//* ─────────────────────────────────────────────────────────────────────────────
