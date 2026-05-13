import LoadingPage from "@/components/shared/loading/LoadingPage";
import { Metadata } from "next";
import dynamic from "next/dynamic";

export const metadata: Metadata = {
  title: "Dashboard | Thai Health Blog",
  description: "Dashboard at Thai Health Blog",
};

const DynamicManageBlog = dynamic(
  () => import("@/modules/blog/dashboard/Blog"),
  {
    loading: () => <LoadingPage />,
  },
);
export default function ManageBlogPage() {
  return <DynamicManageBlog />;
}
