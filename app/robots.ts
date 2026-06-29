import { siteConfig } from '@/src/lib/seo/site';
import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: [
        '/home-2',
        '/blog/',
        '/services/single',
        '/project/single',
      ],
    },
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
