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
    <nav className="sticky top-0 z-50 border-b border-border">
      <div className="px-6 lg:px-12">
        <div className="flex items-center justify-between h-20 py-4">
          {/* ===== LOGO ======= */}
          <Link href={"/"} className="flex gap-2">
            <Image
              src="/images/common/logo.png"
              alt="Thai Product Logo"
              height={58}
              width={58}
              className="w-16 h-16"
            />
            <div className="mt-4 text-navyBlue font-semibold">
              THAI HEALTH <br />
              PRODUCT
            </div>
          </Link>

          <div className="flex items-center gap-4">
            <UserAccountDropdown />

            {/* ========== Mobile Menu Button ========== */}
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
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

        {/* Mobile Menu */}
      </div>
      {isMenuOpen && <DashboardSidebar />}
    </nav>
  );
}
