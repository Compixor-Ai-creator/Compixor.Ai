import type { MetadataRoute } from 'next';
import { BASE_URL } from '@/lib/seo-config';
import { tools } from '@/data/tools';
import { blogsData } from '@/lib/blogsData';

const TOOL_LASTMOD: Record<string, string> = {
  'pdf-compressor': '2026-12-05T13:50:27.000Z',
  'pdf-organizer': '2026-12-05T08:00:46.000Z',
  'pdf-to-word': '2026-12-05T13:50:27.000Z',
  'add-watermark': '2026-12-05T08:00:46.000Z',
  'remove-watermark': '2026-12-05T13:50:27.000Z',
  'protect-pdf': '2026-12-05T08:00:46.000Z',
  'unlock-pdf': '2026-12-05T13:50:27.000Z',
  'word-compressor': '2026-12-05T13:50:27.000Z',
  'img-to-word': '2026-12-05T13:50:27.000Z',
  'passport-photo': '2026-12-05T13:50:27.000Z',
  'full-dp-maker': '2026-12-05T13:50:27.000Z',
  'qr-generator': '2026-12-05T08:00:46.000Z',
};

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = BASE_URL;
  const siteBuildDate = new Date('2026-11-08T00:00:00.000Z');

  return [
    {
      url: `${baseUrl}`,
      lastModified: siteBuildDate,
      changeFrequency: 'daily',
      priority: 1.0,
    },
    ...tools.map((tool) => ({
      url: `${baseUrl}${tool.href}`,
      lastModified: new Date(TOOL_LASTMOD[tool.id] ?? siteBuildDate.toISOString()),
      changeFrequency: 'daily' as const,
      priority: 0.9,
    })),
    {
      url: `${baseUrl}/about`,
      lastModified: new Date('2026-11-08T00:00:00.000Z'),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: siteBuildDate,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: new Date('2026-11-08T00:00:00.000Z'),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: new Date('2026-11-08T00:00:00.000Z'),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: siteBuildDate,
      changeFrequency: 'daily',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/ilovepdf-alternative`,
      lastModified: siteBuildDate,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/smallpdf-alternative`,
      lastModified: siteBuildDate,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    ...blogsData.map((blog) => ({
      url: `${baseUrl}/blog/${blog.slug}`,
      lastModified: blog.updatedAt
        ? new Date(blog.updatedAt)
        : blog.publishedAt
          ? new Date(blog.publishedAt)
          : siteBuildDate,
      changeFrequency: 'weekly' as const,
      priority: 0.85,
    })),
  ];
}
