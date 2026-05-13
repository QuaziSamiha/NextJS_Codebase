"use client";

import Image from "next/image";
import { GoStarFill } from "react-icons/go";
import { FaRegStarHalfStroke } from "react-icons/fa6";
import { testimonials } from "../data/home.data";

export default function CustomerFeedback() {
  return (
    <section className="py-14 px-4 mx-auto">
      <div className="w-full flex flex-col gap-2.5 justify-center items-center mb-10">
        <p className="text-lg text-slate-500 font-medium tracking-wide">
          CUSTOMER FEEDBACK
        </p>
        <h2 className="text-center text-slate-800 font-bold text-3xl md:text-4xl lg:text-5xl">
          What People Are Saying
        </h2>
      </div>

      {/* Main Responsive Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {/* Featured Large Card (Item 0) */}
        <div className="lg:col-span-1 lg:row-span-2 bg-emerald-50 flex flex-col justify-between overflow-hidden rounded-sm border border-emerald-100">
          <div className="p-8 flex flex-col gap-6">
            <div className="flex items-center gap-0.5">
              {[...Array(4)].map((_, i) => (
                <GoStarFill key={i} className="text-yellow-400" />
              ))}
              <GoStarFill className="text-slate-300" /> {/* 4 Stars */}
            </div>
            <p className="text-slate-800 leading-relaxed italic">
              {testimonials[0].description}
            </p>
            <div>
              <p className="text-slate-900 font-bold">{testimonials[0].name}</p>
              <p className="text-slate-500 text-sm">
                {testimonials[0].address}
              </p>
            </div>
          </div>
          <div className="px-8 -mr-20 -mt-12 flex items-end">
            <Image
              src={testimonials[0].imageSrc}
              alt={testimonials[0].name}
              width={368}
              height={379}
              className="w-92 h-auto object-contain"
            />
          </div>
        </div>
        {/* Dynamic Small/Wide Cards */}
        {testimonials.slice(1).map((feedback, index) => {
          // --- This is the key logic ---
          // Detect if this is the target card (index 1 in this new array, which is Daniel Reeves)
          const isTargetCard = index === 1;

          if (isTargetCard) {
            // If it is the target card, use absolute positioning for the image on the right
            return (
              <div
                key={index}
                className="lg:col-span-2 relative bg-neutral-50 rounded-sm border border-neutral-100 overflow-hidden"
              >
                {/* Text Content - positioned above the image */}
                <div className="relative z-10 p-8 flex flex-col gap-6 pr-40">
                  {" "}
                  {/* added padding-right to keep text clear of the image */}
                  <div className="flex items-center gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <GoStarFill key={i} className="text-yellow-400" />
                    ))}{" "}
                    {/* 5 Stars */}
                  </div>
                  <p className="text-slate-700 leading-relaxed">
                    {feedback.description}
                  </p>
                  <div className="mt-4">
                    <p className="text-slate-900 font-bold">{feedback.name}</p>
                    <p className="text-slate-500 text-xs">{feedback.address}</p>
                  </div>
                </div>

                {/* --- The Image: Absolute Positioned on the Right --- */}
                <div className="absolute right-0 bottom-0 top-1/4 h-full w-1/3">
                  <Image
                    src={feedback.imageSrc}
                    alt={feedback.name}
                    width={241}
                    height={245}
                    className="w-60 h-60" // covers the space and aligns to top
                    // className="object-cover object-top origin-right scale-105" // covers the space and aligns to top
                  />
                </div>
              </div>
            );
          }

          // --- Return standard layout for all other cards ---
          return (
            <div
              key={index}
              className={`p-8 bg-neutral-50 rounded-sm border border-neutral-100 flex flex-col gap-6 
        ${index === 2 ? "lg:col-span-2" : "lg:col-span-1"}`} // Adjusted spanning logic for subsequent cards
            >
              <div className="flex items-center gap-0.5">
                {[...Array(Math.floor(feedback.ratings))].map((_, i) => (
                  <GoStarFill key={i} className="text-yellow-400" />
                ))}
                {feedback.ratings % 1 !== 0 && (
                  <FaRegStarHalfStroke className="text-yellow-400" />
                )}
              </div>

              <p className="text-slate-700 leading-relaxed line-clamp-4">
                {feedback.description}
              </p>

              <div className="flex items-center gap-4 mt-auto">
                {feedback.imageSrc && (
                  <div className="relative h-12 w-12 flex-shrink-0">
                    <Image
                      src={feedback.imageSrc}
                      alt={feedback.name}
                      fill
                      className="rounded-full object-cover"
                    />
                  </div>
                )}
                <div>
                  <p className="text-slate-900 font-bold">{feedback.name}</p>
                  <p className="text-slate-500 text-xs">{feedback.address}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
