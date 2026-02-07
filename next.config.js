/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'urjapranichealing.in', pathname: '/images/**' },
      { protocol: 'https', hostname: 'd3k88l35vy59af.cloudfront.net', pathname: '/A004/6568/**' },
    ],
    domains: ['urjapranichealing.in', 'd3k88l35vy59af.cloudfront.net'],
  },
};

module.exports = nextConfig;
