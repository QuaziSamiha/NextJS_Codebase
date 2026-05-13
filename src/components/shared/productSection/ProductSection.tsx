import { Link } from "@/i18n/navigation";
import ProductCard from "@/modules/product/public/product/ProductCard";

interface IProduct {
  id: number;
  name: string;
  imageSrc: string;
  price: number;
  discountPrice?: number;
  rating?: number;
}

export default function ProductSection({
  title,
  products,
}: {
  title: string;
  products: IProduct[];
}) {
  return (
    <section className="w-full flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <p className="text-slate-800 font-semibold max-md:text-3xl md:text-4xl xl:text-5xl">
          {title}
        </p>
        <Link
          href="/product"
          className="border border-slate-200 text-slate-500 rounded px-3 py-2"
        >
          View All
        </Link>
      </div>
      <main className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </main>
    </section>
  );
}
