'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { CheckCircle2, FileCheck2, Landmark, Lock, ShieldCheck, SlidersHorizontal } from 'lucide-react';
import { useBenchmark } from '@/components/StartupExperience';
import { useLocaleCurrency } from '@/components/LocaleCurrencyContext';
import { LICENCE } from '@/data/site';
import type { LocaleCode } from '@/data/i18n';

type TabKey = 'overview' | 'offers' | 'vault';

type LaptopCopy = {
  portalUrl: string;
  liveBadge: string;
  eiborLabel: string;
  tabs: Record<TabKey, string>;
  kpis: [string, string, string][];
  dbrTitle: string;
  dbrSub: string;
  dbrUsed: string;
  dbrCap: string;
  dbrBuffer: string;
  cashSheetLabel: string;
  cashSheetBadge: string;
  offersHead: string;
  offers: { name: string; meta: string; status: string }[];
  offersFoot: string;
  vaultHead: string;
  docs: { label: string; badge: string }[];
  stages: string[];
  footerNote: string;
};

const COPY: Record<LocaleCode, LaptopCopy> = {
  en: {
    portalUrl: 'portal.betterwaymortgages.com',
    liveBadge: '24-Bank Panel',
    eiborLabel: '3M EIBOR',
    tabs: { overview: 'Eligibility & DBR', offers: '24-Bank Offers', vault: 'Document Vault' },
    kpis: [
      ['Max LTV', '80%', 'Resident · 85% National'],
      ['CBUAE DBR Cap', '50%', 'Pre-screened upfront'],
      ['Advisory Fee', 'AED 0', 'Lender-paid on closing'],
    ],
    dbrTitle: 'CBUAE 50% DBR Headroom Audit',
    dbrSub: 'Includes 5% credit-card limit rule before any bank credit pull',
    dbrUsed: '34% allocated',
    dbrCap: '50% statutory cap',
    dbrBuffer: '16% safe buffer',
    cashSheetLabel: '4% DLD, mortgage reg & trustee sheet',
    cashSheetBadge: 'Itemized',
    offersHead: 'Side-by-Side Written KFS Comparison',
    offers: [
      { name: 'Conventional Fixed · 3 Yr', meta: '3M EIBOR revert margin & floor audited', status: 'Shortlisted' },
      { name: 'Islamic Ijara · 3 Yr', meta: 'Shariah-compliant · Takaful reviewed', status: 'Shortlisted' },
      { name: 'Conventional Fixed · 5 Yr', meta: '1% / AED 10k CBUAE exit cap verified', status: 'Compared' },
    ],
    offersFoot: 'One structured file matched across 24 licensed UAE banks',
    vaultHead: 'Pre-Approval Verification Vault',
    docs: [
      { label: 'Emirates ID & Passport Copy', badge: 'Verified' },
      { label: '6-Month Bank Statements', badge: 'Verified' },
      { label: 'Salary / Income Certificate', badge: 'Verified' },
      { label: 'AECB Pre-Screen & Form F Clause', badge: 'Ready' },
    ],
    stages: ['Eligibility', '24-Bank KFS', 'Valuation', 'DLD Keys'],
    footerNote: `Betterway OS · Encrypted · DET Licence #${LICENCE.number}`,
  },
  ar: {
    portalUrl: 'portal.betterwaymortgages.com',
    liveBadge: '24 بنكاً إماراتياً',
    eiborLabel: 'إيبور 3 أشهر',
    tabs: { overview: 'الأهلية وDBR', offers: 'عروض 24 بنكاً', vault: 'خزنة المستندات' },
    kpis: [
      ['أقصى تمويل LTV', '80%', 'مقيم · 85% مواطن'],
      ['سقف عبء الدين', '50%', 'فحص مسبق قبل التقديم'],
      ['رسوم الاستشارة', '0 درهم', 'البنك يدفع عند الإتمام'],
    ],
    dbrTitle: 'تدقيق هامش عبء الدين 50% (المصرف المركزي)',
    dbrSub: 'يشمل قاعدة 5% من حدود البطاقات الائتمانية قبل أي استعلام بنكي',
    dbrUsed: '34% مستخدم',
    dbrCap: '50% الحد القانوني',
    dbrBuffer: '16% هامش أمان',
    cashSheetLabel: 'جدول رسوم 4% DLD والتسجيل وأمين التسجيل',
    cashSheetBadge: 'مفصّل',
    offersHead: 'مقارنة مكتوبة لبيان الحقائق الرئيسية (KFS)',
    offers: [
      { name: 'تمويل تقليدي ثابت · 3 سنوات', meta: 'تدقيق هامش EIBOR بعد الفترة الثابتة', status: 'مرشّح' },
      { name: 'إجارة إسلامية · 3 سنوات', meta: 'متوافق مع الشريعة · مراجعة التكافل', status: 'مرشّح' },
      { name: 'تمويل ثابت · 5 سنوات', meta: 'التحقق من سقف السداد المبكر 1% / 10 آلاف', status: 'مقارن' },
    ],
    offersFoot: 'ملف واحد منظم يُعرض على 24 بنكاً مرخصاً في الإمارات',
    vaultHead: 'خزنة التحقق للموافقة المبدئية',
    docs: [
      { label: 'الهوية الإماراتية وجواز السفر', badge: 'مُتحقَّق' },
      { label: 'كشف حساب بنكي لآخر 6 أشهر', badge: 'مُتحقَّق' },
      { label: 'شهادة راتب / إثبات دخل', badge: 'مُتحقَّق' },
      { label: 'فحص AECB وبند حماية Form F', badge: 'جاهز' },
    ],
    stages: ['الأهلية', 'مقارنة البنوك', 'التقييم', 'المفاتيح'],
    footerNote: `Betterway OS · مشفّر · رخصة DET #${LICENCE.number}`,
  },
  ru: {
    portalUrl: 'portal.betterwaymortgages.com',
    liveBadge: '24 банка ОАЭ',
    eiborLabel: '3M EIBOR',
    tabs: { overview: 'Лимит DBR', offers: '24 банка', vault: 'Документы' },
    kpis: [
      ['Макс. LTV', '80%', 'Резидент · 85% гражданин'],
      ['Потолок DBR', '50%', 'Проверка до подачи'],
      ['Комиссия', '0 AED', 'Платит банк'],
    ],
    dbrTitle: 'Аудит лимита 50% DBR ЦБ ОАЭ',
    dbrSub: 'Учитывает 5% от лимитов карт до запроса в банк',
    dbrUsed: '34% занято',
    dbrCap: '50% норма ЦБ',
    dbrBuffer: '16% запас',
    cashSheetLabel: 'Смета 4% DLD, регистрации и trustee',
    cashSheetBadge: 'Готово',
    offersHead: 'Письменное сравнение KFS банков',
    offers: [
      { name: 'Классическая фикс · 3 года', meta: 'Аудит маржи 3M EIBOR после фикса', status: 'В шорт-листе' },
      { name: 'Исламская Иджара · 3 года', meta: 'Соответствие шариату · аудит страхования', status: 'В шорт-листе' },
      { name: 'Фикс · 5 лет', meta: 'Лимит досрочного погашения 1% / 10k AED', status: 'Сравнено' },
    ],
    offersFoot: 'Одна заявка в 24 лицензированных банка ОАЭ',
    vaultHead: 'Хранилище проверки документов',
    docs: [
      { label: 'Emirates ID и паспорт', badge: 'Проверено' },
      { label: 'Выписка из банка за 6 мес.', badge: 'Проверено' },
      { label: 'Справка о доходах', badge: 'Проверено' },
      { label: 'Проверка AECB и оговорка Form F', badge: 'Готово' },
    ],
    stages: ['Оценка', '24 банка', 'Оценка объекта', 'DLD'],
    footerNote: `Betterway OS · Шифрование · DET #${LICENCE.number}`,
  },
  zh: {
    portalUrl: 'portal.betterwaymortgages.com',
    liveBadge: '24家持牌银行',
    eiborLabel: '3M EIBOR',
    tabs: { overview: '资格与DBR', offers: '24家银行对比', vault: '资料审核' },
    kpis: [
      ['最高成数 LTV', '80%', '居民 · 85% 阿联酋公民'],
      ['央行 DBR 上限', '50%', '递件前提前预审'],
      ['顾问服务费', 'AED 0', '银行放款结算'],
    ],
    dbrTitle: '阿联酋央行 50% DBR 负债空间评估',
    dbrSub: '递交前计入信用卡额度 5% 规则，避免无效征信查询',
    dbrUsed: '已用 34%',
    dbrCap: '50% 法定上限',
    dbrBuffer: '16% 安全余量',
    cashSheetLabel: '4% DLD、按揭登记与托管费用明细',
    cashSheetBadge: '已列明',
    offersHead: '银行书面关键事实表 (KFS) 对比',
    offers: [
      { name: '传统固定利率 · 3年', meta: '核查 3M EIBOR 后期加点与利率下限', status: '精选' },
      { name: '伊斯兰 Ijara · 3年', meta: '合规结构 · 保险条款逐项审核', status: '精选' },
      { name: '传统固定利率 · 5年', meta: '核验央行 1% / 1万迪拉姆提前还款上限', status: '已对比' },
    ],
    offersFoot: '一套规范资料直连24家阿联酋持牌银行',
    vaultHead: '预批材料安全审核库',
    docs: [
      { label: '阿联酋身份证与护照', badge: '已验证' },
      { label: '近6个月银行流水', badge: '已验证' },
      { label: '收入证明 / 营业执照', badge: '已验证' },
      { label: 'AECB 预检与 Form F 条款', badge: '就绪' },
    ],
    stages: ['资格审查', '银行比价', '独立估值', 'DLD过户'],
    footerNote: `Betterway OS · 加密保护 · DET #${LICENCE.number}`,
  },
  fr: {
    portalUrl: 'portal.betterwaymortgages.com',
    liveBadge: '24 banques EAU',
    eiborLabel: 'EIBOR 3M',
    tabs: { overview: 'Éligibilité DBR', offers: 'Offres 24 banques', vault: 'Coffre docs' },
    kpis: [
      ['LTV max', '80%', 'Résident · 85% National'],
      ['Plafond DBR', '50%', 'Audité en amont'],
      ['Honoraires', '0 AED', 'Réglés par la banque'],
    ],
    dbrTitle: 'Audit du plafond DBR 50 % (CBUAE)',
    dbrSub: 'Intègre la règle des 5 % de limite carte avant toute demande',
    dbrUsed: '34 % utilisés',
    dbrCap: '50 % plafond légal',
    dbrBuffer: '16 % de marge',
    cashSheetLabel: 'Feuille de frais 4 % DLD, enregistrement & trustee',
    cashSheetBadge: 'Détaillé',
    offersHead: 'Comparatif écrit KFS côte à côte',
    offers: [
      { name: 'Fixe conventionnel · 3 ans', meta: 'Marge EIBOR 3M post-fixe auditée', status: 'Retenu' },
      { name: 'Ijara islamique · 3 ans', meta: 'Structure conforme · Takaful vérifié', status: 'Retenu' },
      { name: 'Fixe conventionnel · 5 ans', meta: 'Plafond sortie 1 % / 10k AED vérifié', status: 'Comparé' },
    ],
    offersFoot: 'Un seul dossier structuré auprès de 24 banques agréées',
    vaultHead: 'Coffre de vérification pré-approbation',
    docs: [
      { label: 'Emirates ID & Passeport', badge: 'Vérifié' },
      { label: 'Relevés bancaires (6 mois)', badge: 'Vérifié' },
      { label: 'Certificat de revenus', badge: 'Vérifié' },
      { label: 'Pré-contrôle AECB & clause Form F', badge: 'Prêt' },
    ],
    stages: ['Éligibilité', 'KFS 24 banques', 'Évaluation', 'DLD'],
    footerNote: `Betterway OS · Chiffré · Licence DET #${LICENCE.number}`,
  },
  es: {
    portalUrl: 'portal.betterwaymortgages.com',
    liveBadge: '24 bancos EAU',
    eiborLabel: 'EIBOR 3M',
    tabs: { overview: 'Capacidad DBR', offers: 'Ofertas 24 bancos', vault: 'Documentos' },
    kpis: [
      ['LTV máx.', '80%', 'Residente · 85% Nacional'],
      ['Límite DBR', '50%', 'Auditado previamente'],
      ['Honorarios', '0 AED', 'Pagados por el banco'],
    ],
    dbrTitle: 'Auditoría de margen DBR 50% (CBUAE)',
    dbrSub: 'Incluye regla del 5% en límites de tarjeta antes de aplicar',
    dbrUsed: '34% asignado',
    dbrCap: '50% tope legal',
    dbrBuffer: '16% colchón',
    cashSheetLabel: 'Desglose 4% DLD, registro hipotecario y trustee',
    cashSheetBadge: 'Detallado',
    offersHead: 'Comparativa escrita KFS paso a paso',
    offers: [
      { name: 'Fijo convencional · 3 años', meta: 'Margen EIBOR 3M posterior auditado', status: 'Preseleccionado' },
      { name: 'Ijara islámica · 3 años', meta: 'Estructura Shariah · Takaful revisado', status: 'Preseleccionado' },
      { name: 'Fijo convencional · 5 años', meta: 'Tope salida CBUAE 1% / 10k AED validado', status: 'Comparado' },
    ],
    offersFoot: 'Un expediente estructurado ante 24 bancos con licencia',
    vaultHead: 'Bóveda de verificación preaprobación',
    docs: [
      { label: 'Emirates ID y Pasaporte', badge: 'Verificado' },
      { label: 'Extractos bancarios (6 meses)', badge: 'Verificado' },
      { label: 'Certificado de ingresos', badge: 'Verificado' },
      { label: 'Pre-chequeo AECB y cláusula Form F', badge: 'Listo' },
    ],
    stages: ['Elegibilidad', 'KFS 24 bancos', 'Tasación', 'DLD'],
    footerNote: `Betterway OS · Cifrado · Licencia DET #${LICENCE.number}`,
  },
};

