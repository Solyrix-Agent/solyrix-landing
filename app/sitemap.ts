import { MetadataRoute } from 'next';

const baseUrl = 'https://solyrix.in';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    '',
    '/about',
    '/contact',
    '/pricing',
    '/privacy',
    '/terms',
    '/calendar',
  ];

  return pages.map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date().toISOString(),
  }));
}
