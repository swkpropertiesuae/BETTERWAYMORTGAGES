'use client';

import { useCallback, useEffect, useState, type KeyboardEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useReducedMotion } from '@/lib/use-reduced-motion';
import {
  Building2,
  CheckCircle2,
  FileCheck2,
  Gauge,
  KeyRound,
  Landmark,
  ReceiptText,
  ShieldCheck,
} from 'lucide-react';
import { useBenchmark } from '@/components/StartupExperience';
import { useLocaleCurrency } from '@/components/LocaleCurrencyContext';
import type { LocaleCode } from '@/data/i18n';
import { LICENCE } from '@/data/site';

type OrbitKey = 'panel' | 'dbr' | 'kfs' | 'ltv' | 'dld' | 'keys';

type OrbitItemCopy = {
  short: string;
  title: string;
  desc: string;
  kicker: string;
};

type OrbitLocaleCopy = {
  regionLabel: string;
  eiborLabel: string;
  items: Record<OrbitKey, OrbitItemCopy>;
  panel: { countLabel: string; pills: [string, string, string]; footer: string };
  dbr: { capLabel: string; used: string; safe: string; rule: string };
  kfs: { rows: [string, string][]; foot: string };
  ltv: { rows: [string, number, string][] };
  dld: { rows: [string, string][]; foot: string };
  keys: { steps: [string, string][] };
};

