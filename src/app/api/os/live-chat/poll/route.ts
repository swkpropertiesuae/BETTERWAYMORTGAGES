import { relayChat } from '@/lib/live-chat-relay';

/** New answers of the team. The chat asks every few seconds while it is open. */
export async function POST(req: Request) {
  return relayChat(req, 'poll', (b) => ({ sessionId: b.sessionId, after: Math.max(0, Math.trunc(Number(b.after)) || 0) }));
}
