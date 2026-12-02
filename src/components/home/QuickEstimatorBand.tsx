'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, ShieldCheck } from 'lucide-react';
import { useLocaleCurrency } from '@/components/LocaleCurrencyContext';
import { cashToClose, emi } from '@/lib/math';
import { minDownPaymentPct, type ResidencyKey } from '@/lib/journey';
import type { CurrencyCode, LocaleCode as Locale } from '@/data/i18n';

const QUICK_CURRENCIES: CurrencyCode[] = ['AED', 'USD', 'GBP', 'EUR'];

const LABELS: Record<
  Locale,
  {
    heading: string;
    sub: string;
    residency: string;
    tiers: [string, string, string];
    propertyPrice: string;
    downPayment: string;
    tenure: string;
    years: string;
    monthlyEst: string;
    loanAmount: string;
    upfrontCash: string;
    dldLine: string;
    cta: string;
    noCommit: string;
    noCreditHit: string;
    planningNote: string;
    allCalcs: string;
  }
> = {
  en: {
    heading: 'Estimate your monthly payment & upfront DLD cash',
    sub: 'Check your CBUAE minimum deposit, monthly instalment, and 4% Dubai Land Department closing costs before speaking with a bank.',
    residency: 'Residency status',
    tiers: ['UAE Resident', 'UAE National', 'Non-Resident'],
    propertyPrice: 'Property value',
    downPayment: 'Down payment',
    tenure: 'Loan duration',
    years: 'years',
    monthlyEst: 'Illustrative monthly payment',
    loanAmount: 'Loan amount',
    upfrontCash: 'Total cash to close (incl. 4% DLD)',
    dldLine: 'DLD, mortgage reg & trustee fees',
    cta: 'See my bank options',
    noCommit: 'No commitment',
    noCreditHit: 'No impact on your AECB credit score',
    planningNote: 'Planning estimate using standard CBUAE LTV rules. Your written offer depends on lender underwriting.',
    allCalcs: 'Open all 12 mortgage calculators',
  },
  ar: {
    heading: 'احسب القسط الشهري وتكاليف دائرة الأراضي مسبقاً',
    sub: 'اعرف الحد الأدنى للدفعة الأولى وفق المصرف المركزي، والقسط الشهري، ورسوم دائرة الأراضي 4% قبل التواصل مع أي بنك.',
    residency: 'حالة الإقامة',
    tiers: ['مقيم في الإمارات', 'مواطن إماراتي', 'غير مقيم'],
    propertyPrice: 'قيمة العقار',
    downPayment: 'الدفعة الأولى',
    tenure: 'مدة التمويل',
    years: 'سنة',
    monthlyEst: 'القسط الشهري التقديري',
    loanAmount: 'مبلغ التمويل',
    upfrontCash: 'إجمالي النقد المطلوب (شامل 4% DLD)',
    dldLine: 'رسوم التسجيل العقاري والرهن والأمين',
    cta: 'اعرض خياراتي البنكية',
    noCommit: 'دون أي التزام',
    noCreditHit: 'لا يؤثر على تقييمك الائتماني في AECB',
    planningNote: 'تقدير تخطيطي وفق قواعد المصرف المركزي الإماراتي. العرض النهائي يخضع لتقييم البنك.',
    allCalcs: 'تصفح جميع حاسبات التمويل العقاري',
  },
  ru: {
    heading: 'Рассчитайте ежемесячный платёж и сборы DLD',
    sub: 'Проверьте минимальный взнос ЦБ ОАЭ, ежемесячный платёж и 4% сбор DLD до обращения в банк.',
    residency: 'Статус резидентства',
    tiers: ['Резидент ОАЭ', 'Гражданин ОАЭ', 'Нерезидент'],
    propertyPrice: 'Стоимость объекта',
    downPayment: 'Первоначальный взнос',
    tenure: 'Срок ипотеки',
    years: 'лет',
    monthlyEst: 'Ориентировочный платёж в месяц',
    loanAmount: 'Сумма кредита',
    upfrontCash: 'Всего наличных к сделке (вкл. 4% DLD)',
    dldLine: 'Сборы DLD, регистрация и трасти',
    cta: 'Посмотреть варианты банков',
    noCommit: 'Без обязательств',
    noCreditHit: 'Не влияет на кредитный рейтинг AECB',
    planningNote: 'Ориентировочный расчёт по правилам ЦБ ОАЭ. Итоговые условия определяет банк.',
    allCalcs: 'Открыть все 12 калькуляторов',
  },
  zh: {
    heading: '即刻估算月供与 4% DLD 前期过户资金',
    sub: '联系银行前，先核对阿联酋央行最低首付比例、月供及迪拜土地局 4% 过户总费用。',
    residency: '居住身份',
    tiers: ['阿联酋居民', '阿联酋公民', '海外非居民'],
    propertyPrice: '房产总价',
    downPayment: '首付比例',
    tenure: '贷款年限',
    years: '年',
    monthlyEst: '参考月供',
    loanAmount: '贷款金额',
    upfrontCash: '过户总现金需求（含 4% DLD）',
    dldLine: 'DLD、按揭登记与托管费',
    cta: '查看匹配银行方案',
    noCommit: '零承诺',
    noCreditHit: '不影响您的 AECB 信用评分',
    planningNote: '按阿联酋央行 LTV 规则测算，最终批复以银行书面 Offer 为准。',
    allCalcs: '打开全部12个按揭计算器',
  },
  fr: {
    heading: 'Estimez votre mensualité et vos frais DLD initiaux',
    sub: 'Vérifiez l’apport minimum CBUAE, votre mensualité et les 4 % de frais DLD avant de solliciter une banque.',
    residency: 'Statut de résidence',
    tiers: ['Résident EAU', 'Citoyen EAU', 'Non-résident'],
    propertyPrice: 'Valeur du bien',
    downPayment: 'Apport personnel',
    tenure: 'Durée du prêt',
    years: 'ans',
    monthlyEst: 'Mensualité indicative',
    loanAmount: 'Montant du prêt',
    upfrontCash: 'Apport + frais (dont 4 % DLD)',
    dldLine: 'Frais DLD, enregistrement & trustee',
    cta: 'Voir mes options bancaires',
    noCommit: 'Sans engagement',
    noCreditHit: 'Aucun impact sur votre score AECB',
    planningNote: 'Estimation selon les règles LTV CBUAE. L’offre écrite dépend de l’étude bancaire.',
    allCalcs: 'Ouvrir les 12 calculateurs',
  },
  es: {
    heading: 'Calcula tu cuota mensual y gastos DLD iniciales',
    sub: 'Comprueba la entrada mínima CBUAE, la cuota mensual y el 4% de gastos DLD antes de hablar con un banco.',
    residency: 'Estado de residencia',
    tiers: ['Residente EAU', 'Ciudadano EAU', 'No residente'],
    propertyPrice: 'Valor de la propiedad',
    downPayment: 'Entrada inicial',
    tenure: 'Plazo del préstamo',
    years: 'años',
    monthlyEst: 'Cuota mensual orientativa',
    loanAmount: 'Importe del préstamo',
    upfrontCash: 'Efectivo total al cierre (incl. 4% DLD)',
    dldLine: 'Tasas DLD, registro hipotecario y trustee',
    cta: 'Ver mis opciones bancarias',
    noCommit: 'Sin compromiso',
    noCreditHit: 'Sin impacto en tu puntuación AECB',
    planningNote: 'Estimación orientativa según normas LTV CBUAE. La oferta final depende del banco.',
    allCalcs: 'Abrir las 12 calculadoras',
  },
};

