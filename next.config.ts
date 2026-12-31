import type { NextConfig } from "next";

// Next.js blocks dev assets and hot reload for hosts other than localhost.
// Allow only this Codespace's forwarded address. Has no effect in production.
const { CODESPACE_NAME, GITHUB_CODESPACES_PORT_FORWARDING_DOMAIN } = process.env;

const nextConfig: NextConfig = {
  allowedDevOrigins:
    CODESPACE_NAME && GITHUB_CODESPACES_PORT_FORWARDING_DOMAIN
      ? [`${CODESPACE_NAME}-3000.${GITHUB_CODESPACES_PORT_FORWARDING_DOMAIN}`]
      : [],
};

export default nextConfig;
