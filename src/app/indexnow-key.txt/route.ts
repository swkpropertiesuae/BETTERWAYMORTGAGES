// IndexNow ownership key (Bing, Yandex, Seznam, Naver). Submit with keyLocation=<site>/indexnow-key.txt.
// Set INDEXNOW_KEY (8–128 hex chars) in the deployment environment; see scripts/indexnow-submit.mjs.
export const dynamic = 'force-static';

export const GET = () => {
  const key = process.env.INDEXNOW_KEY || '';
  if (!/^[a-zA-Z0-9-]{8,128}$/.test(key)) return new Response('Not configured', { status: 404 });
  return new Response(key, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
