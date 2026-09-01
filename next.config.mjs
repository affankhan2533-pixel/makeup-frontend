import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  async rewrites() {
    let rawBackendUrl = process.env.BACKEND_URL ? process.env.BACKEND_URL.trim() : "";
    if (!rawBackendUrl || rawBackendUrl === "undefined") {
      rawBackendUrl = "http://localhost:5000";
    }
    if (!rawBackendUrl.startsWith("http://") && !rawBackendUrl.startsWith("https://")) {
      rawBackendUrl = `https://${rawBackendUrl}`;
    }
    const backendUrl = rawBackendUrl.replace(/\/$/, "");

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

