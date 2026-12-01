/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true, // Allows smooth local asset serving without complex external loader requirements
  },
};

export default nextConfig;
