
import SignUp from "@/modules/auth/components/signup/SignUp";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign Up | Essence Lab",
  description: "Sign Up at Essence Lab",
};

export default function SignUpPage() {
  return <SignUp />;
}
