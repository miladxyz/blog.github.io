import type { NextConfig } from "next";

// For GitHub Pages project sites (https://<user>.github.io/<repo>/) the
// workflow sets NEXT_PUBLIC_BASE_PATH="/<repo>". For a custom domain or a
// <user>.github.io repo, leave it empty.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
