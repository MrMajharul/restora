import type { NextConfig } from "next";

const config: NextConfig = {
  output: "export",
  basePath: "/restora",
  assetPrefix: "/restora",
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
    ],
  },
};

export default config;