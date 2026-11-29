'use client';

import { motion, useReducedMotion } from 'motion/react';
import { BadgeCheck, Bell, CalendarCheck, FileCheck2, Lock, ShieldCheck, Wifi } from 'lucide-react';
import { useBenchmark } from '@/components/StartupExperience';
import { useLocaleCurrency } from '@/components/LocaleCurrencyContext';
import { BANKS } from '@/data/banks';
import { emi } from '@/lib/math';

// Illustrative case shown on the device screens (matches the 4.19% / 25y planning rate used elsewhere).
const PRICE = 2_500_000;
const LOAN = 2_000_000;
const RATE = 4.19;
const YEARS = 25;

const STATUS = ['Written offer', 'Under review', 'Shortlisted', 'Shortlisted'] as const;
const SHORTLIST = ['emirates-nbd', 'fab', 'dib', 'hsbc']
  .map((k) => BANKS.find((b) => b.key === k))
  .filter((b): b is (typeof BANKS)[number] => Boolean(b));

const NAV = ['Overview', 'Lenders', 'Documents', 'Valuation', 'Transfer'];

/** Laptop + phone product mockups for the home hero. Screen content scales with container query units. */
export default function FloatingDeviceMockups() {
  const { data } = useBenchmark();
  const { formatMoney, locale } = useLocaleCurrency();
  const ar = locale === 'ar';
  const reduce = useReducedMotion();

  const eibor = data.latest.threeMonth;
  const monthly = emi(LOAN, RATE, YEARS);

  // 30-day EIBOR sparkline from published fixings
  const pts = data.history.slice(-30).map((r) => r.threeMonth);
  // pad the y-range so daily noise reads as a calm trend line
  const mid = (Math.min(...pts) + Math.max(...pts)) / 2;
  const span = Math.max(Math.max(...pts) - Math.min(...pts), 1.5);
  const lo = mid - span / 2;
  const line = pts
    .map((v, i) => `${i ? 'L' : 'M'}${((i / Math.max(pts.length - 1, 1)) * 100).toFixed(2)},${(34 - ((v - lo) / span) * 28).toFixed(2)}`)
    .join(' ');

  const float = (delay: number) =>
    reduce ? {} : { animate: { y: [0, -8, 0] }, transition: { duration: 6, delay, repeat: Infinity, ease: 'easeInOut' as const } };

  return (
    <div className="bwd-stage" role="img" aria-label="Betterway Mortgages client dashboard on laptop and mobile">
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
                    <span key={n} className={`bwd-side-item ${i === 1 ? 'is-on' : ''}`}>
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
                      <p className="bwd-h">Lender comparison</p>
                    </div>
                    <span className="bwd-live">
                      <i /> 3M EIBOR <b>{eibor.toFixed(2)}%</b>
                    </span>
                  </div>

                  <div className="bwd-kpis">
                    <div className="bwd-kpi">
                      <p>Property value</p>
                      <b>{formatMoney(PRICE)}</b>
                    </div>
                    <div className="bwd-kpi">
                      <p>Loan · 80% LTV</p>
                      <b>{formatMoney(LOAN)}</b>
                    </div>
                    <div className="bwd-kpi bwd-kpi--accent">
                      <p>Est. monthly</p>
                      <b>{formatMoney(monthly)}</b>
                    </div>
                  </div>

                  <div className="bwd-split">
                    <div className="bwd-card">
                      <p className="bwd-card-h">
                        Shortlist <span>24 banks screened</span>
                      </p>
                      {SHORTLIST.map((b, i) => (
                        <div key={b.key} className="bwd-row">
                          <span className="bwd-logo">
                            <img src={b.logo} alt="" />
                          </span>
                          <span className="bwd-row-name">
                            {b.name}
                            <em>{b.type}</em>
                          </span>
                          <span className={`bwd-chip ${i === 0 ? 'is-ok' : i === 1 ? 'is-wait' : ''}`}>{STATUS[i]}</span>
                        </div>
                      ))}
                    </div>
                    <div className="bwd-card">
                      <p className="bwd-card-h">
                        3M EIBOR <span>30 days</span>
                      </p>
                      <p className="bwd-big">{eibor.toFixed(3)}%</p>
                      <svg viewBox="0 0 100 38" preserveAspectRatio="none" className="bwd-spark" aria-hidden="true">
                        <defs>
                          <linearGradient id="bwd-area" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0" stopColor="#0e6954" stopOpacity=".22" />
                            <stop offset="1" stopColor="#0e6954" stopOpacity="0" />
                          </linearGradient>
                        </defs>
                        {pts.length > 1 && (
                          <>
                            <path d={`${line} L100,38 L0,38 Z`} fill="url(#bwd-area)" />
                            <path d={line} fill="none" stroke="#0e6954" strokeWidth="1.4" vectorEffect="non-scaling-stroke" />
                          </>
                        )}
                      </svg>
                      <p className="bwd-note">Published CBUAE fixing</p>
                    </div>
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
              <p>Pre-approval</p>
              <Bell />
            </div>
            <div className="bwd-ring">
              <svg viewBox="0 0 100 100" aria-hidden="true">
                <circle cx="50" cy="50" r="42" className="bwd-ring-bg" />
                <circle cx="50" cy="50" r="42" className="bwd-ring-fg" pathLength="100" strokeDasharray="86 100" />
              </svg>
              <span>
                <b>86%</b>
                Ready to apply
              </span>
            </div>
            <div className="bwd-p-row">
              <p>
                Debt burden <b>31%</b>
              </p>
              <span className="bwd-bar">
                <i style={{ width: '62%' }} />
              </span>
              <em>CBUAE cap 50%</em>
            </div>
            <div className="bwd-p-list">
              <span><FileCheck2 /> Salary certificate</span>
              <span><FileCheck2 /> 6m bank statements</span>
              <span className="is-pending"><FileCheck2 /> Passport &amp; visa</span>
            </div>
            <span className="bwd-p-cta">
              <CalendarCheck /> Book specialist call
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
