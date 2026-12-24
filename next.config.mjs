/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    // Свой 404 для несуществующих адресов при двух root layout: (ru) и (en)
    globalNotFound: true,
  },
};

export default nextConfig;
