import { Forbidden } from "@/components/feedback/errors";

export const metadata = { title: "403 — Access Forbidden" };

export default function ForbiddenPage() {
  return <Forbidden />;
}
