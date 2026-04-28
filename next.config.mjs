/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
  onDemandEntries: {
    maxInactiveAge: 15000,
    pagesBufferLength: 5,
  },
}

export default nextConfig
