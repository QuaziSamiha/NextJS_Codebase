import LoadingPage from "@/components/feedback/loading/LoadingPage";
import Wishlist from "@/components/features/wishlist/Wishlist";
import { Suspense } from "react";

export default function WishlistPage() {
  return (
    <Suspense fallback={<LoadingPage />}>
      <Wishlist />
    </Suspense>
  );
}
