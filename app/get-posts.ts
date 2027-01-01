import postsData from './posts.json';

export type Post = {
  id: string;
  title: string;
  titleEn: string;
  date: string;
  dateFormatted: string;
  dateFormattedEn: string;
  year: number;
  href: string;
};

const formatter = new Intl.DateTimeFormat('ko-KR', { dateStyle: 'long' });
const formatterEn = new Intl.DateTimeFormat('en-US', { dateStyle: 'long' });

// newest first
export const getPosts = (): Post[] =>
  postsData.posts
    .map((post) => {
      const date = new Date(post.date);
      return {
        ...post,
        dateFormatted: formatter.format(date),
        dateFormattedEn: formatterEn.format(date),
        year: date.getFullYear(),
        href: `/${date.getFullYear()}/${post.id}`,
      };
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
