import { Metadata } from "next";
import { Suspense } from "react";

import LoadingPage from "@/components/shared/loading/LoadingPage";
import Checkout from "@/modules/checkout/public/Checkout";

export const metadata: Metadata = {
  title: "Checkout | Essence Lab",
  description: "Complete your order at Essence Lab",
};

export default function CheckoutPage() {
  return (
    <Suspense fallback={<LoadingPage />}>
      <Checkout />
    </Suspense>
  );
}
