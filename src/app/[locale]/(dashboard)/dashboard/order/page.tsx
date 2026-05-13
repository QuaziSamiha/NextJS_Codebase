import LoadingPage from "@/components/shared/loading/LoadingPage";
import { Metadata } from "next";
import dynamic from "next/dynamic";

export const metadata: Metadata = {
  title: "Dashboard | Thai Health Order",
  description: "Dashboard at Thai Health Order",
};

const DynamicManageOrder = dynamic(
  () => import("@/modules/order/dashboard/Order"),
  {
    loading: () => <LoadingPage />,
  },
);
export default function ManageOrderPage() {
  return <DynamicManageOrder />;
}
