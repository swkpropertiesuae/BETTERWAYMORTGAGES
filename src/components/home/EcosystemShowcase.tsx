'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, Pause, Play, ShieldCheck, Volume2, VolumeX } from 'lucide-react';
import { useReducedMotion } from '@/lib/use-reduced-motion';
import { useLocaleCurrency } from '@/components/LocaleCurrencyContext';
import { VideoBriefingModal } from '@/components/ui/MotionPrimitives';
import { PHOTOS, srcOf, srcSetOf } from '@/data/images';
import type { LocaleCode as Locale } from '@/data/i18n';

type AreaCard = {
  id: string;
  name: Record<Locale, string>;
  tag: Record<Locale, string>;
  detail: Record<Locale, string>;
  href: string;
  photo: typeof PHOTOS.heroDowntown | typeof PHOTOS.heroMarina | typeof PHOTOS.heroPalm;
};

const AREAS: AreaCard[] = [
  {
    id: 'downtown',
    name: {
      en: 'Downtown Dubai',
      ar: 'وسط مدينة دبي',
      ru: 'Даунтаун Дубай',
      zh: '迪拜市中心',
      fr: 'Downtown Dubaï',
      es: 'Downtown Dubái',
    },
    tag: {
      en: 'Ready & luxury residences',
      ar: 'عقارات جاهزة وفاخرة',
      ru: 'Готовое жильё премиум-класса',
      zh: '现房与高端住宅',
      fr: 'Résidences prêtes',
      es: 'Residencias listas',
    },
    detail: {
      en: 'Up to 80% expat LTV (85% UAE nationals) on properties up to AED 5M; Golden Visa eligible from AED 2M.',
      ar: 'تمويل حتى 80% للمقيمين و85% للمواطنين حتى 5 ملايين درهم؛ مؤهل للإقامة الذهبية من 2 مليون درهم.',
      ru: 'До 80% LTV для резидентов (85% для граждан ОАЭ) до 5 млн AED; Золотая виза от 2 млн AED.',
      zh: '500万迪拉姆以下房产外籍最高80% LTV（阿联酋籍85%）；200万迪拉姆起可申请黄金签证。',
      fr: 'Jusqu’à 80% LTV résidents (85% citoyens EAU) jusqu’à 5 M AED ; Golden Visa dès 2 M AED.',
      es: 'Hasta 80% LTV residentes (85% ciudadanos EAU) hasta 5 M AED; Golden Visa desde 2 M AED.',
    },
    href: '/areas/downtown-dubai',
    photo: PHOTOS.heroDowntown,
  },
  {
    id: 'marina',
    name: {
      en: 'Dubai Marina',
      ar: 'دبي مارينا',
      ru: 'Дубай Марина',
      zh: '迪拜码头',
      fr: 'Dubai Marina',
      es: 'Dubai Marina',
    },
    tag: {
      en: 'Waterfront apartments',
      ar: 'شقق بإطلالة بحرية',
      ru: 'Апартаменты у воды',
      zh: '海滨公寓社区',
      fr: 'Appartements front de mer',
      es: 'Apartamentos frente al mar',
    },
    detail: {
      en: 'High-liquidity secondary towers with fast DLD title-deed transfer and broad 24-bank valuation coverage.',
      ar: 'أبراج عالية السيولة في السوق الثانوي مع سرعة نقل سند الملكية وتغطية تقييم لدى 24 بنكاً.',
      ru: 'Высокая ликвидность, быстрый перевод права собственности DLD и оценка во всех 24 банках.',
      zh: '二手流动性高、DLD过户快捷，24家阿联酋银行广泛支持估值授信。',
      fr: 'Forte liquidité secondaire, transfert DLD rapide et large couverture d’évaluation bancaire.',
      es: 'Alta liquidez secundaria, transferencia DLD ágil y amplia cobertura de tasación bancaria.',
    },
    href: '/areas/dubai-marina',
    photo: PHOTOS.heroMarina,
  },
  {
    id: 'palm',
    name: {
      en: 'Palm Jumeirah',
      ar: 'نخلة جميرا',
      ru: 'Пальма Джумейра',
      zh: '朱美拉棕榈岛',
      fr: 'Palm Jumeirah',
      es: 'Palm Jumeirah',
    },
    tag: {
      en: 'Villas & trophy homes',
      ar: 'فلل ومنازل فاخرة',
      ru: 'Виллы и знаковые объекты',
      zh: '海滨别墅与地标宅邸',
      fr: 'Villas & biens d’exception',
      es: 'Villas y propiedades exclusivas',
    },
    detail: {
      en: 'Structured financing for high-value residences above AED 5M, non-resident buyers, and equity release.',
      ar: 'هيكلة تمويل للعقارات الفاخرة فوق 5 ملايين درهم ولغير المقيمين وإعادة التمويل.',
      ru: 'Структурирование ипотеки свыше 5 млн AED, для нерезидентов и рефинансирования.',
      zh: '专注500万迪拉姆以上高端豪宅、非居民按揭及净值套现方案定制。',
      fr: 'Financement structuré au-delà de 5 M AED, non-résidents et libération de fonds propres.',
      es: 'Financiación estructurada superior a 5 M AED, no residentes y refinanciación.',
    },
    href: '/areas/palm-jumeirah',
    photo: PHOTOS.heroPalm,
  },
];

