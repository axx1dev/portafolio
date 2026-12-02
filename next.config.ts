import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    inlineCss: true,
  },
  compiler: {
    removeConsole: {
      exclude: ["error"],
    },
  },
  // Empty turbopack config silences the webpack/turbopack mismatch warning
  // triggered by @tailwindcss/postcss injecting a webpack config internally.
  turbopack: {},
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // The site is a single page now; keep old links working by sending them to
  // the matching section.
  async redirects() {
    return [
      { source: "/projects", destination: "/#projects", permanent: false },
      { source: "/hobbies", destination: "/#projects", permanent: false },
      { source: "/work-cv", destination: "/#work", permanent: false },
      { source: "/contact", destination: "/#contact", permanent: false },
    ];
  },
};

export default nextConfig;
