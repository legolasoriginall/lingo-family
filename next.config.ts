import type { NextConfig } from "next";

// Static export for GitHub Pages: build with
//   LINGO_PAGES_EXPORT=1 NEXT_PUBLIC_BASE_PATH=/lingo-family npm run build
// (see scripts/export-pages.sh). The normal sandbox/Vercel build is
// unaffected (served from site root, server-rendered API intact).
const isPagesExport = process.env.LINGO_PAGES_EXPORT === "1";
const basePath = isPagesExport ? "/lingo-family" : "";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["127.0.0.1", "localhost"],
  ...(isPagesExport
    ? {
        output: "export",
        basePath,
        trailingSlash: true,
        images: { unoptimized: true },
        typescript: { ignoreBuildErrors: true },
        eslint: { ignoreDuringBuilds: true },
      }
    : {}),
};

export default nextConfig;
