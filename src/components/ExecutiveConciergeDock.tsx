'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import { useReducedMotion } from '@/lib/use-reduced-motion';
import { BookOpen, Headphones, Sparkles, X } from 'lucide-react';
import OsLiveChat from '@/components/OsLiveChat';
import CoPilot from '@/components/CoPilot';
import { useLiveChat } from '@/components/useLiveChat';
import { useLocaleCurrency } from '@/components/LocaleCurrencyContext';
import { SPRING_INSTITUTIONAL } from '@/components/ui/MotionPrimitives';
import { waLink } from '@/data/site';
import { trackEvent } from '@/lib/analytics';

/**
 * Unified Swiss / DIFC Executive Concierge Dock.
 * - z-40 when closed (never overlaps mobile header drawer z-[52]), z-[55] when open.
 * - Deterministic active tab styling works cleanly in both LTR and Arabic RTL.
 * - Keeps Live Desk and CBUAE Guide mounted via CSS visibility so thread history persists across tab switches.
 */
export default function ExecutiveConciergeDock({
  showHotOffersTrigger = true,
}: {
  showHotOffersTrigger?: boolean;
}) {
  const { locale, swiss } = useLocaleCurrency();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<'live' | 'guide'>('live');
  const chat = useLiveChat({ open: open && tab === 'live', locale, page: usePathname() || '/' });
  // Phones: tuck the launcher away while reading downwards, bring it back on any upward scroll.
  const [tucked, setTucked] = useState(false);
  useEffect(() => {
    let last = window.scrollY;
    const on = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 6) return;
      setTucked(y > last && y > 240);
      last = y;
    };
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const openOffers = () => {
    setOpen(false);
    trackEvent('hot_offers_trigger_click', { variant: 'concierge_dock' });
    window.dispatchEvent(new CustomEvent('bw:open-hot-offers'));
  };

  return (
    <div
      className={`bw-dock fixed bottom-4 end-4 transition-transform duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] sm:bottom-5 sm:end-5 ${
        open ? 'z-[55]' : 'z-40'
      } ${tucked && !open && !chat.unread ? 'max-sm:translate-y-[calc(100%+2rem)]' : ''}`}
    >
      <AnimatePresence>
        {open && (
          <motion.aside
            key="bw-concierge-drawer"
            initial={reduce ? false : { opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.97 }}
            transition={reduce ? { duration: 0 } : SPRING_INSTITUTIONAL}
            role="dialog"
            aria-label={swiss.concierge.launcher}
            className="mb-3 flex h-[min(560px,80dvh)] w-[min(410px,calc(100vw-24px))] flex-col overflow-hidden rounded-[20px] border border-[#e4dfd5] bg-white shadow-[0_32px_90px_-24px_rgba(7,14,26,0.45)]"
          >
            {/* Midnight Navy Executive Header */}
            <div className="bg-[#070e1a] px-4 pb-3 pt-4 text-white">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="relative grid h-9 w-9 shrink-0 place-items-center rounded-[10px] border border-[#d7b158]/35 bg-[#0c1524]">
                    <img loading="lazy" decoding="async" src="/brand/icon.svg" alt="" width={20} height={20} className="h-5 w-5 object-contain" />
                    <span className="absolute -bottom-0.5 -end-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#070e1a] bg-[#34dfac]" />
                  </span>
                  <div>
                    <p className="font-display text-sm font-semibold leading-tight text-white">
                      {swiss.concierge.launcher}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#fcf1b7]">{swiss.concierge.deskSubtitle}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close Advisory Desk"
                  className="grid h-8 w-8 place-items-center rounded-[9px] bg-white/10 text-white/80 transition hover:bg-white/20 hover:text-white cursor-pointer"
                >
                  <X size={15} />
                </button>
              </div>

              {/* 2-Tab Institutional Switcher (RTL-safe deterministic active state) */}
              <div
                role="tablist"
                aria-label="Advisory concierge modes"
                className="mt-3 grid grid-cols-2 gap-1 rounded-[11px] border border-white/12 bg-[#0c1524] p-1"
              >
                {(
                  [
                    ['live', swiss.concierge.tabLive, Headphones],
                    ['guide', swiss.concierge.tabGuide, BookOpen],
                  ] as const
                ).map(([key, label, Icon]) => {
                  const active = tab === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setTab(key)}
                      className={`inline-flex items-center justify-center gap-1.5 rounded-[8px] px-2.5 py-1.5 text-xs font-semibold transition-colors duration-150 cursor-pointer ${
                        active
                          ? 'bg-white text-[#070e1a] shadow-sm'
                          : 'text-white/75 hover:bg-white/[0.06] hover:text-white'
                      }`}
                    >
                      <Icon size={13} />
                      <span>{label}</span>
                      {key === 'live' && chat.unread > 0 && <span className="rounded-full bg-[#d7b158] px-1.5 text-[11px] font-bold text-[#070e1a]">{chat.unread}</span>}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Both tab panels stay mounted while drawer is open so CoPilot Q&A thread persists across tab switches */}
            <div className={tab === 'live' ? 'flex min-h-0 flex-1 flex-col overflow-hidden' : 'hidden'}>
              <OsLiveChat chat={chat} />
            </div>
            <div className={tab === 'guide' ? 'flex min-h-0 flex-1 flex-col overflow-hidden' : 'hidden'}>
              <CoPilot embedded onNavigate={() => setOpen(false)} />
            </div>

            {/* Locale-Aware Footer Strip */}
            <div className="flex items-center justify-between gap-2 border-t border-[#e4dfd5] bg-[#f3f1eb] px-4 py-2 text-[11px] font-semibold">
              {showHotOffersTrigger ? (
                <button
                  type="button"
                  onClick={openOffers}
                  className="inline-flex items-center gap-1.5 text-[#070e1a] transition hover:text-[#0e6954] cursor-pointer"
                >
                  <Sparkles size={12} className="text-[#8a6518]" />
                  <span>{swiss.concierge.priorityOffersBtn}</span>
                </button>
              ) : (
                <Link
                  href="/ar#rates"
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center gap-1.5 text-[#070e1a] transition hover:text-[#0e6954]"
                >
                  <Sparkles size={12} className="text-[#8a6518]" />
                  <span>{swiss.concierge.ratesDirectoryLink}</span>
                </Link>
              )}
              <a
                href={waLink(
                  locale === 'ar'
                    ? 'مرحباً بيترواي، أرغب في التواصل مع مكتب الاستشارات.'
                    : 'Hi Betterway Mortgages, continuing from the Advisory Desk.',
                )}
                rel="noopener"
                className="text-[#0e6954] hover:underline"
              >
                WhatsApp ↗
              </a>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Single Calm Executive Launcher Pill */}
      <button
        type="button"
        onClick={() => {
          const next = !open;
          setOpen(next);
          if (next) trackEvent('os_live_chat_open', { locale, source: 'concierge_dock' });
        }}
        aria-expanded={open}
        aria-label={swiss.concierge.launcher}
        className="relative inline-flex h-12 w-12 items-center justify-center gap-2.5 rounded-full border border-[#d7b158]/50 bg-[#070e1a] text-xs font-semibold sm:w-auto sm:justify-start text-white shadow-[0_18px_40px_-14px_rgba(7,14,26,0.55)] transition duration-200 hover:-translate-y-0.5 hover:border-[#d7b158] sm:h-12 sm:px-5 sm:text-[13px] cursor-pointer"
      >
        {chat.unread > 0 ? (
          <span role="status" className="grid h-5 min-w-5 place-items-center rounded-full bg-[#d7b158] px-1.5 text-[11px] font-bold text-[#070e1a] max-sm:absolute max-sm:-end-1 max-sm:-top-1">
            {chat.unread}
          </span>
        ) : (
          <span className="bw-live-dot max-sm:absolute max-sm:end-0.5 max-sm:top-0.5" aria-hidden="true" />
        )}
        <img loading="lazy" decoding="async" src="/brand/icon.svg" alt="" width={20} height={20} className="h-5 w-5 object-contain" />
        <span className="hidden sm:inline">{swiss.concierge.launcher}</span>
      </button>
    </div>
  );
}
