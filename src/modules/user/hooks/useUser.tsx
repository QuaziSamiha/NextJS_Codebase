"use client";

import { authService } from "@/modules/auth/services/auth.service";
import { IDecodedToken } from "@/modules/auth/types/auth.types";
import { useMemo } from "react";

/**
 * CUSTOM HOOK TO RETRIEVE AND MEMOIZE CURRENT USER STATE
 * Optimized for performance in the Thai Health Product dashboard.
 */
export function useUser() {
  // Memoize the user info to prevent object reference changes on every render
  const currentUser = useMemo(() => {
    return (authService.getUserInfo() as IDecodedToken) || null;
  }, []);

  const userId = currentUser?.sub || null;

  // Derive roles based on the memoized user object
  const isAdmin = useMemo(() => currentUser?.role === "ADMIN", [currentUser]);
  const isCustomer = useMemo(() => currentUser?.role === "CUSTOMER", [currentUser]);

  // Determine if the user is authenticated at all
  const isAuthenticated = !!currentUser;

  return {
    currentUser,
    userId,
    isAdmin,
    isCustomer,
    isAuthenticated,
    role: currentUser?.role || null,
    name: currentUser?.name || null,
  };
}