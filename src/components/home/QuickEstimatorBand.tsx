'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Calculator, Check, Gauge, RefreshCw, ShieldCheck } from 'lucide-react';
import { useLocaleCurrency } from '@/components/LocaleCurrencyContext';
import { borrowingPower, buyoutSavings, cashToClose, earlySettlementFee, emi } from '@/lib/math';
import { minDownPaymentPct, type ResidencyKey } from '@/lib/journey';
import type { CurrencyCode, LocaleCode as Locale } from '@/data/i18n';

const QUICK_CURRENCIES: CurrencyCode[] = ['AED', 'USD', 'GBP', 'EUR'];
type CalcMode = 'mortgage' | 'affordability' | 'buyout';

const LABELS: Record<
  Locale,
  {
    heading: string;
    sub: string;
    tabs: [string, string, string];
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
    // Affordability mode
    monthlyIncome: string;
    existingLoans: string;
    cardLimits: string;
    cardHint: string;
    maxBudget: string;
    maxLoan: string;
    dbrRoom: string;
    cardUnlock: string;
    affordCta: string;
    // Buyout mode
    loanBalance: string;
    currentRate: string;
    targetRate: string;
    yearsLeft: string;
    monthlySave: string;
    exitCap: string;
    breakeven: string;
    netThreeYr: string;
    monthsUnit: string;
    buyoutCta: string;
  }
