import type { NextConfig } from "next";
import { realpathSync } from "node:fs";

// Windows paths are case-insensitive but webpack module ids are not. Starting
// `next dev` from e.g. `...\frontend` instead of `...\Frontend` makes webpack load
// Next's client runtime twice, which breaks router contexts
// ("invariant expected layout router to be mounted").
{
  const cwd = process.cwd();
  const actual = realpathSync.native(cwd);
  const stripDrive = (p: string) => p.replace(/^[a-zA-Z]:/, "");
  if (stripDrive(cwd) !== stripDrive(actual)) {
    throw new Error(
      `Next.js was started from "${cwd}", but the folder is actually "${actual}". ` +
        `Path casing must match on Windows. Run: cd "${actual}"; npm run dev`
    );
  }
}

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // "Design, EPC & PMC" was split into two pages; keep old links and rankings.
      { source: "/services/design-epc-pmc", destination: "/services/design-pmc", permanent: true },
    ];
  },
  webpack: (config, { dev }) => {
    if (dev) {
      // Polling avoids exhausting inotify watches on large local trees.
      config.watchOptions = {
        ...(config.watchOptions ?? {}),
        poll: 1000,
        aggregateTimeout: 300,
        ignored: /node_modules|\.next|\.git/,
      };
    }

    return config;
  },
};

export default nextConfig;
