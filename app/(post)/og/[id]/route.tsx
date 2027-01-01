import { getPosts } from '@/app/get-posts';
import { ogImage } from '@/app/og-image';

export function generateStaticParams() {
  return getPosts().map((post) => ({ id: post.id }));
}

export async function GET(_req: Request, props) {
  const { id } = await props.params;
  const post = getPosts().find((p) => p.id === id);
  if (!post) {
    return new Response('Not found', { status: 404 });
  }

  return ogImage(post.title, post.dateFormatted);
}
