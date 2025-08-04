/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true, 
  },
  images: {
    domains: ['atlus-ecom.s3.us-east-1.amazonaws.com'],
  },
}

export default nextConfig
