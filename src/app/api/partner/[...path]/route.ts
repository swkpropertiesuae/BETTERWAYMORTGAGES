import { isAllowedOrigin, tooLarge } from '@/lib/api-guard';
import { relayToOs } from '@/lib/os-relay';

export const dynamic = 'force-dynamic';

// Partner (agent) portal on betterwaymortgages.com, served by Betterway OS (/api/v1/partner-portal/*).
// Registration is signed by this server so only the website can create partner applications.
const GET_PATHS = new Set(['me']);
const POST_PATHS = new Set(['register', 'auth', 'referrals']);

export async function GET(req: Request, ctx: { params: Promise<{ path: string[] }> }) {
  const p = (await ctx.params).path.join('/');
  if (!GET_PATHS.has(p)) return Response.json({ error: 'Not found.' }, { status: 404 });
  return relayToOs(req, `/api/v1/partner-portal/${p}`, { method: 'GET' });
}

export async function POST(req: Request, ctx: { params: Promise<{ path: string[] }> }) {
  if (!isAllowedOrigin(req)) return Response.json({ error: 'Forbidden.' }, { status: 403 });
  const p = (await ctx.params).path.join('/');
  if (!POST_PATHS.has(p)) return Response.json({ error: 'Not found.' }, { status: 404 });
  if (tooLarge(req, 8192)) return Response.json({ error: 'Request too large.' }, { status: 413 });
  const body = await req.text();
  if (body.length > 8192) return Response.json({ error: 'Request too large.' }, { status: 413 });
  return relayToOs(req, `/api/v1/partner-portal/${p}`, { method: 'POST', body, signBody: p === 'register' });
}
