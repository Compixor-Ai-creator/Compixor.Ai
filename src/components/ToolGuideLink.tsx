import Link from 'next/link';
import { BookOpen, ArrowRight } from 'lucide-react';
import { blogsData } from '@/lib/blogsData';

interface ToolGuideLinkProps {
  toolHref: string;
}

/**
 * Renders a compact internal link from a tool page to its matching blog guide,
 * resolved dynamically from `blogsData` by `toolPath`.
 */
export default function ToolGuideLink({ toolHref }: ToolGuideLinkProps) {
  const post = blogsData.find((item) => item.toolPath === toolHref);
  if (!post) return null;

  return (
    <div className="mt-8 pt-6 border-t border-zinc-200/70 dark:border-zinc-800/70">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 px-4 py-3.5 rounded-2xl bg-white/60 dark:bg-zinc-900/60 border border-zinc-200/70 dark:border-zinc-800/70 backdrop-blur-sm">
        <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 shrink-0">
          <BookOpen className="w-4 h-4 text-brand-600 dark:text-brand-400" />
          <span>Read the guide</span>
        </div>
        <Link
          href={`/blog/${post.slug}`}
          className="inline-flex items-center gap-2 text-sm font-medium text-brand-600 dark:text-brand-400 hover:text-brand-700 dark:hover:text-brand-300 hover:underline transition-colors"
        >
          <span>{post.title}</span>
          <ArrowRight className="w-4 h-4 shrink-0" />
        </Link>
      </div>
    </div>
  );
}
