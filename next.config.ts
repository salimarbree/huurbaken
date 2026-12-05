import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  experimental: {
    globalNotFound: true,
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    const pages = ["how-it-works", "about", "faq", "contact", "privacy", "terms", "thank-you"];
    return [
      { source: "/", destination: "/nl", permanent: false },
      ...pages.map((page) => ({
        source: `/${page}`,
        destination: `/nl/${page}`,
        permanent: false,
      })),
    ];
  },
};

export default nextConfig;
