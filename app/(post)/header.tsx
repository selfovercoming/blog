'use client';

import { useLayoutEffect } from 'react';
import { useSelectedLayoutSegments } from 'next/navigation';
import { useLang } from '@/app/lang';
import { T } from '@/app/t';
import type { Post } from '@/app/get-posts';

export function Header({ posts }: { posts: Post[] }) {
  const segments = useSelectedLayoutSegments();
  const post = posts.find((post) => post.id === segments[segments.length - 1]);

  const lang = useLang();

  // The page's own <title> is Korean, and Next can write it again after
  // hydration, so keep the chosen title in place.
  // A layout effect, so it stops before the next page sets its title.
  useLayoutEffect(() => {
    if (!post) return;
    const title = lang === 'en' ? post.titleEn : post.title;
    const apply = () => {
      if (document.title !== title) document.title = title;
    };
    apply();
    const observer = new MutationObserver(apply);
    observer.observe(document.documentElement, {
      childList: true,
      subtree: true,
      characterData: true,
    });
    return () => observer.disconnect();
  }, [post, lang]);

  if (post == null) return null;

  return (
    <header className="mb-10">
      <h1 className="text-2xl font-bold mb-1 dark:text-gray-100">
        <T ko={post.title} en={post.titleEn} />
      </h1>
      <p className="text-sm text-gray-500">
        <T ko={post.dateFormatted} en={post.dateFormattedEn} />
      </p>
    </header>
  );
}
