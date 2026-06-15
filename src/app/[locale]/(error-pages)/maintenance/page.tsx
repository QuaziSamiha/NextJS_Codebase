import { MaintenanceError } from "@/components/feedback/errors";

export const metadata = { title: "503 — Under Maintenance" };

export default function MaintenancePage() {
  return <MaintenanceError />;
}
