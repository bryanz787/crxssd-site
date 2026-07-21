import type { MetadataRoute } from 'next'
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: 'https://crxssd.com', changeFrequency: 'monthly', priority: 1 }]
}
