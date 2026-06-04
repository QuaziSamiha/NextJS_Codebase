import { useGet } from "@/hooks/api/useGet";
import { IGenericResponse } from "@/types/response.type";
import { IRootCategory } from "../types/category.type";
import { API } from "@/constants/api.constants";

export default function useAdminCategory() {
  const { data: rootCategoryData, isLoading: rootCategoryLoading } =
    useGet<IGenericResponse<IRootCategory[]>>(
      API.CATEGORY.ACTIVE_ROOT,
      ["getAllActiveRootCategory"],
    );

  const rootCategories = rootCategoryData?.data ?? [];

  return {
    rootCategories,
    rootCategoryLoading,
  };
}
