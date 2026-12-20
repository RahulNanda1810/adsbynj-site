import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // Services were reorganised from nine to six. Old URLs redirect permanently so links and rankings carry over.
  async redirects() {
    const moved: Record<string, string> = {
      "brand-strategy": "brand-identity",
      "digital-web": "website-development",
      "film-motion-production": "video-editing-motion",
      "content-culture": "social-media",
      "experience-innovation": "digital-experiences",
      "advertising-campaigns": "creative-design",
      "marketing-growth": "social-media",
      "commerce-business-design": "website-development",
    }
    return Object.entries(moved).map(([from, to]) => ({ source: `/services/${from}`, destination: `/services/${to}`, permanent: true }))
  },
  // The 3D museum is a static Three.js experience served from /public/museum.
  async rewrites() {
    return [{ source: "/museum", destination: "/museum/index.html" }]
  },
  turbopack: {
    root: __dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
