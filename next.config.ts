import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Without this, an unrelated lockfile higher up the disk can be picked as root.
  turbopack: {
    root: import.meta.dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75],
  },
};

export default nextConfig;
