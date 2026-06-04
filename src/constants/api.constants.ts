export const API = {
  AUTH: {
    LOGIN: "/auth/login",
    SOCIAL: "/auth/social-auth",
    REFRESH: "/auth/refresh",
    LOGOUT: "/auth/logout",
  },
  USER: {
    CREATE: "/user/create-user",
  },
  CATEGORY: {
    CREATE: "category/create-category",
    ALL: "category/all-categories",
    ALL_ACTIVE: "category/all-active-categories",
    ACTIVE_ROOT: "category/active-root-categories",
    BY_SLUG: (slug: string) => `category/category-by-slug/${slug}`,
    UPDATE: (id: string | number) => `category/update-category/${id}`,
    DELETE: (id: string | number) => `category/delete-category/${id}`,
  },
  PRODUCT: {
    ALL: "product/all-products",
    BY_SLUG: (slug: string) => `product/product-by-slug/${slug}`,
    CREATE: "product/create-product",
    UPDATE: (id: string | number) => `product/update-product/${id}`,
    DELETE: (id: string | number) => `product/delete-product/${id}`,
  },
  ORDER: {
    ALL: "order/all-orders",
    MY_ORDERS: "order/my-orders",
    CREATE: "order/create-order",
    UPDATE: (id: string | number) => `order/update-order/${id}`,
  },
  BLOG: {
    ALL: "blog/all-blogs",
    BY_SLUG: (slug: string) => `blog/blog-by-slug/${slug}`,
    CREATE: "blog/create-blog",
    UPDATE: (id: string | number) => `blog/update-blog/${id}`,
  },
  CONTACT: {
    ALL: "contact/all-contacts",
    SEND: "contact/send-message",
  },
} as const;
