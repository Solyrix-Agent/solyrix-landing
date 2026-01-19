import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: './',
  },
  // Allow external images used across the site (noise backgrounds, logos, avatars)
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'assets.aceternity.com',
        pathname: '/:path*',
      },
      {
        protocol: 'https',
        hostname: 'solyrix.in',
        pathname: '/:path*',
      },
      {
        protocol: 'https',
        hostname: 'upload.wikimedia.org',
        pathname: '/:path*',
      },
      {
        protocol: 'https',
        hostname: 'avatar.vercel.sh',
        pathname: '/:path*',
      },
    ],
  },
};

export default nextConfig;
