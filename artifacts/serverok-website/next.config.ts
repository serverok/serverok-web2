import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["*.replit.dev", "*.worf.replit.dev"],
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "serverok.in" },
      { protocol: "https", hostname: "backend.serverok.in" },
      { protocol: "https", hostname: "secure.gravatar.com" },
    ],
  },
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
};

export default nextConfig;
