import LoadingPage from "@/components/shared/loading/LoadingPage";
import { Metadata } from "next";
import dynamic from "next/dynamic";

export const metadata: Metadata = {
  title: "Combo Products | Essence Lab",
  description: "Manage combo products at Essence Lab",
};

const DynamicManageCombo = dynamic(
  () => import("@/modules/combo/dashboard/Combo"),
  {
    loading: () => <LoadingPage />,
  },
);

export default function ManageComboPage() {
  return <DynamicManageCombo />;
}
