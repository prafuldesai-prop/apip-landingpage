import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    // Product art currently lives on the stage site. Move to /public later and drop this.
    remotePatterns: [{ protocol: 'https', hostname: 'stage.optq.ai', pathname: '/landing/**' }],
    formats: ['image/avif', 'image/webp'],
  },
}

export default nextConfig
