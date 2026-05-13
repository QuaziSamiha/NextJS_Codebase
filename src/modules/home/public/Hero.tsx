import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarImage,
} from "@/components/ui/avatar";
import { Link } from "@/i18n/navigation";
import Image from "next/image";
import { GoStarFill } from "react-icons/go";

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Image */}
      <Image
        src="/images/home/hero-image.png"
        alt={"Hero Image"}
        fill // * Use fill instead of fixed width/height for responsive full screen
        priority // Ensures image loads quickly
        className="object-cover object-center -z-10"
      />

      {/* Black Shade Gradient Overlay */}
      <div
        className="absolute inset-0 z-10"
        style={{
          background:
            "linear-gradient(to bottom right, rgba(0,0,0,0) 30%, rgba(0,0,0,0.8) 100%)",
        }}
      />

      {/* Content Layer: Positioned over the image and gradient */}
      <div className="absolute inset-0 top-1/4 bottom-1/10 container mx-auto px-6 py-20 flex flex-col justify-between text-white z-50">
        {/* --- Top Left Section (Avatar/Rating) --- */}
        <div className="flex items-start gap-4">
          <div>
            <AvatarGroup className="grayscale -space-x-3">
              <Avatar className="border border-white">
                <AvatarImage
                  src="https://github.com/shadcn.png"
                  alt="@shadcn"
                />
                <AvatarFallback>CN</AvatarFallback>
              </Avatar>
              <Avatar className="border-2 border-white">
                <AvatarImage
                  src="https://github.com/maxleiter.png"
                  alt="@maxleiter"
                />
                <AvatarFallback>LR</AvatarFallback>
              </Avatar>
              <Avatar className="border-2 border-white">
                <AvatarImage
                  src="https://github.com/evilrabbit.png"
                  alt="@evilrabbit"
                />
                <AvatarFallback>ER</AvatarFallback>
              </Avatar>
            </AvatarGroup>
          </div>
          <div className="flex flex-col text-sm">
            <div className="flex items-center gap-1.5 text-white text-sm">
              <GoStarFill className="h-4 w-4 text-yellow-400" />
              <p>4.8/5 Rated</p>
            </div>
            <p>Loved by Thousands</p>
          </div>
        </div>

        {/* --- Bottom Section (Flex Row) --- */}
        <div className="flex max-lg:flex-col max-lg:items-start lg:justify-between items-end gap-10">
          {/* Bottom Left: Title */}

          <div className="max-w-2xl">
            <p className="text-5xl lg:text-7xl xl:text-8xl tracking-tight">
              Better Health
            </p>
            <p className="text-5xl lg:text-7xl xl:text-8xl font-semibold tracking-tight">
              Made Simple
            </p>
          </div>

          {/* Bottom Right: Description and Link */}
          <div className="flex flex-col gap-5 items-start text-right">
            <div className="text-white text-lg leading-relaxed">
              Science-backed healthcare products 
              <br />
              designed to support your daily
              health
            </div>
            <Link
              href="/product"
              className="cursor-pointer z-20 bg-primary-500 hover:bg-primary-600 transition-colors px-10 py-4 font-semibold text-neutral-800 text-lg inline-block"
            >
              Explore All Products
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
