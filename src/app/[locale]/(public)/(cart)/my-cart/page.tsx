import { Metadata } from "next";
import { Suspense } from "react";

import LoadingPage from "@/components/shared/loading/LoadingPage";
import Cart from "@/modules/cart/public/Cart";

export const metadata: Metadata = {
  title: "My Cart | Essence Lab",
  description: "My Cart at Essence Lab",
};

export default function MyCartPage() {
  return (
    <Suspense fallback={<LoadingPage />}>
      <Cart />
    </Suspense>
  );
}
