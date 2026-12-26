import withPWAInit from "next-pwa";

const withPWA = withPWAInit({
  dest: "public",
  disable: process.env.NODE_ENV === "development",
  register: true,
  skipWaiting: true,
  // ✅ Vercel safety — routes-manifest delete na ho
  buildExcludes: [/middleware-manifest.json$/, /_middleware.js$/],
  // ✅ /_error precache 404 se bacho
  exclude: [/_error/],
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/",
        has: [
          {
            type: "host",
            value: "dashboard.onligro.com",
          },
        ],
        destination: "/owner/dashboard",
        permanent: true,
      },
    ];
  },
};

export default withPWA(nextConfig);