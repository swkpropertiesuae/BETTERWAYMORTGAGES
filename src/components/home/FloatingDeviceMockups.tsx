'use client';

import { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  FileCheck2,
  FileText,
  Lock,
  Pause,
  Play,
  RefreshCw,
  ShieldCheck,
  UploadCloud,
  Wifi,
  X,
  XCircle,
} from 'lucide-react';
import { useLocaleCurrency } from '@/components/LocaleCurrencyContext';
import { emi } from '@/lib/math';

// Illustrative case parameters used internally (no unverified interest rate is displayed on screen).
const LOAN = 2_000_000;
const RATE = 4.19;
const YEARS = 25;

type Lang = 'en' | 'ar';
type L = Record<Lang, string>;
type DocStatus = 'pending' | 'uploading' | 'verifying' | 'accepted' | 'rejected';
type StepPhase = 'uploading' | 'verifying' | 'accepted' | 'rejected' | 'reuploading';

type DocSpec = {
  id: string;
  name: L;
  shortName: L;
  fileName: string;
  reuploadFileName?: string;
  size: string;
  checks: [L, L, L];
  reuploadChecks?: [L, L, L];
  acceptedTitle: L;
  acceptedDetail: L;
  reuploadAcceptedDetail?: L;
  rejectionTitle?: L;
  rejectionDetail?: L;
  phoneRejectHint?: L;
};

const l = (en: string, ar: string): L => ({ en, ar });

