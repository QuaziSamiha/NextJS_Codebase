import { Link } from "@/i18n/navigation";
import { comboProducts } from "../data/home.data";
import ComboProductCard from "@/modules/comboProduct/ComboProductCard";

export default function HomeComboProduct() {
  return (
    <section className="w-full flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <p className="text-slate-800 font-semibold max-md:text-3xl md:text-4xl xl:text-5xl">
          Combo Product
        </p>
        <Link
          href=""
          className="border border-slate-200 text-slate-500 rounded px-3 py-2"
        >
          View All
        </Link>
      </div>
      <main className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {comboProducts.map((product) => (
          <ComboProductCard key={product.id} product={product} />
        ))}
      </main>
    </section>
  );
}
