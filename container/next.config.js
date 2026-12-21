const NextFederationPlugin = require('@module-federation/nextjs-mf');

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  webpack(config, { isServer }) {
    const target = isServer ? 'ssr' : 'chunks';
    config.plugins.push(
      new NextFederationPlugin({
        name: 'container',
        filename: 'static/chunks/remoteEntry.js',
        remotes: {
          cardapio: `cardapio@http://localhost:3001/_next/static/${target}/remoteEntry.js`,
          pedido: `pedido@http://localhost:3002/_next/static/${target}/remoteEntry.js`,
        },
        shared: {},
      })
    );
    return config;
  },
};

module.exports = nextConfig;
