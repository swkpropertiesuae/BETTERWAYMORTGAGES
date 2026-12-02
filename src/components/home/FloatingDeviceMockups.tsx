'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUp, BadgeCheck, Bell, Check, FileText, Lock, RotateCcw, ShieldCheck, Wifi, X } from 'lucide-react';
import { useLocaleCurrency } from '@/components/LocaleCurrencyContext';

/**
 * Laptop + phone product mockups for the home hero, telling one story on a loop:
 * documents upload in the client portal (laptop) and the bank review result for each one,
 * accepted or rejected, lands on the phone.
 *
 * Laptop screen adapted from two 21st.dev components, restyled to the brand:
 * - Gradient File Upload (adrielzimbril): drop zone with an orbiting glow border, file tile,
 *   "Uploading 64% · 1.2 MB of 1.9 MB" and a progress bar.
 * - File Upload Progress List (sean0205): one row per file with a thin progress bar and
 *   time left or completion status.
 * Screen content scales with container query units.
 */

type Doc = { name: string; short?: string; file: string; mb: number; ok: boolean; reason?: string };
const DOCS: Doc[] = [
  { name: 'Emirates ID', file: 'emirates-id.pdf', mb: 0.8, ok: true },
  { name: 'Passport & visa', file: 'passport-visa.pdf', mb: 1.4, ok: true },
  { name: 'Salary certificate', file: 'salary-certificate.pdf', mb: 0.3, ok: false, reason: 'Older than 30 days' },
  { name: 'Bank statements · 6 months', short: 'Bank statements', file: 'bank-statements-6m.pdf', mb: 2.6, ok: true },
  { name: 'MOU · Form F', file: 'form-f-mou.pdf', mb: 1.1, ok: true },
];
const NAV = ['Overview', 'Lenders', 'Documents', 'Valuation', 'Transfer'];

// Timeline (seconds): file i starts at i * GAP, uploads for DUR, its review lands REVIEW later.
const GAP = 1.1;
const DUR = 2.4;
const REVIEW = 0.9;
const HOLD = 4.5;
const CYCLE = (DOCS.length - 1) * GAP + DUR + REVIEW + HOLD;

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

/** Seconds into the loop; paused off-screen or in a hidden tab, parked at the end under reduced motion. */
function useLoopClock(reduce: boolean | null) {
  const ref = useRef<HTMLDivElement>(null);
  const [t, setT] = useState(reduce ? CYCLE - HOLD : 0);
  useEffect(() => {
    if (reduce) { setT(CYCLE - HOLD); return; }
    const el = ref.current;
    let visible = true;
    let last = performance.now();
    let acc = 0;
    const io = el ? new IntersectionObserver(([e]) => { visible = e.isIntersecting; }) : null;
    if (el && io) io.observe(el);
    const id = window.setInterval(() => {
      const now = performance.now();
      const dt = Math.min((now - last) / 1000, 0.25);
      last = now;
      if (!visible || document.hidden) return;
      acc = (acc + dt) % CYCLE;
      setT(acc);
    }, 100);
    return () => { window.clearInterval(id); io?.disconnect(); };
  }, [reduce]);
  return { ref, t };
}

const mb = (n: number) => `${n.toFixed(1)} MB`;