const ORBIT_COPY: Record<LocaleCode, OrbitLocaleCopy> = {
  en: {
    regionLabel: 'Betterway Mortgages interactive feature orbit',
    eiborLabel: '3M EIBOR',
    items: {
      panel: {
        short: '24 Banks',
        kicker: '01 · Lender Panel',
        title: '24 UAE Banks, One Structured File',
        desc: 'One clean application matched across 24 licensed conventional & Islamic UAE banks — AED 0 broker fee.',
      },
      dbr: {
        short: '50% DBR',
        kicker: '02 · CBUAE Pre-Screen',
        title: 'CBUAE 50% DBR & Card Limit Audit',
        desc: 'We stress-test the 50% debt-burden cap and 5% credit-card limit rule before any bank pulls AECB.',
      },
      kfs: {
        short: 'Written KFS',
        kicker: '03 · Offer Comparison',
        title: 'Side-by-Side Written KFS Audits',
        desc: 'Fixed period, EIBOR revert margin, floor rate, and 1% / AED 10k exit cap compared line by line.',
      },
      ltv: {
        short: '80–85% LTV',
        kicker: '04 · Statutory LTV',
        title: 'Up to 80% Expat · 85% National LTV',
        desc: 'Central Bank deposit rules mapped clearly for residents, UAE Nationals, second homes & overseas buyers.',
      },
      dld: {
        short: '4% DLD',
        kicker: '05 · Closing Ledger',
        title: 'Zero-Surprise Cash-to-Close Sheet',
        desc: 'Every transfer dirham itemized upfront: deposit, 4% DLD, mortgage reg, trustee & valuation fees.',
      },
      keys: {
        short: 'DLD Keys',
        kicker: '06 · Transfer Execution',
        title: 'Dedicated Advisor to Title Deed',
        desc: 'One specialist coordinating Form F protection, independent valuation, manager’s cheques & DLD transfer.',
      },
    },
    panel: {
      countLabel: 'Licensed UAE Banks',
      pills: ['Conventional Fixed', 'Islamic Ijara', 'Murabaha'],
      footer: 'AED 0 Buyer Broker Fee',
    },
    dbr: {
      capLabel: 'CBUAE Statutory Cap',
      used: '34% modelled',
      safe: '16% safe buffer',
      rule: '5% card-limit rule checked first',
    },
    kfs: {
      rows: [
        ['Fixed Period', '1–5 Yr'],
        ['Revert Margin', 'Audited'],
        ['Exit Cap', '1% / 10k'],
      ],
      foot: 'Written KFS verified pre-sign',
    },
    ltv: {
      rows: [
        ['UAE National ≤5M', 85, '85%'],
        ['Expat Home ≤5M', 80, '80%'],
        ['Expat Home >5M', 70, '70%'],
        ['Non-Resident', 60, '50–60%'],
      ],
    },
    dld: {
      rows: [
        ['DLD Transfer', '4.0%'],
        ['Mortgage Reg', '0.25%'],
        ['Trustee Fee', 'AED 4k+'],
        ['Valuation', 'AED 2.5–3.5k'],
      ],
      foot: 'Itemized before Form F',
    },
    keys: {
      steps: [
        ['01', 'DBR & Budget Sheet'],
        ['02', '24-Bank Pre-Approval'],
        ['03', 'Valuation & KFS'],
        ['04', 'DLD Trustee Keys'],
      ],
    },
  },
  ar: {
    regionLabel: 'مدار مزايا Betterway للتمويل العقاري',
    eiborLabel: 'إيبور 3 أشهر',
    items: {
      panel: {
        short: '24 بنكاً',
        kicker: '01 · شبكة البنوك',
        title: '24 بنكاً إماراتياً بملف واحد منظم',
        desc: 'طلب واحد متكامل يُعرض على 24 بنكاً تقليدياً وإسلامياً مرخصاً — برسوم وساطة 0 درهم.',
      },
      dbr: {
        short: 'DBR 50%',
        kicker: '02 · فحص المصرف المركزي',
        title: 'تدقيق سقف عبء الدين 50% والبطاقات',
        desc: 'نفحص حد عبء الدين وقاعدة 5% من حدود البطاقات الائتمانية قبل أي استعلام بنكي على AECB.',
      },
      kfs: {
        short: 'مقارنة KFS',
        kicker: '03 · العروض المكتوبة',
        title: 'مقارنة مكتوبة لبيان الحقائق KFS',
        desc: 'نراجع الفترة الثابتة وهامش إيبور والحد الأدنى وسقف السداد المبكر 1% أو 10 آلاف درهم.',
      },
      ltv: {
        short: 'LTV 85%',
        kicker: '04 · نسب التمويل',
        title: 'تمويل حتى 80% للمقيمين و85% للمواطنين',
        desc: 'توضيح كامل لنسب الدفعة الأولى والتمويل للمقيمين والمواطنين والمشترين من خارج الدولة.',
      },
      dld: {
        short: 'رسوم 4% DLD',
        kicker: '05 · كشف التكاليف',
        title: 'كشف شفاف لتكاليف الإتمام دون مفاجآت',
        desc: 'تفصيل مسبق للدفعة الأولى و4% دائرة الأراضي ورسوم التسجيل وأمين التسجيل والتقييم.',
      },
      keys: {
        short: 'سند الملكية',
        kicker: '06 · إتمام النقل',
        title: 'مستشار واحد معك حتى استلام المفاتيح',
        desc: 'ننسق بند حماية Form F والتقييم البنكي والشيكات المصدقة وموعد أمين التسجيل حتى سند الملكية.',
      },
    },
    panel: {
      countLabel: 'بنكاً مرخصاً في الإمارات',
      pills: ['تمويل ثابت', 'إجارة إسلامية', 'مرابحة'],
      footer: '0 درهم رسوم وساطة',
    },
    dbr: {
      capLabel: 'الحد القانوني للمصرف المركزي',
      used: '34% مستخدم',
      safe: '16% هامش أمان',
      rule: 'احتساب 5% من حدود البطاقات',
    },
    kfs: {
      rows: [
        ['الفترة الثابتة', '1–5 سنوات'],
        ['هامش إيبور', 'مُدقّق'],
        ['السداد المبكر', '1% / 10k'],
      ],
      foot: 'تدقيق KFS قبل التوقيع',
    },
    ltv: {
      rows: [
        ['مواطن ≤ 5 مليون', 85, '85%'],
        ['مقيم ≤ 5 مليون', 80, '80%'],
        ['مقيم > 5 مليون', 70, '70%'],
        ['غير مقيم', 60, '50–60%'],
      ],
    },
    dld: {
      rows: [
        ['دائرة الأراضي DLD', '4.0%'],
        ['تسجيل الرهن', '0.25%'],
        ['أمين التسجيل', '4 آلاف+'],
        ['التقييم العقاري', '2.5–3.5k'],
      ],
      foot: 'مفصّل قبل توقيع Form F',
    },
    keys: {
      steps: [
        ['01', 'ميزانية وDBR'],
        ['02', 'موافقة 24 بنكاً'],
        ['03', 'التقييم وKFS'],
        ['04', 'أمين التسجيل'],
      ],
    },
  },
  ru: {
    regionLabel: 'Интерактивная орбита Betterway Mortgages',
    eiborLabel: '3M EIBOR',
    items: {
      panel: {
        short: '24 банка',
        kicker: '01 · Панель банков',
        title: '24 банка ОАЭ — одна заявка',
        desc: 'Один пакет документов для 24 лицензированных банков ОАЭ (классика и исламские) — комиссия 0 AED.',
      },
      dbr: {
        short: '50% DBR',
        kicker: '02 · Аудит ЦБ ОАЭ',
        title: 'Проверка 50% DBR и лимитов карт',
        desc: 'Рассчитываем лимит 50% DBR и правило 5% по кредитным картам до запроса в бюро AECB.',
      },
      kfs: {
        short: 'Аудит KFS',
        kicker: '03 · Сравнение оферт',
        title: 'Письменное сравнение KFS банков',
        desc: 'Фиксированный период, маржа 3M EIBOR, пол ставки и потолок досрочного погашения 1% / 10k AED.',
      },
      ltv: {
        short: '80–85% LTV',
        kicker: '04 · Лимиты LTV',
        title: 'До 80% экспатам · 85% гражданам',
        desc: 'Все правила первого взноса ЦБ ОАЭ для резидентов, граждан ОАЭ и иностранных покупателей.',
      },
      dld: {
        short: '4% DLD',
        kicker: '05 · Смета сделки',
        title: 'Прозрачная смета закрытия сделки',
        desc: 'Точный расчёт депозита, 4% DLD, регистрации залога 0.25%, trustee и оценки до подписания Form F.',
      },
      keys: {
        short: 'Ключи DLD',
        kicker: '06 · Сопровождение',
        title: 'Один эксперт до получения Title Deed',
        desc: 'Полное ведение: Form F, оценка, банковские чеки и передача права собственности в DLD.',
      },
    },
    panel: {
      countLabel: 'Лицензированных банков ОАЭ',
      pills: ['Фикс. ставка', 'Исламская Иджара', 'Мурабаха'],
      footer: 'Комиссия брокера 0 AED',
    },
    dbr: {
      capLabel: 'Норматив ЦБ ОАЭ',
      used: '34% занято',
      safe: '16% запас',
      rule: 'Учёт 5% от лимитов карт',
    },
    kfs: {
      rows: [
        ['Фикс. период', '1–5 лет'],
        ['Маржа EIBOR', 'Проверено'],
        ['Выход (Cap)', '1% / 10k'],
      ],
      foot: 'Письменный аудит KFS',
    },
    ltv: {
      rows: [
        ['Гражданин ≤5M', 85, '85%'],
        ['Резидент ≤5M', 80, '80%'],
        ['Резидент >5M', 70, '70%'],
        ['Нерезидент', 60, '50–60%'],
      ],
    },
    dld: {
      rows: [
        ['Сбор DLD', '4.0%'],
        ['Рег. ипотеки', '0.25%'],
        ['Trustee офис', 'AED 4k+'],
        ['Оценка', 'AED 2.5–3.5k'],
      ],
      foot: 'Смета до Form F',
    },
    keys: {
      steps: [
        ['01', 'Бюджет и DBR'],
        ['02', 'Одобрение банков'],
        ['03', 'Оценка и KFS'],
        ['04', 'Сделка в DLD'],
      ],
    },
  },
  zh: {
    regionLabel: 'Betterway 按揭核心功能轨道',
    eiborLabel: '3M EIBOR',
    items: {
      panel: {
        short: '24家银行',
        kicker: '01 · 持牌银行直连',
        title: '一套资料直连 24 家阿联酋银行',
        desc: '横向比对 24 家传统与伊斯兰持牌银行书面报价，全程 0 迪拉姆买方顾问费。',
      },
      dbr: {
        short: '50% DBR',
        kicker: '02 · 央行合规预审',
        title: '50% DBR 与信用卡 5% 规则预检',
        desc: '递交前核算央行 50% 负债上限及信用卡额度 5% 规则，避免无效 AECB 征信查询。',
      },
      kfs: {
        short: 'KFS 核查',
        kicker: '03 · 书面条款对比',
        title: '银行 KFS 关键事实表逐项比对',
        desc: '清晰列明固定利率期、EIBOR 后期加点、利率下限与 1%/1万迪拉姆提前还款上限。',
      },
      ltv: {
        short: '80–85% LTV',
        kicker: '04 · 法定贷款成数',
        title: '居民最高 80% · 公民 85% 成数',
        desc: '精准匹配阿联酋居民、本国公民、二套房及海外非居民法定首付比例。',
      },
      dld: {
        short: '4% DLD',
        kicker: '05 · 过户资金清单',
        title: '4% DLD 与过户费用透明清单',
        desc: '签约前逐项列明首付、4% 土地局过户费、按揭登记费、托管费与估值费。',
      },
      keys: {
        short: 'DLD 过户',
        kicker: '06 · 全程托管交房',
        title: '专属顾问全程护航至产权证交付',
        desc: '统筹 Form F 保护条款、独立评估、银行本票及 DLD 托管过户拿钥匙。',
      },
    },
    panel: {
      countLabel: '家阿联酋持牌银行',
      pills: ['传统固定利率', '伊斯兰 Ijara', 'Murabaha'],
      footer: '买方顾问费 AED 0',
    },
    dbr: {
      capLabel: '阿联酋央行法定上限',
      used: '已用 34%',
      safe: '16% 安全余量',
      rule: '提前核算 5% 信用卡额度规则',
    },
    kfs: {
      rows: [
        ['固定利率期', '1–5 年'],
        ['后期加点', '已核查'],
        ['提前还款上限', '1% / 10k'],
      ],
      foot: '签约前逐项核验 KFS',
    },
    ltv: {
      rows: [
        ['阿联酋公民 ≤5M', 85, '85%'],
        ['居民首套 ≤5M', 80, '80%'],
        ['居民首套 >5M', 70, '70%'],
        ['海外非居民', 60, '50–60%'],
      ],
    },
    dld: {
      rows: [
        ['DLD 过户费', '4.0%'],
        ['按揭登记费', '0.25%'],
        ['托管服务费', 'AED 4k+'],
        ['银行评估费', 'AED 2.5–3.5k'],
      ],
      foot: 'Form F 签约前清晰列明',
    },
    keys: {
      steps: [
        ['01', 'DBR 预算核查'],
        ['02', '24家银行预批'],
        ['03', '评估与 KFS'],
        ['04', 'DLD 过户拿钥匙'],
      ],
    },
  },
  fr: {
    regionLabel: 'Orbite interactive Betterway Mortgages',
    eiborLabel: 'EIBOR 3M',
    items: {
      panel: {
        short: '24 Banques',
        kicker: '01 · Panel Bancaire',
        title: '24 banques EAU, un seul dossier',
        desc: 'Un dossier structuré présenté aux 24 banques conventionnelles et islamiques agréées — 0 AED d’honoraires.',
      },
      dbr: {
        short: '50% DBR',
        kicker: '02 · Audit CBUAE',
        title: 'Audit du plafond DBR 50 %',
        desc: 'Contrôle du plafond d’endettement 50 % et de la règle des 5 % de limite carte avant toute requête AECB.',
      },
      kfs: {
        short: 'Offres KFS',
        kicker: '03 · Comparatif Écrit',
        title: 'Comparaison écrite KFS ligne à ligne',
        desc: 'Taux fixe, marge EIBOR post-fixe, taux plancher et plafond de sortie 1 % / 10k AED vérifiés.',
      },
      ltv: {
        short: '80–85% LTV',
        kicker: '04 · Règles LTV',
        title: 'Jusqu’à 80 % Expat · 85 % National',
        desc: 'Plafonds légaux CBUAE détaillés pour résidents, nationaux, résidences secondaires et non-résidents.',
      },
      dld: {
        short: '4% DLD',
        kicker: '05 · Frais DLD',
        title: 'Feuille de trésorerie sans surprise',
        desc: 'Apport, 4 % DLD, enregistrement hypothécaire, trustee et évaluation chiffrés avant Form F.',
      },
      keys: {
        short: 'Clés DLD',
        kicker: '06 · Transfert DLD',
        title: 'Un conseiller dédié jusqu’au titre',
        desc: 'Coordination complète : clause Form F, évaluation, chèques de banque et transfert chez le trustee DLD.',
      },
    },
    panel: {
      countLabel: 'Banques agréées EAU',
      pills: ['Fixe Conventionnel', 'Ijara Islamique', 'Murabaha'],
      footer: '0 AED d’honoraires acheteur',
    },
    dbr: {
      capLabel: 'Plafond légal CBUAE',
      used: '34 % simulé',
      safe: '16 % de marge',
      rule: 'Règle des 5 % cartes auditée',
    },
    kfs: {
      rows: [
        ['Période fixe', '1–5 ans'],
        ['Marge EIBOR', 'Auditée'],
        ['Sortie max', '1% / 10k'],
      ],
      foot: 'KFS vérifié avant signature',
    },
    ltv: {
      rows: [
        ['National ≤5M', 85, '85%'],
        ['Résident ≤5M', 80, '80%'],
        ['Résident >5M', 70, '70%'],
        ['Non-Résident', 60, '50–60%'],
      ],
    },
    dld: {
      rows: [
        ['Frais DLD', '4,0%'],
        ['Hypothèque', '0,25%'],
        ['Trustee', '4k+ AED'],
        ['Évaluation', '2,5–3,5k'],
      ],
      foot: 'Détaillé avant Form F',
    },
    keys: {
      steps: [
        ['01', 'Audit DBR & Budget'],
        ['02', 'Pré-approbation 24B'],
        ['03', 'Évaluation & KFS'],
        ['04', 'Transfert DLD'],
      ],
    },
  },
  es: {
    regionLabel: 'Órbita interactiva de Betterway Mortgages',
    eiborLabel: 'EIBOR 3M',
    items: {
      panel: {
        short: '24 Bancos',
        kicker: '01 · Panel Bancario',
        title: '24 bancos de EAU, un expediente',
        desc: 'Una solicitud estructurada ante 24 bancos convencionales e islámicos con licencia — 0 AED de comisión.',
      },
      dbr: {
        short: '50% DBR',
        kicker: '02 · Auditoría CBUAE',
        title: 'Auditoría DBR 50% y tarjetas',
        desc: 'Verificamos el límite legal del 50% DBR y la regla del 5% en tarjetas antes de consultar AECB.',
      },
      kfs: {
        short: 'KFS Escrito',
        kicker: '03 · Comparativa Real',
        title: 'Comparativa escrita KFS punto a punto',
        desc: 'Tramo fijo, margen EIBOR posterior, suelo y tope de cancelación 1% / 10k AED verificados.',
      },
      ltv: {
        short: '80–85% LTV',
        kicker: '04 · Normativa LTV',
        title: 'Hasta 80% Expat · 85% Nacional',
        desc: 'Límites oficiales del Banco Central para residentes, nacionales y compradores no residentes.',
      },
      dld: {
        short: '4% DLD',
        kicker: '05 · Costes de Cierre',
        title: 'Hoja de cierre DLD sin sorpresas',
        desc: 'Entrada, 4% DLD, registro hipotecario, trustee y tasación detallados antes de firmar Form F.',
      },
      keys: {
        short: 'Llaves DLD',
        kicker: '06 · Escrituración',
        title: 'Asesor dedicado hasta la escritura',
        desc: 'Coordinamos cláusula Form F, tasación independiente, cheques bancarios y cita en DLD Trustee.',
      },
    },
    panel: {
      countLabel: 'Bancos con licencia EAU',
      pills: ['Fijo Convencional', 'Ijara Islámica', 'Murabaha'],
      footer: '0 AED honorarios comprador',
    },
    dbr: {
      capLabel: 'Tope legal CBUAE',
      used: '34% modelado',
      safe: '16% margen',
      rule: 'Regla 5% límite tarjeta auditada',
    },
    kfs: {
      rows: [
        ['Tramo fijo', '1–5 años'],
        ['Margen EIBOR', 'Auditado'],
        ['Salida máx.', '1% / 10k'],
      ],
      foot: 'KFS verificado antes de firmar',
    },
    ltv: {
      rows: [
        ['Nacional ≤5M', 85, '85%'],
        ['Residente ≤5M', 80, '80%'],
        ['Residente >5M', 70, '70%'],
        ['No Residente', 60, '50–60%'],
      ],
    },
    dld: {
      rows: [
        ['Tasa DLD', '4.0%'],
        ['Reg. Hipoteca', '0.25%'],
        ['Trustee', 'AED 4k+'],
        ['Tasación', 'AED 2.5–3.5k'],
      ],
      foot: 'Detallado antes de Form F',
    },
    keys: {
      steps: [
        ['01', 'Presupuesto y DBR'],
        ['02', 'Preaprobación 24B'],
        ['03', 'Tasación y KFS'],
        ['04', 'Escritura DLD'],
      ],
    },
  },
};

