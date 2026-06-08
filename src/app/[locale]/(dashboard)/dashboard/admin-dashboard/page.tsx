import LoadingPage from "@/components/shared/loading/LoadingPage";
import { Metadata } from "next";
import dynamic from "next/dynamic";

export const metadata: Metadata = {
  title: "Dashboard | Essence Lab",
  description: "Dashboard at Essence Lab",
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