const RESIDENCY_ORDER: ResidencyKey[] = ['resident', 'national', 'non-resident'];
const PLANNING_RATE = 4.19;

export default function QuickEstimatorBand() {
  const { locale, currency, setCurrency, formatMoney } = useLocaleCurrency();
  const L = LABELS[locale];

  const [residency, setResidency] = useState<ResidencyKey>('resident');
  const [price, setPrice] = useState(2_000_000);
  const [downPct, setDownPct] = useState(20);
  const [years, setYears] = useState(25);

  const minDown = minDownPaymentPct(residency, price);
  const safeDownPct = Math.max(minDown, Math.min(80, downPct));

  const switchResidency = (next: ResidencyKey) => {
    setResidency(next);
    setDownPct(minDownPaymentPct(next, price));
  };

  const handlePrice = (nextPrice: number) => {
    setPrice(nextPrice);
    const nextMin = minDownPaymentPct(residency, nextPrice);
    if (downPct < nextMin) setDownPct(nextMin);
  };

  const result = useMemo(() => {
    const ctc = cashToClose({ price, downPct: safeDownPct, agency: true, offPlanHandover: false });
    const monthly = emi(ctc.loan, PLANNING_RATE, years);
    const feesOnly = ctc.total - ctc.down;
    return { ctc, monthly, feesOnly, ltv: 100 - safeDownPct };
  }, [price, safeDownPct, years]);

  const href = `/get-started?residency=${residency}&price=${price}&down=${safeDownPct}&years=${years}`;

  return (
    <section id="estimator" className="pm-section pm-section--tint" aria-labelledby="estimator-title">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h2 id="estimator-title" className="pm-h2">
              {L.heading}
            </h2>
            <p className="mt-4 text-[16.5px] leading-[1.6] text-[#566275]">{L.sub}</p>
          </div>
          <div className="flex items-center gap-1.5" role="group" aria-label="Display currency">
            {QUICK_CURRENCIES.map((code) => (
              <button
                key={code}
                type="button"
                aria-pressed={currency === code}
                onClick={() => setCurrency(code)}
                className={`pm-cur-chip ${currency === code ? 'is-on' : ''}`}
              >
                {code}
              </button>
            ))}
          </div>
        </div>

        <div className="pm-est mt-10">
          {/* LEFT: Clean tactile inputs */}
          <div className="pm-est__inputs">
            <div>
              <span className="pm-est__label">{L.residency}</span>
              <div className="mt-2.5 grid grid-cols-3 gap-1.5 rounded-[12px] border border-[#e2e5ea] bg-[#f3f4f6] p-1" role="tablist">
                {RESIDENCY_ORDER.map((key, i) => {
                  const active = residency === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => switchResidency(key)}
                      className={`pm-est__tab ${active ? 'is-on' : ''}`}
                    >
                      {L.tiers[i]}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="flex items-baseline justify-between gap-3">
                <label htmlFor="est-price" className="pm-est__label">
                  {L.propertyPrice}
                </label>
                <span className="num text-[18px] font-semibold text-[#0e2238]">{formatMoney(price)}</span>
              </div>
              <input
                id="est-price"
                type="range"
                min={600_000}
                max={15_000_000}
                step={50_000}
                value={price}
                onChange={(e) => handlePrice(Number(e.target.value))}
                className="pm-range mt-3 w-full"
              />
              <div className="mt-1.5 flex justify-between text-[12px] text-[#566275]">
                <span className="num">{formatMoney(600_000)}</span>
                <span className="num">{formatMoney(15_000_000)}</span>
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <label htmlFor="est-down" className="pm-est__label">
                    {L.downPayment}
                  </label>
                  <span className="num text-[16px] font-semibold text-[#0e2238]">
                    {safeDownPct}% · {formatMoney(result.ctc.down)}
                  </span>
                </div>
                <input
                  id="est-down"
                  type="range"
                  min={minDown}
                  max={75}
                  step={1}
                  value={safeDownPct}
                  onChange={(e) => setDownPct(Number(e.target.value))}
                  className="pm-range mt-3 w-full"
                />
                <p className="mt-1.5 text-[12px] text-[#566275]">
                  CBUAE min {minDown}% ({100 - minDown}% max LTV)
                </p>
              </div>

              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <label htmlFor="est-years" className="pm-est__label">
                    {L.tenure}
                  </label>
                  <span className="num text-[16px] font-semibold text-[#0e2238]">
                    {years} {L.years}
                  </span>
                </div>
                <input
                  id="est-years"
                  type="range"
                  min={5}
                  max={25}
                  step={1}
                  value={years}
                  onChange={(e) => setYears(Number(e.target.value))}
                  className="pm-range mt-3 w-full"
                />
                <p className="mt-1.5 text-[12px] text-[#566275]">5 – 25 {L.years}</p>
              </div>
            </div>

            <div className="border-t border-[#e2e5ea] pt-4">
              <Link href="/calculators/mortgage-calculator" className="pm-link text-[14px]">
                {L.allCalcs}
                <ArrowRight size={14} aria-hidden="true" className="rtl:rotate-180" />
              </Link>
            </div>
          </div>

          {/* RIGHT: Deep Harbour Navy Output Card */}
          <div className="pm-est__out">
            <div>
              <p className="text-[13.5px] font-medium text-white/70">{L.monthlyEst}</p>
              <p className="num mt-2 font-display text-[clamp(2.2rem,3.6vw,3.1rem)] font-semibold leading-none tracking-[-0.03em] text-white">
                {formatMoney(result.monthly)}
              </p>

              <dl className="mt-7 space-y-3.5 border-t border-white/15 pt-6 text-[14px]">
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-white/70">{L.loanAmount}</dt>
                  <dd className="num font-semibold text-white">
                    {formatMoney(result.ctc.loan)} ({result.ltv}% LTV)
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-white/70">{L.dldLine}</dt>
                  <dd className="num font-semibold text-[#e3cb9c]">{formatMoney(result.feesOnly)}</dd>
                </div>
                <div className="flex items-center justify-between gap-4 border-t border-white/15 pt-3.5">
                  <dt className="font-medium text-white">{L.upfrontCash}</dt>
                  <dd className="num font-semibold text-white">{formatMoney(result.ctc.total)}</dd>
                </div>
              </dl>
            </div>

            <div className="mt-8 space-y-4">
              <Link href={href} className="pm-btn pm-btn--light w-full">
                {L.cta}
                <ArrowRight size={16} aria-hidden="true" className="rtl:rotate-180" />
              </Link>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[12.5px] text-white/75">
                <span className="inline-flex items-center gap-1.5">
                  <Check size={13} className="text-[#e3cb9c]" aria-hidden="true" />
                  {L.noCommit}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck size={13} className="text-[#e3cb9c]" aria-hidden="true" />
                  {L.noCreditHit}
                </span>
              </div>

              <p className="text-[11.5px] leading-relaxed text-white/55">{L.planningNote}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
