import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: false, // Disabled to avoid conflicts with Supabase Auth
  devIndicators: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
      },
    },
  },
};

export default nextConfig;
