/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  i18n: {
    locales: ['en'],
    defaultLocale: 'en',
  },
  async redirects() {
    return [
      {
        source: '/joruney-of-lingrix',
        destination: '/writing/lingrix-founder-story',
        permanent: true,
      },
      {
        source: '/how-toolsify-build',
        destination: '/writing/how-we-built-toolsify',
        permanent: true,
      },
      {
        source: '/better-cpl-story',
        destination: '/writing/the-story-behind-bettercpl',
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;
