import { NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import {
  GOOGLE_CLIENT_ID,
  GOOGLE_CLIENT_SECRET,
  NEXTAUTH_SECRET,
} from "./envConfig";

export const authOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId: GOOGLE_CLIENT_ID as string,
      clientSecret: GOOGLE_CLIENT_SECRET as string,
    }),
  ],
  secret: NEXTAUTH_SECRET,
  session: {
    strategy: "jwt", // Explicitly state strategy
  },
  callbacks: {
    async jwt({ token, account }) {
      if (account) {
        token.provider = account.provider;
        token.idToken = account.id_token;
      }
      return token;
    },
    async session({ session, token }) {
      // Cleanly attach data to the session
      session.provider = token.provider as string;
      session.sub = token.sub as string;

      // If you really need the whole token available on the client:
      // (Just be careful with sensitive data!)
      session.token = token;

      return session;
    },
  },
  pages: {
    signIn: "/signin",
  },
};
// //* THIS FILE CONFIGURES NextAuth.js TO HANDLE SOCIAL LOGINS.

// import GoogleProvider from "next-auth/providers/google";
// import {
//   GOOGLE_CLIENT_ID,
//   GOOGLE_CLIENT_SECRET,
//   NEXTAUTH_SECRET,
// } from "./envConfig";
// import { JWT } from "next-auth/jwt";
// import { Account, Session } from "next-auth";

// declare module "next-auth" {
//   interface Session {
//     provider?: string; //* PROVIDER NAME
//     sub?: string; //* UNIQUE ID OF THE PROVIDER
//   }
// }

// declare module "next-auth/jwt" {
//   interface JWT {
//     provider?: string;
//   }
// }

// export const authOptions = {
//   providers: [
//     GoogleProvider({
//       clientId: GOOGLE_CLIENT_ID as string,
//       clientSecret: GOOGLE_CLIENT_SECRET as string,
//     }),
//   ],
//   secret: NEXTAUTH_SECRET,
//   callbacks: {
//     // * JWT CALLBACK: RUNS WHEN A JWT TOKEN IS CREATED OR UPDATED
//     async jwt({ token, account }: { token: JWT; account?: Account | null }) {
//       // When the user first signs in, 'account' contains the provider name
//       if (account) {
//         token.provider = account.provider; // e.g., "google" or "facebook"
//       }
//       return token;
//     },
//     // * SESSION CALLBACK: RUNS WHEN THE CLIENT ASKS FOR SESSION DATA
//     async session({ session, token }: { session: Session; token: JWT }) {
//       if (!session.user) {
//         session.user = {};
//       }

//       //* Attach the JWT token to the session so client hooks can read provider info if needed
//       // eslint-disable-next-line @typescript-eslint/no-explicit-any
//       (session as any).token = token;

//       console.log("session.user", session.user);
//       // console.log("session", session);
//       if (token) {
//         session.provider = token.provider;
//         session.sub = token.sub;
//       }
//       return session;
//     },
//   },
//   pages: {
//     signIn: "/signin",
//   },
// };

// /**
//  * The jwt callback runs whenever a JSON Web Token is created or updated. When a user logs in for the first time,
//  * the account object is available. You are grabbing the provider name from that account and saving it into the
//  * encrypted token.
//  */

// /**
//  * The session callback runs whenever the client-side (like your useSession hook) asks for session data. This logic
//  * takes the data you saved in the token and moves it into the session object so your frontend components can see it.
//  */
