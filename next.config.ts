import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '*.hdslb.com', // B站
      },
      {
        protocol: 'https',
        hostname: 'picsum.photos', // 占位图服务
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com', // Unsplash
      }
    ],
  },
};

export default nextConfig;
