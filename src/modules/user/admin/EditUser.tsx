"use client";

//* ─────────────────────────────────────────────────────────────────────────────
//* ADMIN — EDIT USER ROLE & STATUS MODAL
//*
//* What this form does:
//*   • Change a user's role:   CUSTOMER ↔ ADMIN
//*   • Toggle account status:  Active ↔ Suspended
//*
//* What it intentionally does NOT do:
//*   • Edit personal details (name, email, phone) — users own their own profile
//*   • Reset passwords — use a dedicated "Send Reset Email" action instead
//*
//* To implement:
//*   1. Create PATCH /admin/users/:id on the backend
//*   2. Add USER_API.paths.UPDATE(id) to src/constants/api.ts
//*   3. Replace the inline USER_API constant below with the real import
//* ─────────────────────────────────────────────────────────────────────────────

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { axiosInstance } from "@/lib/axios/axios.instance";
import type { IModal } from "@/types";
import type { IAdminUser, IUpdateUserPayload } from "../types/user.types";

//* TODO: move to src/constants/api.ts and import from there
const USER_API = {
  paths: { UPDATE: (id: number) => `/admin/users/${id}` },
  keys:  { ALL: ["admin-users"] as const },
};

const editUserSchema = z.object({
  role:     z.enum(["ADMIN", "CUSTOMER"]),
  isActive: z.boolean(),
});

type EditUserForm = z.infer<typeof editUserSchema>;

export default function EditUser({ data, setOpen, refetch }: IModal) {
  const user = data as IAdminUser;
  const queryClient = useQueryClient();

  const { register, handleSubmit, reset, formState: { isDirty } } = useForm<EditUserForm>({
    resolver: zodResolver(editUserSchema),
    defaultValues: { role: user?.role ?? "CUSTOMER", isActive: user?.isActive ?? true },
  });

  useEffect(() => {
    if (user) reset({ role: user.role ?? "CUSTOMER", isActive: user.isActive });
  }, [user, reset]);

  const { mutate, isPending } = useMutation({
    mutationFn: (payload: IUpdateUserPayload) =>
      axiosInstance.patch(USER_API.paths.UPDATE(user.id), payload),
    onSuccess: () => {
      toast.success("User updated");
      setOpen?.(false);
      refetch?.();
      void queryClient.invalidateQueries({ queryKey: USER_API.keys.ALL });
    },
    onError: () => toast.error("Failed to update user"),
  });

  return (
    <section className="p-6 flex flex-col gap-6">
      <div>
        <h2 className="text-xl font-semibold text-slate-800">Edit User</h2>
        <p className="text-sm text-slate-400 mt-0.5">{user?.name} — {user?.email}</p>
      </div>

      <form onSubmit={handleSubmit((v) => mutate(v))} className="flex flex-col gap-5">
        {/* Role */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Role</label>
          <select
            {...register("role")}
            className="border border-neutral-200 rounded px-3 py-2 text-sm text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-primary-500/30"
          >
            <option value="CUSTOMER">CUSTOMER — regular shopper, no admin access</option>
            <option value="ADMIN">ADMIN — full dashboard access</option>
          </select>
          <p className="text-xs text-slate-400">Promoting to ADMIN grants full dashboard access. Use with care.</p>
        </div>

        {/* Account Status toggle */}
        <div className="flex items-center justify-between rounded border border-neutral-200 px-4 py-3 bg-neutral-50">
          <div className="flex flex-col gap-0.5">
            <p className="text-sm font-medium text-slate-700">Account Active</p>
            <p className="text-xs text-slate-400">Suspended users cannot sign in or place orders.</p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input type="checkbox" {...register("isActive")} className="sr-only peer" />
            <div className="w-10 h-5 bg-neutral-200 peer-checked:bg-primary-600 rounded-full transition-colors peer-focus:ring-2 peer-focus:ring-primary-500/30" />
            <div className="absolute left-0.5 top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform peer-checked:translate-x-5" />
          </label>
        </div>

        <div className="flex justify-end gap-3 pt-1">
          <button
            type="button"
            onClick={() => setOpen?.(false)}
            className="border border-neutral-300 text-neutral-600 font-semibold px-5 py-2 rounded cursor-pointer hover:bg-neutral-50 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isPending || !isDirty}
            className="bg-primary-600 text-white font-semibold px-5 py-2 rounded cursor-pointer hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isPending ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </form>
    </section>
  );
}
