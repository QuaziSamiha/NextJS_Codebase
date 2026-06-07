import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const isDev = process.env.NODE_ENV === "development";

const nextConfig: NextConfig = {
  images: {
    // In development the optimizer fetches from private IPs (192.168.x.x)
    // which Next.js blocks by default. Disable optimization in dev so the
    // browser loads images directly from the backend URL instead.
    unoptimized: isDev,
    dangerouslyAllowLocalIP: true,
    qualities: [75, 90],
    remotePatterns: [
      {
        protocol: "http",
        hostname: "192.168.100.242",
        port: "5001",
        pathname: "/uploads/**",
      },
      {
        protocol: "http",
        hostname: "192.168.100.223",
        port: "5001",
        pathname: "/uploads/**",
      },
      {
        protocol: "http",
        hostname: "localhost",
        port: "5001",
        pathname: "/uploads/**",
      },
      // {
      //   protocol: "http",
      //   hostname: "192.168.0.102",
      //   port: "5001",
      //   pathname: "/uploads/**",
      // },
    ],
  },
};

// export default nextConfig;

const withNextIntl = createNextIntlPlugin();
export default withNextIntl(nextConfig);
