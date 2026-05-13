export type TUserRole = "ADMIN" | "CUSTOMER" | null;
export type TAuthProvider = "GOOGLE" | "FACEBOOK" | "APPLE" | null;

export interface IDecodedToken {
  sub: number; // The user ID (Subject)
  email: string; // User's email address
  role: TUserRole; // The role used for RBAC
  iat?: number; // Issued At timestamp
  exp: number; // Expiration timestamp
}
