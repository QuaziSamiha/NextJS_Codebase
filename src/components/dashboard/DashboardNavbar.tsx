"use client";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import DashboardSidebar from "./DashboardSidebar";
import UserAccountDropdown from "@/components/shared/dropdown/UserAccountDropdown";
import { Link } from "@/i18n/navigation";

export default function DashboardNavbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 glass-nav">
      <div className="px-6 lg:px-10">
        <div className="flex items-center justify-between h-20 py-4">
          {/* LOGO */}
          <Link href={"/"} className="flex items-center gap-3">
            <Image
              src="/images/common/logo.png"
              alt="Thai Product Logo"
              height={48}
              width={48}
              className="w-12 h-12 drop-shadow-lg"
            />
            <div className="leading-tight">
              <p className="text-white font-bold text-sm tracking-wide">THAI HEALTH</p>
              <p className="text-primary-500 font-semibold text-xs tracking-widest">PRODUCT</p>
            </div>
          </Link>

          <div className="flex items-center gap-3">
            <UserAccountDropdown />

            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden text-white/70 hover:text-white hover:bg-white/10"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </Button>
          </div>
        </div>
      </div>
      {isMenuOpen && <DashboardSidebar />}
    </nav>
  );
}
