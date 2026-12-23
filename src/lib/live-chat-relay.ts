// Server-only: passes a chat request to Betterway OS, signed, and returns the answer.
import { clientIp, createRateLimiter, isAllowedOrigin, tooLarge } from '@/lib/api-guard';
import { osBaseUrl, relayHeaders } from '@/lib/os-relay';

const MAX_BYTES = 8_192;
const limits = { messages: createRateLimiter(20, 60_000), poll: createRateLimiter(60, 60_000) };
const NO_STORE = { 'Cache-Control': 'no-store' };
const fail = (status: number, error: string) => Response.json({ ok: false, error }, { status, headers: NO_STORE });

/** The chat's key. Whoever knows it can read the chat, so it is long and random and never appears in an address. */
export const CHAT_SESSION = /^[A-Za-z0-9_-]{20,80}$/;

export async function relayChat(
  req: Request,
  path: 'messages' | 'poll',
  build: (body: Record<string, unknown>) => Record<string, unknown> | null,
): Promise<Response> {
  if (!isAllowedOrigin(req)) return fail(403, 'Forbidden.');
  if (tooLarge(req, MAX_BYTES)) return fail(413, 'Message too long.');
  if (!limits[path](clientIp(req))) return fail(429, 'Too many messages. Please wait a minute.');
  let payload: Record<string, unknown> | null = null;
  try {
    const raw = await req.text();
    if (raw.length > MAX_BYTES) return fail(413, 'Message too long.');
    const body = JSON.parse(raw) as Record<string, unknown>;
    if (typeof body?.sessionId === 'string' && CHAT_SESSION.test(body.sessionId)) payload = build(body);
  } catch {
    /* not JSON: refused below */
  }
  if (!payload) return fail(400, 'Please write a message.');
  const body = JSON.stringify(payload);
  try {
    const res = await fetch(`${osBaseUrl()}/api/v1/live-chat/${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...relayHeaders(req, body) },
      body,
      cache: 'no-store',
      signal: AbortSignal.timeout(8000),
    });
    // The visitor is told the truth: "sent" only when the team has the message.
    if (!res.ok) return fail(res.status === 429 ? 429 : 502, 'Not sent.');
    return Response.json(await res.json(), { headers: NO_STORE });
  } catch {
    return fail(502, 'Not sent.');
  }
}
