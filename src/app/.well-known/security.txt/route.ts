import { SITE } from '@/data/site';
import { text } from '@/lib/feeds';

export const dynamic = 'force-static';

/** RFC 9116 security contact. Expires is one year from the build, so every deploy renews it. */
export const GET = () => {
  const expires = new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString();
  return text(`Contact: mailto:${SITE.email}
Expires: ${expires}
Preferred-Languages: en, ar
Canonical: ${SITE.url}/.well-known/security.txt
Policy: ${SITE.url}/data-security
`);
};
