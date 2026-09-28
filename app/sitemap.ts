import type { MetadataRoute } from 'next';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl) return [];

  const normalizedUrl = new URL(siteUrl).origin;
  return [
    {
      url: normalizedUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
  ];
}
