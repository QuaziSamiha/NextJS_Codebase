"use server";

import { cookies } from "next/headers";
import {
  ACCESS_TOKEN_KEY,
  REFRESH_TOKEN_KEY,
} from "@/constants/auth.constants";

//* SETTERS
export async function refreshCreate(token: string) {
  const cookieStore = await cookies();
  cookieStore.set(REFRESH_TOKEN_KEY, token);
  // cookieStore.set(REFRESH_TOKEN_KEY, token, { httpOnly: true, secure: true, sameSite: 'lax' });
}

export async function accessTokenCreate(token: string) {
  const cookieStore = await cookies();
  cookieStore.set(ACCESS_TOKEN_KEY, token);
  // cookieStore.set(ACCESS_TOKEN_KEY, token, { httpOnly: false, secure: true, sameSite: 'lax' });
}

//* DELETERS
export async function refreshDelete() {
  (await cookies()).delete(REFRESH_TOKEN_KEY);
}

export async function accessTokenDelete() {
  (await cookies()).delete(ACCESS_TOKEN_KEY);
}

//* GETTERS
export async function getRefreshToken(): Promise<string | undefined> {
  const cookieStore = await cookies();
  return cookieStore.get(REFRESH_TOKEN_KEY)?.value;
}

export async function getAccessToken(): Promise<string | undefined> {
  const cookieStore = await cookies();
  return cookieStore.get(ACCESS_TOKEN_KEY)?.value;
}
