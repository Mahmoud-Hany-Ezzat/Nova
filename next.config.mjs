/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  images: {
    // AVIF is noticeably smaller than WebP for the product photography;
    // browsers without AVIF support fall back to WebP.
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
