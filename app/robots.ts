import type { MetadataRoute } from 'next';

const siteUrl = 'https://ebe-distribuidora-marituba.eurenatosouza5.chatgpt.site';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
