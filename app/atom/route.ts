import { getPosts } from '@/app/get-posts';

const SITE = 'https://yumin.vercel.app';

const escapeXml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export async function GET() {
  const max = 100; // max returned posts
  // posts.json is oldest-first; feeds want newest-first with ISO dates
  const posts = (await getPosts())
    .map((post) => ({ ...post, time: new Date(post.date) }))
    .sort((a, b) => b.time.getTime() - a.time.getTime())
    .slice(0, max);

  return new Response(
    `<?xml version="1.0" encoding="utf-8"?>
  <feed xmlns="http://www.w3.org/2005/Atom">
    <title>Yumin Jung</title>
    <subtitle>Blog</subtitle>
    <link href="${SITE}/atom" rel="self"/>
    <link href="${SITE}/"/>
    <updated>${posts[0].time.toISOString()}</updated>
    <id>${SITE}/</id>
    <author>
      <name>Yumin Jung</name>
      <email>jungym887@gmail.com</email>
    </author>
    ${posts
      .map((post) => {
        const url = `${SITE}/${post.time.getFullYear()}/${post.id}`;
        return `
        <entry>
          <id>${url}</id>
          <title>${escapeXml(post.title)}</title>
          <link href="${url}"/>
          <updated>${post.time.toISOString()}</updated>
        </entry>`;
      })
      .join('')}
  </feed>`,
    {
      headers: {
        'Content-Type': 'application/atom+xml; charset=utf-8',
      },
    }
  );
}
