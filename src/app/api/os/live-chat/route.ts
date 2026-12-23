import { relayChat } from '@/lib/live-chat-relay';

const clean = (val: unknown, max: number) =>
  typeof val === 'string' ? val.replace(/[\u0000-\u0009\u000b-\u001f\u007f<>]/g, '').trim().slice(0, max) : '';

/** A visitor's message: it appears at once under Enquiries in Betterway OS, where the team answers. */
export async function POST(req: Request) {
  return relayChat(req, 'messages', (b) => {
    const message = clean(b.message, 2000);
    if (!message) return null;
    return {
      sessionId: b.sessionId,
      message,
      contactName: clean(b.name, 100) || undefined,
      contactPhone: clean(b.phone, 32) || undefined,
      page: clean(b.page, 120) || '/',
      locale: clean(b.locale, 8) || 'en',
    };
  });
}