const DOCS: DocSpec[] = [
  {
    id: 'eid',
    name: l('Emirates ID (Front & Back)', 'الهوية الإماراتية (الوجهان)'),
    shortName: l('Emirates ID', 'الهوية الإماراتية'),
    fileName: 'Emirates_ID_Scan.pdf',
    size: '840 KB',
    checks: [
      l('Both sides sharp & readable', 'وضوح الوجهين الأمامي والخلفي'),
      l('Valid beyond 6 months', 'سارية لأكثر من 6 أشهر'),
      l('Matches AECB credit record', 'مطابقة لسجل مكتب الائتمان'),
    ],
    acceptedTitle: l('Accepted — Identity verified', 'مقبول — تم التحقق من الهوية'),
    acceptedDetail: l('Valid 26 months · Clear scan matched to client profile.', 'سارية 26 شهراً · مسح واضح مطابق لملف العميل.'),
  },
  {
    id: 'passport',
    name: l('Passport & UAE Residence Visa', 'جواز السفر والإقامة الإماراتية'),
    shortName: l('Passport & visa', 'جواز السفر والإقامة'),
    fileName: 'Passport_UAE_Visa.pdf',
    size: '1.2 MB',
    checks: [
      l('Passport valid > 6 months', 'صلاحية الجواز أكثر من 6 أشهر'),
      l('Active UAE residence visa', 'إقامة إماراتية سارية'),
      l('Bio & MRZ lines intact', 'صفحة البيانات واضحة بالكامل'),
    ],
    acceptedTitle: l('Accepted — Residency confirmed', 'مقبول — تأكيد الإقامة'),
    acceptedDetail: l('UAE resident tier verified · Eligible up to 80% CBUAE LTV.', 'تم تأكيد فئة المقيم · مؤهل حتى 80% تمويل.'),
  },
  {
    id: 'salary',
    name: l('Salary Certificate', 'شهادة الراتب'),
    shortName: l('Salary certificate', 'شهادة الراتب'),
    fileName: 'Salary_Cert_Old.pdf',
    reuploadFileName: 'Salary_Cert_Fresh.pdf',
    size: '620 KB',
    checks: [
      l('Company letterhead & stamp', 'ورق الشركة الرسمي والختم'),
      l('Basic + allowances itemized', 'تفصيل الراتب والبدلات'),
      l('Issued within last 30 days', 'صادرة خلال آخر 30 يوماً'),
    ],
    reuploadChecks: [
      l('Company letterhead & stamp', 'ورق الشركة الرسمي والختم'),
      l('Basic + allowances itemized', 'تفصيل الراتب والبدلات'),
      l('Issued 3 days ago (≤ 30d)', 'صادرة قبل 3 أيام (≤ 30 يوماً)'),
    ],
    acceptedTitle: l('Accepted — Fresh certificate verified', 'مقبول — اعتماد الشهادة المحدّثة'),
    acceptedDetail: l('Dated 3 days ago · Employer letterhead & stamp verified for 24-bank pack.', 'صادرة قبل 3 أيام · تم التحقق من الختم وترويسة جهة العمل.'),
    reuploadAcceptedDetail: l('Re-uploaded copy dated 3 days ago · Cleared for 24-bank submission.', 'النسخة المحدّثة صادرة قبل 3 أيام · جاهزة للتقديم لـ 24 بنكاً.'),
    rejectionTitle: l('Rejected — Issued 42 days ago (expired)', 'مرفوض — صادرة قبل 42 يوماً (منتهية)'),
    rejectionDetail: l(
      'Exact reason: UAE banks reject salary certificates older than 30 days. Re-upload requested on client phone.',
      'السبب الدقيق: ترفض بنوك الإمارات شهادة الراتب الأقدم من 30 يوماً. تم طلب إعادة الرفع على الهاتف.',
    ),
    phoneRejectHint: l('Dated 42 days ago (max 30d) — upload fresh copy', 'صادرة قبل 42 يوماً (الحد 30 يوماً) — أعد الرفع'),
  },
  {
    id: 'statements',
    name: l('6-Month Bank Statements', 'كشوف الحساب (آخر 6 أشهر)'),
    shortName: l('6m bank statements', 'كشوف الحساب 6 أشهر'),
    fileName: 'Bank_Statements_6M.pdf',
    size: '3.1 MB',
    checks: [
      l('6 consecutive months complete', '6 أشهر متتالية مكتملة'),
      l('Monthly salary credits matched', 'تطابق إيداعات الراتب الشهرية'),
      l('CBUAE 50% DBR check clear', 'عبء الدين ضمن سقف 50%'),
    ],
    acceptedTitle: l('Accepted — Income & DBR verified', 'مقبول — تأكيد الدخل وعبء الدين'),
    acceptedDetail: l('6 salary credits verified · Debt burden 31% (well under 50% CBUAE cap).', 'تمت مطابقة 6 رواتب · عبء الدين 31% ضمن سقف المصرف المركزي 50%.'),
  },
  {
    id: 'mou',
    name: l('Signed MOU (Form F)', 'عقد البيع الموقّع (نموذج F)'),
    shortName: l('Signed MOU (Form F)', 'عقد البيع (نموذج F)'),
    fileName: 'Signed_Form_F_MOU.pdf',
    size: '1.9 MB',
    checks: [
      l('Signed by buyer & seller', 'موقّع من المشتري والبائع'),
      l('Price matches 80% LTV file', 'السعر مطابق لملف التمويل'),
      l('Valuation clause included', 'بند حماية التقييم متوفر'),
    ],
    acceptedTitle: l('Accepted — Dossier 5/5 complete', 'مقبول — الملف مكتمل 5/5'),
    acceptedDetail: l('All 5 documents verified · Ready for written offers across 24 UAE banks.', 'جميع المستندات الـ 5 معتمدة · جاهز للعروض المكتوبة من 24 بنكاً.'),
  },
];

type Step = {
  docIndex: number;
  phase: StepPhase;
  isReupload?: boolean;
  statuses: [DocStatus, DocStatus, DocStatus, DocStatus, DocStatus];
  durationMs: number;
};

