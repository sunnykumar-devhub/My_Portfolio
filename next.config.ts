import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  // Old sunnykdev.vercel.app URLs from the previous portfolio.
  async redirects() {
    return [
      { source: "/projects", destination: "/#work", permanent: true },
      { source: "/projects/influency", destination: "/work/influency-dashboard", permanent: true },
      { source: "/projects/bhumi-rupantaran", destination: "/work/land-conversion-portal", permanent: true },
      { source: "/projects/:slug", destination: "/work/:slug", permanent: true },
    ];
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
