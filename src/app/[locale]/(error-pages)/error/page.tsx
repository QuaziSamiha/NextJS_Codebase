import { ServerError } from "@/components/feedback/errors";

export const metadata = { title: "500 — Server Error" };

export default function ServerErrorPage() {
  return <ServerError />;
}