// Starts with Docs 1 & 2 verified and Doc 3 uploading -> verifying -> REJECTED with exact reason ->
// re-uploaded -> ACCEPTED, then Docs 4 & 5, then smoothly cycles through Docs 1 & 2.
const STEPS: Step[] = [
  { docIndex: 2, phase: 'uploading', statuses: ['accepted', 'accepted', 'uploading', 'pending', 'pending'], durationMs: 1850 },
  { docIndex: 2, phase: 'verifying', statuses: ['accepted', 'accepted', 'verifying', 'pending', 'pending'], durationMs: 1650 },
  { docIndex: 2, phase: 'rejected', statuses: ['accepted', 'accepted', 'rejected', 'pending', 'pending'], durationMs: 4400 },
  { docIndex: 2, phase: 'reuploading', isReupload: true, statuses: ['accepted', 'accepted', 'uploading', 'pending', 'pending'], durationMs: 1850 },
  { docIndex: 2, phase: 'verifying', isReupload: true, statuses: ['accepted', 'accepted', 'verifying', 'pending', 'pending'], durationMs: 1500 },
  { docIndex: 2, phase: 'accepted', isReupload: true, statuses: ['accepted', 'accepted', 'accepted', 'pending', 'pending'], durationMs: 2400 },
  { docIndex: 3, phase: 'uploading', statuses: ['accepted', 'accepted', 'accepted', 'uploading', 'pending'], durationMs: 1700 },
  { docIndex: 3, phase: 'verifying', statuses: ['accepted', 'accepted', 'accepted', 'verifying', 'pending'], durationMs: 1500 },
  { docIndex: 3, phase: 'accepted', statuses: ['accepted', 'accepted', 'accepted', 'accepted', 'pending'], durationMs: 2200 },
  { docIndex: 4, phase: 'uploading', statuses: ['accepted', 'accepted', 'accepted', 'accepted', 'uploading'], durationMs: 1700 },
  { docIndex: 4, phase: 'verifying', statuses: ['accepted', 'accepted', 'accepted', 'accepted', 'verifying'], durationMs: 1500 },
  { docIndex: 4, phase: 'accepted', statuses: ['accepted', 'accepted', 'accepted', 'accepted', 'accepted'], durationMs: 3000 },
  { docIndex: 0, phase: 'uploading', statuses: ['uploading', 'pending', 'pending', 'pending', 'pending'], durationMs: 1650 },
  { docIndex: 0, phase: 'verifying', statuses: ['verifying', 'pending', 'pending', 'pending', 'pending'], durationMs: 1450 },
  { docIndex: 0, phase: 'accepted', statuses: ['accepted', 'pending', 'pending', 'pending', 'pending'], durationMs: 2000 },
  { docIndex: 1, phase: 'uploading', statuses: ['accepted', 'uploading', 'pending', 'pending', 'pending'], durationMs: 1650 },
  { docIndex: 1, phase: 'verifying', statuses: ['accepted', 'verifying', 'pending', 'pending', 'pending'], durationMs: 1450 },
  { docIndex: 1, phase: 'accepted', statuses: ['accepted', 'accepted', 'pending', 'pending', 'pending'], durationMs: 2000 },
];

const REJECT_STEP_INDEX = 2;
const DOC_INSPECT_STEP: Record<number, number> = { 0: 14, 1: 17, 2: 2, 3: 8, 4: 11 };

/**
 * Enlarged synchronized Mobile + Laptop verification showcase for the home hero.
 * The signature emerald card sits inside both screens: mobile uploads documents one by one
 * while laptop verifies each file, accepts valid docs, and flags rejections with exact reasons.
 */
