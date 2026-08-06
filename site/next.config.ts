import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export for GitHub Pages; custom domain serves at root, so
  // assets are root-relative (no basePath).
  output: "export",
  trailingSlash: true,
  images: {
    // next/image is unsupported under output:export without a server
    unoptimized: true,
  },
};

export default nextConfig;
