import LoadingPage from "@/components/shared/loading/LoadingPage";
import { Metadata } from "next";
import dynamic from "next/dynamic";

export const metadata: Metadata = {
  title: "Dashboard | Essence Lab",
  description: "Dashboard at Essence Lab",
};

const DynamicManageProduct = dynamic(
  () => import("@/modules/product/dashboard/Product"),
  {
    loading: () => <LoadingPage />,
  },
);
export default function ManageProductPage() {
  return <DynamicManageProduct />;
}
