"use client";

import { useGet } from "@/hooks/api/useGet";
import type { IGenericResponse } from "@/types";
import { ICategory } from "../types/category.types";
import { CATEGORY_API } from "@/constants/api";

export function usePublicCategories() {
  const { data, isLoading } = useGet<IGenericResponse<ICategory[]>>(
    CATEGORY_API.paths.ALL_ACTIVE,
    ["allActiveCategories"],
  );

  const allCategories = data?.data ?? [];
  const rootCategories = allCategories.filter((c) => c.parentId === null);
  const getChildren = (parentId: number) =>
    allCategories.filter((c) => c.parentId === parentId);

  return { rootCategories, getChildren, isLoading };
}
