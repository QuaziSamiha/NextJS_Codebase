import { useGet } from "@/hooks/api/useGet";
import { useGetAll } from "@/hooks/api/useGetAll";
import { IGenericResponse, IMeta } from "@/types/response.type";
import { IQueryParams } from "@/types/common.types";
import { IBatch, IInventory } from "../types/inventory.type";

export function useGetAllInventory(params: IQueryParams) {
  return useGetAll<{ data: IInventory[]; meta: IMeta }>(
    "inventory/all-inventory",
    [
      "getAllInventory",
      String(params.page),
      String(params.limit),
      params.search ?? "",
      params.sortOrder ?? "",
    ],
    params,
  );
}

export function useGetInventoryDetail(id?: number) {
  return useGet<IGenericResponse<IInventory>>(
    `inventory/${id}`,
    ["getInventoryDetail", String(id ?? "")],
    undefined,
    Boolean(id),
  );
}

export function useGetBatchesForProduct(
  productId?: number,
  variantId?: number | null,
) {
  return useGet<IGenericResponse<IBatch[]>>(
    `inventory/product/${productId}/batches`,
    [
      "getBatchesForProduct",
      String(productId ?? ""),
      String(variantId ?? ""),
    ],
    variantId !== undefined && variantId !== null
      ? { variantId }
      : undefined,
    Boolean(productId),
  );
}