const TAB_ORDER: { key: TabKey; icon: typeof SlidersHorizontal }[] = [
  { key: 'overview', icon: SlidersHorizontal },
  { key: 'offers', icon: Landmark },
  { key: 'vault', icon: FileCheck2 },
];

export default function HeroDashboardLaptop() {
  const { data } = useBenchmark();
  const { locale } = useLocaleCurrency();
  const reduce = useReducedMotion();
  const c = COPY[locale];
  const [tab, setTab] = useState<TabKey>('overview');
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reduce || paused) return;
    const id = window.setInterval(() => {
      setTab((prev) => {
        const idx = TAB_ORDER.findIndex((t) => t.key === prev);
        return TAB_ORDER[(idx + 1) % TAB_ORDER.length].key;
      });
    }, 5600);
    return () => window.clearInterval(id);
  }, [reduce, paused]);

  const eibor3m = `${(Number.isFinite(data.latest.threeMonth) ? data.latest.threeMonth : 4.21).toFixed(2)}%`;

  return (
    <div
      className="nxh-laptop"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-label="Betterway OS client mortgage dashboard preview"
    >
      {/* Precision Machined Display Lid */}
      <div className="nxh-laptop__lid">
        <div className="nxh-laptop__notch" aria-hidden="true" />

        {/* Inner Warm-Ivory Executive Portal Screen */}
        <div className="nxh-laptop__screen">
          {/* Browser / Portal Chrome */}
          <div className="nxh-laptop__chrome">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-[#e5d8c5]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#d8c4a6]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#0e6954]/55" />
            </div>

            <div className="nxh-laptop__url">
              <Lock size={10} className="shrink-0 text-[#0e6954]" aria-hidden="true" />
              <span className="truncate">{c.portalUrl}</span>
            </div>

            <div className="hidden items-center gap-1.5 rounded-full border border-[#dedad0] bg-[#fbfaf7] px-2.5 py-0.5 text-[10.5px] font-semibold text-[#070e1a] sm:inline-flex">
              <span className="h-1.5 w-1.5 rounded-full bg-[#0e6954]" aria-hidden="true" />
              <span>{c.eiborLabel}</span>
              <strong className="num text-[#7c5b37]">{eibor3m}</strong>
            </div>
          </div>

          {/* Portal Header & View Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e6e1d7] bg-[#f6f4ee] px-4 py-2.5">
            <div className="flex items-center gap-2">
              <span className="inline-grid h-6 w-6 place-items-center rounded-[7px] bg-[#171c19] text-[#f3d27a]">
                <ShieldCheck size={13} strokeWidth={2.2} aria-hidden="true" />
              </span>
              <span className="font-display text-[12px] font-bold tracking-[-0.015em] text-[#070e1a]">
                Betterway Portal
              </span>
              <span className="rounded-full bg-[#0e6954]/10 px-2 py-0.5 text-[10px] font-bold text-[#0e6954]">
                {c.liveBadge}
              </span>
            </div>

            <div className="bw-carousel flex max-w-full items-center gap-0.5 overflow-x-auto rounded-full border border-[#dedad0] bg-[#fbfaf7] p-0.5" role="tablist">
              {TAB_ORDER.map(({ key, icon: Icon }) => {
                const active = tab === key;
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setPaused(true);
                      setTab(key);
                    }}
                    className={`inline-flex cursor-pointer items-center gap-1 whitespace-nowrap rounded-full px-2 py-1 text-[9.5px] font-semibold transition sm:px-2.5 sm:text-[10.5px] ${
                      active
                        ? 'bg-[#171c19] text-white'
                        : 'text-[#475569] hover:text-[#070e1a]'
                    }`}
                  >
                    <Icon size={10} className="hidden shrink-0 sm:inline" aria-hidden="true" />
                    <span>{c.tabs[key]}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Animated Dashboard Body */}
          <div className="min-h-[244px] bg-[#fbfaf7] p-4 sm:p-5">
            <AnimatePresence mode="wait" initial={false}>
              {tab === 'overview' && (
                <motion.div
                  key="overview"
                  initial={reduce ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.24 }}
                  className="space-y-3.5"
                >
                  <div className="grid grid-cols-3 gap-2.5">
                    {c.kpis.map(([label, val, sub]) => (
                      <div key={label} className="rounded-[12px] border border-[#e6e1d7] bg-[#f6f4ee] px-2.5 py-2.5 sm:px-3">
                        <p className="truncate text-[9.5px] font-semibold uppercase tracking-[0.06em] text-[#525f70] sm:text-[10px]">
                          {label}
                        </p>
                        <p className="num mt-1 font-display text-[17px] font-bold leading-none text-[#070e1a] sm:text-[21px]">
                          {val}
                        </p>
                        <p className="mt-1 truncate text-[9.5px] text-[#525f70] sm:text-[10px]">{sub}</p>
                      </div>
                    ))}
                  </div>

                  {/* 50% DBR Headroom Visualizer */}
                  <div className="rounded-[13px] border border-[#e6e1d7] bg-white p-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <p className="font-display text-[12.5px] font-bold text-[#070e1a]">{c.dbrTitle}</p>
                        <p className="text-[10.5px] text-[#525f70]">{c.dbrSub}</p>
                      </div>
                      <span className="shrink-0 rounded-full bg-[#0e6954]/10 px-2.5 py-0.5 text-[10px] font-bold text-[#0e6954] sm:text-[10.5px]">
                        {c.dbrBuffer}
                      </span>
                    </div>

                    <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-[#ece7dc]">
                      <div className="flex h-full w-full">
                        <span className="h-full w-[58%] rounded-s-full bg-[#171c19]" />
                        <span className="h-full w-[16%] bg-[#7c5b37]" />
                        <span className="h-full w-[16%] bg-[#0e6954]/30" />
                      </div>
                    </div>

                    <div className="mt-2 flex items-center justify-between text-[10.5px] font-semibold">
                      <span className="text-[#070e1a]">{c.dbrUsed}</span>
                      <span className="text-[#7c5b37]">{c.dbrCap}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 rounded-[11px] border border-[#e6e1d7] bg-[#f6f4ee] px-3 py-2.5">
                    <span className="flex min-w-0 flex-1 items-center gap-2 text-[11px] font-semibold text-[#070e1a] sm:text-[11.5px]">
                      <CheckCircle2 size={14} className="shrink-0 text-[#0e6954]" aria-hidden="true" />
                      <span className="truncate">{c.cashSheetLabel}</span>
                    </span>
                    <span className="shrink-0 rounded-full bg-[#171c19] px-2.5 py-0.5 text-[10px] font-semibold text-[#f3d27a]">
                      {c.cashSheetBadge}
                    </span>
                  </div>
                </motion.div>
              )}

              {tab === 'offers' && (
                <motion.div
                  key="offers"
                  initial={reduce ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.24 }}
                  className="space-y-2.5"
                >
                  <p className="text-[11px] font-bold uppercase tracking-[0.11em] text-[#7c5b37]">{c.offersHead}</p>
                  {c.offers.map((o) => (
                    <div
                      key={o.name}
                      className="flex items-center justify-between gap-3 rounded-[12px] border border-[#e6e1d7] bg-white px-3.5 py-2.5"
                    >
                      <div className="min-w-0">
                        <p className="truncate font-display text-[12.5px] font-bold text-[#070e1a]">{o.name}</p>
                        <p className="truncate text-[10.5px] text-[#525f70]">{o.meta}</p>
                      </div>
                      <span className="shrink-0 rounded-full border border-[#0e6954]/25 bg-[#0e6954]/10 px-2.5 py-0.5 text-[10px] font-bold text-[#0e6954]">
                        {o.status}
                      </span>
                    </div>
                  ))}
                  <p className="pt-0.5 text-[11px] font-medium text-[#525f70]">{c.offersFoot}</p>
                </motion.div>
              )}

              {tab === 'vault' && (
                <motion.div
                  key="vault"
                  initial={reduce ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.24 }}
                  className="space-y-2.5"
                >
                  <p className="text-[11px] font-bold uppercase tracking-[0.11em] text-[#7c5b37]">{c.vaultHead}</p>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {c.docs.map((d) => (
                      <div
                        key={d.label}
                        className="flex items-center justify-between gap-2 rounded-[11px] border border-[#e6e1d7] bg-white px-3 py-2.5"
                      >
                        <span className="truncate text-[11px] font-semibold text-[#070e1a]">{d.label}</span>
                        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#0e6954]/10 px-2 py-0.5 text-[9.5px] font-bold text-[#0e6954]">
                          <CheckCircle2 size={10} aria-hidden="true" />
                          {d.badge}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* 4-Stage Milestone Bar */}
                  <div className="grid grid-cols-4 gap-1.5 pt-1.5">
                    {c.stages.map((st, idx) => (
                      <div
                        key={st}
                        className={`rounded-[9px] border px-2 py-1.5 text-center text-[10px] font-semibold ${
                          idx < 2
                            ? 'border-[#171c19] bg-[#171c19] text-white'
                            : 'border-[#e6e1d7] bg-[#f6f4ee] text-[#525f70]'
                        }`}
                      >
                        <span className="num me-1 opacity-75">0{idx + 1}</span>
                        <span className="truncate">{st}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Screen Footer Bar */}
          <div className="flex items-center justify-between border-t border-[#e6e1d7] bg-[#f6f4ee] px-4 py-2 text-[10px] font-medium text-[#525f70]">
            <span className="truncate">{c.footerNote}</span>
            <span className="num shrink-0 font-semibold text-[#070e1a]">CBUAE · DLD</span>
          </div>
        </div>
      </div>

      {/* Machined Brushed Aluminum Unibody Base Deck */}
      <div className="nxh-laptop__base" aria-hidden="true">
        <span className="nxh-laptop__scoop" />
      </div>
      <div className="nxh-laptop__shadow" aria-hidden="true" />
    </div>
  );
}
