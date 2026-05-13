
import SignUp from "@/modules/auth/components/signup/SignUp";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign Up | Thai Health Product",
  description: "Sign Up at Thai Health Product",
};

export default function SignUpPage() {
  return <SignUp />;
}
