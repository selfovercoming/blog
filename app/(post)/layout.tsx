import { Header } from './header';
import { getPosts } from '../get-posts';
import Comments from './components/comments';

export default function Layout({ children }) {
  return (
    <>
      <article className="leading-[1.7] text-gray-800 dark:text-gray-300 mb-20">
        <Header posts={getPosts()} />

        {children}
      </article>
      <Comments />
    </>
  );
}
