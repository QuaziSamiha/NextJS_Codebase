import { Separator } from "@/components/ui/separator";
import Image from "next/image";
import { Link } from "@/i18n/navigation";

const quickLinks = [
  { label: "Product", link: "/product" },
  { label: "Blog", link: "/blog" },
  { label: "Beauty & Anti-Aging", link: "/" },
  { label: "Basic Health & Immunity", link: "/" },
  { label: "Targeted Health", link: "/" },
];

const supportLinks = [
  { label: "Delivery Policy", link: "/delivery-policy" },
  { label: "Terms & Conditions", link: "/terms-conditions" },
  { label: "Privacy Policy", link: "/privacy-policy" },
  { label: "Cancellation Policy", link: "/cancellation-policy" },
  { label: "Return Policy", link: "/return-policy" },
];

const helpLinks = [
  { label: "FAQ", link: "/" },
  { label: "Contact Us", link: "/contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="w-full relative">
      {/* Top glow divider */}
      <div className="divider-glow" />

      <div
        style={{
          background:
            "linear-gradient(180deg, oklch(0 0 0 / 0.60) 0%, oklch(0.05 0.015 330 / 0.85) 100%)",
          backdropFilter: "blur(32px) saturate(180%)",
          WebkitBackdropFilter: "blur(32px) saturate(180%)",
          borderTop: "1px solid oklch(1 0 0 / 0.08)",
        }}
      >
        <main className="container mx-auto py-14 max-md:p-6 md:px-6">
          <div className="flex flex-col gap-8">
            <section className="grid max-lg:grid-cols-1 lg:grid-cols-5 max-lg:gap-10 lg:gap-12 xl:gap-20">
              {/* Brand Column */}
              <div className="lg:col-span-2 flex flex-col gap-6">
                <div className="flex items-center gap-4">
                  <Image
                    src="/images/common/logo.png"
                    alt="Logo"
                    width={64}
                    height={64}
                    className="w-16 h-16 drop-shadow-lg"
                  />
                  <p className="text-white font-semibold text-xl tracking-wide">
                    Thai Health Product
                  </p>
                </div>
                <p className="text-sm text-white/50 xl:w-[80%] leading-relaxed">
                  Explore trusted medicines, health products, and everyday
                  wellness tools crafted to make managing your health easier,
                  safer, and more convenient.
                </p>
              </div>

              {/* Quick Links */}
              <div className="flex flex-col gap-4 lg:col-span-1">
                <p className="text-xs text-white/30 font-semibold tracking-widest uppercase">
                  Quick Links
                </p>
                {quickLinks.map((item, index) => (
                  <Link
                    href={item.link}
                    key={index}
                    className="text-sm text-white/55 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>

              {/* Support */}
              <div className="flex flex-col gap-4 lg:col-span-1">
                <p className="text-xs text-white/30 font-semibold tracking-widest uppercase">
                  Support
                </p>
                {supportLinks.map((item, index) => (
                  <Link
                    href={item.link}
                    key={index}
                    className="text-sm text-white/55 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>

              {/* Help */}
              <div className="flex flex-col gap-4 lg:col-span-1">
                <p className="text-xs text-white/30 font-semibold tracking-widest uppercase">
                  Help
                </p>
                {helpLinks.map((item, index) => (
                  <Link
                    href={item.link}
                    key={index}
                    className="text-sm text-white/55 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </section>
          </div>
        </main>

        <Separator className="bg-white/8 max-lg:hidden" />

        <section className="flex items-center justify-between max-lg:hidden container mx-auto px-6 py-5 text-white/30 text-sm">
          <div className="flex items-center gap-6">
            <Link href="" className="hover:text-white/60 transition-colors">
              Terms of Use
            </Link>
            <Link href="" className="hover:text-white/60 transition-colors">
              Privacy Policy
            </Link>
          </div>
          <p>© {year} Thai Health Product. All rights reserved.</p>
        </section>
      </div>
    </footer>
  );
}
