import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typescript: {
    // âš ï¸ Ignora erros de TypeScript durante o build (Vercel)
    ignoreBuildErrors: true,
  },
  eslint: {
    // âš ï¸ Ignora ESLint durante o build
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
