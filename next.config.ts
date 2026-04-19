import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'www.freshbus.com',
      },
      {
        protocol: 'https',
        hostname: 'freshbus.com',
      },
    ],
  },
};

export default nextConfig;
