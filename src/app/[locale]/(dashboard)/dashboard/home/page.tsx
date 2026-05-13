import LoadingPage from "@/components/shared/loading/LoadingPage";
import { Metadata } from "next";
import dynamic from "next/dynamic";

export const metadata: Metadata = {
  title: "Dashboard | Thai Health Home",
  description: "Dashboard at Thai Health Home",
};

const DynamicManageHome = dynamic(
  () => import("@/modules/home/dashboard/Home"),
  {
    loading: () => <LoadingPage />,
  },
);
export default function ManageHomePage() {
  return <DynamicManageHome />;
}
