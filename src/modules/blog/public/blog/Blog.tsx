import { Link } from "@/i18n/navigation";
import Image from "next/image";

const blogData = [
  {
    imageSrc: "/images/blog/blog1.jpg",
    blogCategory: "PATIENT STORIES",
    title:
      "Understanding proper dosage and safety guidelines when using medical cannabis",
    date: "Nov 27, 2025",
    totalComments: 0,
  },
  {
    imageSrc: "/images/blog/blog2.jpg",
    blogCategory: "WELLNESS GUIDES",
    title:
      "How local drugstores are adapting to the rise in medical cannabi prescription",
    date: "Nov 27, 2025",
    totalComments: 2,
  },
  {
    imageSrc: "/images/blog/blog3.jpg",
    blogCategory: "PRODUCT REVIEWS",
    title:
      "Potential risks and benefits of combining medical weed with prescription drugs",
    date: "Nov 27, 2025",
    totalComments: 2,
  },
  {
    imageSrc: "/images/blog/blog4.jpg",
    blogCategory: "PRODUCT REVIEWS",
    title:
      "How pharmacists expertly guide patients through medical cannabis options How pharmacists expertly guide patients through medical cannabis optionsHow pharmacists expertly guide patients through medical cannabis options",
    date: "Nov 27, 2025",
    totalComments: 0,
  },
  {
    imageSrc: "/images/blog/blog3.jpg",
    blogCategory: "PRODUCT REVIEWS",
    title:
      "Potential risks and benefits of combining medical weed with prescription drugs",
    date: "Nov 27, 2025",
    totalComments: 2,
  },
  {
    imageSrc: "/images/blog/blog1.jpg",
    blogCategory: "PATIENT STORIES",
    title:
      "Understanding proper dosage and safety guidelines when using medical cannabis",
    date: "Nov 27, 2025",
    totalComments: 0,
  },
];

export default function Blog() {
  return (
    <section className="container mx-auto px-4 lg:px-0 py-8 mt-32 mb-20">
      {/* Header Section */}
      <div className="w-full flex flex-col gap-4 justify-center items-center mb-16">
        <p className="text-xs text-slate-500 font-semibold tracking-widest uppercase">
          INSIGHTS FOR BETTER HEALTH
        </p>
        <h2 className="text-center text-slate-800 font-bold text-3xl md:text-4xl lg:text-5xl max-w-2xl leading-tight">
          We deliver trusted medical solutions daily
        </h2>
      </div>

      {/* Blog Grid: 3 columns as per image */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
        {blogData.map((blog, index) => (
          <Link key={index} href="/blog-details/2" className="group">
            <div className="flex flex-col gap-4 group-hover:border border-neutral-200 p-3 rounded">
              {/* Image Container with fixed Aspect Ratio */}
              <div className="relative aspect-[16/11] overflow-hidden rounded-sm bg-neutral-100">
                <Image
                  src={blog.imageSrc}
                  alt={blog.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Content */}
              <div className="flex flex-col gap-2">
                <p className="text-sm font-medium text-slate-400 uppercase tracking-tighter">
                  {blog.blogCategory}
                </p>

                <h3 className="line-clamp-2 text-slate-800 text-xl font-semibold leading-snug group-hover:text-primary-600 transition-colors">
                  {blog.title}
                </h3>

                <div className="flex items-center gap-1.5 text-slate-400 text-[11px] font-medium">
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
      </section>
    </section>
  );
}
