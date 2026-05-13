"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { PARENT_CATEGORIES, PRODUCT_TYPES } from "@/modules/home/data/home.data";
import { useProductFilter } from "../../hooks/useProductFilter";

interface SidebarProps {
  isMobile?: boolean;
}

export default function ProductSidebar({ isMobile }: SidebarProps) {
  const { selectedProductTypes, updateFilter } = useProductFilter();

  const handleToggle = (id: number, checked: boolean) => {
    const nextIds = checked
      ? [...selectedProductTypes, id]
      : selectedProductTypes.filter((prevId) => prevId !== id);
    updateFilter("categoryIds", nextIds);
  };

  return (
    <div className="flex flex-col gap-6">
      {!isMobile && (
        <h2 className="text-xl font-bold border-b pb-4 text-slate-800">
          Category
        </h2>
      )}

      <Accordion type="multiple" defaultValue={["item-0"]} className="w-full">
        {PARENT_CATEGORIES.map((category, index) => (
          <AccordionItem
            key={category.id}
            value={`item-${index}`}
            className="border-none"
          >
            <AccordionTrigger className="hover:no-underline py-3">
              <span className="text-primary-500 font-semibold text-md">
                {category.name}
              </span>
            </AccordionTrigger>
            <AccordionContent>
              <div className="flex flex-col gap-4 ml-2 mt-2">
                {PRODUCT_TYPES.filter((t) => t.parentId === category.id).map(
                  (type) => (
                    <label
                      key={type.id}
                      className="flex items-center gap-3 cursor-pointer group"
                    >
                      <input
                        type="checkbox"
                        className="w-4 h-4 rounded border-slate-300 text-primary-500 focus:ring-primary-700"
                        checked={selectedProductTypes.includes(type.id)}
                        onChange={(e) =>
                          handleToggle(type.id, e.target.checked)
                        }
                      />
                      <span className="text-slate-600 text-sm group-hover:text-black">
                        {type.name}
                      </span>
                    </label>
                  ),
                )}
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
// "use client";

// import { PARENT_CATEGORIES, PRODUCT_TYPES } from "@/data/home.data";
// import { useProductFilter } from "../hooks/useProductFilter";
// import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

// interface ProductSidebarProps {
//   isMobile?: boolean; // The '?' makes it optional
// }

// export default function ProductSidebar({ isMobile }: ProductSidebarProps) {
//   const { selectedProductTypes, updateFilter } = useProductFilter();

//   const handleToggle = (id: number, checked: boolean) => {
//     const nextIds = checked
//       ? [...selectedProductTypes, id]
//       : selectedProductTypes.filter((prevId) => prevId !== id);
//     updateFilter("categoryIds", nextIds);
//   };

//   return (
//     <div className="flex flex-col gap-6">
//       <h2 className="text-xl font-bold border-b pb-4 text-slate-800">Category</h2>

//       <Accordion type="multiple" defaultValue={["item-0"]} className="w-full">
//         {PARENT_CATEGORIES.map((category, index) => (
//           <AccordionItem key={category.id} value={`item-${index}`} className="border-none">
//             <AccordionTrigger className="hover:no-underline py-3">
//               <span className="text-[#76A713] font-semibold text-md flex items-center gap-2">
//                 {/* icon would go here based on category type */}
//                 {category.name}
//               </span>
//             </AccordionTrigger>
//             <AccordionContent>
//               <div className="flex flex-col gap-4 ml-2 mt-2">
//                 {PRODUCT_TYPES.filter(type => type.parentId === category.id).map(type => (
//                   <label key={type.id} className="flex items-center gap-3 cursor-pointer group">
//                     <input
//                       type="checkbox"
//                       className="w-4 h-4 rounded border-slate-300 text-[#76A713] focus:ring-[#76A713]"
//                       checked={selectedProductTypes.includes(type.id)}
//                       onChange={(e) => handleToggle(type.id, e.target.checked)}
//                     />
//                     <span className="text-slate-600 text-sm group-hover:text-black transition-colors">
//                       {type.name}
//                     </span>
//                   </label>
//                 ))}
//               </div>
//             </AccordionContent>
//           </AccordionItem>
//         ))}
//       </Accordion>
//     </div>
//   );
// }
