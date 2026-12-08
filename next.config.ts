import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Lets the browser keep the resume for an hour, so opening the resume popup
  // again doesn't ask the server each time. After you upload a new resume,
  // someone who already opened the old one may see it for up to an hour.
  async headers() {
    return [{ source: "/Rahul-Alam-Resume.pdf", headers: [{ key: "Cache-Control", value: "public, max-age=3600" }] }];
  },
};

export default nextConfig;
