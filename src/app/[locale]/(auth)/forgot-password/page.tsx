import ForgotPassword from "@/modules/auth/public/forgot-password/ForgotPassword";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Forgot Password | Essence Lab",
  description: "Forgot Password at Essence Lab",
};

export default function ForgotPasswordPage() {
  return <ForgotPassword />;
}
