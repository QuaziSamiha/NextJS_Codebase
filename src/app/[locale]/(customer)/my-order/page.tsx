
import LoadingPage from "@/components/feedback/loading/LoadingPage";
import MyOrder from "@/modules/order/public/my-order/MyOrder";
import { Suspense } from "react";

export default function MyOrderPage() {
  return (
    <Suspense fallback={<LoadingPage />}>
      <MyOrder />
    </Suspense>
  );
}
