import Image from "next/image";
import { Link } from "@/i18n/navigation";

const relatedBlogs = [
  {
    imageSrc: "/images/blog/blog2.jpg",
    blogCategory: "WELLNESS GUIDES",
    title: "How local drugstores are adapting to the rise in medical cannabi prescription",
    date: "Nov 27, 2025",
    totalComments: 2,
  },
  {
    imageSrc: "/images/blog/blog3.jpg",
    blogCategory: "PRODUCT REVIEWS",
    title: "Potential risks and benefits of combining medical weed with prescription drugs",
    date: "Nov 27, 2025",
    totalComments: 2,
  },
];

export default function RelatedBlogs() {
  return (
    <section className="py-16 border-t border-slate-100">
      <div className="container mx-auto px-4 lg:px-0">
        <h2 className="text-slate-800 text-3xl font-bold mb-10">
          You May Also Like
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {relatedBlogs.map((blog, index) => (
            <Link key={index} href="" className="group">
              <div className="flex flex-col gap-5">
                {/* Image Aspect Ratio to match the screenshot */}
                <div className="relative aspect-[16/10] overflow-hidden rounded-sm bg-neutral-100">
                  <Image
                    src={blog.imageSrc}
                    alt={blog.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>

                {/* Typography details to match image_0d9b3b.jpg */}
                <div className="flex flex-col gap-2">
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                    {blog.blogCategory}
                  </p>
                  
                  <h3 className="text-slate-800 text-2xl lg:text-3xl font-bold leading-tight group-hover:text-primary-600 transition-colors">
                    {blog.title}
                  </h3>

                  <div className="flex items-center gap-1.5 text-slate-400 text-xs font-medium">
                    <span>{blog.date}</span>
                    <span className="text-[8px]">●</span>
                    <span>
                      {blog.totalComments > 0
                        ? `${blog.totalComments} Comments`
                        : "No Comments"}
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}