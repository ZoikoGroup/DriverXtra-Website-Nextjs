import type { NextConfig } from "next";

/**
 * Two deploy pipelines use this config:
 * - Jenkins (Jenkinsfile) needs a static export in out/. Jenkins sets JENKINS_URL on every build.
 * - GitHub Actions (.github/workflows/deploy.yml) runs `next start` on the VM, which doesn't work with a static export.
 * Set STATIC_EXPORT=true to force a static export anywhere else.
 */
const staticExport = Boolean(process.env.JENKINS_URL) || process.env.STATIC_EXPORT === "true";

const nextConfig: NextConfig = staticExport
  ? { output: "export", images: { unoptimized: true } }
  : {
      async redirects() {
        return [
          // Renamed page — keep the old address (live since PR #6) working.
          { source: "/parts/vin", destination: "/find-parts-by-vin", permanent: true },
        ];
      },
    };

export default nextConfig;
