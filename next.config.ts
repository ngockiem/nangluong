import type { NextConfig } from "next";

const isGithubPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  output: isGithubPages ? "export" : "standalone",
  ...(isGithubPages ? { trailingSlash: true } : {}),
  images: isGithubPages
    ? {
        loader: "custom",
        loaderFile: "./lib/gh-pages-image-loader.ts",
      }
    : {
        remotePatterns: [
          {
            protocol: "https",
            hostname: "picsum.photos",
          },
        ],
      },
};

export default nextConfig;
