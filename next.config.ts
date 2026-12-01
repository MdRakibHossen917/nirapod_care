import type { NextConfig } from 'next';
const nextConfig: NextConfig = {
  async redirects() {
    return [{ source: '/migration-preview', destination: '/', permanent: true }];
  },
};
export default nextConfig;
