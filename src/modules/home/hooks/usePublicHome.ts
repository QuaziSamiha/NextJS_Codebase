import { useQuery } from "@tanstack/react-query";
import { MOCK_HOME_DATA } from "@/mocks/data/home.mock";
import type { IHomeData } from "../types/home.types";

//* ─── MOCK MODE ───────────────────────────────────────────────────────────────
//* BACKEND NOT REQUIRED — returns static mock data immediately.
//* TO SWITCH TO REAL API: delete the mock export below and uncomment the
//* REAL API block at the bottom of this file.
//* ─────────────────────────────────────────────────────────────────────────────

export function useGetHomeData() {
  return useQuery<{ data: IHomeData }>({
    queryKey: ["homePage"],
    queryFn: () => Promise.resolve({ data: MOCK_HOME_DATA }),
  });
}

//* ─── REAL API — uncomment when backend is available ─────────────────────────
// import { useGetAll } from "@/hooks/api/useGetAll";
// import { PRODUCT_API } from "@/constants/api";
//
// export function useGetHomeData() {
//   return useGetAll<{ data: IHomeData }>(PRODUCT_API.paths.HOME, [...PRODUCT_API.keys.HOME]);
// }
//* ─────────────────────────────────────────────────────────────────────────────
