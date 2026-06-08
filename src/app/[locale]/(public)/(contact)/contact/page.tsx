import { Metadata } from "next";

import Contact from "@/modules/contact/public/Contact";

export const metadata: Metadata = {
  title: "Contact | Essence Lab",
  description: "Contact at Essence Lab",
};

export default function ContactUsPage() {
  return <Contact />;
}