import { Metadata } from "next";

import Contact from "@/modules/contact/public/Contact";

export const metadata: Metadata = {
  title: "Contact | Thai Health Product",
  description: "Contact at Thai Health Product",
};

export default function ContactUsPage() {
  return <Contact />;
}