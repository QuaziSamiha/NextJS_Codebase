
import LoadingPage from "@/components/shared/loading/LoadingPage";
import { Metadata } from "next";
import dynamic from "next/dynamic";

export const metadata: Metadata = {
    title: "Category | Essence Lab",
    description: "Category at Essence Lab",
};

const DynamicAdminCategory = dynamic(
  () => import("@/modules/category/dashboard/Category"),
  {
    loading: () => <LoadingPage />,
  }
);

export default function AdminCategoryPage() {
  return <DynamicAdminCategory />;
}
