import { useGetAll } from "@/hooks/api/useGetAll";
import { IHomeData } from "../types/home.type";

export function useGetHomeData() {
  return useGetAll<{ data: IHomeData }>("product/home", ["homePage"]);
}
