import { isAllowedOrigin, tooLarge } from '@/lib/api-guard';
import { relayToOs } from '@/lib/os-relay';

export const dynamic = 'force-dynamic';

/** Online mortgage application: signed and forwarded to Betterway OS, which opens the case and signs the client in. */
export async function POST(req: Request) {
  if (!isAllowedOrigin(req)) return Response.json({ error: 'Forbidden.' }, { status: 403 });
  if (tooLarge(req, 32_768)) return Response.json({ error: 'Application too large.' }, { status: 413 });
  const body = await req.text();
  if (body.length > 32_768) return Response.json({ error: 'Application too large.' }, { status: 413 });
  try {
    const parsed = JSON.parse(body) as Record<string, unknown>;
    // Silent honeypot for bots.
    if (typeof parsed.website === 'string' && parsed.website.trim()) return Response.json({ ok: true }, { status: 202 });
  } catch {
    return Response.json({ error: 'Invalid application.' }, { status: 400 });
  }
  return relayToOs(req, '/api/v1/intake/applications', { method: 'POST', body, signBody: true, timeoutMs: 25000 });
}
