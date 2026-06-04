"use client";

import { SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ContactSendMessageFormValues,
  ContactSendMessageSchema,
} from "../schemas/contact.send-message.schema";
import UnderDevelopmentModal from "@/components/shared/common/UnderDevelopmentModal";
import { useState } from "react";
import InputField from "@/components/shared/form/InputField";
import TextAreaField from "@/components/shared/form/TextAreaField";

export default function ContactForm() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { trigger, control, handleSubmit } =
    useForm<ContactSendMessageFormValues>({
      resolver: zodResolver(ContactSendMessageSchema),
      defaultValues: {
        name: "",
        email: "",
        phone: "",
        message: "",
      },
    });

  const onSubmit: SubmitHandler<ContactSendMessageFormValues> = (_data) => {
    // TODO: connect to API endpoint
  };
  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 w-full">
        <InputField
          name="name"
          inputType="text"
          labelName="Name"
          placeholderText="Enter Your Name"
          control={control}
          trigger={trigger}
          isRequired
        />

        <InputField
          labelName="Phone"
          placeholderText="Enter Your Phone Number"
          name="phone"
          inputType="text"
          control={control}
          trigger={trigger}
        />

        <InputField
          labelName="Email"
          name="email"
          placeholderText="Enter Your Email"
          inputType="email"
          control={control}
          trigger={trigger}
          isRequired
        />

        <TextAreaField
          labelName="Message"
          placeholderText="Enter Your Message"
          name="message"
          control={control}
          trigger={trigger}
          rowNo={24}
          isRequired
        />

        {/* <SubmitButton
          // isPending={isPending}
          submitTitle="Send Message"
          //   submitTitle={t("nextButton")}
        /> */}
        <div className="w-full">
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="mt-2 w-full bg-primary-500 rounded-md text-textPrimary font-semibold text-base py-2.5 px-6 cursor-pointer disabled:cursor-not-allowed"
          >
            Send Message
          </button>
          <UnderDevelopmentModal
            isOpen={isModalOpen}
            onClose={setIsModalOpen}
          />
        </div>
      </form>
    </div>
  );
}
