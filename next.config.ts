import type { NextConfig } from "next";

const config: NextConfig = {
  images: {
    // product photos come straight from the Preston's Shopify store
    remotePatterns: [
      { protocol: "https", hostname: "cdn.shopify.com" },
      { protocol: "https", hostname: "prestonscandyshop.com" },
    ],
  },
};

export default config;
