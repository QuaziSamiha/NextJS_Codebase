import { v } from "./_version";

export const CONTACT_API = {
  paths: {
    ALL: v("/contact/all-contacts"),
    SEND: v("/contact/send-message"),
  },
  keys: {
    ALL: ["contacts"] as const,
  },
} as const;
