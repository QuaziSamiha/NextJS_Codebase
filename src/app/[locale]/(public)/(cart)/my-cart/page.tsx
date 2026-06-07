import { Metadata } from "next";
import { Suspense } from "react";

import LoadingPage from "@/components/shared/loading/LoadingPage";
import Cart from "@/modules/cart/public/Cart";

export const metadata: Metadata = {
  title: "My Cart | Thai Health Product",
  description: "My Cart at Thai Health Product",
};

export default function MyCartPage() {
  return (
    <Suspense fallback={<LoadingPage />}>
      <Cart />
    </Suspense>
  );
}
