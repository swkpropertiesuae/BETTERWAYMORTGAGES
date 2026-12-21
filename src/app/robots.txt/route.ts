import { text } from '@/lib/feeds';
import { SITE } from '@/data/site';

export const dynamic = 'force-static';

const bots = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'PerplexityBot',
  'Perplexity-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'Google-Extended',
  'Applebot-Extended',
  'Meta-ExternalAgent',
  'Meta-ExternalFetcher',
  'Applebot',
  'Amazonbot',
  'DuckAssistBot',
  'MistralAI-User',
  'YouBot',
  'cohere-ai',
  'CCBot',
  'GoogleOther',
  'Bingbot',
  'Googlebot',
];

export const GET = () =>
  text(`User-agent: WhatsApp
Allow: /

User-agent: facebookexternalhit
Allow: /

${bots
    .map(
      (b) =>
        `User-agent: ${b}\nAllow: /\nDisallow: /portal/\nDisallow: /partners/dashboard\nDisallow: /partners/payouts\nDisallow: /api/os/\nDisallow: /api/cms/\nDisallow: /api/portal/\nDisallow: /api/partner/\nDisallow: /api/apply\n`,
    )
    .join('\n')}
User-agent: *
Allow: /
Disallow: /portal/
Disallow: /partners/dashboard
Disallow: /partners/payouts
Disallow: /api/os/
Disallow: /api/cms/
Disallow: /api/portal/
Disallow: /api/partner/
Disallow: /api/apply

Sitemap: ${SITE.url}/sitemap.xml
# LLMs index: ${SITE.url}/llms.txt
# LLMs full reference: ${SITE.url}/llms-full.txt
# AI Knowledge Graph JSON: ${SITE.url}/api/aeo-knowledge.json
# Well-Known AI Context: ${SITE.url}/.well-known/ai-context.json
`);
