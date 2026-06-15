"use client";

import { useQuery } from "@tanstack/react-query";
import { MOCK_CATEGORIES } from "@/mocks/data/category.mock";
import type { IGenericResponse } from "@/types";
import { ICategory } from "../types/category.types";

//* ─── MOCK MODE ───────────────────────────────────────────────────────────────
//* BACKEND NOT REQUIRED — returns static mock data immediately.
//* TO SWITCH TO REAL API: delete the mock export below and uncomment the
//* REAL API block at the bottom of this file.
//* ─────────────────────────────────────────────────────────────────────────────

export function usePublicCategories() {
  const { data, isLoading } = useQuery<IGenericResponse<ICategory[]>>({
    queryKey: ["allActiveCategories"],
    queryFn: () =>
      Promise.resolve({
        success: true,
        statusCode: 200,
        message: "OK",
        data: MOCK_CATEGORIES,
      }),
  });

  const allCategories = data?.data ?? [];
  const rootCategories = allCategories.filter((c) => c.parentId === null);
  const getChildren = (parentId: number) =>
    allCategories.filter((c) => c.parentId === parentId);

  return { rootCategories, getChildren, isLoading };
}

//* ─── REAL API — uncomment when backend is available ─────────────────────────
// import { useGet } from "@/hooks/api/useGet";
// import { CATEGORY_API } from "@/constants/api";
//
// export function usePublicCategories() {
//   const { data, isLoading } = useGet<IGenericResponse<ICategory[]>>(
//     CATEGORY_API.paths.ALL_ACTIVE,
//     ["allActiveCategories"],
//   );
//
//   const allCategories = data?.data ?? [];
//   const rootCategories = allCategories.filter((c) => c.parentId === null);
//   const getChildren = (parentId: number) =>
//     allCategories.filter((c) => c.parentId === parentId);
//
//   return { rootCategories, getChildren, isLoading };
// }
//* ─────────────────────────────────────────────────────────────────────────────
