
import LoadingPage from "@/components/shared/loading/LoadingPage";
import { Metadata } from "next";
import dynamic from "next/dynamic";

export const metadata: Metadata = {
    title: "Category | Thai Health Product",
    description: "Category at Thai Health Product",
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
