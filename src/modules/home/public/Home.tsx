"use client";

import { Link } from "@/i18n/navigation";
import Hero from "./Hero";
import Image from "next/image";
import HomeCategories from "./HomeCategories";
import PromotionProduct from "./promotionProduct/PromotionProduct";
import HomeComboProduct from "./HomeComboProduct";
import ContinuousCarousel from "@/components/shared/carousel/ContinuousCarousel";
import HomeBlogs from "./HomeBlogs";
import CustomerFeedback from "./CustomerFeedback";
import ProductSection from "@/components/shared/productSection/ProductSection";
import { bestProducts, products } from "../data/home.data";

export default function Home() {
  // const t = useTranslations("HomePage");

  return (
    <div className="flex flex-col max-lg:gap-4 gap-8">
      <Hero />
      <main className="container mx-auto max-xl:p-4 pt-8 flex flex-col gap-10 lg:gap-30 mb-10">
        <Link href="/">
          <Image
            src="/images/home/promo-banner.jpg"
            width={1536}
            height={178}
            alt="THP Promotion"
            className="w-full h-auto max-lg:h-28"
          />
        </Link>
        <HomeCategories />
        <PromotionProduct />
        <HomeComboProduct />
        <ProductSection title="Featured Product" products={products} />
        <ProductSection title="Best Product" products={bestProducts} />
      </main>
      <main className="flex flex-col gap-10 lg:gap-30 mb-10">
        <ContinuousCarousel />
        <HomeBlogs />
      </main>
      <main className="container mx-auto max-xl:p-4 pt-8 flex flex-col gap-10 lg:gap-20 mb-20">
        <CustomerFeedback />
      </main>
    </div>
  );
}