> = {
  en: {
    heading: 'Mortgage, affordability & refinance calculators',
    sub: 'Switch between monthly repayments, CBUAE 50% DBR borrowing power, and buyout savings before speaking with any bank.',
    tabs: ['Monthly payment & DLD', 'Affordability (50% DBR)', 'Refinance / buyout'],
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
    planningNote: 'Planning estimate built on statutory CBUAE LTV, DBR, and early-exit rules. Final terms depend on bank underwriting.',
    allCalcs: 'Open all 12 mortgage calculators',
    monthlyIncome: 'Monthly income',
    existingLoans: 'Existing monthly loans',
    cardLimits: 'Total credit card limits',
    cardHint: 'UAE banks count 5% of total card limits as monthly debt — even if paid in full.',
    maxBudget: 'Estimated max property budget (at 80% LTV)',
    maxLoan: 'Maximum mortgage loan',
    dbrRoom: 'Available monthly DBR capacity (50% cap)',
    cardUnlock: 'Closing cards frees extra borrowing power',
    affordCta: 'Lock in my pre-approval budget',
    loanBalance: 'Remaining mortgage balance',
    currentRate: 'Current rate (%)',
    targetRate: 'Illustrative new rate (%)',
    yearsLeft: 'Remaining term',
    monthlySave: 'Estimated monthly saving',
    exitCap: 'CBUAE exit fee cap (1% or AED 10k + VAT)',
    breakeven: 'Estimated break-even',
    netThreeYr: '3-year net saving after switch costs',
    monthsUnit: 'months',
    buyoutCta: 'Request buyout & revert audit',
  },
  ar: {
    heading: 'حاسبة التمويل والقدرة الشرائية وإعادة التمويل',
    sub: 'تنقّل بين القسط الشهري والقدرة الاقتراضية وفق سقف 50% ووفورات نقل التمويل قبل التواصل مع أي بنك.',
    tabs: ['القسط الشهري و4% DLD', 'القدرة الشرائية (50% DBR)', 'نقل التمويل / الشراء'],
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
    monthlyIncome: 'الدخل الشهري',
    existingLoans: 'الأقساط الشهرية الحالية',
    cardLimits: 'إجمالي حدود بطاقات الائتمان',
    cardHint: 'تحتسب بنوك الإمارات 5% من حدود البطاقات كالتزام شهري حتى عند السداد الكامل.',
    maxBudget: 'أقصى ميزانية عقارية تقديرية (عند 80% LTV)',
    maxLoan: 'الحد الأقصى للتمويل العقاري',
    dbrRoom: 'السعة الشهرية المتاحة (سقف 50%)',
    cardUnlock: 'إغلاق البطاقات غير المستخدمة يرفع التمويل بـ',
    affordCta: 'احجز موافقتك المبدئية الآن',
    loanBalance: 'الرصيد المتبقي للتمويل',
    currentRate: 'النسبة الحالية (%)',
    targetRate: 'النسبة المستهدفة (%)',
    yearsLeft: 'المدة المتبقية',
    monthlySave: 'التوفير الشهري التقديري',
    exitCap: 'سقف رسوم السداد المبكر (1% أو 10 آلاف + ضريبة)',
    breakeven: 'فترة استرداد التكلفة',
    netThreeYr: 'صافي التوفير خلال 3 سنوات',
    monthsUnit: 'شهراً',
    buyoutCta: 'اطلب تدقيق نقل التمويل',
  },
  ru: {
    heading: 'Калькуляторы ипотеки, бюджета и рефинансирования',
    sub: 'Рассчитайте платёж, максимальный бюджет по правилу 50% DBR и экономию при рефинансировании.',
    tabs: ['Платёж и 4% DLD', 'Бюджет (50% DBR)', 'Рефинансирование'],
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
    planningNote: 'Расчёт по правилам ЦБ ОАЭ. Итоговые условия определяет банк.',
    allCalcs: 'Открыть все 12 калькуляторов',
    monthlyIncome: 'Ежемесячный доход',
    existingLoans: 'Текущие кредиты в месяц',
    cardLimits: 'Общий лимит кредитных карт',
    cardHint: 'Банки ОАЭ считают 5% от лимита карт как ежемесячный долг.',
    maxBudget: 'Максимальный бюджет на объект (80% LTV)',
    maxLoan: 'Максимальная сумма ипотеки',
    dbrRoom: 'Доступный лимит DBR в месяц (50%)',
    cardUnlock: 'Закрытие карт добавит к лимиту',
    affordCta: 'Зафиксировать бюджет одобрения',
    loanBalance: 'Остаток по ипотеке',
    currentRate: 'Текущая ставка (%)',
    targetRate: 'Ориентировочная новая ставка (%)',
    yearsLeft: 'Оставшийся срок',
    monthlySave: 'Ориентировочная экономия в месяц',
    exitCap: 'Потолок штрафа ЦБ ОАЭ (1% / 10 000 AED + НДС)',
    breakeven: 'Срок окупаемости перехода',
    netThreeYr: 'Чистая выгода за 3 года',
    monthsUnit: 'мес.',
    buyoutCta: 'Запросить аудит рефинансирования',
  },
  zh: {
    heading: '按揭月供、可贷额度与转按揭省息计算器',
    sub: '联系银行前，一键测算月供、阿联酋央行 50% DBR 最高可贷额度及转按揭省息周期。',
    tabs: ['月供与 4% DLD', '可贷额度 (50% DBR)', '转按揭省息'],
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
    planningNote: '按阿联酋央行 LTV/DBR 规则测算，最终批复以银行书面 Offer 为准。',
    allCalcs: '打开全部12个按揭计算器',
    monthlyIncome: '月收入',
    existingLoans: '现有月供支出',
    cardLimits: '信用卡总额度',
    cardHint: '阿联酋银行按信用卡总额度的 5% 计入月负债（即使全额还款）。',
    maxBudget: '预估最高购房预算（80% LTV）',
    maxLoan: '最高可贷按揭金额',
    dbrRoom: '可用月供负债空间（50%上限）',
    cardUnlock: '清理闲置信用卡可释放额度',
    affordCta: '锁定我的预批预算',
    loanBalance: '当前贷款余额',
    currentRate: '当前利率 (%)',
    targetRate: '参考新利率 (%)',
    yearsLeft: '剩余年限',
    monthlySave: '预估每月节省',
    exitCap: '央行提前结清上限（1% 或 1万迪拉姆+VAT）',
    breakeven: '预计回本周期',
    netThreeYr: '3年扣除转贷费用后净节省',
    monthsUnit: '个月',
    buyoutCta: '申请转按揭方案评估',
  },
  fr: {
    heading: 'Calculateurs mensualité, capacité & rachat de prêt',
    sub: 'Simulez vos mensualités, votre capacité d’emprunt DBR 50 % et vos économies de refinancement avant de contacter une banque.',
    tabs: ['Mensualité & DLD', 'Capacité (50 % DBR)', 'Rachat / refinancement'],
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
    planningNote: 'Estimation basée sur les règles CBUAE. L’offre écrite dépend de l’étude bancaire.',
    allCalcs: 'Ouvrir les 12 calculateurs',
    monthlyIncome: 'Revenu mensuel',
    existingLoans: 'Crédits mensuels en cours',
    cardLimits: 'Plafonds totaux de cartes',
    cardHint: 'Les banques des EAU comptent 5 % du plafond de carte en charge mensuelle.',
    maxBudget: 'Budget immobilier estimé (à 80 % LTV)',
    maxLoan: 'Prêt immobilier maximal',
    dbrRoom: 'Capacité mensuelle DBR disponible (50 %)',
    cardUnlock: 'Réduire les cartes libère un potentiel de',
    affordCta: 'Valider ma capacité de pré-approbation',
    loanBalance: 'Capital restant dû',
    currentRate: 'Taux actuel (%)',
    targetRate: 'Nouveau taux indicatif (%)',
    yearsLeft: 'Durée restante',
    monthlySave: 'Économie mensuelle estimée',
    exitCap: 'Plafond pénalité CBUAE (1 % / 10 000 AED + TVA)',
    breakeven: 'Point d’équilibre estimé',
    netThreeYr: 'Gain net sur 3 ans après frais',
    monthsUnit: 'mois',
    buyoutCta: 'Demander un audit de rachat',
  },
  es: {
    heading: 'Calculadoras de cuota, capacidad y subrogación',
    sub: 'Alterna entre cuota mensual, capacidad de endeudamiento DBR 50% y ahorro por refinanciación antes de ir a un banco.',
    tabs: ['Cuota y 4% DLD', 'Capacidad (50% DBR)', 'Refinanciación / buyout'],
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
    planningNote: 'Estimación orientativa según normas CBUAE. La oferta final depende del banco.',
    allCalcs: 'Abrir las 12 calculadoras',
    monthlyIncome: 'Ingresos mensuales',
    existingLoans: 'Cuotas mensuales actuales',
    cardLimits: 'Límites totales de tarjetas',
    cardHint: 'Los bancos en EAU computan el 5% del límite de tarjeta como deuda mensual.',
    maxBudget: 'Presupuesto máximo estimado (80% LTV)',
    maxLoan: 'Hipoteca máxima estimada',
    dbrRoom: 'Margen DBR mensual disponible (50%)',
    cardUnlock: 'Cerrar tarjetas libera capacidad adicional',
    affordCta: 'Confirmar mi presupuesto preaprobado',
    loanBalance: 'Saldo pendiente actual',
    currentRate: 'Tipo actual (%)',
    targetRate: 'Nuevo tipo orientativo (%)',
    yearsLeft: 'Plazo restante',
    monthlySave: 'Ahorro mensual estimado',
    exitCap: 'Tope salida CBUAE (1% o 10.000 AED + IVA)',
    breakeven: 'Punto de equilibrio estimado',
    netThreeYr: 'Ahorro neto a 3 años tras gastos',
    monthsUnit: 'meses',
    buyoutCta: 'Solicitar auditoría de refinanciación',
  },
};

