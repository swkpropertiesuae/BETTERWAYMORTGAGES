'use client';

import { useEffect, useRef, useState } from 'react';
import { Phone, Send } from 'lucide-react';
import { useLocaleCurrency } from '@/components/LocaleCurrencyContext';
import type { useLiveChat } from '@/components/useLiveChat';
import { SITE } from '@/data/site';

const FIELD = 'rounded-[10px] border border-[#d9d3c7] bg-white px-3 text-[13px] text-[#070e1a] outline-none focus:border-[#0e6954]';

/** The conversation in the website's chat: the visitor writes, the team answers from Betterway OS. */
export default function OsLiveChat({ chat }: { chat: ReturnType<typeof useLiveChat> }) {
  const { locale, ext } = useLocaleCurrency();
  const c = ext.liveChat;
  const [input, setInput] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [numberSent, setNumberSent] = useState(false);
  const list = useRef<HTMLDivElement>(null);
  const { messages } = chat;

  useEffect(() => {
    if (list.current) list.current.scrollTop = list.current.scrollHeight;
  }, [messages]);

  const time = (at: string) => new Date(at).toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' });
  const sending = messages.some((m) => m.state === 'sending');
  const waiting = messages.some((m) => m.state === 'sent') && messages[messages.length - 1]?.from === 'visitor';

  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      <div ref={list} role="log" aria-live="polite" aria-label={c.send} className="flex-1 space-y-3 overflow-y-auto bg-white p-4 text-[14px]">
        <p className="max-w-[88%] rounded-[14px] rounded-ss-sm bg-[#f3f1eb] px-3.5 py-2.5 leading-relaxed text-[#0b1320]">{c.greeting}</p>

        {messages.length === 0 && (
          <div className="flex flex-wrap gap-2 pt-1">
            {c.quickPrompts.map((q) => (
              <button key={q} type="button" onClick={() => void chat.send(q, { name, phone })} className="min-h-9 cursor-pointer rounded-full border border-[#d9d3c7] bg-white px-3.5 text-[12.5px] font-medium text-[#070e1a] transition hover:border-[#0e6954] hover:text-[#0e6954]">
                {q}
              </button>
            ))}
          </div>
        )}

        {messages.map((m) => (
          <div key={m.id} className={`flex flex-col ${m.from === 'visitor' ? 'items-end' : 'items-start'}`}>
            <p dir="auto" className={`max-w-[88%] whitespace-pre-line break-words rounded-[14px] px-3.5 py-2.5 leading-relaxed ${m.from === 'visitor' ? 'rounded-se-sm bg-[#070e1a] text-white' : 'rounded-ss-sm bg-[#edf7f4] text-[#0b1320]'}`}>
              {m.text}
            </p>
            <span className={`mt-1 px-1 text-[11px] ${m.state === 'failed' ? 'text-[#a3231f]' : 'text-[#5b6472]'}`}>
              {m.from === 'team' && m.author ? `${m.author} · ` : ''}
              {m.state === 'failed' ? c.failed : time(m.at)}
              {m.state === 'sent' ? ` · ${c.sent}` : ''}
              {m.state === 'failed' && (
                <button type="button" onClick={() => void chat.send(m.text, { name, phone }, m.id)} className="ms-2 cursor-pointer font-semibold underline">
                  {c.retry}
                </button>
              )}
            </span>
          </div>
        ))}
        {messages.some((m) => m.state === 'failed') && (
          <a href={SITE.phoneHref} className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#0e6954] underline">
            <Phone size={13} aria-hidden="true" /> <bdi>{SITE.phone}</bdi>
          </a>
        )}
        {waiting && <p className="text-[12.5px] leading-relaxed text-[#4a5568]">{c.replyDefault}</p>}
      </div>

      {messages.length > 0 && !numberSent && !chat.reference && (
        <form
          className="border-t border-[#e4dfd5] bg-[#f3f1eb] px-4 py-3"
          onSubmit={async (e) => {
            e.preventDefault();
            if (await chat.send(`${c.callMe} ${name.trim()} ${phone.trim()}`.replace(/\s+/g, ' '), { name, phone })) setNumberSent(true);
          }}
        >
          <div className="grid grid-cols-2 gap-2">
            <input type="text" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} placeholder={c.namePlaceholder} aria-label={c.namePlaceholder} className={`${FIELD} h-10 min-w-0`} />
            <input type="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder={c.phonePlaceholder} aria-label={c.phonePlaceholder} className={`${FIELD} h-10 min-w-0`} />
          </div>
          <button type="submit" disabled={phone.replace(/\D/g, '').length < 7 || sending} className="mt-2 h-10 w-full cursor-pointer rounded-[10px] bg-[#0e6954] px-3 text-[13px] font-semibold text-white transition hover:bg-[#0a4a3e] disabled:cursor-not-allowed disabled:opacity-45">
            {c.connectDesk}
          </button>
        </form>
      )}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!input.trim()) return;
          void chat.send(input, { name, phone });
          setInput('');
        }}
        className="flex items-center gap-2 border-t border-[#e4dfd5] bg-white p-3"
      >
        <input type="text" value={input} maxLength={2000} onChange={(e) => setInput(e.target.value)} placeholder={c.placeholder} aria-label={c.placeholder} className={`${FIELD} h-11 min-w-0 flex-1`} />
        <button type="submit" disabled={!input.trim()} aria-label={c.send} className="grid h-11 w-11 shrink-0 cursor-pointer place-items-center rounded-[10px] bg-[#070e1a] text-white transition hover:bg-[#101c31] disabled:opacity-40">
          <Send size={16} className="rtl:-scale-x-100" />
        </button>
      </form>
    </div>
  );
}
