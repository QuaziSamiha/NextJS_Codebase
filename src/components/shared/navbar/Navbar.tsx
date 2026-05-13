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
  const userId = undefined; // Keeping your existing logic
  const isHome = pathName.endsWith(`/${currentLocale}`);
  const { isAuthenticated } = useUser();

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[1000] border-b backdrop-blur-sm w-full transition-all ${
        isHome
          ? "bg-transparent border-white"
          : "bg-primary-700/5 border-neutral-200"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-24 py-6">
          {/* LOGO */}
          <Link href="/" locale={currentLocale}>
            <Image
              src="/images/common/logo.png"
              alt="Logo"
              height={58}
              width={58}
              className="w-16 h-16"
            />
          </Link>

          {/* Desktop Navigation - Optimized via Map */}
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
            <SearchModal isHome={isHome} />

            {/* SHOPPING BAG */}
            <Link href="/my-cart" locale={currentLocale}>
              <LiaShoppingBagSolid
                className={`w-6 h-6 ${isHome ? "text-white" : "text-primary-700"}`}
              />
            </Link>

            {/* USER SECTION */}
            {isAuthenticated ? (
              <UserAccountDropdown />
            ) : (
              <Link href="/signin" locale={currentLocale}>
                <button
                  className={`text-base cursor-pointer max-sm:hidden hover:text-white transition-colors ${
                    isHome ? "text-white text-shadow-lg/70" : "text-primary-700"
                  }`}
                >
                  Login
                </button>
              </Link>
            )}

            <LanguageSwitcher />

            {/* Mobile Toggle */}
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden text-white"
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

        {/* MOBILE VIEW - Optimized via Map */}
        {isMenuOpen && (
          <div className="lg:hidden py-4 bg-transparent backdrop-blur-sm">
            <div className="flex flex-col space-y-4">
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
                  className="text-white text-lg font-medium text-shadow-lg/70"
                >
                  Login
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
  isHome,
  onClick,
  mobile,
}: NavLinkProps) => {
  const fullHref =
    href === "/" ? `/${currentLocale}` : `/${currentLocale}${href}`;
  const isActive = pathName === fullHref;

  const baseStyles = mobile
    ? `text-lg font-medium ${isHome ? "text-white" : "text-primary-700"}`
    : `text-base hover:underline hover:underline-offset-4 cursor-pointer transition-colors ${
        isActive ? "underline underline-offset-4" : ""
      } ${!isHome ? "text-primary-700" : "text-white text-shadow-lg/70"}`;

  return (
    <Link
      href={href}
      locale={currentLocale}
      onClick={onClick}
      className={baseStyles}
    >
      {label}
    </Link>
  );
};

// Small sub-component for the Search Dialog to keep the main Navbar clean
const SearchModal = ({ isHome }: { isHome: boolean }) => (
  <Dialog>
    <DialogTrigger asChild>
      <button className="text-white cursor-pointer">
        <Search className="w-6 h-6" />
      </button>
    </DialogTrigger>
    <DialogContent className="sm:max-w-[425px]">
      <DialogHeader>
        <DialogTitle>Search Products</DialogTitle>
      </DialogHeader>
      <div className="relative py-4">
        <Search
          className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${
            isHome ? "text-white" : "text-primary-700"
          }`}
        />
        <Input placeholder="Search..." className="pl-10" autoFocus />
      </div>
    </DialogContent>
  </Dialog>
);

// "use client";

// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
//   DialogTrigger,
// } from "@/components/ui/dialog";
// import { Menu, Search, X } from "lucide-react";
// import Image from "next/image";
// import { useState } from "react";
// import { LiaShoppingBagSolid } from "react-icons/lia";
// import { Link } from "@/i18n/navigation";
// import UserAccountDropdown from "../dropdown/UserAccountDropdown";
// import LanguageSwitcher from "./LanguageSwitcher";
// import { useNavigationMetadata } from "@/hooks/useNavigationMetadata";

// export default function Navbar() {
//   const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
//   const { currentLocale, pathName } = useNavigationMetadata();
//   const userId = undefined;
//   // const userId = 2;
//   const isHome = pathName.endsWith(`/${currentLocale}`);

//   return (
//     <>
//       <nav
//         className={`fixed top-0 left-0 right-0 z-[1000] ${isHome ? "bg-transparent border-white" : "bg-primary-700/5 border-neutral-200"} backdrop-blur-sm w-full border-b `}
//       >
//         <div className="container mx-auto px-4">
//           <div className="flex items-center justify-between h-24 py-6">
//             {/* LOGO */}
//             <Link href="/" className="" locale={currentLocale}>
//               <Image
//                 src="/images/common/logo.png"
//                 alt="Thai Product Logo"
//                 height={58}
//                 width={58}
//                 className="w-16 h-16"
//               />
//             </Link>

//             {/* Desktop Navigation */}
//             <nav className="hidden lg:flex items-center space-x-8 text-white text-base">
//               <Link
//                 href="/"
//                 className={`${pathName === `/${currentLocale}` && "underline underline-offset-4"} ${!isHome && "text-primary-700"} ${isHome && "text-shadow-lg/70"} hover:underline hover:underline-offset-4 cursor-pointer`}
//               >
//                 Home
//               </Link>
//               <Link
//                 href={"/product"}
//                 className={`${pathName === `/${currentLocale}/product` && "underline underline-offset-4 "} ${!isHome && "text-primary-700"} ${isHome && "text-shadow-lg/70"} hover:underline hover:underline-offset-4 cursor-pointer`}
//               >
//                 Product
//               </Link>
//               <Link
//                 href="/blog"
//                 className={`${pathName === `/${currentLocale}/blog` && "underline underline-offset-4"} ${!isHome && "text-primary-700"} ${isHome && "text-shadow-lg/70"} hover:underline hover:underline-offset-4cursor-pointer`}
//               >
//                 Blog
//               </Link>
//               <Link
//                 href="/contact"
//                 locale={currentLocale}
//                 className={`${pathName === `/${currentLocale}/contact` && "underline underline-offset-4"} ${!isHome && "text-primary-700"} ${isHome && "text-shadow-lg/70"}  hover:underline hover:underline-offset-4 cursor-pointer`}
//               >
//                 Contact
//               </Link>
//             </nav>

//             <div className="flex items-center space-x-4">
//               {/* SEARCH WITH MODAL */}
//               {/* //* ======= OPTIMIZED LATER ======== */}
//               <Dialog>
//                 <DialogTrigger asChild>
//                   <button className="text-white cursor-pointer">
//                     <Search className="w-6 h-6 " />
//                   </button>
//                 </DialogTrigger>
//                 <DialogContent className="`sm:max-w-[425px]`">
//                   <DialogHeader>
//                     <DialogTitle>Search Products</DialogTitle>
//                   </DialogHeader>
//                   <div className="grid gap-4 py-4">
//                     <div className="relative">
//                       <Search
//                         className={`absolute ${isHome ? "text-white" : "text-primary-700"} left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4`}
//                       />
//                       <Input
//                         placeholder="Search..."
//                         className="pl-10"
//                         autoFocus
//                       />
//                     </div>
//                   </div>
//                 </DialogContent>
//               </Dialog>

//               {/* SHOPPING BAG ICON */}
//               <Link href="/my-cart" locale={currentLocale}>
//                 <LiaShoppingBagSolid
//                   className={`w-6 h-6 ${isHome ? "text-white" : "text-primary-700"}`}
//                 />
//               </Link>

//               {/* USER SECTION: DROPDOWN OR LOGIN */}
//               <div>
//                 {userId ? (
//                   <UserAccountDropdown />
//                 ) : (
//                   <Link href="/signin" locale={currentLocale}>
//                     <button
//                       className={`text-base ${isHome ? "text-white" : "text-primary-700"} cursor-pointer max-sm:hidden hover:text-white transition-colors`}
//                     >
//                       Login
//                     </button>
//                   </Link>
//                 )}
//               </div>

//               {/* LANGUAGE SWITCHER */}
//               <LanguageSwitcher />

//               {/* Mobile Menu Button */}
//               <Button
//                 variant="ghost"
//                 size="icon"
//                 className="lg:hidden text-white"
//                 onClick={() => setIsMenuOpen(!isMenuOpen)}
//               >
//                 {isMenuOpen ? (
//                   <X className="w-5 h-5" />
//                 ) : (
//                   <Menu className="w-5 h-5" />
//                 )}
//               </Button>
//             </div>
//           </div>

//           {/* MOBILE VIEW - Added background so menu items are readable over the image */}
//           {isMenuOpen && (
//             <div className="lg:hidden py-4 bg-transparent backdrop-blur-sm ">
//               <div className="flex flex-col space-y-4">
//                 <Link
//                   onClick={() => setIsMenuOpen(false)}
//                   href="/"
//                   className={`text-white text-lg font-medium ${isHome ? "text-white" : "text-primary-700"}`}
//                 >
//                   Home
//                 </Link>
//                 <Link
//                   onClick={() => setIsMenuOpen(false)}
//                   href="/product"
//                   className={`text-white text-lg font-medium ${isHome ? "text-white" : "text-primary-700"}`}
//                 >
//                   Product
//                 </Link>
//                 <Link
//                   onClick={() => setIsMenuOpen(false)}
//                   href="/blog"
//                   className="text-white text-lg font-medium"
//                 >
//                   Blog
//                 </Link>
//                 <Link
//                   onClick={() => setIsMenuOpen(false)}
//                   href="/contact-us"
//                   className="text-white text-lg font-medium"
//                 >
//                   Contact
//                 </Link>

//                 {!userId && (
//                   <Link onClick={() => setIsMenuOpen(false)} href="/signin">
//                     <button className="text-white text-lg font-medium w-full text-left">
//                       Sign In
//                     </button>
//                   </Link>
//                 )}
//               </div>
//             </div>
//           )}
//         </div>
//       </nav>
//     </>
//   );
// }
