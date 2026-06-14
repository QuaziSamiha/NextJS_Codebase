import { Suspense } from "react";
import { Unauthorized } from "@/components/feedback/errors";

export const metadata = { title: "401 — Authentication Required" };

// Unauthorized uses useSearchParams, which requires Suspense boundary
export default function UnauthorizedPage() {
  return (
    <Suspense>
      <Unauthorized />
    </Suspense>
  );
}
