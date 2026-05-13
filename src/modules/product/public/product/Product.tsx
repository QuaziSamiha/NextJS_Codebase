"use client";

import { useState } from "react";
import { BsFilterSquare } from "react-icons/bs";
import ProductSidebar from "./ProductSidebar";
import ProductGrid from "./ProductGrid";
import MobileFilterDrawer from "./MobileFilterDrawer";

export default function Product() {
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  return (
    <section>
      <main className="container mx-auto px-4 lg:px-0 py-8 mt-32">
        {/* Mobile Filter Toggle & Results Info */}
        <div className="flex items-center justify-between lg:hidden mb-6 border-b pb-4">
          <button
            onClick={() => setIsFilterOpen(true)}
            className="flex items-center gap-2 text-neutralPrimary-700 font-semibold border px-4 py-2 rounded-md"
          >
            <BsFilterSquare className="text-lg" />
            <span>Filter</span>
          </button>
          <span className="text-sm text-neutral-500 font-medium">
            Showing 1–9 from 17
          </span>
        </div>

        <div className="flex flex-col lg:flex-row gap-10">
          {/* Sidebar: Hidden on mobile, width fixed on desktop */}
          <aside className="hidden lg:block lg:w-1/4">
            <ProductSidebar />
          </aside>

          {/* Product Grid Area */}
          <section className="w-full lg:w-3/4">
            {/* Desktop-only results info */}
            <div className="hidden lg:block mb-6">
              <span className="text-sm text-neutral-500 font-medium">
                Showing 1–9 from 17
              </span>
            </div>
            <ProductGrid />
          </section>
        </div>
      </main>

      {/* Mobile Drawer Component */}
      <MobileFilterDrawer
        isOpen={isFilterOpen}
        onClose={() => setIsFilterOpen(false)}
      />
    </section>
  );
}
// "use client";

// import { useState } from "react";
// import ProductSidebar from "./ProductSidebar";
// import SortDropdown from "./SortDropdown";
// import ProductGrid from "./ProductGrid";

// export default function Product() {
//   const [isFilterOpen, setIsFilterOpen] = useState(false);
//   return (
//     <div className="container mx-auto py-10 px-4 lg:px-0 mt-32">
//       <div className="flex flex-col lg:flex-row gap-10">
//         {/* Sidebar - Fixed width on desktop */}
//         <aside className="w-full lg:w-1/4">
//           <ProductSidebar />
//         </aside>

//         {/* Main Content */}
//         <main className="w-full lg:w-3/4">
//           <div className="flex justify-between items-center mb-8">
//             <p className="text-neutral-500 text-sm">Showing 1–9 of 20 results</p>
//             <SortDropdown />
//           </div>
//           <ProductGrid />
//         </main>
//       </div>
//     </div>
//   );
// }
