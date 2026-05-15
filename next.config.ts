import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Next.js 16 / Turbopack blocks cross-origin dev requests to /_next/webpack-hmr
  // by default. The browser connects via 127.0.0.1 while the dev server treats
  // localhost as canonical, so HMR is rejected and client JS fails to hydrate.
  // Allow both forms in dev. Production is unaffected.
  allowedDevOrigins: ["127.0.0.1", "localhost"],
};

export default nextConfig;
