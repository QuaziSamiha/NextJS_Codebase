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
        {/* LEFT — Hero image side */}
        <div className="relative w-1/2 max-lg:hidden overflow-hidden">
          <Image
            src="/images/auth/meditated-man.png"
            fill
            alt="Thai Health Product Authentication"
            priority
            quality={90}
            sizes="50vw"
            className="object-cover"
          />
          {/* Dark maroon overlay */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(145deg, oklch(0.25 0.12 5 / 0.70) 0%, oklch(0.06 0.018 330 / 0.55) 100%)",
            }}
          />

          {/* Logo overlay */}
          <div className="absolute top-8 left-8 z-10">
            <Link href="/">
              <Image
                src="/images/common/logo.png"
                width={52}
                height={52}
                alt="Logo"
                className="w-14 h-14 drop-shadow-xl"
              />
            </Link>
          </div>

          {/* Bottom text overlay */}
          <div className="absolute bottom-12 left-10 right-10 z-10">
            <div
              className="glass-card p-6"
              style={{ borderRadius: "1.25rem" }}
            >
              <h1 className="text-white text-2xl font-semibold mb-2 tracking-tight">
                Thai Health Product
              </h1>
              <p className="text-white/70 text-sm leading-relaxed">
                Science-backed healthcare products designed
                <br />
                to support your daily health journey.
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT — Auth form side */}
        <div className="flex w-full flex-col lg:w-1/2" style={{ background: "oklch(0.07 0.020 340)" }}>
          {/* Subtle top maroon shimmer line */}
          <div
            className="h-px w-full"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, oklch(0.44 0.17 5 / 0.50) 50%, transparent 100%)",
            }}
          />
          <main className="flex flex-1 flex-col justify-center px-6 py-12 sm:px-12 lg:px-24 overflow-y-auto">
            <div className="mx-auto w-full max-w-110">{children}</div>
          </main>
        </div>
      </div>
    </div>
  );
}
