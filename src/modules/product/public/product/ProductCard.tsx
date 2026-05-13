import { Link } from "@/i18n/navigation";
import Image from "next/image";
import { CgShoppingCart } from "react-icons/cg";
import { GoHeart, GoStarFill } from "react-icons/go";

interface IProps {
  id: number;
  name: string;
  imageSrc: string;
  price: number;
  discountPrice?: number;
  rating?: number;
}

export default function ProductCard({ product }: { product: IProps }) {
  return (
    <Link href="/product-details/2" className="group block h-full">
      {/* h-full and flex-col ensure consistent card height in a grid */}
      <div className="flex flex-col h-full gap-3">
        {/* IMAGE CONTAINER: relative and overflow-hidden prevent layout jumping */}
        <div className="bg-neutral-100 relative overflow-hidden flex-1 flex flex-col">
          {/* CART & WISHLIST */}
          <div
            className={`flex items-start ${product?.rating ? "justify-between" : "justify-end"} p-3.5 relative z-10`}
          >
            {product?.rating && <div className="bg-primary-500 text-white px-3 py-1 text-sm">-{product.rating}%</div>}
            <div className="flex items-start gap-2 relative z-10">
              <div className="hidden group-hover:block rounded-full border border-neutral-300 hover:border-slate-700 hover:bg-slate-700 p-1.5 bg-white transition-colors">
                <GoHeart className="text-neutral-300 hover:text-white h-5 w-5" />
              </div>

              {/* ADD TO CART */}
              <div className="hidden group-hover:block group/cart cursor-pointer">
                <div className="flex items-center w-fit bg-slate-700 rounded-full transition-all duration-300">
                  <div className="p-2">
                    <CgShoppingCart className="w-5 h-5 text-white" />
                  </div>
                  {/* Smooth slide-out logic for text */}
                  <p className="text-white text-xs max-w-0 opacity-0 group-hover/cart:max-w-[100px] group-hover/cart:opacity-100 group-hover/cart:pr-3 transition-all duration-300 overflow-hidden whitespace-nowrap">
                    Add to Cart
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* PRODUCT IMAGE */}
          <div className="py-10 px-8 flex-1 flex items-center justify-center mb-4">
            <Image
              src={product.imageSrc}
              width={360}
              height={270}
              alt={product.name}
              className="w-full h-auto object-contain"
            />
          </div>

          {/* SHOP NOW: Positioned ABSOLUTE so it doesn't push the card height */}
          <button className="absolute bottom-0 left-0 w-full bg-slate-700 text-white px-6 py-4 cursor-pointer translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out z-20">
            Shop Now
          </button>
        </div>

        {/* NAME, PRICE & RATINGS: mt-auto ensures text stays aligned at the bottom */}
        <div className="flex flex-col gap-1 text-slate-800 mt-auto">
          <p className="line-clamp-1 font-medium">{product.name}</p>
          <div className="flex items-center gap-1">
            <GoStarFill className="h-4 w-4 text-slate-800" />
            <GoStarFill className="h-4 w-4 text-slate-800" />
            <GoStarFill className="h-4 w-4 text-slate-800" />
            <GoStarFill className="h-4 w-4 text-slate-800" />
            <GoStarFill className="h-4 w-4 text-slate-800" />
          </div>
          <div className="flex items-center gap-2">
            <p className="text-slate-400 line-through">฿{product.price}</p>
            <p className="">฿{product.discountPrice}</p>
          </div>
        </div>
      </div>
    </Link>
  );
}
