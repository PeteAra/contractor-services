import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["@prisma/client"],
  outputFileTracingIncludes: {
    "*": ["./prisma/dev.db"],
  },
  async redirects() {
    return [
      { source: "/products", destination: "/services", permanent: true },
      { source: "/products/:slug", destination: "/services/:slug", permanent: true },
    ];
  },
};

export default nextConfig;
