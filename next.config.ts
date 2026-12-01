import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  agentRules: false,
  serverExternalPackages: ["@prisma/client", "@prisma/adapter-pg", "pg", "bcryptjs"],
  experimental: {
    serverActions: {
      bodySizeLimit: "10mb",
    },
  },
  async redirects() {
    return [
      { source: "/platforms", destination: "/courses", permanent: false },
      { source: "/platforms/:path*", destination: "/courses", permanent: false },
      { source: "/services", destination: "/contact", permanent: false },
      { source: "/services/:path*", destination: "/contact", permanent: false },
      { source: "/academy", destination: "/courses", permanent: false },
      { source: "/ai-data", destination: "/", permanent: false },
      { source: "/cybersecurity", destination: "/", permanent: false },
      { source: "/industries", destination: "/", permanent: false },
      { source: "/industries/:path*", destination: "/", permanent: false },
      { source: "/insights", destination: "/", permanent: false },
      { source: "/organisations", destination: "/contact", permanent: false },
      { source: "/professionals", destination: "/courses", permanent: false },
      { source: "/learning-paths", destination: "/programmes", permanent: false },
      { source: "/learning-paths/:path*", destination: "/programmes", permanent: false },
      { source: "/meetings", destination: "/courses", permanent: false },
      { source: "/meetings/:path*", destination: "/courses", permanent: false },
    ];
  },
};

export default nextConfig;
