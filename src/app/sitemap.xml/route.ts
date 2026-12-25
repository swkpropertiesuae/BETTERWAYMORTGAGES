import { SITEMAPS, text } from '@/lib/feeds';
import { lastmod } from '@/lib/lastmod';
import { SITE } from '@/data/site';

export const dynamic = 'force-static';

const newest = (paths: string[]) => paths.map(lastmod).sort()[paths.length - 1];

export const GET = () =>
  text(
    `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${Object.entries(SITEMAPS)
      .map(([name, paths]) => `  <sitemap><loc>${SITE.url}/sitemap-${name}.xml</loc><lastmod>${newest(paths)}</lastmod></sitemap>`)
      .join('\n')}\n</sitemapindex>\n`,
    'application/xml',
  );
