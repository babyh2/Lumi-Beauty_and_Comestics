/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // transpilePackages: ["@lumi/shared"], // Temporarily disabled to test build hang
  distDir: process.env.NEXT_DIST_DIR || ".next",
}

export default nextConfig
