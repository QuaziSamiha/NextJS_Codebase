import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    // Add 90 to the allowed qualities list
    qualities: [75, 90],
  },
};

// export default nextConfig;
 
const withNextIntl = createNextIntlPlugin();
export default withNextIntl(nextConfig);
