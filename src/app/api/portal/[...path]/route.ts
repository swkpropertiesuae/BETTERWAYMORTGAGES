import { isAllowedOrigin, tooLarge } from '@/lib/api-guard';
import { relayToOs } from '@/lib/os-relay';

export const dynamic = 'force-dynamic';

// Client portal on betterwaymortgages.com, served by Betterway OS (/api/v1/portal/*). Only these paths are relayed.
const GET_PATHS = new Set(['me']);
const POST_JSON_PATHS = new Set(['auth', 'notes']);
const POST_FILE_PATHS = new Set(['documents/file']);
const MAX_FILE_REQUEST = 10 * 1024 * 1024 + 64 * 1024;

async function target(ctx: { params: Promise<{ path: string[] }> }) {
  const { path } = await ctx.params;
  return path.join('/');
}

export async function GET(req: Request, ctx: { params: Promise<{ path: string[] }> }) {
  const p = await target(ctx);
  if (!GET_PATHS.has(p)) return Response.json({ error: 'Not found.' }, { status: 404 });
  return relayToOs(req, `/api/v1/portal/${p}`, { method: 'GET' });
}

export async function POST(req: Request, ctx: { params: Promise<{ path: string[] }> }) {
  if (!isAllowedOrigin(req)) return Response.json({ error: 'Forbidden.' }, { status: 403 });
  const p = await target(ctx);
  if (POST_JSON_PATHS.has(p)) {
    if (tooLarge(req, 16_384)) return Response.json({ error: 'Request too large.' }, { status: 413 });
    const body = await req.text();
    if (body.length > 16_384) return Response.json({ error: 'Request too large.' }, { status: 413 });
    return relayToOs(req, `/api/v1/portal/${p}`, { method: 'POST', body });
  }
  if (POST_FILE_PATHS.has(p)) {
    if (tooLarge(req, MAX_FILE_REQUEST)) return Response.json({ error: 'Files must be 10 MB or smaller.' }, { status: 413 });
    let form: FormData;
    try {
      form = await req.formData();
    } catch {
      return Response.json({ error: 'Upload could not be read.' }, { status: 400 });
    }
    return relayToOs(req, `/api/v1/portal/${p}`, { method: 'POST', body: form, timeoutMs: 60000 });
  }
  return Response.json({ error: 'Not found.' }, { status: 404 });
}
