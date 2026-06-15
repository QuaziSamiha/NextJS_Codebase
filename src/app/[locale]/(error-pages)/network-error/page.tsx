import { NetworkError } from "@/components/feedback/errors";

export const metadata = { title: "Network Error — Connection Failed" };

export default function NetworkErrorPage() {
  return <NetworkError />;
}
