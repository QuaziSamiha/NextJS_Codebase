import LoadingPage from "@/components/shared/loading/LoadingPage";
import { Metadata } from "next";
import dynamic from "next/dynamic";

export const metadata: Metadata = {
  title: "Inventory | Essence Lab",
  description: "Manage inventory and stock at Essence Lab",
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
