import type { NextConfig } from "next";

// The client site never talks to Filevine or the database. Every /api call goes to the Case Desk backend
// (FastAPI), which only exposes the few /api/deposit/* routes to the public.
// Development: the dev server on :3001 forwards /api to FastAPI on :8000, one origin, no CORS needed.
// Production (Vercel): NEXT_PUBLIC_API_ORIGIN points at the backend and the backend allows this site's origin.
const API = process.env.API_ORIGIN || "http://127.0.0.1:8000";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: { unoptimized: true },
  async rewrites() {
    return [{ source: "/api/:path*", destination: `${API}/api/:path*` }];
  },
};

export default nextConfig;
