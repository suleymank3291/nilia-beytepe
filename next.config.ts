import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Tüm yerel resimler /public içinde — remote hostname gerekmez
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
