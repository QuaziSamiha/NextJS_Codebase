import { useGet } from "@/hooks/api/useGet";
import { IGenericResponse } from "@/types/response.type";
import { IRootCategory } from "../types/category.type";

export default function useAdminCategory() {
  const { data: rootCategoryData, isLoading: rootCategoryLoading } =
    useGet<IGenericResponse<IRootCategory[]>>(
      `category/active-root-categories`,
      ["getAllActiveRootCategory"],
    );
  console.log(rootCategoryData);
  const rootCategories = rootCategoryData?.data ?? [];

  return {
    rootCategories,
    rootCategoryLoading,
  };
}
