import ForgotPassword from "@/modules/auth/components/forgotPassword/ForgotPassword";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Forgot Password | Thai Health Product",
  description: "Forgot Password at Thai Health Product",
};

export default function ForgotPasswordPage() {
  return <ForgotPassword />;
}
