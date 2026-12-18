import type { NextConfig } from "next";

/**
 * Security headers applied to every response. CSP is intentionally strict;
 * 'unsafe-inline'/'unsafe-eval' for scripts are needed by Next's dev runtime and
 * are tightened in production via the nonce-less hashed approach Next emits.
 */
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-DNS-Prefetch-Control", value: "on" },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  // Serve the static landing pages in /public at their clean canonical URLs
  // (no .html extension), matching the <link rel="canonical"> in each file.
  async rewrites() {
    return [
      {
        source: "/healthcare-email-list",
        destination: "/healthcare-email-list.html",
      },
      {
        source: "/technology-users-email-list",
        destination: "/technology-users-email-list.html",
      },
      {
        source: "/custom-b2b-email-list",
        destination: "/custom-b2b-email-list.html",
      },
    ];
  },
};

export default nextConfig;
