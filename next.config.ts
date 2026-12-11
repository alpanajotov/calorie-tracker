import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // CLAUDE.md is written by hand; stop `next dev` from generating agent files.
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
  turbopack: {
    root: import.meta.dirname,
  },
};

export default nextConfig;
