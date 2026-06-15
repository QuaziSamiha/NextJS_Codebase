import { useGet } from "@/hooks/api/useGet";
import type { IGenericResponse } from "@/types";
import { IOptionCategory } from "../types/category.types";
import { CATEGORY_API } from "@/constants/api";

export default function useCategory() {
  const { data: rootCategoryData, isLoading: rootCategoryLoading } =
    useGet<IGenericResponse<IOptionCategory[]>>(
      CATEGORY_API.paths.ACTIVE_ROOT,
      ["getAllActiveRootCategory"],
    );
  const rootCategories = rootCategoryData?.data ?? [];

  return {
    rootCategories,
    rootCategoryLoading,
  };
}