const COPY: Record<
  Locale,
  {
    heading: string;
    sub: string;
    finTitle: string;
    finBody: string;
    finPoints: [string, string, string];
    finCta: string;
    finLink: string;
    watchFilm: string;
    propTitle: string;
    propBody: string;
    propCta: string;
    propLink: string;
    videoBadge: string;
    videoKicker: string;
    videoCaption: string;
  }
> = {
  en: {
    heading: 'Find it. Finance it. Close it.',
    sub: 'Independent 24-bank mortgage structuring, Dubai community guidance, and transfer coordination in one place.',
    finTitle: 'The right UAE mortgage, structured before you apply',
    finBody:
      'Compare conventional and Islamic offers across 24 licensed UAE lenders with written fixed, post-fixed EIBOR revert, and fee schedules upfront — at AED 0 advisory fee.',
    finPoints: [
      '24 licensed UAE banks screened in one file',
      'Fixed rate, EIBOR revert margin & floor audited upfront',
      'CBUAE 50% DBR & credit-card limits checked before submission',
    ],
    finCta: 'Get pre-approved',
    finLink: 'Live CBUAE EIBOR tracker',
    watchFilm: 'Watch briefing film',
    propTitle: 'Explore Dubai communities with a verified budget',
    propBody:
      'Know your exact loan ceiling, 4% DLD upfront cash, and lender policy by community before signing Form F or booking an off-plan handover.',
    propCta: 'Explore concierge desk',
    propLink: 'Browse 60 UAE communities',
    videoBadge: 'Betterway Dubai desk · Live reel',
    videoKicker: '24 UAE lenders · Conventional & Islamic',
    videoCaption: 'Written KFS & EIBOR revert audit',
  },
  ar: {
    heading: 'اختر العقار. موّله. أتمّ الصفقة.',
    sub: 'مقارنة مستقلة بين 24 بنكاً في الإمارات، وإرشاد لمناطق دبي، وتنسيق كامل حتى نقل الملكية.',
    finTitle: 'التمويل العقاري الأنسب في الإمارات قبل تقديم الطلب',
    finBody:
      'قارن عروض التمويل التقليدي والإسلامي لدى 24 بنكاً مرخصاً مع تفصيل الفائدة الثابتة والمتغيرة المرتبطة بـ EIBOR والرسوم مسبقاً — دون أي رسوم استشارة.',
    finPoints: [
      'فحص 24 بنكاً مرخصاً في الإمارات بملف واحد',
      'تدقيق هامش EIBOR بعد الفترة الثابتة والحد الأدنى مسبقاً',
      'فحص سقف عبء الدين 50% وحدود البطاقات قبل التقديم',
    ],
    finCta: 'احصل على موافقة مبدئية',
    finLink: 'مؤشر EIBOR المباشر',
    watchFilm: 'شاهد الفيلم التعريفي',
    propTitle: 'استكشف مناطق دبي بميزانية موثقة مسبقاً',
    propBody:
      'اعرف سقف التمويل الدقيق ورسوم دائرة الأراضي 4% وسياسة البنوك لكل مجتمع قبل توقيع نموذج F أو استلام مشروع على الخارطة.',
    propCta: 'خدمة بيتركلوز للمشترين',
    propLink: 'تصفح 60 منطقة في الإمارات',
    videoBadge: 'مكتب بيترواي دبي · عرض مرئي',
    videoKicker: '24 بنكاً في الإمارات · تقليدي وإسلامي',
    videoCaption: 'بيان الحقائق الرئيسية وتدقيق هامش EIBOR كتابياً',
  },
  ru: {
    heading: 'Найдите. Профинансируйте. Закройте сделку.',
    sub: 'Независимое сравнение 24 банков ОАЭ, аналитика районов Дубая и сопровождение до передачи ключей.',
    finTitle: 'Правильная ипотека в ОАЭ — рассчитанная до подачи заявки',
    finBody:
      'Сравните классические и исламские предложения 24 лицензированных банков ОАЭ с полной расшифровкой фиксированной ставки, маржи EIBOR и всех сборов — за 0 AED.',
    finPoints: [
      '24 лицензированных банка ОАЭ в одном досье',
      'Проверка маржи после фикса и минимальной ставки заранее',
      'Аудит DBR 50% и лимитов карт до запроса в банк',
    ],
    finCta: 'Получить одобрение',
    finLink: 'Трекер EIBOR ЦБ ОАЭ',
    watchFilm: 'Смотреть видеообзор',
    propTitle: 'Изучайте районы Дубая с подтверждённым бюджетом',
    propBody:
      'Узнайте точный лимит кредита, 4% сбора DLD и требования банков по каждому району ещё до подписания Form F.',
    propCta: 'Открыть консьерж-сервис',
    propLink: 'Все 60 районов ОАЭ',
    videoBadge: 'Betterway Дубай · Видеообзор',
    videoKicker: '24 банка ОАЭ · классические и исламские',
    videoCaption: 'Письменный KFS и проверка маржи EIBOR',
  },
  zh: {
    heading: '选房、融资、过户，一站完成。',
    sub: '独立比对24家阿联酋持牌银行、迪拜社区融资指南及全流程过户协调。',
    finTitle: '申请前即为您锁定最匹配的阿联酋按揭方案',
    finBody:
      '一次性横向对比24家传统与伊斯兰银行的固定利率、后期 EIBOR 浮动加点及全部费用明细，咨询费 AED 0。',
    finPoints: [
      '一套材料同步筛选24家阿联酋持牌银行',
      '提前审计固定期后 EIBOR 加点与利率下限',
      '递交前核查 CBUAE 50% 负债比与信用卡额度',
    ],
    finCta: '获取预批评估',
    finLink: '实时 CBUAE EIBOR 追踪',
    watchFilm: '观看介绍短片',
    propTitle: '带着明确预算探索迪拜核心社区',
    propBody:
      '在签署 Form F 或办理期房交房前，清晰掌握每个社区的贷款上限、4% DLD 前期费用及银行政策。',
    propCta: '了解买方礼宾服务',
    propLink: '浏览60个阿联酋社区',
    videoBadge: 'Betterway 迪拜实景短片',
    videoKicker: '24家阿联酋银行 · 传统与伊斯兰',
    videoCaption: '书面KFS及EIBOR浮动利率审核',
  },
  fr: {
    heading: 'Trouvez. Financez. Concluez.',
    sub: 'Comparaison indépendante de 24 banques des Émirats, repères par quartier à Dubaï et coordination jusqu’aux clés.',
    finTitle: 'Le bon prêt immobilier aux Émirats, structuré avant dépôt',
    finBody:
      'Comparez les offres conventionnelles et islamiques de 24 banques agréées avec taux fixe, marge EIBOR post-fixe et frais détaillés — sans frais de conseil.',
    finPoints: [
      '24 banques agréées des Émirats analysées en un seul dossier',
      'Marge EIBOR post-fixe et taux plancher vérifiés à l’avance',
      'Plafond DBR 50 % et limites de cartes audités avant dépôt',
    ],
    finCta: 'Obtenir une pré-approbation',
    finLink: 'Suivi EIBOR CBUAE en direct',
    watchFilm: 'Voir la vidéo de présentation',
    propTitle: 'Explorez Dubaï avec un budget vérifié en main',
    propBody:
      'Connaissez votre plafond d’emprunt, les 4 % de frais DLD et les critères bancaires par quartier avant de signer le Form F.',
    propCta: 'Découvrir la conciergerie',
    propLink: 'Parcourir 60 quartiers',
    videoBadge: 'Betterway Dubaï · Aperçu vidéo',
    videoKicker: '24 banques des EAU · conventionnelles et islamiques',
    videoCaption: 'KFS écrit et audit de la marge EIBOR',
  },
  es: {
    heading: 'Encuéntrala. Finánciala. Cierra la compra.',
    sub: 'Comparativa independiente de 24 bancos en EAU, guía de comunidades de Dubái y coordinación hasta la entrega de llaves.',
    finTitle: 'La hipoteca adecuada en EAU, estructurada antes de solicitarla',
    finBody:
      'Compara ofertas convencionales e islámicas de 24 bancos con licencia, con detalle de tipo fijo, margen EIBOR posterior y gastos — con 0 AED de comisión de asesoría.',
    finPoints: [
      '24 bancos con licencia en EAU comparados en un expediente',
      'Auditoría previa de margen EIBOR posterior y suelo mínimo',
      'Control del límite DBR 50% y tarjetas antes de enviar al banco',
    ],
    finCta: 'Obtener preaprobación',
    finLink: 'Monitor EIBOR en directo',
    watchFilm: 'Ver vídeo explicativo',
    propTitle: 'Explora comunidades de Dubái con tu presupuesto verificado',
    propBody:
      'Conoce tu techo de préstamo, el 4% de DLD inicial y las políticas bancarias por zona antes de firmar el Form F.',
    propCta: 'Explorar servicio concierge',
    propLink: 'Ver 60 comunidades de EAU',
    videoBadge: 'Betterway Dubái · Vídeo',
    videoKicker: '24 bancos de EAU · convencionales e islámicos',
    videoCaption: 'KFS por escrito y auditoría del margen EIBOR',
  },
};

