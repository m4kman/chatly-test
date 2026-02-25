import type { NextConfig } from 'next';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { clientEnv } from '@repo/env/client';
import createJiti from 'jiti';

const jiti = createJiti(fileURLToPath(import.meta.url));

// Import env here to validate during build. Using jiti we can import .ts files :)
jiti('../../packages/env/src/client.ts');
jiti('../../packages/env/src/server.ts');

const monorepoRoot = path.resolve(import.meta.dirname, '../../');

const TEAM_SETTINGS_URL = process.env.NEXT_PUBLIC_TEAM_SETTINGS_URL;

const nextConfig: NextConfig = {
  productionBrowserSourceMaps: !clientEnv.NEXT_PUBLIC_IS_PRODUCTION_DEPLOYMENT,
  output: 'standalone',
  images: {
    unoptimized: true,
  },
  reactCompiler: true,
  outputFileTracingRoot: monorepoRoot,
  turbopack: {
    root: monorepoRoot,
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: "frame-ancestors 'none';",
          },
        ],
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: '/settings',
        destination: `${TEAM_SETTINGS_URL}/settings`,
      },
      {
        source: '/settings/:path*',
        destination: `${TEAM_SETTINGS_URL}/settings/:path*`,
      },
      {
        source: '/team-settings-static/_next/:path+',
        destination: `${TEAM_SETTINGS_URL}/team-settings-static/_next/:path+`,
      },
    ];
  },
};

export default nextConfig;
