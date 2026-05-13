
import { Link } from "@/i18n/navigation";
import Image from "next/image";

export default function PromotionProduct() {
  return (
    <section className="w-full">
      <div className="flex max-lg:flex-col items-stretch justify-between gap-6">
        <div className="flex-1 flex flex-col justify-center bg-secondary-50 max-md:px-4 px-8 max-md:py-6 py-0.5 ">
          <div className="flex max-md:flex-col items-center justify-between">
            <div className="flex flex-col max-md:items-center max-md:gap-2 gap-7 max-md:order-2">
              <div className="flex flex-col max-md:items-center gap-3">
                <p className="text-slate-500 text-sm">Home Medical Supplies</p>
                <p className="text-slate-800 text-2xl font-bold">
                  Medicine Product
                </p>
              </div>
              <p className="text-text-error font-bold max-md:text-lg text-3xl">
                ฿10.00-฿55.00
              </p>
              <Link
                href="/"
                className="bg-primary-500 px-6 py-3 text-slate-800 w-fit font-medium hover:bg-primary-600 transition-colors"
              >
                Buy Now
              </Link>
            </div>
            <div className="relative max-md:order-1">
              <Image
                src="/images/home/promo-product1.png"
                alt="Promotion Product"
                width={204}
                height={290}
                className="w-auto h-[290px] object-contain"
              />
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div className="flex-1 flex flex-col justify-center bg-secondary-50 max-md:px-4 px-8 max-md:py-6 py-0.5 ">
          <div className="flex max-md:flex-col items-center justify-between">
            <div className="flex flex-col max-md:items-center max-md:gap-2 gap-7 max-md:order-2">
              <div className="flex flex-col max-md:items-center gap-3">
                <p className="text-slate-500 text-sm">Home Medical Supplies</p>
                <p className="text-slate-800 text-2xl font-bold">
                  Medicine Product
                </p>
              </div>
              <p className="text-text-error font-bold max-md:text-lg text-3xl">
                ฿10.00-฿55.00
              </p>
              <Link
                href="/"
                className="bg-primary-500 px-6 py-3 text-slate-800 w-fit font-medium hover:bg-primary-600 transition-colors"
              >
                Buy Now
              </Link>
            </div>
            <div className="relative max-md:order-1">
              <Image
                src="/images/home/promo-product2.png"
                alt="Promotion Product"
                width={204}
                height={290}
                className="w-auto h-[290px] object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
