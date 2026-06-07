// * SHARED AUTH LAYOUT
import { Metadata } from "next";
import { Poppins } from "next/font/google";
import { ReactNode } from "react";
import "../../../styles/globals.css";
import Image from "next/image";
import { Link } from "@/i18n/navigation";

const poppins = Poppins({
  variable: "--font-poppins",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Auth | Thai Health Product",
  description: "Secure access to Thai Health Product e-commerce.",
};
export default function AuthLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <div className={`${poppins.className} antialiased`}>
      <div className="flex h-screen overflow-hidden">
        {/* //* ============== LEFT SIDE: Hero Section ============== */}
        <div className="relative w-1/2 max-lg:hidden">
          {/* //* =============== Main Background Image ================ */}
          <Image
            src="/images/auth/meditated-man.png"
            fill // Use fill instead of fixed width/height for backgrounds
            alt="Thai Health Product Authentication"
            priority
            quality={90}
            sizes="50vw"
            // sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover"
          />

          {/* // * ========== Top Left Logo Overlay ========= */}
          <div className="absolute top-8 left-8">
            <Link href={"/"}>
              <Image
                src="/images/common/logo.png"
                width={58}
                height={58}
                alt="Thai Health Product logo"
                className="w-16 h-16"
              />
            </Link>
          </div>

          {/* // * ========== Bottom Left Text Overlay ========= */}
          <div className="absolute bottom-12 left-12 text-white drop-shadow-lg">
            <h1 className="text-3xl font-medium mb-2">Thai Health Product</h1>
            <p className="text-base opacity-90 leading-relaxed">
              Science-backed healthcare products
              <br />
              designed to support your daily health
            </p>
          </div>
        </div>

        {/* // * ========== RIGHT SIDE: Auth Forms ========= */}
        <div className="flex w-full flex-col lg:w-1/2 bg-white">
          <main className="flex flex-1 flex-col justify-center px-6 py-12 sm:px-12 lg:px-24 overflow-y-auto">
            <div className="mx-auto w-full `max-w-[480px]`">{children}</div>
          </main>
        </div>
      </div>
    </div>
  );
}
