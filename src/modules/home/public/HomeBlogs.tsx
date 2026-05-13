
import { Link } from "@/i18n/navigation";
import Image from "next/image";
import { blogData } from "../data/home.data";

export default function HomeBlogs() {
  return (
    <section className="bg-neutral-100 py-14">
      <main className="container mx-auto max-xl:p-4">
        <div className="w-full flex flex-col gap-2.5 justify-center items-center">
          <p className="text-lg text-slate-500 font-medium">
            INSIGHTS FOR BETTER HEALTH
          </p>
          <div className="text-center text-slate-800 font-semibold max-md:text-3xl md:text-4xl xl:text-5xl">
            <p>We deliver trusted</p>
            <p>medical solutions daily </p>
          </div>
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-8">
            {blogData.map((blog, index) => (
              <Link key={index} href="">
                {" "}
                <div className="w-fit flex flex-col gap-5">
                  <div>
                    {index % 2 === 0 ? (
                      <Image
                        src={blog.imageSrc}
                        alt=""
                        width={366}
                        height={268}
                        className="w-[366px] h-[268px]"
                      />
                    ) : (
                      <Image
                        src={blog.imageSrc}
                        alt=""
                        width={366}
                        height={380}
                        className="w-[366px] h-[380px]"
                      />
                    )}
                  </div>
                  <div className="flex flex-col gap-3">
                    <p className="text-slate-600">{blog.blogCategory}</p>
                    <p className="line-clamp-3 text-slate-800 text-2xl font-medium">
                      {blog.title}
                    </p>
                    <div className="flex items-center gap-1 text-slate-400 text-sm">
                      <p>{blog.date}</p>
                      <span>.</span>
                      <p className="">
                        {blog.totalComments > 0
                          ? `${blog.totalComments} comments`
                          : "No Comments"}
                      </p>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </section>
        </div>
      </main>
    </section>
  );
}
