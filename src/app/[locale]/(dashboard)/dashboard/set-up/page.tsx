import LoadingPage from "@/components/shared/loading/LoadingPage";
import { Metadata } from "next";
import dynamic from "next/dynamic";

export const metadata: Metadata = {
  title: "Dashboard | Thai Health SetUp",
  description: "Dashboard at Thai Health SetUp",
};

const DynamicManageSetUp = dynamic(
  () => import("@/modules/setUp/SetUp"),
  {
    loading: () => <LoadingPage />,
  },
);
export default function ManageSetUpPage() {
  return <DynamicManageSetUp />;
}
