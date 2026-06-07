import LoadingPage from "@/components/shared/loading/LoadingPage";
import { Metadata } from "next";
import dynamic from "next/dynamic";

export const metadata: Metadata = {
  title: "Combo Products | Thai Health Product",
  description: "Manage combo products at Thai Health Product",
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
