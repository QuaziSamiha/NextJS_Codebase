import { Separator } from "@/components/ui/separator";
import Image from "next/image";
import { Link } from "@/i18n/navigation";

const quickLinks = [
  {
    label: "Product",
    link: "/product",
  },
  {
    label: "Blog",
    link: "/blog",
  },
  {
    label: "Beauty & Anti-Aging",
    link: "/",
  },
  {
    label: "Basic Health & Immunity",
    link: "/",
  },
  {
    label: "Targeted Health",
    link: "/",
  },
];

const supportLinks = [
  {
    label: "Delivery Policy",
    link: "/delivery-policy",
  },
  {
    label: "Terms & Conditions",
    link: "/terms-conditions",
  },
  {
    label: "Privacy Policy",
    link: "/privacy-policy",
  },
  {
    label: "Cancellation Policy",
    link: "/cancellation-policy",
  },
  {
    label: "Return Policy",
    link: "/return-policy",
  },
];

const helpLinks = [
  {
    label: "FAQ",
    link: "/",
  },
  {
    label: "Contact Us",
    link: "/contact",
  },
];

export default function Footer() {
  const date = new Date();
  const year = date.getFullYear();
  return (
    <footer className="bg-neutral-100 w-full">
      <main className="container mx-auto py-14 max-md:p-4 md:px-6">
        <div className="flex flex-col gap-8">
          <section className="grid max-lg:grid-cols-1 lg:grid-cols-5 max-lg:gap-10 lg:gap-12 xl:gap-20">
            <div className="lg:col-span-2 flex flex-col gap-6">
              {/* === IMAGE & NAME ===== */}
              <div className="flex items-center lg:gap-2 xl:gap-6">
                <Image
                  src="/images/common/logo.png"
                  alt="Logo"
                  width={80}
                  height={80}
                  className="w-20 h-20"
                />
                <p className="text-slate-800 text-2xl font-semibold">
                  Thai Health Product
                </p>
              </div>
              <p className="text-sm text-slate-800 xl:w-[75%]">
                Explore trusted medicines, health products, and everyday
                wellness tools crafted to make managing your health easier,
                safer, and more convenient.
              </p>
            </div>
            <div className="flex flex-col gap-5 lg:col-span-1">
              <p className="text-sm text-slate-400 font-medium">QUICK LINKS</p>
              {quickLinks?.map((item, index) => (
                <Link
                  href={item.link}
                  key={index}
                  className="block text-sm text-slate-800"
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <div className="flex flex-col gap-5 lg:col-span-1">
              <p className="text-sm text-slate-400 font-medium">SUPPORT</p>
              {supportLinks?.map((item, index) => (
                <Link
                  href={item.link}
                  key={index}
                  className="block text-sm text-slate-800"
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <div className="flex flex-col gap-5 lg:col-span-1">
              <p className="text-sm text-slate-400 font-medium">HELP</p>
              {helpLinks?.map((item, index) => (
                <Link
                  href={item.link}
                  key={index}
                  className="block text-sm text-slate-800"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </section>
        </div>
      </main>
      <Separator className="bg-neutral-300 w-full max-lg:hidden" />

      <section className="flex items-center justify-between max-lg:hidden container mx-auto max-md:p-4 md:p-6 text-slate-400 text-sm">
        <div className="flex items-center gap-8">
          <Link href="">Terms of Uses</Link>
          <Link href="">Privacy Policy</Link>
        </div>
        <p className="">© {year} Copyright By Thai Health Product</p>
      </section>
    </footer>
  );
}
