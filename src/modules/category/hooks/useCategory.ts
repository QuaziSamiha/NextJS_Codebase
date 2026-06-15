import { useQuery } from "@tanstack/react-query";
import { MOCK_ROOT_OPTION_CATEGORIES } from "@/mocks/data/category.mock";
import type { IGenericResponse } from "@/types";
import { IOptionCategory } from "../types/category.types";

//* ─── MOCK MODE ───────────────────────────────────────────────────────────────
//* BACKEND NOT REQUIRED — returns static mock data immediately.
//* TO SWITCH TO REAL API: delete the mock export below and uncomment the
//* REAL API block at the bottom of this file.
//* ─────────────────────────────────────────────────────────────────────────────

export default function useCategory() {
  const { data: rootCategoryData, isLoading: rootCategoryLoading } =
    useQuery<IGenericResponse<IOptionCategory[]>>({
      queryKey: ["getAllActiveRootCategory"],
      queryFn: () =>
        Promise.resolve({
          success: true,
          statusCode: 200,
          message: "OK",
          data: MOCK_ROOT_OPTION_CATEGORIES,
        }),
    });

  const rootCategories = rootCategoryData?.data ?? [];

  return {
    rootCategories,
    rootCategoryLoading,
  };
}

//* ─── REAL API — uncomment when backend is available ─────────────────────────
// import { useGet } from "@/hooks/api/useGet";
// import { CATEGORY_API } from "@/constants/api";
//
// export default function useCategory() {
//   const { data: rootCategoryData, isLoading: rootCategoryLoading } =
//     useGet<IGenericResponse<IOptionCategory[]>>(
//       CATEGORY_API.paths.ACTIVE_ROOT,
//       ["getAllActiveRootCategory"],
//     );
//   const rootCategories = rootCategoryData?.data ?? [];
//
//   return {
//     rootCategories,
//     rootCategoryLoading,
//   };
// }
//* ─────────────────────────────────────────────────────────────────────────────
