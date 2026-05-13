import LoadingPage from "@/components/shared/loading/LoadingPage";
import { Metadata } from "next";
import dynamic from "next/dynamic";

export const metadata: Metadata = {
  title: "Dashboard | Thai Health User",
  description: "Dashboard at Thai Health User",
};

const DynamicManageUser = dynamic(
  () => import("@/modules/user/dashboard/User"),
  {
    loading: () => <LoadingPage />,
  },
);
export default function ManageUserPage() {
  return <DynamicManageUser />;
}
