import Image from "next/image";
import RelatedBlogs from "./RelatedBlog";

export default function BlogDetails() {
  return (
    <section className="container mx-auto px-4 xl:px-0 py-8 mt-32 mb-20">
      <article className="max-w-5xl mx-auto">
        {/* Header Section */}
        <header className="mb-10 max-w-4xl">
          <h1 className="text-slate-900 font-bold text-3xl md:text-5xl leading-tight mb-6">
            Understanding proper dosage and safety guidelines when using medical cannabis
          </h1>
          <div className="flex items-center gap-2 text-slate-400 text-sm font-medium uppercase tracking-wide">
            <span>John Doe</span>
            <span>•</span>
            <span>Nov 27, 2025</span>
          </div>
        </header>

        {/* Hero Image */}
        <div className="relative w-full aspect-[16/10] md:aspect-[21/10] mb-12 overflow-hidden rounded-sm bg-neutral-100">
          <Image
            src="/images/blog/blog1.jpg"
            alt="Medical Cannabis Capsules"
            fill
            priority
            className="object-cover"
          />
        </div>

        {/* Content Body */}
        <div className="max-w-4xl space-y-10">
          <section className="text-slate-500 text-base md:text-lg leading-relaxed">
            <p>
              Our mission is to make healthcare more accessible and convenient for everyone. We provide a wide selection of trusted
              medicines, wellness products, and medical essentials to support your everyday health needs. With a simple and secure
              ordering process, our platform ensures that quality healthcare products are delivered safely and quickly right to your
              doorstep, giving you peace of mind and reliable care whenever you need it.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-slate-800 font-bold text-2xl md:text-3xl">
              Simple solutions for better healthcare
            </h2>
            <div className="text-slate-500 text-base md:text-lg leading-relaxed space-y-6">
              <p>
                Providing accessible healthcare solutions is our priority. We offer a wide range of trusted medicines, wellness products,
                and medical essentials to support your daily health needs. Our platform is designed to make ordering medications
                simple, safe, and convenient, ensuring that you receive reliable healthcare products right at your doorstep.
              </p>
              <p>
                Providing accessible healthcare solutions is our priority. We offer a wide range of trusted medicines, wellness products,
                and medical essentials to support your daily health needs. Our platform is designed to make ordering medications
                simple, safe, and convenient, ensuring that you receive reliable healthcare products right at your doorstep.
              </p>
            </div>
          </section>

          <section className="space-y-4">
            <h3 className="text-slate-800 font-bold text-2xl md:text-3xl">
              Convenient solutions for everyday needs
            </h3>
            <p className="text-slate-500 text-base md:text-lg leading-relaxed">
              Providing accessible healthcare solutions is our priority. We offer a wide range of trusted medicines, wellness products,
              and medical essentials to support your daily health needs. Our platform is designed to make ordering medications
              simple, safe, and convenient, ensuring that you receive reliable healthcare products right at your doorstep.
            </p>
          </section>
        </div>

        {/* Separator before Related Content */}
        <div className="mt-20">
          <RelatedBlogs />
        </div>
      </article>
    </section>
  );
}