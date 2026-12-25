import { SITEMAPS, urlset } from '@/lib/feeds';

export const dynamic = 'force-static';
export const GET = () => urlset(SITEMAPS.communities);
