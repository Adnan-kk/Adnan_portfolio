import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 95], // 95 keeps company logos crisp

    // Set NEXT_IMAGE_UNOPTIMIZED=1 on machines where sharp cannot load.
    // Images in public/projects are already WebP, so they still ship small.
    unoptimized: process.env.NEXT_IMAGE_UNOPTIMIZED === "1",
  },
  poweredByHeader: false,
};

export default nextConfig;
