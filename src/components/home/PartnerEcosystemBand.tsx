'use client';

import Link from 'next/link';
import { ArrowRight, Check, Cpu, Minus, Smartphone } from 'lucide-react';
import { useLocaleCurrency } from '@/components/LocaleCurrencyContext';
import type { LocaleCode as Locale } from '@/data/i18n';

const COMPARE_COPY: Record<
  Locale,
  {
    title: string;
    sub: string;
    colFeature: string;
    colUs: string;
    colDirect: string;
    rows: [string, boolean, boolean][];
    cta: string;
  }
> = {
  en: {
    title: 'A better way to get a UAE mortgage',
    sub: 'One structured file compared across 24 licensed UAE banks instead of applying blindly to one branch.',
    colFeature: 'What you get',
    colUs: 'Betterway',
    colDirect: 'Direct to 1 bank',
    rows: [
      ['Compare 24 conventional & Islamic UAE banks side by side', true, false],
      ['CBUAE 50% DBR & credit-card limit pre-audit before AECB pull', true, false],
      ['Written fixed rate, EIBOR revert margin & floor comparison', true, false],
      ['Single document file with valuation, NOC & DLD transfer tracking', true, false],
      ['Formal mortgage submission & bank Final Offer Letter', true, true],
    ],
    cta: 'Compare Betterway vs going direct',
  },
  ar: {
    title: 'طريقة أفضل للحصول على تمويل عقاري في الإمارات',
    sub: 'ملف واحد منظم يُقارن عبر 24 بنكاً مرخصاً في الإمارات بدلاً من التقديم لفرع واحد فقط.',
    colFeature: 'ما تحصل عليه',
    colUs: 'بيترواي',
    colDirect: 'بنك واحد مباشرة',
    rows: [
      ['مقارنة 24 بنكاً تقليدياً وإسلامياً في الإمارات جنباً إلى جنب', true, false],
      ['فحص مسبق لسقف عبء الدين 50% وحدود البطاقات قبل الاستعلام', true, false],
      ['مقارنة مكتوبة للفائدة الثابتة وهامش EIBOR بعد الفترة الثابتة', true, false],
      ['ملف مستندات واحد مع متابعة التقييم وشهادة عدم الممانعة ونقل الملكية', true, false],
      ['تقديم الطلب الرسمي وخطاب العرض النهائي من البنك', true, true],
    ],
    cta: 'قارن بيترواي مقابل البنك المباشر',
  },
  ru: {
    title: 'Более разумный способ оформить ипотеку в ОАЭ',
    sub: 'Одно досье на 24 лицензированных банка вместо обращения вслепую в одно отделение.',
    colFeature: 'Что вы получаете',
    colUs: 'Betterway',
    colDirect: 'Напрямую в 1 банк',
    rows: [
      ['Сравнение 24 классических и исламских банков ОАЭ', true, false],
      ['Предварительный аудит DBR 50% и лимитов карт до запроса в AECB', true, false],
      ['Письменный разбор фикс-ставки, маржи EIBOR и минимального порога', true, false],
      ['Один пакет документов и контроль оценки, NOC и перевода DLD', true, false],
      ['Подача заявки и получение Final Offer Letter от банка', true, true],
    ],
    cta: 'Сравнить Betterway и прямой визит в банк',
  },
  zh: {
    title: '更省心的阿联酋房贷申请方式',
    sub: '一套规范材料横向筛选24家持牌银行，告别盲目向单一银行递件。',
    colFeature: '服务对比',
    colUs: 'Betterway',
    colDirect: '直连单一银行',
    rows: [
      ['横向对比24家传统与伊斯兰阿联酋持牌银行', true, false],
      ['调取 AECB 征信前预先审核 50% 负债比与信用卡额度', true, false],
      ['书面列明固定利率、后期 EIBOR 加点与利率下限', true, false],
      ['一套材料全程统筹估值、开发商 NOC 与 DLD 过户', true, false],
      ['提交正式按揭申请并获取银行最终批复函', true, true],
    ],
    cta: '查看 Betterway 对比单家银行',
  },
  fr: {
    title: 'Une meilleure façon d’obtenir un prêt aux Émirats',
    sub: 'Un dossier unique comparé auprès de 24 banques agréées plutôt qu’une démarche isolée dans une seule agence.',
    colFeature: 'Ce que vous obtenez',
    colUs: 'Betterway',
    colDirect: 'Direct 1 banque',
    rows: [
      ['Comparaison de 24 banques conventionnelles et islamiques', true, false],
      ['Pré-audit DBR 50 % et limites de cartes avant interrogation AECB', true, false],
      ['Comparatif écrit taux fixe, marge EIBOR post-fixe et plancher', true, false],
      ['Dossier unique avec suivi d’évaluation, NOC et transfert DLD', true, false],
      ['Soumission officielle et Final Offer Letter bancaire', true, true],
    ],
    cta: 'Comparer Betterway vs banque directe',
  },
  es: {
    title: 'Una mejor forma de conseguir tu hipoteca en EAU',
    sub: 'Un expediente único comparado entre 24 bancos con licencia en lugar de acudir a una sola sucursal.',
    colFeature: 'Qué obtienes',
    colUs: 'Betterway',
    colDirect: 'Directo a 1 banco',
    rows: [
      ['Comparativa de 24 bancos convencionales e islámicos en EAU', true, false],
      ['Auditoría previa de DBR 50% y tarjetas antes de consultar AECB', true, false],
      ['Desglose escrito de tipo fijo, margen EIBOR posterior y suelo', true, false],
      ['Un solo expediente con seguimiento de tasación, NOC y cierre DLD', true, false],
      ['Presentación formal y Final Offer Letter bancaria', true, true],
    ],
    cta: 'Comparar Betterway vs banco directo',
  },
};

