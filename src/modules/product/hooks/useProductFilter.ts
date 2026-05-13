import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useCallback } from "react";

export const useProductFilter = () => {
  const router = useRouter(); //* The Action Hook. It is used to programmatically change the route or perform navigation actions.
  const pathname = usePathname(); //* The Location Hook. It is used to read the current URL path (the part before the ?)
  const searchParams = useSearchParams(); //* The Reader Hook. It is used to read the Query Parameters (the part after the ? in a URL).

  // Helper to update the URL
  const updateUrl = useCallback(
    (params: URLSearchParams) => {
      router.push(`${pathname}?${params.toString()}`, { scroll: false });
    },
    [pathname, router],
  );

  const updateFilter = (key: string, value: unknown) => {
    const params = new URLSearchParams(searchParams.toString());

    if (!value || (Array.isArray(value) && value.length === 0)) {
      params.delete(key);
    } else {
      params.set(
        key,
        Array.isArray(value) ? value.join(",") : value.toString(),
      );
    }

    //* Reset page to 1 when filters change
    params.set("page", "1");
    updateUrl(params);
  };

  const clearFilters = () => {
    router.push(pathname, { scroll: false });
  };

  // Get active values from URL
  const selectedCategories =
    searchParams.get("parentCategoryIds")?.split(",").map(Number) || [];
  const selectedProductTypes =
    searchParams.get("categoryIds")?.split(",").map(Number) || [];
  const selectedPriceRange = searchParams.get("priceRange") || "";

  return {
    updateFilter,
    clearFilters,
    selectedCategories,
    selectedProductTypes,
    selectedPriceRange,
    isAnyFilterActive: searchParams.entries().next().value !== undefined,
  };
};
