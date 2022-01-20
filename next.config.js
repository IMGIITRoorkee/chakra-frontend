const proxy = process.env.PROXY

module.exports = {
  reactStrictMode: true,
  webpack: (config, options) => {
    config.module.rules.push({
      test: /\.svg$/,
      use: ['@svgr/webpack']
    })

    return config
  },
  async redirects () {
    return [
      {
        source: '/api/:path*/',
        destination: `http://localhost:${proxy}/:path*/`, // Proxy to Backend,
	permanent: false
      }
    ]
  },
  trailingSlash: true
}
