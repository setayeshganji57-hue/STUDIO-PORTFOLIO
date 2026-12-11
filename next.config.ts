import type { NextConfig } from "next";

const config: NextConfig = {
  poweredByHeader: false,
  // Photos are pre-processed by scripts/process-photos.mjs, not at request time.
  images: { unoptimized: true },
  async headers() {
    return [
      {
        // File names contain a content hash, so they can be cached forever.
        source: "/_img/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default config;
