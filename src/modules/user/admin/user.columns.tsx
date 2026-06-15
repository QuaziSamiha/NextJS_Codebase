"use client";

import type { ColumnDef } from "@tanstack/react-table";
import type { IAdminUser } from "../types/user.types";
import CustomTooltipPrimary from "@/components/primitives/tooltip/CustomTooltipPrimary";

const roleStyles: Record<string, string> = {
  ADMIN: "text-purple-700 bg-purple-100",
  CUSTOMER: "text-blue-700 bg-blue-100",
};

const statusStyles = {
  active: "text-green-700 bg-green-100",
  inactive: "text-red-700 bg-red-100",
};

export const getUserColumns = (
  handleView: (data: IAdminUser) => void,
  handleEdit: (data: IAdminUser) => void,
  handleDelete: (data: IAdminUser) => void,
): ColumnDef<IAdminUser>[] => [
  {
    accessorKey: "name",
    header: "Name",
    cell: ({ row }) => (
      <div className="flex flex-col">
        <span className="text-sm font-medium text-slate-800">
          {row.original.name}
        </span>
        <span className="text-xs text-slate-400">{row.original.email}</span>
      </div>
    ),
  },
  {
    accessorKey: "role",
    header: "Role",
    cell: ({ row }) => {
      const role = row.original.role ?? "CUSTOMER";
      return (
        <span
          className={`text-xs font-semibold px-2 py-0.5 rounded ${roleStyles[role] ?? "text-gray-600 bg-gray-100"}`}
        >
          {role}
        </span>
      );
    },
  },
  {
    accessorKey: "isActive",
    header: "Status",
    cell: ({ row }) => (
      <span
        className={`text-xs font-semibold px-2 py-0.5 rounded ${row.original.isActive ? statusStyles.active : statusStyles.inactive}`}
      >
        {row.original.isActive ? "Active" : "Suspended"}
      </span>
    ),
  },
  {
    accessorKey: "provider",
    header: "Provider",
    cell: ({ row }) => (
      <span className="text-xs text-slate-500 capitalize">
        {row.original.provider?.toLowerCase() ?? "email"}
      </span>
    ),
  },
  {
    accessorKey: "isVerified",
    header: "Verified",
    cell: ({ row }) => (
      <span
        className={`text-xs font-semibold ${row.original.isVerified ? "text-green-600" : "text-amber-500"}`}
      >
        {row.original.isVerified ? "Yes" : "Pending"}
      </span>
    ),
  },
  {
    accessorKey: "createdAt",
    header: "Joined",
    cell: ({ row }) => (
      <span className="text-xs text-slate-500">
        {new Date(row.original.createdAt).toLocaleDateString()}
      </span>
    ),
  },
  {
    id: "actions",
    header: "Actions",
    enableSorting: false,
    cell: ({ row }) => <div className="flex items-center gap-1"></div>,
  },
];
