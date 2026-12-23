'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { trackEvent } from '@/lib/analytics';

export type ChatMessage = {
  id: string;
  from: 'visitor' | 'team';
  author?: string;
  text: string;
  at: string;
  state?: 'sending' | 'sent' | 'failed';
};
type Chat = { sessionId: string; messages: ChatMessage[]; after: number; reference: string };
type Reply = { ok?: boolean; messageId?: number; referenceCode?: string | null; messages?: { id: number; from: string; author: string; body: string; at: string }[] };

const KEY = 'bw_live_chat_v2';
const DAY = 24 * 60 * 60 * 1000;
const EMPTY: Chat = { sessionId: '', messages: [], after: 0, reference: '' };

async function post(path: string, body: unknown): Promise<Reply> {
  const res = await fetch(`/api/os/live-chat${path}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  if (!res.ok) throw new Error(String(res.status));
  return (await res.json()) as Reply;
}

/**
 * One conversation between a visitor and the team in Betterway OS. New answers are fetched every 4 seconds while the
 * chat is open, and every 30 seconds while it is closed, so an answer also shows on the closed button.
 */
export function useLiveChat({ open, locale, page }: { open: boolean; locale: string; page: string }) {
  const [chat, setChat] = useState<Chat>(EMPTY);
  const [unread, setUnread] = useState(0);
  const live = useRef(chat);
  live.current = chat;
  const isOpen = useRef(open);
  isOpen.current = open;

  useEffect(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem(KEY) || 'null') as Chat | null;
      if (saved?.sessionId && Array.isArray(saved.messages)) setChat({ ...EMPTY, ...saved });
    } catch {
      /* storage blocked: the chat works for this visit only */
    }
  }, []);
  useEffect(() => {
    if (!chat.sessionId) return;
    try {
      window.localStorage.setItem(KEY, JSON.stringify({ ...chat, messages: chat.messages.slice(-60) }));
    } catch {
      /* storage blocked */
    }
  }, [chat]);
  useEffect(() => {
    if (open) setUnread(0);
  }, [open]);

  const check = useCallback(async () => {
    const { sessionId, after } = live.current;
    if (!sessionId || document.hidden) return;
    try {
      const got = (await post('/poll', { sessionId, after })).messages ?? [];
      if (!got.length) return;
      const known = new Set(live.current.messages.map((m) => m.id));
      const fresh = got.filter((m) => m.from === 'team' && !known.has(`t${m.id}`));
      setChat((c) => ({
        ...c,
        after: Math.max(c.after, ...got.map((m) => m.id)),
        messages: [...c.messages, ...fresh.filter((m) => !c.messages.some((x) => x.id === `t${m.id}`)).map((m): ChatMessage => ({ id: `t${m.id}`, from: 'team', author: m.author, text: m.body, at: m.at }))],
      }));
      if (fresh.length && !isOpen.current) setUnread((n) => n + fresh.length);
    } catch {
      /* no connection: the next round tries again */
    }
  }, []);

  const last = chat.messages[chat.messages.length - 1]?.at;
  const active = Boolean(chat.sessionId && last && (open || Date.now() - new Date(last).getTime() < DAY));
  useEffect(() => {
    if (!active) return;
    void check();
    const timer = window.setInterval(() => void check(), open ? 4000 : 30000);
    const onShow = () => void check();
    document.addEventListener('visibilitychange', onShow);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', onShow);
    };
  }, [active, open, check]);

  const send = useCallback(
    async (text: string, contact: { name: string; phone: string }, again?: string) => {
      const message = text.trim();
      if (!message) return false;
      const sessionId = live.current.sessionId || crypto.randomUUID();
      const id = again ?? `v${Date.now()}`;
      const mine: ChatMessage = { id, from: 'visitor', text: message, at: new Date().toISOString(), state: 'sending' };
      setChat((c) => ({ ...c, sessionId, messages: [...c.messages.filter((m) => m.id !== id), mine] }));
      const done = (state: 'sent' | 'failed', reference = '') =>
        setChat((c) => ({ ...c, reference: reference || c.reference, messages: c.messages.map((m) => (m.id === id ? { ...m, state } : m)) }));
      try {
        const r = await post('', { sessionId, message, name: contact.name.trim(), phone: contact.phone.trim(), page, locale });
        done('sent', r.referenceCode ?? '');
        trackEvent('os_live_chat_message', { locale, page, synced: true });
        return true;
      } catch {
        done('failed');
        trackEvent('os_live_chat_message', { locale, page, synced: false });
        return false;
      }
    },
    [locale, page],
  );

  return { ...chat, unread, send };
}
