import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typescript: {
    // ⚠️ Ignora erros de TypeScript durante o build (Vercel)
    ignoreBuildErrors: true,
  },
  eslint: {
    // ⚠️ Ignora ESLint durante o build
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;