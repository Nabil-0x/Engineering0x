import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export for GitHub Pages project site
  output: "export",
  // Site lives at https://nabil0x.github.io/Engineering0x
  basePath: "/Engineering0x",
  trailingSlash: true,
  images: {
    // next/image is unsupported under output:export without a server
    unoptimized: true,
  },
};

export default nextConfig;
