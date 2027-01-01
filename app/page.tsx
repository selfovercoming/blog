import Link from 'next/link';
import { T } from './t';
import { getPosts } from './get-posts';

export default function Home() {
  const posts = getPosts();

  return (
    <ul className="text-sm">
      {posts.map((post, i) => (
        <li key={post.id}>
          <Link
            href={post.href}
            className="flex py-3 border-t border-gray-200 dark:border-[#313131] transition-[background-color] hover:bg-gray-100 dark:hover:bg-[#242424]"
          >
            <span className="w-14 shrink-0 text-gray-500">
              {post.year !== posts[i - 1]?.year && post.year}
            </span>
            <T ko={post.title} en={post.titleEn} />
          </Link>
        </li>
      ))}
    </ul>
  );
}
