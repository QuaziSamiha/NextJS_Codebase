
import OTPVerification from "@/modules/auth/public/otp-verification/OtpVerification";
import { Metadata } from "next";


export const metadata: Metadata = {
  title: "OTP Verification | App Name",
  description: "OTP Verification at App Name",
};

export default function OtpVerificationPage() {
  return <OTPVerification />;
}
