import { NextRequest, NextResponse } from "next/server";
import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";
import { ROUTE_CONFIG } from "./constants/routes.constants";
import {
  ACCESS_TOKEN_KEY,
  REFRESH_TOKEN_KEY,
} from "./constants/auth.constants";
import { IDecodedToken, TUserRole } from "./modules/auth/types/auth.types";
import { getDecodedToken } from "./modules/auth/utils/jwt.utils";

//* INITIALIZE next-intl MIDDLEWARE - TO HANDLE MULTI LANGUAGE ROUTING (CUSTOM CONFIGURATION)
const intlMiddleware = createMiddleware(routing);

export default function middleware(req: NextRequest) {
  const intlResponse = intlMiddleware(req);

  const { pathname } = req.nextUrl;

  const path: string = pathname.replace(/^\/(en|th)(\/|$)/, "/"); //* REMOVE LOCALE PREFIX (/en, /th)

  const accessToken = req.cookies.get(ACCESS_TOKEN_KEY)?.value;
  const refreshToken = req.cookies.get(REFRESH_TOKEN_KEY)?.value;

  let userRole: TUserRole = null;
  let isExpired = false;
  let isLoggedIn = Boolean(accessToken);

  if (accessToken) {
    const decoded = getDecodedToken<IDecodedToken>(accessToken);

    if (decoded) {
      userRole = decoded.role as TUserRole;
      isExpired = decoded.exp * 1000 < Date.now();

      // console.log("ROLE:", userRole);
      // console.log("PATH:", path);
    } else {
      userRole = null;
      isLoggedIn = false;
    }
  }

  // ==============================
  // * ROUTE CHECKS
  // ==============================

  const isDynamicPublicRoute: boolean = path.startsWith("/product-details/");

  const isPublic: boolean =
    ROUTE_CONFIG.PUBLIC.some((route) => route === path) || isDynamicPublicRoute;

  const isAdminPath: boolean = ROUTE_CONFIG.ADMIN.some((route) =>
    path.startsWith(route),
  );

  const isCustomerPath: boolean = ROUTE_CONFIG.CUSTOMER.some((route) =>
    path.startsWith(route),
  );

  // ==============================
  // * RBAC RULES
  // ==============================

  // * Rule 1: Prevent logged-in users from visiting auth pages
  if (isLoggedIn && ROUTE_CONFIG.AUTH.some((route) => route === path)) {
    return NextResponse.redirect(
      new URL(
        userRole === "ADMIN" ? "/dashboard/admin-dashboard" : "/my-account",
        req.url,
      ),
    );
  }

  // ✅ Rule 2: Allow expired token if refresh token exists
  if (isExpired && refreshToken) {
    return intlResponse;
  }

  // ✅ Rule 3: Public routes always allowed
  if (isPublic) {
    return intlResponse;
  }

  // * Rule 4: Redirect ADMIN → dashboard (from home)
  if (isLoggedIn && userRole === "ADMIN" && path === "/") {
    return NextResponse.redirect(
      new URL("/dashboard/admin-dashboard", req.url),
    );
  }

  if (isLoggedIn && userRole === "CUSTOMER" && path === "/") {
    return NextResponse.redirect(
      new URL("/my-account", req.url),
    );
  }

  // * Rule 5: Block non-admin users from admin routes
  if (isAdminPath && userRole !== "ADMIN") {
    return NextResponse.redirect(new URL("/", req.url));
  } 

  // ✅ Rule 6 (Optional): Protect customer routes
  /*
  if (isCustomerPath && !isLoggedIn) {
    return NextResponse.redirect(new URL("/login", req.url));
  }
  */

  return intlResponse;
}

// ==============================
// * Matcher Config
// ==============================
export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)",
    "/",
    "/(th|en)/:path*",
  ],
};

// ? =========== INITIAL VERSION WITHOUT RBAC LOGIC ===========

// import createMiddleware from "next-intl/middleware";
// import { routing } from "./i18n/routing";

// export default createMiddleware(routing);

// export const config = {
//   // Use a negative lookahead to skip internal Next.js paths
//   // This allows /api/auth/... to bypass the internationalization middleware
//   matcher: [
//     // Match all pathnames except for
//     // - API routes (/api)
//     // - Next.js internals (_next)
//     // - Static files (e.g. /favicon.ico, /images)
//     "/((?!api|_next|.*\\..*).*)",
//     "/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)",

//     // Always run for the root and localized paths
//     "/",
//     "/(th|en)/:path*",
//   ],
//   //! Match only internationalized pathnames -- Minhaz vai code
//   // matcher: ["/", "/(th|en)/:path*"],
// };
