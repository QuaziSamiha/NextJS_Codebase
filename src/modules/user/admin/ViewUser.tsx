"use client";

//* ─────────────────────────────────────────────────────────────────────────────
//* ADMIN — VIEW USER DETAILS MODAL
//*
//* What this view shows:
//*   • Full user profile — name, email, phone, avatar
//*   • Account metadata — role, status, provider, verified flag, join date
//*   • Order summary — total orders, total spend  (requires order API join)
//*
//* To implement:
//*   • Extend IAdminUser with orderCount + totalSpend when
//*     GET /admin/users/:id returns nested order stats
//* ─────────────────────────────────────────────────────────────────────────────

import Image from "next/image";
import type { IModal } from "@/types";
import type { IAdminUser } from "../types/user.types";

function Field({ label, value }: { label: string; value?: string | number | boolean | null }) {
  return (
    <div className="flex flex-col gap-1">
      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide">{label}</p>
      <p className="text-sm text-slate-800">
        {value == null || value === "" ? (
          <span className="text-slate-300">—</span>
        ) : typeof value === "boolean" ? (
          value ? "Yes" : "No"
        ) : (
          value
        )}
      </p>
    </div>
  );
}

function SectionTitle({ title }: { title: string }) {
  return (
    <p className="text-xs font-bold text-slate-500 uppercase tracking-widest border-b border-neutral-100 pb-1 mt-2">
      {title}
    </p>
  );
}

const roleStyles: Record<string, string> = {
  ADMIN:    "text-purple-700 bg-purple-100",
  CUSTOMER: "text-blue-700 bg-blue-100",
};

export default function ViewUser({ data, setOpen }: IModal) {
  const user = data as IAdminUser;

  return (
    <section className="p-6 flex flex-col gap-5 w-full">
      {/* Header */}
      <div className="flex items-start gap-4">
        <div className="relative w-16 h-16 rounded-full overflow-hidden border border-neutral-200 bg-neutral-100 shrink-0">
          {user.avatarUrl ? (
            <Image src={user.avatarUrl} alt={user.name} fill className="object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-slate-400 text-xl font-semibold">
              {user.name?.[0]?.toUpperCase() ?? "U"}
            </div>
          )}
        </div>
        <div className="flex flex-col gap-1.5">
          <p className="text-xl font-semibold text-slate-800">{user.name}</p>
          <p className="text-sm text-slate-400">{user.email}</p>
          <div className="flex items-center gap-2 flex-wrap">
            <span className={`text-xs font-semibold px-2 py-0.5 rounded ${roleStyles[user.role ?? "CUSTOMER"] ?? "bg-gray-100 text-gray-600"}`}>
              {user.role ?? "CUSTOMER"}
            </span>
            <span className={`text-xs font-semibold px-2 py-0.5 rounded ${user.isActive ? "text-green-700 bg-green-100" : "text-red-700 bg-red-100"}`}>
              {user.isActive ? "Active" : "Suspended"}
            </span>
            {!user.isVerified && (
              <span className="text-xs font-semibold px-2 py-0.5 rounded text-amber-700 bg-amber-100">
                Unverified
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Account details */}
      <SectionTitle title="Account" />
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        <Field label="Phone"    value={user.phone} />
        <Field label="Provider" value={user.provider ?? "Email / Password"} />
        <Field label="Verified" value={user.isVerified} />
        <Field label="Joined"   value={user.createdAt ? new Date(user.createdAt).toLocaleDateString() : undefined} />
        <Field label="Updated"  value={user.updatedAt ? new Date(user.updatedAt).toLocaleDateString() : undefined} />
      </div>

      {/* Order summary — populate once GET /admin/users/:id returns order stats */}
      <SectionTitle title="Order Summary" />
      <p className="text-xs text-slate-400 italic">
        Order statistics available once GET /admin/users/:id returns nested order data.
        {/* TODO: replace with real fields:
            <Field label="Total Orders" value={(user as any).orderCount} />
            <Field label="Total Spend"  value={(user as any).totalSpend}  />
        */}
      </p>

      <div className="flex justify-end pt-2">
        <button
          type="button"
          onClick={() => setOpen?.(false)}
          className="border border-neutral-300 font-semibold text-base text-neutral-600 rounded cursor-pointer px-5 py-2.5 hover:bg-neutral-50 transition-colors"
        >
          Close
        </button>
      </div>
    </section>
  );
}
