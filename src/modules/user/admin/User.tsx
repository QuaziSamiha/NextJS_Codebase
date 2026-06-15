"use client";

//* ─────────────────────────────────────────────────────────────────────────────
//* ADMIN — USER MANAGEMENT LIST VIEW
//*
//* To make this fully live:
//*   1. Add USER_API (paths + query keys) to src/constants/api.ts
//*   2. Create useAdminUsers hook in src/modules/user/hooks/useAdminUsers.ts
//*      — mirrors useAdminProduct: calls GET /admin/users with IQueryParams
//*   3. Replace the TODO placeholders below with the real hook
//* ─────────────────────────────────────────────────────────────────────────────

export default function User() {
  return (
    <section className="flex flex-col gap-6">
      <section className="flex items-center justify-between">
        <p className="text-2xl font-semibold text-slate-800">Users</p>
        {/* No "Add User" — users self-register via /signup.
            Future: add an "Invite User" button that sends an invite email. */}
      </section>
    </section>
  );
}
