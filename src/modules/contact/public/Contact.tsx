import ContactForm from "./ContactForm";
import { LuMail } from "react-icons/lu";

import { BiMessageRoundedDetail } from "react-icons/bi";
export default function Contact() {
  return (
    <section className="container mx-auto px-4 md:px-6 lg:px-8 max-lg:pt-24 pt-12 my-12 lg:my-24">
      {/* Page Title */}
      <h1 className="text-3xl md:text-4xl font-bold text-slate-800 mb-10">
        Contact
      </h1>

      <main className="flex flex-col lg:flex-row gap-12 xl:gap-20 items-start">
        {/* Left Side: Form */}
        <div className="w-full lg:w-3/5 order-2 lg:order-1">
          <ContactForm />
        </div>

        {/* Right Side: Information */}
        <div className="w-full lg:w-2/5 order-1 lg:order-2 flex flex-col gap-6 text-slate-600">
          <h2 className="text-2xl font-bold text-slate-800">
            Contact us & our team
          </h2>

          <div className="space-y-4 text-[15px] leading-relaxed">
            <p>
              We&apos;d love to hear from you! Whether you have a question about
              your order, need help choosing the right product, or want to share
              feedback — the Thai Health Product team is here to help.
            </p>
            <p>
              Have something specific in mind? Use the contact form below and
              we&apos;ll get back to you within 24–48 hours.
            </p>
          </div>

          {/* Hotline Box */}
          <div className="bg-[#344154] text-white px-6 py-4 rounded-sm inline-block w-fit mt-2">
            <p className="font-medium tracking-wide">
              Hotline Number : +66-2-726-6341
            </p>
          </div>

          {/* Icon Contact Details */}
          <div className="flex flex-col gap-4 mt-2">
            <div className="flex items-center gap-3">
              <div className="text-slate-500">
                <BiMessageRoundedDetail size={22} />
              </div>
              <p className="font-medium text-slate-800">+66-2-726-6341</p>
            </div>

            <div className="flex items-center gap-3">
              <div className="text-slate-500">
                <LuMail size={22} />
              </div>
              <p className="font-medium text-slate-800">info@example.com</p>
            </div>
          </div>
        </div>
      </main>
    </section>
  );
}
