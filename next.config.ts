import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**.amazonaws.com",
      },
    ],
  },
  // Transpile Three.js and R3F properly
  transpilePackages: ["three"],
};

export default nextConfig;
