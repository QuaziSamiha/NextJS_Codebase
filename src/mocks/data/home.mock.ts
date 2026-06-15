import type { IHomeData } from "@/modules/home/types/home.types";
import { MOCK_HOME_CATEGORIES } from "./category.mock";
import {
  MOCK_COMBO_PRODUCTS,
  MOCK_FEATURED_PRODUCTS,
  MOCK_BEST_PRODUCTS,
} from "./product.mock";

export const MOCK_HOME_DATA: IHomeData = {
  categories: MOCK_HOME_CATEGORIES,
  comboProducts: MOCK_COMBO_PRODUCTS,
  featuredProducts: MOCK_FEATURED_PRODUCTS,
  bestProducts: MOCK_BEST_PRODUCTS,
};