export default function FloatingDeviceMockups() {
  const { formatMoney, locale } = useLocaleCurrency();
  const lang: Lang = locale === 'ar' ? 'ar' : 'en';
  const rtl = lang === 'ar';
  const rootRef = useRef<HTMLDivElement>(null);

  // Keep illustrative planning calculation ready without exposing unverified rates in UI.
  const illustrativeMonthly = emi(LOAN, RATE, YEARS);
  void illustrativeMonthly;

  const [stepIdx, setStepIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => {
      setReducedMotion(mq.matches);
      if (mq.matches) {
        setStepIdx(REJECT_STEP_INDEX);
        setPaused(true);
      }
    };
    syncMotion();
    mq.addEventListener('change', syncMotion);
    return () => mq.removeEventListener('change', syncMotion);
  }, []);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (paused || !inView || reducedMotion) return;
    const timer = window.setTimeout(() => {
      if (document.hidden) return;
      setStepIdx((cur) => (cur + 1) % STEPS.length);
    }, STEPS[stepIdx].durationMs);
    return () => window.clearTimeout(timer);
  }, [stepIdx, paused, inView, reducedMotion]);

  const step = STEPS[stepIdx];
  const doc = DOCS[step.docIndex];
  const verifiedCount = step.statuses.filter((s) => s === 'accepted').length;
  const activeFileName = step.isReupload && doc.reuploadFileName ? doc.reuploadFileName : doc.fileName;
  const activeChecks = step.isReupload && doc.reuploadChecks ? doc.reuploadChecks : doc.checks;

  const isUploading = step.phase === 'uploading' || step.phase === 'reuploading';
  const isVerifying = step.phase === 'verifying';
  const isRejected = step.phase === 'rejected';
  const isAccepted = step.phase === 'accepted';

  const inspectDoc = (index: number) => {
    setPaused(true);
    if (index === 2 && stepIdx === REJECT_STEP_INDEX) {
      // Clicking Salary Certificate while viewing rejection toggles to its re-uploaded accepted state.
      setStepIdx(5);
      return;
    }
    setStepIdx(DOC_INSPECT_STEP[index] ?? 0);
  };

  const statusLabel = (s: DocStatus) => {
    if (s === 'accepted') return rtl ? 'مقبول' : 'Accepted';
    if (s === 'rejected') return rtl ? 'مرفوض' : 'Rejected';
    if (s === 'verifying') return rtl ? 'قيد التحقق' : 'Verifying';
    if (s === 'uploading') return rtl ? 'جارٍ الرفع' : 'Uploading';
    return rtl ? 'في الانتظار' : 'Queued';
  };

  const phoneShortStatus = (s: DocStatus) => {
    if (s === 'accepted') return rtl ? 'تم' : 'Done';
    if (s === 'rejected') return rtl ? 'مرفوض' : 'Fix';
    if (s === 'verifying') return rtl ? 'فحص' : 'Check';
    if (s === 'uploading') return rtl ? 'رفع' : 'Upload';
    return rtl ? 'التالي' : 'Next';
  };

  const syncBadgeText = () => {
    if (step.phase === 'reuploading') return rtl ? 'إعادة رفع النسخة المحدّثة' : 'Re-uploading fresh copy';
    if (step.phase === 'uploading') return rtl ? 'رفع المستند إلى المكتب' : 'Uploading to desk';
    if (step.phase === 'verifying') return rtl ? 'فحص شروط البنوك' : 'Checking bank rules';
    if (step.phase === 'rejected') return rtl ? 'إرسال سبب الرفض للهاتف' : 'Exact reason sent to phone';
    return rtl ? 'تم الاعتماد والمزامنة' : 'Verified & synced';
  };

  const DesktopBridgeIcon = isRejected ? (rtl ? ArrowRight : ArrowLeft) : rtl ? ArrowLeft : ArrowRight;

  return (
    <div
      ref={rootRef}
      className="bwd-stage"
      dir={rtl ? 'rtl' : 'ltr'}
      aria-label={
        rtl
          ? 'عرض تفاعلي لرفع مستندات الرهن العقاري من الهاتف والتحقق منها على الكمبيوتر'
          : 'Interactive preview: client uploading mortgage documents on mobile while Betterway verifies, accepts, or explains rejections on laptop'
      }
    >
      <div className="bwd-glow" aria-hidden="true" />

      <div className="bwd-deck">
        {/* PHONE MOCKUP: Client uploading documents one by one inside the emerald BetterVault card */}
        <div className="bwd-phone-wrap">
          <div className="bwd-phone">
            <div className="bwd-phone-screen">
              <div className="bwd-status">
                <b>9:41</b>
                <span className="bwd-island" aria-hidden="true" />
                <Wifi aria-hidden="true" />
              </div>

              <div className="bwd-p-head">
                <div>
                  <span className="bwd-p-kicker">{rtl ? 'تطبيق العميل' : 'Client mobile'}</span>
                  <p>BetterVault</p>
                </div>
                <span className="bwd-p-sync">
                  <i aria-hidden="true" />
                  {rtl ? 'مباشر' : 'Live'}
                </span>
              </div>

              {/* EMERALD CARD INSIDE PHONE */}
              <div className={`bwd-em-card bwd-em-card--phone ${isRejected ? 'is-reject' : ''}`}>
                <div className="bwd-em-card__top">
                  <span>{rtl ? 'ملف الرهن' : 'Mortgage file'}</span>
                  <b>
                    {verifiedCount}/5 {rtl ? 'معتمد' : 'ready'}
                  </b>
                </div>

                <div className="bwd-em-meter" aria-hidden="true">
                  <i style={{ width: `${Math.max(12, (verifiedCount / DOCS.length) * 100)}%` }} />
                </div>

                <div className="bwd-p-active">
                  <div className="bwd-p-active__row">
                    <span className={`bwd-p-active__ic ${isRejected ? 'is-reject' : isAccepted ? 'is-ok' : ''}`}>
                      {isRejected ? (
                        <AlertTriangle aria-hidden="true" />
                      ) : isAccepted ? (
                        <Check aria-hidden="true" />
                      ) : step.phase === 'reuploading' ? (
                        <RefreshCw aria-hidden="true" />
                      ) : (
                        <UploadCloud aria-hidden="true" />
                      )}
                    </span>
                    <div className="bwd-p-active__meta">
                      <b>{doc.shortName[lang]}</b>
                      <span>
                        {step.phase === 'reuploading'
                          ? rtl
                            ? 'إعادة رفع نسخة جديدة…'
                            : 'Re-uploading fresh copy…'
                          : isUploading
                            ? rtl
                              ? 'جارٍ الرفع للمكتب…'
                              : 'Uploading to desk…'
                            : isVerifying
                              ? rtl
                                ? 'تم الإرسال · قيد التحقق'
                                : 'Sent · Verifying rules'
                              : isRejected
                                ? rtl
                                  ? 'مرفوض — مطلوب تحديث'
                                  : 'Rejected — Fix needed'
                                : rtl
                                  ? 'تم القبول والاعتماد'
                                  : 'Accepted by desk'}
                      </span>
                    </div>
                  </div>

                  {isUploading && (
                    <div key={`up-${stepIdx}`} className="bwd-upload-track" aria-hidden="true">
                      <i />
                    </div>
                  )}

                  {isRejected && doc.phoneRejectHint && (
                    <p className="bwd-p-reject-note">{doc.phoneRejectHint[lang]}</p>
                  )}
                </div>
              </div>

              {/* ONE-BY-ONE DOCUMENT LIST ON PHONE */}
              <div className="bwd-p-queue" role="list" aria-label={rtl ? 'قائمة رفع المستندات' : 'Document upload queue'}>
                {DOCS.map((item, i) => {
                  const st = step.statuses[i];
                  const active = i === step.docIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => inspectDoc(i)}
                      className={`bwd-p-item is-${st} ${active ? 'is-current' : ''}`}
                    >
                      <span className="bwd-p-item__ic" aria-hidden="true">
                        {st === 'accepted' ? (
                          <CheckCircle2 />
                        ) : st === 'rejected' ? (
                          <XCircle />
                        ) : st === 'uploading' ? (
                          <UploadCloud />
                        ) : st === 'verifying' ? (
                          <FileCheck2 />
                        ) : (
                          <Clock />
                        )}
                      </span>
                      <span className="bwd-p-item__name">{item.shortName[lang]}</span>
                      <span className={`bwd-p-item__tag is-${st}`}>{phoneShortStatus(st)}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* LIVE SYNC CONNECTOR BETWEEN PHONE & LAPTOP */}
        <div
          className={`bwd-bridge is-${step.phase}`}
          aria-live="polite"
        >
          <span className="bwd-bridge__dot" aria-hidden="true" />
          <span className="bwd-bridge__text">{syncBadgeText()}</span>
          <DesktopBridgeIcon className="bwd-bridge__arrow bwd-bridge__arrow--desktop" aria-hidden="true" />
          <ArrowDown className="bwd-bridge__arrow bwd-bridge__arrow--mobile" aria-hidden="true" />
        </div>

        {/* LAPTOP MOCKUP: Betterway Verification Desk with Emerald Verification Stage */}
        <div className="bwd-laptop">
          <div className="bwd-lid">
            <div className="bwd-bezel">
              <span className="bwd-cam" aria-hidden="true" />
              <div className="bwd-screen">
                <div className="bwd-chrome">
                  <span className="bwd-dots" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="bwd-url">
                    <Lock aria-hidden="true" /> betterwaymortgages.com/portal/verify
                  </span>
                  <span className="bwd-chrome-pill">
                    <ShieldCheck aria-hidden="true" />
                    {rtl ? 'مزامنة الهاتف' : 'Phone synced'}
                  </span>
                </div>

                <div className="bwd-desk">
                  <div className="bwd-desk-top">
                    <div>
                      <p className="bwd-kicker">
                        {rtl ? 'ملف BW-24817 · فيلا 3 غرف' : 'Case BW-24817 · 3BR Villa'} · {formatMoney(LOAN)} (80% LTV)
                      </p>
                      <p className="bwd-h">{rtl ? 'مكتب التحقق والاعتماد' : 'Document verification desk'}</p>
                    </div>
                    <span className="bwd-live">
                      <i aria-hidden="true" />
                      <b>
                        {verifiedCount}/5 {rtl ? 'معتمد' : 'verified'}
                      </b>
                    </span>
                  </div>

                  {/* EMERALD VERIFICATION CARD INSIDE LAPTOP */}
                  <div className={`bwd-em-card bwd-em-card--laptop ${isRejected ? 'is-reject' : ''}`}>
                    <div className="bwd-em-head">
                      <div className="bwd-em-doc">
                        <span className="bwd-em-doc__ic" aria-hidden="true">
                          <FileText />
                        </span>
                        <div className="bwd-em-doc__meta">
                          <b>{doc.name[lang]}</b>
                          <span>
                            {activeFileName} · {doc.size}
                            {step.isReupload ? (rtl ? ' · نسخة محدثة' : ' · Updated upload') : ''}
                          </span>
                        </div>
                      </div>
                      <span className={`bwd-decision-pill is-${step.phase}`}>
                        {isAccepted ? (
                          <CheckCircle2 aria-hidden="true" />
                        ) : isRejected ? (
                          <XCircle aria-hidden="true" />
                        ) : isUploading ? (
                          <UploadCloud aria-hidden="true" />
                        ) : (
                          <ShieldCheck aria-hidden="true" />
                        )}
                        <span>
                          {step.phase === 'reuploading'
                            ? rtl
                              ? 'استلام النسخة الجديدة'
                              : 'Receiving re-upload'
                            : isUploading
                              ? rtl
                                ? 'استلام من الهاتف'
                                : 'Receiving from phone'
                              : isVerifying
                                ? rtl
                                  ? 'جارٍ التحقق…'
                                  : 'Verifying rules…'
                                : isRejected
                                  ? rtl
                                    ? 'مرفوض'
                                    : 'Rejected'
                                  : rtl
                                    ? 'مقبول ومعتمد'
                                    : 'Accepted'}
                        </span>
                      </span>
                    </div>

                    {/* 3 LIVE POLICY CHECKS */}
                    <div className="bwd-checks">
                      {activeChecks.map((checkLabel, idx) => {
                        const failed = isRejected && idx === 2;
                        const passed = isAccepted || (isRejected && idx < 2) || (isVerifying && idx === 0);
                        const scanning = (isVerifying && idx > 0) || isUploading;
                        return (
                          <div
                            key={`${doc.id}-${idx}-${step.isReupload ? 'r' : 'o'}`}
                            className={`bwd-check ${failed ? 'is-fail' : passed ? 'is-pass' : scanning ? 'is-scan' : ''}`}
                          >
                            <span className="bwd-check__mark" aria-hidden="true">
                              {failed ? <X /> : passed ? <Check /> : <i />}
                            </span>
                            <span>{checkLabel[lang]}</span>
                          </div>
                        );
                      })}
                    </div>

                    {/* OUTCOME / EXACT REJECTION REASON BANNER */}
                    <div className={`bwd-outcome is-${step.phase}`}>
                      <span className="bwd-outcome__ic" aria-hidden="true">
                        {isRejected ? (
                          <AlertTriangle />
                        ) : isAccepted ? (
                          <CheckCircle2 />
                        ) : isUploading ? (
                          <UploadCloud />
                        ) : (
                          <ShieldCheck />
                        )}
                      </span>
                      <div className="bwd-outcome__body">
                        <b>
                          {isRejected && doc.rejectionTitle
                            ? doc.rejectionTitle[lang]
                            : isAccepted
                              ? doc.acceptedTitle[lang]
                              : step.phase === 'reuploading'
                                ? rtl
                                  ? 'العميل يعيد رفع شهادة راتب محدثة من الهاتف…'
                                  : 'Client re-uploading fresh salary certificate from mobile…'
                                : isUploading
                                  ? rtl
                                    ? 'جارٍ استقبال المستند المشفّر من هاتف العميل…'
                                    : 'Receiving encrypted document upload from client phone…'
                                  : rtl
                                    ? 'فحص التواريخ والأختام وقواعد المصرف المركزي…'
                                    : 'Checking dates, stamps, and 24-bank CBUAE rules…'}
                        </b>
                        <p>
                          {isRejected && doc.rejectionDetail
                            ? doc.rejectionDetail[lang]
                            : isAccepted
                              ? step.isReupload && doc.reuploadAcceptedDetail
                                ? doc.reuploadAcceptedDetail[lang]
                                : doc.acceptedDetail[lang]
                              : rtl
                                ? 'يتم التحقق من كل مستند تلقائياً قبل إرساله إلى البنوك لتجنّب رفض الطلب.'
                                : 'Every file is screened before reaching banks so rejections are caught early.'}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* VERIFICATION QUEUE TABLE */}
                  <div className="bwd-queue-card">
                    <div className="bwd-queue-head">
                      <span>{rtl ? 'مسار تدقيق المستندات' : 'Underwriting checklist'}</span>
                      <em>{rtl ? 'انقر لمعاينة أي مستند' : 'Click any row to inspect'}</em>
                    </div>
                    <div className="bwd-queue-list">
                      {DOCS.map((item, i) => {
                        const st = step.statuses[i];
                        const active = i === step.docIndex;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => inspectDoc(i)}
                            className={`bwd-q-row is-${st} ${active ? 'is-active' : ''}`}
                          >
                            <span className="bwd-q-num">0{i + 1}</span>
                            <span className="bwd-q-name">
                              <b>{item.name[lang]}</b>
                              <em>
                                {st === 'rejected'
                                  ? rtl
                                    ? 'السبب: صادرة قبل 42 يوماً (الحد 30 يوماً)'
                                    : 'Reason: Issued 42 days ago (30-day bank limit)'
                                  : st === 'accepted'
                                    ? rtl
                                      ? 'جاهز للتقديم لـ 24 بنكاً'
                                      : 'Verified for 24-bank pack'
                                    : st === 'verifying'
                                      ? rtl
                                        ? 'جارٍ فحص الصلاحية والبيانات…'
                                        : 'Running policy checks…'
                                      : st === 'uploading'
                                        ? rtl
                                          ? 'جارٍ الرفع من تطبيق الهاتف…'
                                          : 'Uploading from client phone…'
                                        : rtl
                                          ? 'بانتظار الرفع من الهاتف'
                                          : 'Awaiting mobile upload'}
                              </em>
                            </span>
                            <span className={`bwd-chip is-${st}`}>{statusLabel(st)}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="bwd-base" aria-hidden="true">
            <span />
          </div>
        </div>
      </div>

      {/* COMPACT INTERACTIVE CONTROLS */}
      <div className="bwd-controls">
        <span className="bwd-controls__hint">
          {rtl
            ? 'رفع من الهاتف ← تحقق واعتماد أو توضيح سبب الرفض على الكمبيوتر'
            : 'Phone uploads one by one · Laptop verifies, accepts, or flags exact rejection reason'}
        </span>
        <div className="bwd-controls__actions">
          <button
            type="button"
            className={`bwd-ctrl-btn ${isRejected ? 'is-on' : ''}`}
            onClick={() => {
              setPaused(true);
              setStepIdx(REJECT_STEP_INDEX);
            }}
          >
            <AlertTriangle aria-hidden="true" />
            <span>{rtl ? 'عرض سبب الرفض' : 'See rejection reason'}</span>
          </button>
          <button
            type="button"
            className="bwd-ctrl-btn"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? (rtl ? 'تشغيل العرض' : 'Play verification demo') : (rtl ? 'إيقاف العرض' : 'Pause verification demo')}
          >
            {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
            <span>{paused ? (rtl ? 'تشغيل' : 'Play') : (rtl ? 'إيقاف' : 'Pause')}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
