/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ["@lumi/shared"],
  distDir: process.env.NEXT_DIST_DIR || ".next",
}

export default nextConfig
