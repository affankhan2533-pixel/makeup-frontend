import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  turbopack: {
    root: path.resolve(__dirname, ".."),
  },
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
