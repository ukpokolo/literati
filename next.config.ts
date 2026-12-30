import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

// Lets images uploaded to the configured WordPress site load.
const wpUrl = new URL(
  process.env.WP_GRAPHQL_URL ??
    process.env.NEXT_PUBLIC_WP_GRAPHQL_URL ??
    "http://localhost/graphql"
);

const SECURITY_HEADERS = [
  { key: "X-DNS-Prefetch-Control", value: "on" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      "script-src 'self' 'unsafe-eval' 'unsafe-inline'",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "font-src 'self' https://fonts.gstatic.com",
      `img-src 'self' data: blob: https://images.unsplash.com https://plus.unsplash.com https://secure.gravatar.com http://songhai-lane.local ${wpUrl.origin}`,
      "connect-src 'self' http://songhai-lane.local",
      "frame-ancestors 'none'",
    ].join("; "),
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
];

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "plus.unsplash.com" },
      { protocol: "https", hostname: "secure.gravatar.com" },
      { protocol: "http", hostname: "songhai-lane.local" },
      {
        protocol: wpUrl.protocol === "https:" ? "https" : "http",
        hostname: wpUrl.hostname,
      },
    ],
    dangerouslyAllowLocalIP: isDev,
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
  },

  async headers() {
    return [{ source: "/(.*)", headers: SECURITY_HEADERS }];
  },

  compress: true,
  poweredByHeader: false,
};

export default nextConfig;
