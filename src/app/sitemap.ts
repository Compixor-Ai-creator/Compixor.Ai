import { execFileSync } from 'node:child_process';
import { MetadataRoute } from 'next';
import { BASE_URL } from '@/lib/seo-config';
import { tools } from '@/data/tools';
import { blogsData } from '@/lib/blogsData';

function getGitLastModified(filePath: string, fallback: Date): Date {
  try {
    const iso = execFileSync('git', ['log', '-1', '--format=%cI', '--', filePath], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
      timeout: 3000,
    }).trim();
    if (!iso) return fallback;
    const parsed = new Date(iso);
    return Number.isNaN(parsed.getTime()) ? fallback : parsed;
  } catch {
    return fallback;
  }
}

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
      lastModified: getGitLastModified(`src/app${tool.href}/page.tsx`, siteBuildDate),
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
