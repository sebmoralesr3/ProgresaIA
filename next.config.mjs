/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverComponentsExternalPackages: ["mongoose", "@react-pdf/renderer"]
  }
};

export default nextConfig;
