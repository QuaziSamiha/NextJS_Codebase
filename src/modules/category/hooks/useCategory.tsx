import { useGet } from "@/hooks/api/useGet";
import { IGenericResponse } from "@/types/response.type";
import { IOptionCategory } from "../types/category.type";

export default function useCategory() {
  const { data: rootCategoryData, isLoading: rootCategoryLoading } =
    useGet<IGenericResponse<IOptionCategory[]>>(
      `category/active-root-categories`,
      ["getAllActiveRootCategory"],
    );
  const rootCategories = rootCategoryData?.data ?? [];

  return {
    rootCategories,
    rootCategoryLoading,
  };
}
