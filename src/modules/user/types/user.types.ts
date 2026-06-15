import type { TUserRole, TAuthProvider } from "@/modules/auth/types/auth.types";

//* SHAPE OF A USER RECORD RETURNED BY THE ADMIN USER MANAGEMENT API
export interface IAdminUser {
  id: number;
  email: string;
  firstName: string;
  lastName?: string;
  name: string;
  phone?: string;
  role: TUserRole;
  provider: TAuthProvider;
  isVerified: boolean;
  isActive: boolean;
  avatarUrl?: string;
  createdAt: string;
  updatedAt: string;
}

//* PAYLOAD SENT TO PATCH /admin/users/:id
export interface IUpdateUserPayload {
  role?: TUserRole;
  isActive?: boolean;
}