const RESIDENCY_ORDER: ResidencyKey[] = ['resident', 'national', 'non-resident'];
const PLANNING_RATE = 4.19;

export default function QuickEstimatorBand() {
  const { locale, currency, setCurrency, formatMoney } = useLocaleCurrency();
  const L = LABELS[locale];

  const [mode, setMode] = useState<CalcMode>('mortgage');

  // Mode 1: Mortgage & 4% DLD
  const [residency, setResidency] = useState<ResidencyKey>('resident');
  const [price, setPrice] = useState(2_000_000);
  const [downPct, setDownPct] = useState(20);
  const [years, setYears] = useState(25);

  // Mode 2: Affordability (50% DBR)
  const [salary, setSalary] = useState(40_000);
  const [existingEmis, setExistingEmis] = useState(2_500);
  const [cardLimits, setCardLimits] = useState(40_000);
  const [affordYears, setAffordYears] = useState(25);

  // Mode 3: Buyout / Refinance
  const [balance, setBalance] = useState(1_600_000);
  const [currentRate, setCurrentRate] = useState(5.95);
  const [newRate, setNewRate] = useState(4.19);
  const [yearsLeft, setYearsLeft] = useState(20);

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

  const mortgageRes = useMemo(() => {
    const ctc = cashToClose({ price, downPct: safeDownPct, agency: true, offPlanHandover: false });
    const monthly = emi(ctc.loan, PLANNING_RATE, years);
    const feesOnly = ctc.total - ctc.down;
    return { ctc, monthly, feesOnly, ltv: 100 - safeDownPct };
  }, [price, safeDownPct, years]);

  const affordRes = useMemo(() => {
    const base = borrowingPower({ salary, existingEmis, cardLimits, years: affordYears });
    const noCards = borrowingPower({ salary, existingEmis, cardLimits: 0, years: affordYears });
    const maxBudget = Math.round(base.maxLoan / 0.8);
    const cardBonus = Math.max(0, Math.round(noCards.maxLoan - base.maxLoan));
    return { ...base, maxBudget, cardBonus };
  }, [salary, existingEmis, cardLimits, affordYears]);

  const buyoutRes = useMemo(() => {
    const res = buyoutSavings({ balance, currentRate, newRate, yearsLeft });
    return { ...res, exitFee: earlySettlementFee(balance) };
  }, [balance, currentRate, newRate, yearsLeft]);

  const ctaHref =
    mode === 'mortgage'
      ? `/get-started?residency=${residency}&price=${price}&down=${safeDownPct}&years=${years}`
      : mode === 'affordability'
        ? `/get-started?goal=pre-approval&salary=${salary}&budget=${affordRes.maxBudget}`
        : `/get-started?goal=refinance&balance=${balance}`;

  const deepCalcHref =
    mode === 'mortgage'
      ? '/calculators/mortgage-calculator'
      : mode === 'affordability'
        ? '/calculators/dbr-borrowing-power'
        : '/calculators/buyout-refinance-savings';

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

        {/* Huspy-inspired 3-mode calculator switcher */}
        <div className="pm-mode-bar mt-8" role="tablist" aria-label="Calculator tools">
          {(
            [
              ['mortgage', Calculator, L.tabs[0]],
              ['affordability', Gauge, L.tabs[1]],
              ['buyout', RefreshCw, L.tabs[2]],
            ] as const
          ).map(([key, Icon, label]) => {
            const active = mode === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setMode(key)}
                className={`pm-mode-tab ${active ? 'is-on' : ''}`}
              >
                <Icon size={15} aria-hidden="true" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>

        <div className="pm-est mt-5">
          {/* LEFT: Clean tactile inputs */}
          <div className="pm-est__inputs">
            {mode === 'mortgage' && (
              <>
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
                        {safeDownPct}% · {formatMoney(mortgageRes.ctc.down)}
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
              </>
            )}

            {mode === 'affordability' && (
              <>
                <div>
                  <div className="flex items-baseline justify-between gap-3">
                    <label htmlFor="est-salary" className="pm-est__label">
                      {L.monthlyIncome}
                    </label>
                    <span className="num text-[18px] font-semibold text-[#0e2238]">{formatMoney(salary)}</span>
                  </div>
                  <input
                    id="est-salary"
                    type="range"
                    min={15_000}
                    max={200_000}
                    step={2_500}
                    value={salary}
                    onChange={(e) => setSalary(Number(e.target.value))}
                    className="pm-range mt-3 w-full"
                  />
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <label htmlFor="est-loans" className="pm-est__label">
                        {L.existingLoans}
                      </label>
                      <span className="num text-[16px] font-semibold text-[#0e2238]">{formatMoney(existingEmis)}</span>
                    </div>
                    <input
                      id="est-loans"
                      type="range"
                      min={0}
                      max={40_000}
                      step={500}
                      value={existingEmis}
                      onChange={(e) => setExistingEmis(Number(e.target.value))}
                      className="pm-range mt-3 w-full"
                    />
                  </div>

                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <label htmlFor="est-cards" className="pm-est__label">
                        {L.cardLimits}
                      </label>
                      <span className="num text-[16px] font-semibold text-[#0e2238]">{formatMoney(cardLimits)}</span>
                    </div>
                    <input
                      id="est-cards"
                      type="range"
                      min={0}
                      max={200_000}
                      step={5_000}
                      value={cardLimits}
                      onChange={(e) => setCardLimits(Number(e.target.value))}
                      className="pm-range mt-3 w-full"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <label htmlFor="est-afford-years" className="pm-est__label">
                      {L.tenure}
                    </label>
                    <span className="num text-[16px] font-semibold text-[#0e2238]">
                      {affordYears} {L.years}
                    </span>
                  </div>
                  <input
                    id="est-afford-years"
                    type="range"
                    min={5}
                    max={25}
                    step={1}
                    value={affordYears}
                    onChange={(e) => setAffordYears(Number(e.target.value))}
                    className="pm-range mt-3 w-full"
                  />
                  <p className="mt-2 text-[12.5px] leading-relaxed text-[#566275]">{L.cardHint}</p>
                </div>
              </>
            )}

            {mode === 'buyout' && (
              <>
                <div>
                  <div className="flex items-baseline justify-between gap-3">
                    <label htmlFor="est-balance" className="pm-est__label">
                      {L.loanBalance}
                    </label>
                    <span className="num text-[18px] font-semibold text-[#0e2238]">{formatMoney(balance)}</span>
                  </div>
                  <input
                    id="est-balance"
                    type="range"
                    min={500_000}
                    max={10_000_000}
                    step={50_000}
                    value={balance}
                    onChange={(e) => setBalance(Number(e.target.value))}
                    className="pm-range mt-3 w-full"
                  />
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <label htmlFor="est-cur-rate" className="pm-est__label">
                        {L.currentRate}
                      </label>
                      <span className="num text-[16px] font-semibold text-[#0e2238]">{currentRate.toFixed(2)}%</span>
                    </div>
                    <input
                      id="est-cur-rate"
                      type="range"
                      min={4.0}
                      max={7.5}
                      step={0.05}
                      value={currentRate}
                      onChange={(e) => setCurrentRate(Number(e.target.value))}
                      className="pm-range mt-3 w-full"
                    />
                  </div>

                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <label htmlFor="est-new-rate" className="pm-est__label">
                        {L.targetRate}
                      </label>
                      <span className="num text-[16px] font-semibold text-[#0e2238]">{newRate.toFixed(2)}%</span>
                    </div>
                    <input
                      id="est-new-rate"
                      type="range"
                      min={3.5}
                      max={5.75}
                      step={0.05}
                      value={newRate}
                      onChange={(e) => setNewRate(Number(e.target.value))}
                      className="pm-range mt-3 w-full"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <label htmlFor="est-rem-years" className="pm-est__label">
                      {L.yearsLeft}
                    </label>
                    <span className="num text-[16px] font-semibold text-[#0e2238]">
                      {yearsLeft} {L.years}
                    </span>
                  </div>
                  <input
                    id="est-rem-years"
                    type="range"
                    min={5}
                    max={25}
                    step={1}
                    value={yearsLeft}
                    onChange={(e) => setYearsLeft(Number(e.target.value))}
                    className="pm-range mt-3 w-full"
                  />
                </div>
              </>
            )}

            <div className="border-t border-[#e2e5ea] pt-4">
              <Link href={deepCalcHref} className="pm-link text-[14px]">
                {L.allCalcs}
                <ArrowRight size={14} aria-hidden="true" className="rtl:rotate-180" />
              </Link>
            </div>
          </div>

          {/* RIGHT: Deep Harbour Navy Output Card */}
          <div className="pm-est__out">
            {mode === 'mortgage' && (
              <div>
                <p className="text-[13.5px] font-medium text-white/70">{L.monthlyEst}</p>
                <p className="num mt-2 font-display text-[clamp(2.2rem,3.6vw,3.1rem)] font-semibold leading-none tracking-[-0.03em] text-white">
                  {formatMoney(mortgageRes.monthly)}
                </p>
                <dl className="mt-7 space-y-3.5 border-t border-white/15 pt-6 text-[14px]">
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-white/70">{L.loanAmount}</dt>
                    <dd className="num font-semibold text-white">
                      {formatMoney(mortgageRes.ctc.loan)} ({mortgageRes.ltv}% LTV)
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-white/70">{L.dldLine}</dt>
                    <dd className="num font-semibold text-[#e3cb9c]">{formatMoney(mortgageRes.feesOnly)}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 border-t border-white/15 pt-3.5">
                    <dt className="font-medium text-white">{L.upfrontCash}</dt>
                    <dd className="num font-semibold text-white">{formatMoney(mortgageRes.ctc.total)}</dd>
                  </div>
                </dl>
              </div>
            )}

            {mode === 'affordability' && (
              <div>
                <p className="text-[13.5px] font-medium text-white/70">{L.maxBudget}</p>
                <p className="num mt-2 font-display text-[clamp(2.2rem,3.6vw,3.1rem)] font-semibold leading-none tracking-[-0.03em] text-white">
                  {formatMoney(affordRes.maxBudget)}
                </p>
                <dl className="mt-7 space-y-3.5 border-t border-white/15 pt-6 text-[14px]">
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-white/70">{L.maxLoan}</dt>
                    <dd className="num font-semibold text-white">{formatMoney(affordRes.maxLoan)}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-white/70">{L.dbrRoom}</dt>
                    <dd className="num font-semibold text-[#e3cb9c]">{formatMoney(affordRes.available)}</dd>
                  </div>
                  {affordRes.cardBonus > 0 && (
                    <div className="flex items-center justify-between gap-4 border-t border-white/15 pt-3.5">
                      <dt className="text-white/80">{L.cardUnlock}</dt>
                      <dd className="num font-semibold text-[#e3cb9c]">+{formatMoney(affordRes.cardBonus)}</dd>
                    </div>
                  )}
                </dl>
              </div>
            )}

            {mode === 'buyout' && (
              <div>
                <p className="text-[13.5px] font-medium text-white/70">{L.monthlySave}</p>
                <p className="num mt-2 font-display text-[clamp(2.2rem,3.6vw,3.1rem)] font-semibold leading-none tracking-[-0.03em] text-white">
                  {buyoutRes.monthly > 0 ? formatMoney(buyoutRes.monthly) : formatMoney(0)}
                </p>
                <dl className="mt-7 space-y-3.5 border-t border-white/15 pt-6 text-[14px]">
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-white/70">{L.exitCap}</dt>
                    <dd className="num font-semibold text-white">{formatMoney(buyoutRes.exitFee)}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-white/70">{L.breakeven}</dt>
                    <dd className="num font-semibold text-[#e3cb9c]">
                      {Number.isFinite(buyoutRes.breakEvenMonths) ? `${buyoutRes.breakEvenMonths} ${L.monthsUnit}` : '—'}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 border-t border-white/15 pt-3.5">
                    <dt className="font-medium text-white">{L.netThreeYr}</dt>
                    <dd className="num font-semibold text-white">
                      {buyoutRes.net > 0 ? formatMoney(buyoutRes.net) : formatMoney(0)}
                    </dd>
                  </div>
                </dl>
              </div>
            )}

            <div className="mt-8 space-y-4">
              <Link href={ctaHref} className="pm-btn pm-btn--light w-full">
                {mode === 'mortgage' ? L.cta : mode === 'affordability' ? L.affordCta : L.buyoutCta}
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
