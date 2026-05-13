import LoadingPage from "@/components/shared/loading/LoadingPage";
import { Metadata } from "next";
import dynamic from "next/dynamic";

export const metadata: Metadata = {
  title: "Dashboard | Thai Health Product",
  description: "Dashboard at Thai Health Product",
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