export default function EcosystemShowcase() {
  const { locale } = useLocaleCurrency();
  const c = COPY[locale];
  const reduce = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(true);
  const [filmOpen, setFilmOpen] = useState(false);
  const [areaIdx, setAreaIdx] = useState(0);

  // Autoplay ambient reel only while visible on screen and when reduced motion is off.
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || reduce) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && playing) {
          vid.play().catch(() => {});
        } else {
          vid.pause();
        }
      },
      { threshold: 0.2 },
    );
    io.observe(vid);
    return () => io.disconnect();
  }, [playing, reduce]);

  const toggleAmbient = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      setPlaying(true);
      vid.play().catch(() => {});
    } else {
      setPlaying(false);
      vid.pause();
    }
  };

  const toggleMute = () => {
    const vid = videoRef.current;
    if (!vid) return;
    const next = !muted;
    vid.muted = next;
    setMuted(next);
  };

  const activeArea = AREAS[areaIdx];

  return (
    <>
      <section className="pm-section" aria-labelledby="ecosystem-title">
        <div className="wrap">
          <div className="max-w-2xl">
            <h2 id="ecosystem-title" className="pm-h2">
              {c.heading}
            </h2>
            <p className="mt-4 text-[17px] leading-[1.62] text-[#566275]">{c.sub}</p>
          </div>

          <div className="mt-12 space-y-8">
            {/* CARD 1: Finance it — Ambient Dubai video reel + structured 24-bank mortgage copy */}
            <article className="pm-story">
              <div className="pm-story__media">
                <div className="pm-cinema">
                  <video
                    ref={videoRef}
                    className="pm-cinema__video"
                    poster="/video/hero-dubai.jpg"
                    muted={muted}
                    loop
                    playsInline
                    preload="metadata"
                    aria-label="Dubai skyline architectural reel"
                  >
                    <source src="/video/hero-dubai.webm" type="video/webm" />
                    <source src="/video/hero-dubai.mp4" type="video/mp4" />
                  </video>
                  <div className="pm-cinema__scrim" aria-hidden="true" />

                  <div className="pm-cinema__top">
                    <span className="pm-cinema__pill">
                      <ShieldCheck size={14} aria-hidden="true" />
                      {c.videoBadge}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={toggleAmbient}
                        aria-label={playing ? 'Pause reel' : 'Play reel'}
                        className="pm-cinema__icon"
                      >
                        {playing ? <Pause size={13} /> : <Play size={13} />}
                      </button>
                      <button
                        type="button"
                        onClick={toggleMute}
                        aria-label={muted ? 'Unmute reel' : 'Mute reel'}
                        className="pm-cinema__icon"
                      >
                        {muted ? <VolumeX size={13} /> : <Volume2 size={13} />}
                      </button>
                    </div>
                  </div>

                  <div className="pm-cinema__foot">
                    <div className="pm-cinema__glass">
                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <p className="text-[12px] font-medium text-white/75">{c.videoKicker}</p>
                          <p className="mt-0.5 text-[15px] font-semibold text-white">{c.videoCaption}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setFilmOpen(true)}
                          className="pm-cinema__play"
                        >
                          <Play size={13} fill="currentColor" aria-hidden="true" />
                          <span>{c.watchFilm}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pm-story__copy">
                <h3 className="pm-story__h">{c.finTitle}</h3>
                <p className="pm-story__p">{c.finBody}</p>
                <ul className="mt-6 space-y-3">
                  {c.finPoints.map((pt) => (
                    <li key={pt} className="flex items-start gap-3 text-[15px] text-[#14202e]">
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#0e2238] text-[#e3cb9c]">
                        <Check size={12} strokeWidth={2.8} aria-hidden="true" />
                      </span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Link href="/get-started" className="pm-btn pm-btn--primary">
                    {c.finCta}
                    <ArrowRight size={16} aria-hidden="true" className="rtl:rotate-180" />
                  </Link>
                  <Link href="/rates/eibor-live-tracker" className="pm-link">
                    {c.finLink}
                    <ArrowRight size={14} aria-hidden="true" className="rtl:rotate-180" />
                  </Link>
                </div>
              </div>
            </article>

            {/* CARD 2: Find it — Interactive 4K Dubai Community Explorer */}
            <article className="pm-story pm-story--reverse">
              <div className="pm-story__copy">
                <h3 className="pm-story__h">{c.propTitle}</h3>
                <p className="pm-story__p">{c.propBody}</p>

                <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Dubai communities">
                  {AREAS.map((area, idx) => {
                    const active = idx === areaIdx;
                    return (
                      <button
                        key={area.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setAreaIdx(idx)}
                        className={`pm-area-tab ${active ? 'is-on' : ''}`}
                      >
                        {area.name[locale]}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-5 rounded-[14px] border border-[#e2e5ea] bg-[#f8f9fb] p-4">
                  <p className="text-[13px] font-semibold text-[#0e2238]">
                    {activeArea.name[locale]} · <span className="font-normal text-[#566275]">{activeArea.tag[locale]}</span>
                  </p>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-[#566275]">{activeArea.detail[locale]}</p>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Link href="/concierge" className="pm-btn pm-btn--primary">
                    {c.propCta}
                    <ArrowRight size={16} aria-hidden="true" className="rtl:rotate-180" />
                  </Link>
                  <Link href={activeArea.href} className="pm-link">
                    {c.propLink}
                    <ArrowRight size={14} aria-hidden="true" className="rtl:rotate-180" />
                  </Link>
                </div>
              </div>

              <div className="pm-story__media">
                <figure className="pm-area-photo">
                  <img
                    key={activeArea.id}
                    src={srcOf(activeArea.photo)}
                    srcSet={srcSetOf(activeArea.photo)}
                    sizes="(min-width: 1024px) 620px, 100vw"
                    alt={activeArea.photo.alt}
                    width={activeArea.photo.width}
                    height={activeArea.photo.height}
                    loading="lazy"
                    decoding="async"
                  />
                  <figcaption className="pm-area-photo__cap">
                    <span className="font-semibold text-white">{activeArea.name[locale]}</span>
                    <span className="text-white/80">{activeArea.tag[locale]}</span>
                  </figcaption>
                </figure>
              </div>
            </article>
          </div>
        </div>
      </section>

      <VideoBriefingModal open={filmOpen} onClose={() => setFilmOpen(false)} />
    </>
  );
}