type OrbitNodeSpec = {
  key: OrbitKey;
  icon: typeof Landmark;
  /** Angle in degrees around the ring (0° = 3 o'clock, matching Feature Orbit 60° staggered symmetry). */
  angleDeg: number;
};

const ORBIT_NODES: readonly OrbitNodeSpec[] = [
  { key: 'panel', icon: Landmark, angleDeg: -135 },
  { key: 'dbr', icon: Gauge, angleDeg: -75 },
  { key: 'kfs', icon: FileCheck2, angleDeg: -15 },
  { key: 'ltv', icon: Building2, angleDeg: 45 },
  { key: 'dld', icon: ReceiptText, angleDeg: 105 },
  { key: 'keys', icon: KeyRound, angleDeg: 165 },
];

/**
 * Betterway Mortgages Feature Orbit (inspired by featureorbit.framer.website):
 * 6 interactive mortgage-advisory nodes orbiting a precision center card inside a
 * Gloss-Obsidian, Signature Emerald & Sovereign Gold concentric orbital ring,
 * complete with a 3D tilted active pedestal, live 3M EIBOR readout, keyboard arrows,
 * hover-pausing autoplay, and responsive scaling across 360px–1920px+ & RTL.
 */
export default function HeroFeatureOrbit() {
  const { locale } = useLocaleCurrency();
  const { data } = useBenchmark();
  const reduce = useReducedMotion();
  const copy = ORBIT_COPY[locale];

  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  const stepNext = useCallback(() => {
    setActiveIdx((cur) => (cur + 1) % ORBIT_NODES.length);
  }, []);

  const stepPrev = useCallback(() => {
    setActiveIdx((cur) => (cur - 1 + ORBIT_NODES.length) % ORBIT_NODES.length);
  }, []);

  useEffect(() => {
    if (reduce || paused) return;
    const id = window.setInterval(stepNext, 4800);
    return () => window.clearInterval(id);
  }, [reduce, paused, stepNext]);

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      setPaused(true);
      stepNext();
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      setPaused(true);
      stepPrev();
    }
  };

  const activeNode = ORBIT_NODES[activeIdx];
  const activeCopy = copy.items[activeNode.key];
  const eibor3m = `${(Number.isFinite(data.latest.threeMonth) ? data.latest.threeMonth : 4.21).toFixed(2)}%`;

  return (
    <div
      className="bfo-root"
      role="region"
      aria-label={copy.regionLabel}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setPaused(false);
      }}
    >
      {/* Orbital Stage */}
      <div className="bfo-stage">
        {/* Ambient Emerald-Gold Radial Halo */}
        <div className="bfo-aura" aria-hidden="true" />

        {/* Concentric Architectural Rings */}
        <div className="bfo-ring bfo-ring--outer" aria-hidden="true" />
        <div className="bfo-ring bfo-ring--inner" aria-hidden="true" />

        {/* Center Portrait Betterway Feature Showcase Card */}
        <div className="bfo-center">
          <div className="bfo-center__chrome">
            <img src="/brand/icon.svg" alt="" width={16} height={16} className="h-4 w-4 shrink-0" />
            <span className="font-display text-[9.5px] font-bold tracking-[0.03em] text-white/90 sm:text-[10px]">
              BETTERWAY
            </span>
            <span className="ms-auto rounded-full bg-[#0e9e77]/20 px-1.5 py-0.5 font-mono text-[8.5px] font-semibold text-[#1df0b6]">
              0{activeIdx + 1}/06
            </span>
          </div>

          <div className="bfo-center__body">
            <AnimatePresence mode="wait" initial={false}>
              {activeNode.key === 'panel' && (
                <motion.div
                  key="panel"
                  initial={reduce ? false : { opacity: 0, y: 10, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={reduce ? undefined : { opacity: 0, y: -8, scale: 0.96 }}
                  transition={{ duration: 0.28 }}
                  className="flex h-full flex-col justify-between gap-1.5"
                >
                  <div className="rounded-[11px] border border-[#f3d27a]/25 bg-gradient-to-br from-[#f3d27a]/16 via-[#0e6954]/14 to-transparent px-2 py-2 text-center sm:py-2.5">
                    <p className="num font-display text-[26px] font-extrabold leading-none text-[#f3d27a] sm:text-[31px]">24</p>
                    <p className="mt-0.5 text-[9.5px] font-semibold leading-tight text-white/90 sm:text-[10px]">
                      {copy.panel.countLabel}
                    </p>
                  </div>

                  <div className="space-y-1">
                    {copy.panel.pills.map((label) => (
                      <div
                        key={label}
                        className="flex items-center justify-between gap-1 rounded-[8px] border border-white/10 bg-white/[0.05] px-2 py-1 text-[9.5px] font-medium text-white/90 sm:px-2.5 sm:text-[10px]"
                      >
                        <span className="truncate">{label}</span>
                        <CheckCircle2 size={11} className="shrink-0 text-[#1df0b6]" aria-hidden="true" />
                      </div>
                    ))}
                  </div>

                  <div className="hidden rounded-full border border-[#1df0b6]/30 bg-[#065e49]/45 px-2 py-0.5 text-center text-[9.5px] font-bold text-[#ffe999] sm:block">
                    {copy.panel.footer}
                  </div>
                </motion.div>
              )}

              {activeNode.key === 'dbr' && (
                <motion.div
                  key="dbr"
                  initial={reduce ? false : { opacity: 0, y: 10, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={reduce ? undefined : { opacity: 0, y: -8, scale: 0.96 }}
                  transition={{ duration: 0.28 }}
                  className="flex h-full flex-col justify-between gap-1.5"
                >
                  <div className="flex flex-col items-center">
                    <svg viewBox="0 0 140 80" className="w-[112px] sm:w-[130px]" aria-hidden="true">
                      <path
                        d="M 16 68 A 54 54 0 0 1 124 68"
                        fill="none"
                        stroke="rgba(255,255,255,0.12)"
                        strokeWidth="10"
                        strokeLinecap="round"
                      />
                      <path
                        d="M 16 68 A 54 54 0 0 1 94 20"
                        fill="none"
                        stroke="url(#bfo-dbr-grad)"
                        strokeWidth="10"
                        strokeLinecap="round"
                      />
                      <defs>
                        <linearGradient id="bfo-dbr-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#1df0b6" />
                          <stop offset="100%" stopColor="#f3d27a" />
                        </linearGradient>
                      </defs>
                      <text x="70" y="56" textAnchor="middle" fill="#ffffff" fontSize="22" fontWeight="800" className="num">
                        50%
                      </text>
                      <text x="70" y="71" textAnchor="middle" fill="#f3d27a" fontSize="8.5" fontWeight="700">
                        DBR CAP
                      </text>
                    </svg>
                    <p className="mt-0.5 text-center text-[9.5px] font-medium text-white/75">{copy.dbr.capLabel}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-1 text-center">
                    <div className="rounded-[8px] border border-white/10 bg-white/[0.05] px-1.5 py-1">
                      <p className="text-[9px] font-bold leading-tight text-[#1df0b6] sm:text-[9.5px]">{copy.dbr.used}</p>
                    </div>
                    <div className="rounded-[8px] border border-[#f3d27a]/25 bg-[#f3d27a]/10 px-1.5 py-1">
                      <p className="text-[9px] font-bold leading-tight text-[#f3d27a] sm:text-[9.5px]">{copy.dbr.safe}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-center gap-1 rounded-[8px] border border-white/10 bg-white/[0.04] px-2 py-1 text-[9px] font-semibold text-white/85">
                    <ShieldCheck size={11} className="shrink-0 text-[#f3d27a]" aria-hidden="true" />
                    <span className="truncate">{copy.dbr.rule}</span>
                  </div>
                </motion.div>
              )}

              {activeNode.key === 'kfs' && (
                <motion.div
                  key="kfs"
                  initial={reduce ? false : { opacity: 0, y: 10, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={reduce ? undefined : { opacity: 0, y: -8, scale: 0.96 }}
                  transition={{ duration: 0.28 }}
                  className="flex h-full flex-col justify-between"
                >
                  <div className="flex items-center justify-between rounded-[11px] border border-[#1df0b6]/25 bg-[#065e49]/35 px-2.5 py-2">
                    <span className="text-[10px] font-semibold text-white/80">{copy.eiborLabel}</span>
                    <strong className="num font-display text-[17px] font-extrabold text-[#f3d27a]">{eibor3m}</strong>
                  </div>

                  <div className="space-y-1.5">
                    {copy.kfs.rows.map(([k, v]) => (
                      <div
                        key={k}
                        className="flex items-center justify-between rounded-[9px] border border-white/10 bg-white/[0.05] px-2.5 py-1.5 text-[10px]"
                      >
                        <span className="truncate text-white/75">{k}</span>
                        <span className="num shrink-0 font-bold text-white">{v}</span>
                      </div>
                    ))}
                  </div>

                  <p className="text-center text-[9.5px] font-semibold text-[#1df0b6]">{copy.kfs.foot}</p>
                </motion.div>
              )}

              {activeNode.key === 'ltv' && (
                <motion.div
                  key="ltv"
                  initial={reduce ? false : { opacity: 0, y: 10, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={reduce ? undefined : { opacity: 0, y: -8, scale: 0.96 }}
                  transition={{ duration: 0.28 }}
                  className="flex h-full flex-col justify-between"
                >
                  {copy.ltv.rows.map(([label, pct, badge]) => (
                    <div key={label} className="space-y-1">
                      <div className="flex items-center justify-between text-[10px]">
                        <span className="truncate font-medium text-white/85">{label}</span>
                        <span className="num shrink-0 font-bold text-[#f3d27a]">{badge}</span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#0e9e77] to-[#f3d27a]"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  ))}
                  <p className="pt-1 text-center font-mono text-[9px] text-white/60">
                    CBUAE · DET #{LICENCE.number}
                  </p>
                </motion.div>
              )}

              {activeNode.key === 'dld' && (
                <motion.div
                  key="dld"
                  initial={reduce ? false : { opacity: 0, y: 10, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={reduce ? undefined : { opacity: 0, y: -8, scale: 0.96 }}
                  transition={{ duration: 0.28 }}
                  className="flex h-full flex-col justify-between"
                >
                  <div className="space-y-1.5">
                    {copy.dld.rows.map(([k, v]) => (
                      <div
                        key={k}
                        className="flex items-center justify-between rounded-[9px] border border-white/10 bg-white/[0.05] px-2.5 py-1.5 text-[10px]"
                      >
                        <span className="truncate text-white/80">{k}</span>
                        <span className="num shrink-0 font-bold text-[#f3d27a]">{v}</span>
                      </div>
                    ))}
                  </div>
                  <div className="rounded-full border border-[#f3d27a]/30 bg-[#f3d27a]/12 px-2.5 py-1 text-center text-[9.5px] font-bold text-[#ffe999]">
                    {copy.dld.foot}
                  </div>
                </motion.div>
              )}

              {activeNode.key === 'keys' && (
                <motion.div
                  key="keys"
                  initial={reduce ? false : { opacity: 0, y: 10, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={reduce ? undefined : { opacity: 0, y: -8, scale: 0.96 }}
                  transition={{ duration: 0.28 }}
                  className="flex h-full flex-col justify-between"
                >
                  {copy.keys.steps.map(([num, label], i) => (
                    <div
                      key={num}
                      className={`flex items-center gap-2 rounded-[9px] border px-2.5 py-1.5 ${
                        i === 3
                          ? 'border-[#f3d27a]/40 bg-gradient-to-r from-[#0e6954]/55 to-[#f3d27a]/18'
                          : 'border-white/10 bg-white/[0.05]'
                      }`}
                    >
                      <span
                        className={`num grid h-5 w-5 shrink-0 place-items-center rounded-full text-[9.5px] font-bold ${
                          i === 3 ? 'bg-[#f3d27a] text-[#070e1a]' : 'bg-[#0e9e77]/25 text-[#1df0b6]'
                        }`}
                      >
                        {num}
                      </span>
                      <span className="truncate text-[10.5px] font-semibold text-white">{label}</span>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* 6 Interactive Orbiting Feature Nodes Around the Perimeter */}
        {ORBIT_NODES.map((node, idx) => {
          const Icon = node.icon;
          const isActive = idx === activeIdx;
          const rad = (node.angleDeg * Math.PI) / 180;
          const cos = Math.cos(rad);
          const sin = Math.sin(rad);
          const item = copy.items[node.key];

          return (
            <button
              key={node.key}
              type="button"
              onClick={() => {
                setPaused(true);
                setActiveIdx(idx);
              }}
              aria-label={item.title}
              aria-pressed={isActive}
              title={item.title}
              className={`bfo-node ${isActive ? 'is-active' : ''}`}
              style={
                {
                  '--bfo-cos': cos.toFixed(4),
                  '--bfo-sin': sin.toFixed(4),
                } as React.CSSProperties
              }
            >
              {/* Signature Feature Orbit Tilted 3D Pedestal Cushion on Active Node */}
              {isActive && (
                <motion.span
                  layoutId="bw-orbit-pedestal"
                  transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 320, damping: 28 }}
                  className="bfo-node__pedestal"
                  aria-hidden="true"
                />
              )}
              <span className="bfo-node__chip">
                <Icon size={18} strokeWidth={2.1} aria-hidden="true" />
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Orbit Feature Readout Dock (100% crisp & centered across all devices + RTL) */}
      <div className="bfo-readout">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeNode.key}
            initial={reduce ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            className="min-w-0"
          >
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#f3d27a]">
              {activeCopy.kicker}
            </p>
            <h2 className="mt-1 font-display text-[16px] font-bold leading-snug text-white sm:text-[17.5px]">
              {activeCopy.title}
            </h2>
            <p className="mt-1 text-[12.5px] leading-relaxed text-white/80 sm:text-[13px]">{activeCopy.desc}</p>
          </motion.div>
        </AnimatePresence>

        {/* Quick-Jump Orbit Pill Selector */}
        <div className="mt-3 flex flex-wrap items-center gap-1.5" role="tablist" aria-label={copy.regionLabel}>
          {ORBIT_NODES.map((node, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={node.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setPaused(true);
                  setActiveIdx(idx);
                }}
                className={`bfo-pill ${isActive ? 'is-active' : ''}`}
              >
                {copy.items[node.key].short}
              </button>
            );
          })}
        </div>
      </div>

      <span className="sr-only" aria-live="polite">
        {activeCopy.title}: {activeCopy.desc}
      </span>
    </div>
  );
}
