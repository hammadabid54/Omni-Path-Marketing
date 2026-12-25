import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Puppeteer + @sparticuz/chromium must be required at runtime, not bundled.
  // @sparticuz/chromium extracts a Chromium tarball via fs at runtime, so
  // webpack bundling breaks the path resolution.
  serverExternalPackages: ["puppeteer-core", "@sparticuz/chromium"],
  experimental: {
    optimizePackageImports: ["lucide-react", "framer-motion"],
  },
  async redirects() {
    return [
      // Renamed /about/hammad → /about/hammad-abid (2026-08-19).
      { source: "/about/hammad", destination: "/about/hammad-abid", permanent: true },
      // Client reporting dashboards (static, served from public/clients/<client>).
      { source: "/clients/upgraded-health-mgmt", destination: "/clients/upgraded-health-mgmt/index.html", permanent: false },
      { source: "/clients/hugo-hospitality", destination: "/clients/hugo-hospitality/index.html", permanent: false },
      { source: "/clients/find-candidates", destination: "/clients/find-candidates/index.html", permanent: false },
      { source: "/clients/mygudpet", destination: "/clients/mygudpet/index.html", permanent: false },
      { source: "/clients/creed-recruitment", destination: "/clients/creed-recruitment/index.html", permanent: false },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
