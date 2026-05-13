"use client";

import { useState } from "react";
import Image from "next/image";
import { GoStarFill } from "react-icons/go";
import { FiHeart } from "react-icons/fi";

import CustomTabGroup from "@/components/shared/customTab/CustomTabGroup";
import ProductSection from "@/components/shared/productSection/ProductSection";

import {
  PRODUCT_DETAILS_TAB_CONTENT,
  PRODUCT_DETAILS_TAB_LIST,
} from "@/constants/product.constants";
import { products } from "@/modules/home/data/home.data";
import QuantityCounter from "@/components/shared/quantityCounter/QuantityCounter";

export default function ProductDetails() {
  const [quantity, setQuantity] = useState(1);

  return (
    <section className="container mx-auto max-lg:px-4 lg:px-8 xl:px-0 py-8 mt-32 mb-20">
      <main className="flex flex-col gap-22">
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-10 xl:gap-14">
          {/* LEFT SIDE: IMAGE */}
          <div className="bg-neutral-100 flex items-center justify-center rounded p-8">
            <Image
              src="/images/home/product-details.png"
              alt="Build Biotin"
              width={602}
              height={722}
              className="w-150 max-md:h-80 h-180 object-contain"
            />
          </div>

          {/* RIGHT SIDE: PRODUCT INFO */}
          <div className="flex flex-col space-y-6">
            <div className="space-y-3">
              <h1 className="text-slate-800 font-semibold max-md:text-2xl text-3xl md:text-4xl leading-tight">
                Build biotin hair & skin gummies
              </h1>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <GoStarFill key={i} className="h-4 w-4 text-slate-800" />
                  ))}
                </div>
                <p className="text-primary-700 text-sm font-medium">
                  (2 customer rating)
                </p>
              </div>
            </div>

            <p className="text-2xl font-medium text-slate-800">฿150.00</p>

            <p className="text-slate-500 text-base leading-relaxed max-w-xl">
              Daily biotin gummies enriched with folic acid to support healthy
              hair growth, glowing skin, and strong nails. Available in two
              tasty formulas.
            </p>

            {/* Variants */}
            <div className="space-y-3">
              <p className="font-bold text-slate-800">Size</p>
              <div className="flex gap-2">
                <button className="border-2 border-slate-600 px-5 py-2 text-slate-800 text-sm font-bold">
                  30 ml
                </button>
                <button className="border border-slate-200 px-5 py-2 text-slate-400 text-sm font-medium hover:border-slate-300">
                  40 ml
                </button>
              </div>
            </div>

            {/* Actions: Replaced Mockup with custom component */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <QuantityCounter
                value={quantity}
                valueChange={(val: number) => setQuantity(val)}
                minValue={1}
              />

              <button className="cursor-pointer bg-primary-500 hover:bg-primary-700 text-slate-700 hover:text-white font-semibold h-12 px-10 transition-colors">
                Add to cart
              </button>

              <button className="flex items-center justify-center border border-slate-200 h-12 w-12 text-slate-400 cursor-pointer hover:text-red-500 hover:border-red-200 transition-all">
                <FiHeart className="w-5 h-5" />
              </button>
            </div>

            <hr className="border-slate-100" />

            <div className="space-y-1 text-sm">
              <p className="text-slate-500">
                <span className="font-bold text-slate-800">SKU:</span> N/A
              </p>
              <p className="text-slate-500">
                <span className="font-bold text-slate-800">From:</span>{" "}
                <span className="text-primary-500">Tablet</span>
              </p>
              <p className="text-slate-500">
                <span className="font-bold text-slate-800">Generic:</span> 4835
              </p>
            </div>
          </div>
        </section>

        <CustomTabGroup
          tabList={PRODUCT_DETAILS_TAB_LIST}
          tabContent={PRODUCT_DETAILS_TAB_CONTENT}
          defaultTab="description"
        />
        <ProductSection title="Featured Product" products={products} />
      </main>
    </section>
  );
}