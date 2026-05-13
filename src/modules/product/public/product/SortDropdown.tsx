"use client";

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useProductFilter } from "../../hooks/useProductFilter";

export default function SortDropdown() {
  const { updateFilter } = useProductFilter();

  return (
    <Select onValueChange={(value) => updateFilter("sort", value)}>
      <SelectTrigger className="w-[220px] bg-white border-slate-200">
        <SelectValue placeholder="Sort by price: low to high" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="price_asc">Sort by price: low to high</SelectItem>
        <SelectItem value="price_desc">Sort by price: high to low</SelectItem>
        <SelectItem value="newest">Sort by newest</SelectItem>
        <SelectItem value="popularity">Sort by popularity</SelectItem>
      </SelectContent>
    </Select>
  );
}