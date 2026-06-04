/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useRef } from "react";
import { useSession, signOut } from "next-auth/react";
import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { authService } from "../services/auth.service";
import { accessTokenCreate, refreshCreate } from "@/actions/auth.actions";

export const useSocialAuth = (onSuccess?: () => void) => {
  const { data: session, status } = useSession();
  const hasSyncedRef = useRef(false);

  const mutation = useMutation({
    mutationFn: authService.socialLogin,
    onSuccess: async (data) => {
      hasSyncedRef.current = true;
      await Promise.all([
        refreshCreate(data.refresh_token),
        accessTokenCreate(data.access_token),
      ]);

      toast.success("Login successful!");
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
      void signOut({ redirect: false });
    },
  });

  useEffect(() => {
    if (
      !hasSyncedRef.current &&
      status === "authenticated" &&
      session?.user &&
      !mutation.isSuccess &&
      !mutation.isPending
    ) {
      const provider = (session as any).provider?.toUpperCase() || "GOOGLE";
      mutation.mutate({
        email: session.user.email!,
        firstName: session.user.name || "User",
        providerId: (session as any).token?.sub || session.user.email!,
        provider,
        image: session.user.image || "",
      });
    }
  }, [status, session, mutation]);

  return mutation;
};

export const useSocialSync = () => {
  const { data: session, status } = useSession();
  const hasLoggedRef = useRef(false);

  useEffect(() => {
    if (status === "unauthenticated") {
      hasLoggedRef.current = false;
    }
  }, [status, session]);

  return { isPending: false, isSuccess: status === "authenticated" };
};
