import type { MetadataRoute } from 'next';
import { clientEnv } from '@repo/env/client';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/auth', '/?model=', '/?utm_', '/&utm_', '/gclid='],
    },
    sitemap: new URL('/sitemap.xml', clientEnv.NEXT_PUBLIC_APP_URL).href,
  };
}
