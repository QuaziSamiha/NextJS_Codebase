import LoadingPage from "@/components/shared/loading/LoadingPage";
import { Metadata } from "next";
import dynamic from "next/dynamic";

export const metadata: Metadata = {
  title: "Inventory | Thai Health Product",
  description: "Manage inventory and stock at Thai Health Product",
};

const DynamicInventory = dynamic(
  () => import("@/modules/inventory/dashboard/Inventory"),
  {
    loading: () => <LoadingPage />,
  },
);

export default function ManageInventoryPage() {
  return <DynamicInventory />;
}
