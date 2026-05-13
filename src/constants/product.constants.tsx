import ProductAdditionalInformation from "@/modules/product/public/productDetails/ProductAdditionalInformation";
import ProductDescription from "@/modules/product/public/productDetails/ProductDescription";
import ProductReviews from "@/modules/product/public/productDetails/ProductReviews";
import { ITabContent, ITabList } from "@/types/share-component.type";

export const PRODUCT_DETAILS_TAB_LIST: ITabList[] = [
  { label: "Description", value: "description" },
  { label: "Additional information", value: "additionalInformation" },
  { label: "Reviews (2)", value: "reviews" },
];

export const PRODUCT_DETAILS_TAB_CONTENT: ITabContent[] = [
  { value: "description", content: <ProductDescription /> },
  { value: "additionalInformation", content: <ProductAdditionalInformation /> },
  { value: "reviews", content: <ProductReviews /> },
];
