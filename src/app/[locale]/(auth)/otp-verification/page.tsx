
import OTPVerification from "@/modules/auth/components/otpVerification/OtpVerification";
import { Metadata } from "next";


export const metadata: Metadata = {
  title: "OTP Verification | Thai Health Product",
  description: "OTP Verification at Thai Health Product",
};

export default function OtpVerificationPage() {
  return <OTPVerification />;
}
