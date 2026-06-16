/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  reactCompiler: true,
  async rewrites() {
    const backendUrl = process.env.BACKEND_URL || "http://localhost:5000";
    return [
      {
        source: "/api/book",
        destination: `${backendUrl}/api/book`,
      },
      {
        source: "/api/book/:path*",
        destination: `${backendUrl}/api/book/:path*`,
      },
      {
        source: "/api/contact",
        destination: `${backendUrl}/api/contact`,
      },
      {
        source: "/api/activity-log",
        destination: `${backendUrl}/api/activity-log`,
      },
      {
        source: "/api/chat",
        destination: `${backendUrl}/api/chat`,
      },
    ];
  },
};


export default nextConfig;
