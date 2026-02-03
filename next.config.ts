import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Handle ESM packages properly
  transpilePackages: ["@react-pdf/renderer"],
  turbopack: {
    resolveAlias: {
      canvas: { browser: "./empty-module.js" },
    },
  },
  webpack: (config) => {
    config.resolve.alias.canvas = false;
    return config;
  },
};

export default nextConfig;
