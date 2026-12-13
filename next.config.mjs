/** @type {import('next').NextConfig} */

const nextConfig = {
  allowedDevOrigins: ["10.218.88.182"],
  async redirects() {
    return [
      {
        source: "/product/:slug",
        destination: "/:slug",
        permanent: true,
      },
      {
        source: "/products/:slug",
        destination: "/:slug",
        permanent: true,
      },
    ];
  },

  async headers() {
    return [
      {
        source: "/api/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
    ];
  },
  images: {
    minimumCacheTTL: 0,
    remotePatterns: [
      {
        protocol: "http",
        hostname: "localhost",
        port: "3000",
        pathname: "/**",
      },
      {
        protocol: "http",
        hostname: "10.218.88.182",
        port: "3001",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "khudebiggani.org",
        pathname: "/uploads/**",
      },
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
};

export default nextConfig;
