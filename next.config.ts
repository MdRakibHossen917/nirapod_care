import type { NextConfig } from 'next';
const nextConfig: NextConfig = {
  outputFileTracingIncludes: { '/': ['./snapshot/index.html'] },
};
export default nextConfig;
