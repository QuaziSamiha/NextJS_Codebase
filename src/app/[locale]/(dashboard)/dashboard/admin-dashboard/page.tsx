import LoadingPage from "@/components/shared/loading/LoadingPage";
import { Metadata } from "next";
import dynamic from "next/dynamic";

export const metadata: Metadata = {
  title: "Dashboard | Thai Health Product",
  description: "Dashboard at Thai Health Product",
};

const DynamicAdminDashboard = dynamic(
  () => import("@/modules/adminDashboard/AdminDashboard"),
  {
    loading: () => <LoadingPage />,
  },
);
export default function DashboardPage() {
  return <DynamicAdminDashboard />;
}