export function ComparisonMatrixBand() {
  const { locale } = useLocaleCurrency();
  const C = COMPARE_COPY[locale];

  return (
    <section className="pm-section pm-section--tint" aria-labelledby="compare-matrix-title">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h2 id="compare-matrix-title" className="pm-h2">
              {C.title}
            </h2>
            <p className="mt-4 text-[16px] leading-[1.6] text-[#566275]">{C.sub}</p>
          </div>
          <Link href="/why-betterway-vs-direct-bank" className="pm-link">
            {C.cta}
            <ArrowRight size={15} aria-hidden="true" className="rtl:rotate-180" />
          </Link>
        </div>

        <div className="pm-matrix mt-10">
          <table className="w-full border-collapse text-start">
            <thead>
              <tr>
                <th scope="col" className="pm-matrix__th">
                  {C.colFeature}
                </th>
                <th scope="col" className="pm-matrix__th pm-matrix__th--us">
                  {C.colUs}
                </th>
                <th scope="col" className="pm-matrix__th text-center">
                  {C.colDirect}
                </th>
              </tr>
            </thead>
            <tbody>
              {C.rows.map(([label, us, direct]) => (
                <tr key={label} className="pm-matrix__row">
                  <th scope="row" className="pm-matrix__feature">
                    {label}
                  </th>
                  <td className="pm-matrix__cell pm-matrix__cell--us">
                    {us ? (
                      <span className="pm-matrix__check" aria-label="Included">
                        <Check size={14} strokeWidth={2.8} />
                      </span>
                    ) : (
                      <Minus size={16} className="mx-auto text-[#9aa3b0]" aria-label="Not included" />
                    )}
                  </td>
                  <td className="pm-matrix__cell text-center">
                    {direct ? (
                      <span className="pm-matrix__check pm-matrix__check--muted" aria-label="Included">
                        <Check size={14} strokeWidth={2.5} />
                      </span>
                    ) : (
                      <Minus size={16} className="mx-auto text-[#9aa3b0]" aria-label="Not included" />
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export function PartnerEcosystemBand() {
  const { t, ext } = useLocaleCurrency();

  return (
    <section className="pm-section" aria-labelledby="b2b-ecosystem-title">
      <div className="wrap">
        <div className="max-w-2xl">
          <h2 id="b2b-ecosystem-title" className="pm-h2">
            {t.suite.heading}
          </h2>
          <p className="mt-4 text-[16.5px] leading-[1.6] text-[#566275]">{t.suite.sub}</p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {/* Card 1: BetterHub for RERA Real Estate Agencies (Clean Architectural White) */}
          <article className="pm-b2b pm-b2b--light">
            <div>
              <span className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#1d3b5c]">
                <Smartphone size={16} aria-hidden="true" />
                {t.suite.betterHubTag}
              </span>
              <h3 className="mt-4 font-display text-[clamp(1.5rem,2.3vw,2rem)] font-semibold leading-tight tracking-[-0.025em] text-[#0e2238]">
                {t.suite.betterHubTitle}
              </h3>
              <p className="mt-3 text-[15.5px] leading-relaxed text-[#566275]">{t.suite.betterHubDesc}</p>

              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {ext.suiteUi.hubItems.map(([title, sub]) => (
                  <li key={title} className="rounded-[12px] border border-[#e2e5ea] bg-[#f8f9fb] p-3.5">
                    <p className="text-[13.5px] font-semibold text-[#0e2238]">{title}</p>
                    <p className="mt-1 text-[12.5px] leading-snug text-[#566275]">{sub}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link href="/hub" className="pm-btn pm-btn--primary">
                {t.suite.betterHubCta}
                <ArrowRight size={16} aria-hidden="true" className="rtl:rotate-180" />
              </Link>
              <Link href="/partners" className="pm-link">
                {ext.suiteUi.hubSecondaryCta}
                <ArrowRight size={14} aria-hidden="true" className="rtl:rotate-180" />
              </Link>
            </div>
          </article>

          {/* Card 2: BetterCore Brokerage Infrastructure (Deep Harbour Navy + Brass) */}
          <article className="pm-b2b pm-b2b--dark">
            <div>
              <span className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#e3cb9c]">
                <Cpu size={16} aria-hidden="true" />
                {t.suite.betterCoreTag}
              </span>
              <h3 className="mt-4 font-display text-[clamp(1.5rem,2.3vw,2rem)] font-semibold leading-tight tracking-[-0.025em] text-white">
                {t.suite.betterCoreTitle}
              </h3>
              <p className="mt-3 text-[15.5px] leading-relaxed text-white/75">{t.suite.betterCoreDesc}</p>

              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {ext.suiteUi.coreItems.map(([title, sub]) => (
                  <li key={title} className="rounded-[12px] border border-white/12 bg-white/[0.04] p-3.5">
                    <p className="text-[13.5px] font-semibold text-white">{title}</p>
                    <p className="mt-1 text-[12.5px] leading-snug text-white/65">{sub}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link href="/edge" className="pm-btn pm-btn--light">
                {t.suite.betterCoreCta}
                <ArrowRight size={16} aria-hidden="true" className="rtl:rotate-180" />
              </Link>
              <Link href="/portal/login" className="pm-btn pm-btn--outline-light">
                {ext.suiteUi.coreSecondaryCta}
              </Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
