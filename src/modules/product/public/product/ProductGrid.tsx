"use client";

import { products } from "@/modules/home/data/home.data";
import ProductCard from "./ProductCard";
// import ProductCardSkeleton from "@/components/share/skeletons/ProductCardSkeleton";
// import { useProductPagination } from "../hooks/useProductPagination";

export default function ProductGrid() {
//   const { products, isProductLoading } = useProductPagination();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-6 gap-y-10">
      {/* {isProductLoading ? (
        Array.from({ length: 6 }).map((_, i) => <ProductCardSkeleton key={i} />)
      ) : ( */}
      {products?.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
      {/* )} */}
    </div>
  );
}
