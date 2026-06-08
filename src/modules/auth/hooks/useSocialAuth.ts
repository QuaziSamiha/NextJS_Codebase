/* eslint-disable @typescript-eslint/no-explicit-any */
// @/hooks/api/useSocialSync.ts
import { useEffect, useRef } from "react";
import { useSession, signOut } from "next-auth/react";
import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { authService } from "../services/auth.service";
import { accessTokenCreate, refreshCreate } from "@/modules/auth/actions/auth.actions";

export const useSocialAuth = (onSuccess?: () => void) => {
  const { data: session, status } = useSession();
  console.log("session : ", session);
  // Ensure we only attempt social sync once per NextAuth session
  const hasSyncedRef = useRef(false);

  const mutation = useMutation({
    mutationFn: authService.socialLogin,
    onSuccess: async (data) => {
      hasSyncedRef.current = true;
      // 1. Save NestJS tokens to cookies
      await Promise.all([
        refreshCreate(data.refresh_token),
        accessTokenCreate(data.access_token),
      ]);

      toast.success("Login successful!");

      // 2. Clear NextAuth session (optional, but keeps your app JWT as the source of truth)
      await signOut({ redirect: false });

      if (onSuccess) onSuccess();
    },
    onError: (error: any) => {
      hasSyncedRef.current = true;
      const message =
        error?.message ||
        error?.errorMessages ||
        error?.response?.data?.message ||
        "Social Login failed";
      toast.error(message);
      void signOut({ redirect: false }); // Clear failed session
    },
  });

  useEffect(() => {
    // When NextAuth successfully gets Google data, send it to NestJS
    if (
      !hasSyncedRef.current &&
      status === "authenticated" &&
      session?.user &&
      !mutation.isSuccess &&
      !mutation.isPending
    ) {
      const provider = (session as any).provider?.toUpperCase() || "GOOGLE";
      console.log("provider : ", provider);
      mutation.mutate({
        email: session.user.email!,
        firstName: session.user.name || "User",
        providerId: (session as any).token?.sub || session.user.email!,
        provider: provider,
        image: session.user.image || "",
      });
    }
  }, [status, session, mutation]);

  return mutation;
};



/**
 * DEBUG HOOK: Logs Google data to console without calling the backend.
 * Path: @/hooks/api/useSocialSync.ts
 */
export const useSocialSync = () => {
  const { data: session, status } = useSession();
  
  // Ref to ensure we only log once per session to avoid console spam
  const hasLoggedRef = useRef(false);

  useEffect(() => {
    // Check if NextAuth has successfully authenticated the user
    if (status === "authenticated" && session?.user && !hasLoggedRef.current) {
      
      // 1. Mark as logged immediately
      hasLoggedRef.current = true;

      // 2. Extract provider details (Assumes you passed provider in NextAuth session callback)
      const provider = (session as any).provider?.toUpperCase() || "GOOGLE";

      // 3. Construct the payload your NestJS backend will eventually expect
      const backendPayload = {
        email: session.user.email,
        firstName: session.user.name?.split(" ")[0] || "User",
        lastName: session.user.name?.split(" ").slice(1).join(" ") || "",
        providerId: (session as any).token?.sub || session.user.email,
        provider: provider,
        image: session.user.image || "",
      };

      // 4. Output to Browser Console
      console.log("==========================================");
      console.log("🟢 NEXT-AUTH GOOGLE DATA CAPTURED");
      console.log("This data is ready for NestJS integration later.");
      console.log("PROPOSED PAYLOAD:", backendPayload);
      console.log("RAW SESSION OBJECT:", session);
      console.log("==========================================");
    }

    // Reset the ref if the user logs out so it can log again on next sign-in
    if (status === "unauthenticated") {
      hasLoggedRef.current = false;
    }
  }, [status, session]);

  // Return a dummy state to keep existing components from breaking
  return { isPending: false, isSuccess: status === "authenticated" };
};

// /* eslint-disable @typescript-eslint/no-explicit-any */
// "use client";

// import { useEffect, useRef, useCallback } from "react";
// import { useSession, signOut } from "next-auth/react";
// import { useMutation } from "@tanstack/react-query";
// import { toast } from "react-toastify";
// import { authService } from "../services/auth.service";
// import { accessTokenCreate, refreshCreate } from "@/modules/auth/actions/auth.actions";

// export const useSocialAuth = (onSuccess?: () => void) => {
//   const { data: session, status } = useSession();
//   const hasSyncedRef = useRef(false);

//   const mutation = useMutation({
//     mutationFn: authService.socialLogin,
//     onSuccess: async (data) => {
//       // 1. Persist tokens to cookies immediately
//       await Promise.all([
//         refreshCreate(data.refresh_token),
//         accessTokenCreate(data.access_token),
//       ]);

//       toast.success("Login successful!");

//       // 2. Clear NextAuth session to ensure NestJS JWT is the only authority
//       // We do this AFTER cookie creation to avoid race conditions
//       await signOut({ redirect: false });

//       if (onSuccess) onSuccess();
//     },
//     onError: (error: any) => {
//       const message = error?.response?.data?.message || "Social Login failed";
//       toast.error(message);
//       void signOut({ redirect: false });
//     },
//   });

//   // Memoize the sync logic to keep the effect clean
//   const syncWithBackend = useCallback(() => {
//     if (!session?.user || hasSyncedRef.current) return;

//     hasSyncedRef.current = true; // Mark as synced BEFORE mutating to prevent double calls

//     const provider = (session as any).provider?.toUpperCase() || "GOOGLE";

//     mutation.mutate({
//       email: session.user.email!,
//       firstName: session.user.name || "User",
//       providerId: (session as any).token?.sub || session.user.email!,
//       provider: provider,
//       image: session.user.image || "",
//     });
//   }, [session, mutation]);

//   useEffect(() => {
//     if (
//       status === "authenticated" &&
//       !mutation.isSuccess &&
//       !mutation.isPending
//     ) {
//       syncWithBackend();
//     }
//   }, [status, syncWithBackend, mutation.isSuccess, mutation.isPending]);

//   return mutation;
// };
