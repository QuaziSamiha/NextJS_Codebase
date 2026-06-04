"use client";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { HiOutlineUser } from "react-icons/hi2";
import { LuLogOut, LuUser } from "react-icons/lu";
import Link from "next/link";
import { Skeleton } from "@/components/ui/skeleton";
import { MdOutlineDashboardCustomize } from "react-icons/md";
import { useNavigationMetadata } from "@/hooks/useNavigationMetadata";
import { useUser } from "@/modules/user/hooks/useUser";
import { authService } from "@/modules/auth/services/auth.service";
import { formatEnumString } from "@/lib/utils/string.utils";

export default function UserAccountDropdown() {
  const isCurrentUserLoading = false;
  const { isAdmin, role } = useUser();
  const { currentLocale } = useNavigationMetadata();

  const handleLogout = async () => {
    await authService.logout();
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="outline-none flex items-center gap-2.5 cursor-pointer group">
        {isCurrentUserLoading ? (
          <Skeleton className="h-8 w-24 rounded-lg bg-white/8" />
        ) : (
          <div className="flex items-center gap-2.5">
            {/* Avatar circle */}
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center transition-all"
              style={{
                background: "linear-gradient(135deg, #9B2545 0%, #5C1025 100%)",
                boxShadow: "0 0 12px oklch(0.44 0.17 5 / 0.35)",
              }}
            >
              <LuUser className="w-4 h-4 text-white" />
            </div>
            <div className="max-md:hidden flex flex-col items-start gap-0">
              <p className="text-sm font-semibold text-white/85 leading-tight">
                Quazi Samiha
              </p>
              <p className="text-xs text-white/35 capitalize leading-tight">
                {formatEnumString(role || "")}
              </p>
            </div>
          </div>
        )}
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        className="z-99999 w-44 p-1.5 rounded-xl mt-1"
        style={{
          background: "oklch(0.10 0.022 340)",
          backdropFilter: "blur(28px) saturate(200%)",
          WebkitBackdropFilter: "blur(28px) saturate(200%)",
          border: "1px solid oklch(1 0 0 / 0.10)",
          boxShadow: "0 16px 48px oklch(0 0 0 / 0.65)",
        }}
      >
        {!isAdmin && (
          <Link href={`/${currentLocale}/my-account`}>
            <DropdownMenuItem className="flex items-center gap-2.5 text-white/65 hover:text-white rounded-lg px-3 py-2.5 cursor-pointer transition-colors hover:bg-white/8">
              <HiOutlineUser className="w-4 h-4 shrink-0" />
              <span className="text-sm font-medium">View Profile</span>
            </DropdownMenuItem>
          </Link>
        )}

        {isAdmin && (
          <Link href={`/${currentLocale}/dashboard/admin-dashboard`}>
            <DropdownMenuItem className="flex items-center gap-2.5 text-white/65 hover:text-white rounded-lg px-3 py-2.5 cursor-pointer transition-colors hover:bg-white/8">
              <MdOutlineDashboardCustomize className="w-4 h-4 shrink-0" />
              <span className="text-sm font-medium">Dashboard</span>
            </DropdownMenuItem>
          </Link>
        )}

        <div className="my-1 h-px" style={{ background: "oklch(1 0 0 / 0.06)" }} />

        <DropdownMenuItem
          className="flex items-center gap-2.5 text-primary-400 hover:text-primary-300 rounded-lg px-3 py-2.5 cursor-pointer transition-colors hover:bg-primary-700/20"
          onClick={handleLogout}
        >
          <LuLogOut className="w-4 h-4 shrink-0" />
          <span className="text-sm font-medium">Log out</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
