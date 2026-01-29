/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: [
      'github.githubassets.com',
      'upload.wikimedia.org',
      'cdn.sanity.io',
      'www.hubspot.com',
      'cdn.worldvectorlogo.com',
    ],
    unoptimized: true,
  },
};

module.exports = nextConfig;
