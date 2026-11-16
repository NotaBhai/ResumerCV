import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/builder', '/ats-checker', '/templates'],
    },
    sitemap: 'https://resumer.cv/sitemap.xml',
    host: 'https://resumer.cv',
  };
}