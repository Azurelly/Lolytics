import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    remotePatterns: [
      {
        protocol: "https",
        hostname: "ddragon.leagueoflegends.com",
        pathname: "/**"
      },
      {
        protocol: "https",
        hostname: "raw.communitydragon.org",
        pathname: "/**"
      }
    ]
  },
  reactStrictMode: true
};

export default nextConfig;
