import LoadingPage from "@/components/shared/loading/LoadingPage";
import { Metadata } from "next";
import dynamic from "next/dynamic";

export const metadata: Metadata = {
  title: "Dashboard | Thai Health Contact",
  description: "Dashboard at Thai Health Contact",
};

const DynamicManageContact = dynamic(
  () => import("@/modules/contact/dashboard/Contact"),
  {
    loading: () => <LoadingPage />,
  },
);
export default function ManageContactPage() {
  return <DynamicManageContact />;
}