/** Laptop + phone product mockups for the home hero. Screen content scales with container query units. */
export default function FloatingDeviceMockups() {
  const { locale } = useLocaleCurrency();
  const ar = locale === 'ar';
  const reduce = useReducedMotion();
  const { ref, t } = useLoopClock(reduce);

  const files = DOCS.map((d, i) => {
    const start = i * GAP;
    const p = clamp01((t - start) / DUR);
    const reviewed = t >= start + DUR + REVIEW;
    return { ...d, p, started: t >= start, done: p >= 1, reviewed, left: Math.max(1, Math.ceil((1 - p) * DUR)) };
  });
  const current = [...files].reverse().find((f) => f.started && !f.done);
  const doneCount = files.filter((f) => f.done).length;
  const allDone = doneCount === files.length;
  const accepted = files.filter((f) => f.reviewed && f.ok).length;
  const rejected = files.filter((f) => f.reviewed && !f.ok).length;
  const rejectedDoc = files.find((f) => f.reviewed && !f.ok);

  const float = (delay: number) =>
    reduce ? {} : { animate: { y: [0, -8, 0] }, transition: { duration: 6, delay, repeat: Infinity, ease: 'easeInOut' as const } };

  return (
    <div ref={ref} className="bwd-stage" role="img" aria-label="Betterway Mortgages client portal: documents uploading on a laptop and bank review results on a phone">
      <div className="bwd-glow" aria-hidden="true" />

      {/* LAPTOP */}
      <motion.div
        className="bwd-laptop"
        initial={reduce ? false : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="bwd-lid">
          <div className="bwd-bezel">
            <span className="bwd-cam" aria-hidden="true" />
            <div className="bwd-screen">
              <div className="bwd-chrome">
                <span className="bwd-dots"><i /><i /><i /></span>
                <span className="bwd-url"><Lock /> betterwaymortgages.com/portal</span>
                <span className="bwd-chrome-end" />
              </div>
              <div className="bwd-app">
                <aside className="bwd-side">
                  <img src="/brand/icon-white.svg" alt="" className="bwd-side-logo" />
                  {NAV.map((n, i) => (
                    <span key={n} className={`bwd-side-item ${i === 2 ? 'is-on' : ''}`}>
                      <i />
                      {n}
                    </span>
                  ))}
                  <span className="bwd-side-foot">
                    <ShieldCheck /> CBUAE rules
                  </span>
                </aside>

                <div className="bwd-main">
                  <div className="bwd-top">
                    <div>
                      <p className="bwd-kicker">Case BW-24817 · 3BR Villa</p>
                      <p className="bwd-h">Document upload</p>
                    </div>
                    <span className="bwd-live">
                      <i /> Encrypted upload
                    </span>
                  </div>

                  {/* Drop zone (21st.dev Gradient File Upload, restyled) */}
                  <div className={`bwd-drop ${allDone ? 'is-done' : ''}`}>
                    <span className="bwd-drop-tile">
                      <FileText />
                      <em>PDF</em>
                    </span>
                    <span className="bwd-drop-text">
                      <b>{allDone ? 'All documents uploaded' : current ? current.file : 'Drop files to upload'}</b>
                      <span>
                        {allDone
                          ? `${files.length} files · sent to the bank for review`
                          : current
                            ? `Uploading ${Math.round(current.p * 100)}% · ${mb(current.mb * current.p)} of ${mb(current.mb)}`
                            : 'PDF, JPG or PNG · up to 10 MB each'}
                      </span>
                    </span>
                    <span className="bwd-drop-btn">{allDone ? <Check /> : <ArrowUp />}</span>
                    <span className="bwd-drop-bar">
                      <i style={{ width: `${allDone ? 100 : current ? Math.round(current.p * 100) : 0}%` }} />
                    </span>
                  </div>

                  {/* Upload queue (21st.dev File Upload Progress List, restyled) */}
                  <div className="bwd-card bwd-queue">
                    <p className="bwd-card-h">
                      Upload queue <span>{doneCount} of {files.length} complete</span>
                    </p>
                    {files.map((f) => (
                      <div key={f.file} className={`bwd-qrow ${f.done ? 'is-done' : ''}`}>
                        <span className="bwd-qicon"><FileText /></span>
                        <span className="bwd-qname">
                          {f.file}
                          <em>{f.name}</em>
                        </span>
                        <span className="bwd-qbar"><i style={{ width: `${Math.round(f.p * 100)}%` }} /></span>
                        <span className="bwd-qstat">
                          {f.done ? (<><Check /> Uploaded</>) : f.started ? `${f.left}s left` : 'Queued'}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="bwd-base" aria-hidden="true">
          <span />
        </div>
      </motion.div>

      {/* PHONE */}
      <motion.div
        className="bwd-phone-wrap"
        initial={reduce ? false : { opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div className="bwd-phone" {...float(0.4)}>
          <div className="bwd-phone-screen">
            <div className="bwd-status">
              <b>9:41</b>
              <span className="bwd-island" />
              <Wifi />
            </div>
            <div className="bwd-p-head">
              <p>Document review</p>
              <Bell />
            </div>
            <div className="bwd-p-sum">
              <span className="is-ok"><b>{accepted}</b> Accepted</span>
              <span className="is-no"><b>{rejected}</b> Rejected</span>
            </div>
            <div className="bwd-p-docs">
              {files.map((f) => {
                const state = !f.started ? 'queued' : !f.done ? 'uploading' : !f.reviewed ? 'review' : f.ok ? 'ok' : 'no';
                return (
                  <div key={f.file} className={`bwd-pdoc is-${state}`}>
                    <span className="bwd-pdoc-ic">
                      {state === 'ok' ? <Check /> : state === 'no' ? <X /> : <FileText />}
                    </span>
                    <span className="bwd-pdoc-name">
                      {f.short ?? f.name}
                      {state === 'no' && f.reason && <em>{f.reason}</em>}
                    </span>
                    <span className="bwd-pdoc-pill">
                      {state === 'ok' ? 'Accepted' : state === 'no' ? 'Rejected' : state === 'review' ? 'In review' : state === 'uploading' ? 'Uploading' : 'Waiting'}
                    </span>
                  </div>
                );
              })}
            </div>
            <span className={`bwd-p-cta ${rejectedDoc ? '' : 'is-muted'}`}>
              <RotateCcw /> {rejectedDoc ? `Re-upload ${rejectedDoc.name.toLowerCase()}` : 'Waiting for bank review'}
            </span>
          </div>
        </motion.div>
      </motion.div>

      {/* FLOATING CARDS */}
      <motion.div className="bwd-float bwd-float--a" {...float(0)}>
        <span className="bwd-float-ic"><BadgeCheck /></span>
        <span>
          <b>{ar ? '0 درهم' : 'AED 0'}</b>
          {ar ? 'رسوم الاستشارة' : 'Advisory consultation'}
        </span>
      </motion.div>
      <motion.div className="bwd-float bwd-float--b" {...float(1.2)}>
        <span className="bwd-float-ic bwd-float-ic--gold"><ShieldCheck /></span>
        <span>
          <b>{ar ? '24 بنكاً مرخصاً' : '24 licensed banks'}</b>
          {ar ? 'تقليدية وإسلامية' : 'Conventional & Islamic'}
        </span>
      </motion.div>
    </div>
  );
}
