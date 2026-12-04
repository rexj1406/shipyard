import type { NextConfig } from "next";

// GitHub Pages serves the site under /<repo-name>/.
const basePath = "/shipyard";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  // A static host cannot resize images on request.
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
