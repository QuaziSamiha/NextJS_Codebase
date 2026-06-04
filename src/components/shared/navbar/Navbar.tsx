"use client";

import { useState } from "react";
import Image from "next/image";
import { Menu, Search, X } from "lucide-react";
import { LiaShoppingBagSolid } from "react-icons/lia";
import { Link } from "@/i18n/navigation";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import UserAccountDropdown from "../dropdown/UserAccountDropdown";
import LanguageSwitcher from "./LanguageSwitcher";
import { useNavigationMetadata } from "@/hooks/useNavigationMetadata";
import { NAV_LINKS } from "@/constants/navigation";
import { useUser } from "@/modules/user/hooks/useUser";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const { currentLocale, pathName } = useNavigationMetadata();
  const isHome = pathName.endsWith(`/${currentLocale}`);
  const { isAuthenticated } = useUser();

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-1000 w-full transition-all duration-300 glass-nav"
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20 py-4">
          {/* LOGO */}
          <Link href="/" locale={currentLocale}>
            <Image
              src="/images/common/logo.png"
              alt="Logo"
              height={58}
              width={58}
              className="w-14 h-14 drop-shadow-lg"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.href}
                {...link}
                currentLocale={currentLocale}
                pathName={pathName}
                isHome={isHome}
              />
            ))}
          </nav>

          <div className="flex items-center space-x-4">
            {/* SEARCH MODAL */}
            <SearchModal />

            {/* SHOPPING BAG */}
            <Link href="/my-cart" locale={currentLocale}>
              <LiaShoppingBagSolid className="w-5 h-5 text-white/80 hover:text-white transition-colors" />
            </Link>

            {/* USER SECTION */}
            {isAuthenticated ? (
              <UserAccountDropdown />
            ) : (
              <Link href="/signin" locale={currentLocale}>
                <button className="hidden sm:block text-sm font-medium text-white/80 hover:text-white transition-colors cursor-pointer px-4 py-1.5 rounded-full border border-white/15 hover:border-white/30 hover:bg-white/8 backdrop-blur-sm">
                  Sign In
                </button>
              </Link>
            )}

            <LanguageSwitcher />

            {/* Mobile Toggle */}
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden text-white/80 hover:text-white hover:bg-white/10"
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

        {/* MOBILE MENU */}
        {isMenuOpen && (
          <div className="lg:hidden py-5 border-t border-white/8">
            <div className="flex flex-col space-y-1">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.href}
                  {...link}
                  mobile
                  onClick={() => setIsMenuOpen(false)}
                  currentLocale={currentLocale}
                  pathName={pathName}
                  isHome={isHome}
                />
              ))}
              {!isAuthenticated && (
                <Link
                  onClick={() => setIsMenuOpen(false)}
                  href="/signin"
                  className="text-white/80 text-base font-medium py-2 px-3 rounded-lg hover:bg-white/8 transition-colors"
                >
                  Sign In
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

interface NavLinkProps {
  href: string;
  label: string;
  currentLocale: string;
  pathName: string;
  isHome: boolean;
  onClick?: () => void;
  mobile?: boolean;
}

const NavLink = ({
  href,
  label,
  currentLocale,
  pathName,
  onClick,
  mobile,
}: NavLinkProps) => {
  const fullHref =
    href === "/" ? `/${currentLocale}` : `/${currentLocale}${href}`;
  const isActive = pathName === fullHref;

  const baseStyles = mobile
    ? `block text-base font-medium py-2 px-3 rounded-lg transition-colors ${
        isActive
          ? "text-white bg-primary-700/40"
          : "text-white/75 hover:text-white hover:bg-white/8"
      }`
    : `text-sm font-medium transition-all duration-200 cursor-pointer relative group ${
        isActive
          ? "text-white"
          : "text-white/70 hover:text-white"
      }`;

  return (
    <Link href={href} locale={currentLocale} onClick={onClick} className={baseStyles}>
      {label}
      {!mobile && (
        <span
          className={`absolute -bottom-1 left-0 h-px bg-linear-to-r from-primary-500 to-primary-400 transition-all duration-300 ${
            isActive ? "w-full" : "w-0 group-hover:w-full"
          }`}
        />
      )}
    </Link>
  );
};

const SearchModal = () => (
  <Dialog>
    <DialogTrigger asChild>
      <button className="text-white/70 hover:text-white cursor-pointer transition-colors">
        <Search className="w-5 h-5" />
      </button>
    </DialogTrigger>
    <DialogContent className="sm:max-w-md glass-card border-white/10">
      <DialogHeader>
        <DialogTitle className="text-white">Search Products</DialogTitle>
      </DialogHeader>
      <div className="relative py-4">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
        <Input
          placeholder="Search..."
          className="pl-10 glass-input text-white placeholder:text-white/30 border-white/12"
          autoFocus
        />
      </div>
    </DialogContent>
  </Dialog>
);
