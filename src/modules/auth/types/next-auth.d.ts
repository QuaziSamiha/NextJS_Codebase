import { DefaultSession } from "next-auth";
import { JWT } from "next-auth/jwt";

declare module "next-auth" {
  interface Session {
    provider?: string;
    sub?: string;
    token?: JWT; // Allow the full token if you want it
    user: {
      // Inherit default user properties (name, email, image)
    } & DefaultSession["user"];
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    provider?: string;
    idToken?: string;
  }
}
