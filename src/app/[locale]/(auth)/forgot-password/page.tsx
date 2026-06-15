import ForgotPassword from "@/modules/auth/public/forgot-password/ForgotPassword";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Forgot Password | App Name",
  description: "Forgot Password at App Name",
};

export default function ForgotPasswordPage() {
  return <ForgotPassword />;
}
