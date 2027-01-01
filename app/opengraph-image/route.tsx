import { ogImage } from '../og-image';

export const dynamic = 'force-static';

export function GET() {
  return ogImage('selfovercoming', '정유민');
}
