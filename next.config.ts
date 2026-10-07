import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    // Tell Turbopack that the project root is this folder (bizi)
    root: process.cwd(),
  },
};

export default nextConfig;