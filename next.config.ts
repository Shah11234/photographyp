import type { NextConfig } from "next";

// GitHub Pages serves the site from /photographyp, so links need that prefix there.
const base = process.env.PAGES_BASE_PATH ?? "";

const config: NextConfig = {
  output: "export",
  basePath: base,
  trailingSlash: true,
  env: { NEXT_PUBLIC_BASE_PATH: base },
  images: { unoptimized: true },
};

export default config;
