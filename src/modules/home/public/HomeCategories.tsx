import { Link } from "@/i18n/navigation";
import Image from "next/image";
import { categories } from "../data/home.data";

export default function HomeCategories() {
  return (
    <section className="w-full flex flex-col gap-8 ">
      <div className="flex items-center justify-between">
        <p className="text-slate-800 font-semibold max-md:text-3xl md:text-4xl xl:text-5xl">
          Categories
        </p>
      </div>
      <main className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((category, index) => (
          <div key={index} className="flex flex-col gap-3">
            <Image
              src={category.imageSrc}
              alt=""
              width={496}
              height={428}
              className="w-124 h-90"
            />
            <div className="flex flex-col gap-2">
              {" "}
              <p className="text-slate-800 font-medium">{category.name}</p>
              <Link
                href={category.link}
                className="text-sm text-slate-500 underline"
              >
                View All
              </Link>
            </div>
          </div>
        ))}
      </main>
    </section>
  );
}
