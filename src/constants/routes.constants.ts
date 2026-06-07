export const ROUTE_CONFIG = {
  PUBLIC: [
    "/",
    "/product",
    "/blog",
    "/contact",
    "/otp-verification",
    "/forgot-password",
    "/cancellation-policy",
    "/return-policy",
    "/delivery-policy",
    "/privacy-policy",
    "/terms-conditions",
  ],
  AUTH: ["/signin", "/signup"],
  CUSTOMER: ["/my-account", "/my-order"],
  ADMIN: [
    "/dashboard/admin-dashboard",
    "/dashboard/user",
    "/dashboard/home",
    "/dashboard/category",
    "/dashboard/product",
    "/dashboard/inventory",
    "/dashboard/order",
    "/dashboard/blog",
    "/dashboard/contact",
    "/dashboard/support",
    "/dashboard/set-up",
  ],
} as const;

export type RouteConfig = typeof ROUTE_CONFIG;
