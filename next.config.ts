import type { NextConfig } from "next";

const SHOP = "https://prestonscandyshop.com";

// Only what the site actually loads: its own files, Shopify product photos, the Google Maps embed,
// and form posts to the Shopify store (contact, newsletter, cart/checkout links).
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: ${SHOP} https://cdn.shopify.com`,
  "font-src 'self'",
  "connect-src 'self'",
  "frame-src https://www.google.com",
  `form-action 'self' ${SHOP}`,
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "object-src 'none'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
];

const config: NextConfig = {
  poweredByHeader: false,
  images: {
    // product photos come straight from the Preston's Shopify store
    remotePatterns: [
      { protocol: "https", hostname: "cdn.shopify.com" },
      { protocol: "https", hostname: "prestonscandyshop.com" },
    ],
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default config;
