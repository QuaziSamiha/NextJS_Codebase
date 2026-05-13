import LoadingPage from "@/components/shared/loading/LoadingPage";
import { Metadata } from "next";
import dynamic from "next/dynamic";

export const metadata: Metadata = {
  title: "Dashboard | Thai Health Support",
  description: "Dashboard at Thai Health Support",
};

const DynamicManageSupport = dynamic(
  () => import("@/modules/support/dashboard/Support"),
  {
    loading: () => <LoadingPage />,
  },
);
export default function ManageSupportPage() {
  return <DynamicManageSupport />;
}
