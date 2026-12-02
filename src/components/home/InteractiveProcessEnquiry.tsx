'use client';

import { useState, type FormEvent } from 'react';
import { ArrowRight, Check, CheckCircle2, Landmark, ShieldCheck, SlidersHorizontal } from 'lucide-react';
import { useLocaleCurrency } from '@/components/LocaleCurrencyContext';
import { WhatsAppIcon } from '@/components/ui/whatsapp-icon';
import { submitWebsiteLeadToOs, type LeadResult } from '@/lib/lead-client';
import { waLink } from '@/data/site';
import type { LocaleCode as Locale } from '@/data/i18n';

const EMIRATES = ['Dubai', 'Abu Dhabi', 'Sharjah', 'Ras Al Khaimah', 'Ajman', 'Umm Al Quwain', 'Fujairah'] as const;
type ContactPref = 'WhatsApp' | 'Call' | 'Email';

const PILLARS: Record<Locale, [string, string][]> = {
  en: [
    ['24 licensed UAE banks', 'Conventional and Islamic lenders compared side by side in one structured application.'],
    ['Tailor-made structuring', 'Fixed rate, post-fixed EIBOR revert margin, and 50% DBR audited before submission.'],
    ['Hassle-free to transfer', 'Pre-approval, valuation, developer NOC, and DLD disbursal managed at AED 0 advisory fee.'],
  ],
  ar: [
    ['24 بنكاً مرخصاً في الإمارات', 'مقارنة البنوك التقليدية والإسلامية جنباً إلى جنب في طلب واحد منظم.'],
    ['هيكلة مخصصة لملفك', 'فحص الفائدة الثابتة وهامش EIBOR بعد الفترة الثابتة وسقف 50% قبل التقديم.'],
    ['متابعة كاملة حتى نقل الملكية', 'الموافقة المبدئية والتقييم وشهادة عدم الممانعة وصرف التمويل دون رسوم استشارة.'],
  ],
  ru: [
    ['24 лицензированных банка ОАЭ', 'Классические и исламские банки сравниваются параллельно в одной заявке.'],
    ['Индивидуальная структура', 'Фикс-ставка, маржа EIBOR после фикса и 50% DBR проверяются до подачи.'],
    ['Сопровождение до ключей', 'Одобрение, оценка, NOC застройщика и перевод в DLD — с комиссией консультанта 0 AED.'],
  ],
  zh: [
    ['24家阿联酋持牌银行', '一套规范申请同步对比传统与伊斯兰银行方案。'],
    ['定制化融资结构', '递交前提前审计固定利率、EIBOR 加点及 50% 负债比。'],
    ['全程无忧直至过户', '预批、估值、开发商 NOC 及 DLD 放款全流程统筹，咨询费 AED 0。'],
  ],
  fr: [
    ['24 banques agréées aux EAU', 'Banques conventionnelles et islamiques comparées dans un seul dossier structuré.'],
    ['Montage sur mesure', 'Taux fixe, marge EIBOR post-fixe et plafond DBR 50 % audités avant dépôt.'],
    ['Accompagnement jusqu’aux clés', 'Pré-approbation, évaluation, NOC et transfert DLD gérés sans frais de conseil.'],
  ],
  es: [
    ['24 bancos con licencia en EAU', 'Bancos convencionales e islámicos comparados en paralelo en un solo expediente.'],
    ['Estructura a medida', 'Tipo fijo, margen EIBOR posterior y límite DBR 50% auditados antes de aplicar.'],
    ['Sin fricción hasta la entrega', 'Preaprobación, tasación, NOC del promotor y cierre DLD con 0 AED de asesoría.'],
  ],
};

const PROCESS_COPY: Record<
  Locale,
  {
    title: string;
    sub: string;
    steps: { title: string; body: string; deliverables: [string, string] }[];
    formTitle: string;
    formSub: string;
    nameLabel: string;
    phoneLabel: string;
    emailLabel: string;
    foundLabel: string;
    yes: string;
    no: string;
    emirateLabel: string;
    prefLabel: string;
    submit: string;
    submitting: string;
    successTitle: string;
    successSub: string;
    waFallback: string;
  }
> = {
  en: {
    title: 'How the UAE mortgage process works',
    sub: 'Four clear stages from first conversation to title deed — explore each step or request a direct advisor callback.',
    steps: [
      {
        title: 'Speak with a specialist & check eligibility',
        body: 'We review your residency tier, salary or company financials, credit-card limits, and CBUAE 50% DBR headroom upfront.',
        deliverables: ['Exact max loan & 4% DLD cash sheet', 'Zero unnecessary AECB credit pulls'],
      },
      {
        title: 'Compare written offers across 24 UAE banks',
        body: 'We shortlist conventional and Islamic lenders side by side — auditing the intro fixed rate, post-fixed EIBOR revert margin, floor, and insurance.',
        deliverables: ['Side-by-side lender KFS schedule', 'Salary-transfer vs non-transfer options'],
      },
      {
        title: 'Pre-approval, Form F & bank valuation',
        body: 'Once pre-approved, shop with certainty. After signing Form F, we coordinate the independent bank valuation and developer NOC.',
        deliverables: ['Pre-approval letter ready for negotiation', 'Valuation & Form F clause alignment'],
      },
      {
        title: 'Final Offer Letter & DLD transfer',
        body: 'We verify every clause on the bank’s Final Offer Letter, structure manager’s cheques, and coordinate transfer day until disbursal.',
        deliverables: ['Line-by-line FOL & fee verification', 'Transfer-day cheque split & disbursal'],
      },
    ],
    formTitle: 'Start your pre-approval now',
    formSub: 'Share four quick details — a senior Betterway mortgage specialist responds directly.',
    nameLabel: 'Full name',
    phoneLabel: 'Phone / WhatsApp',
    emailLabel: 'Email address',
    foundLabel: 'Have you found a property?',
    yes: 'Yes',
    no: 'Not yet',
    emirateLabel: 'Emirate',
    prefLabel: 'Preferred contact',
    submit: 'Request advisor callback',
    submitting: 'Submitting…',
    successTitle: 'Enquiry received',
    successSub: 'Your reference code is ready. A Betterway specialist will contact you via your preferred channel.',
    waFallback: 'Message on WhatsApp',
  },
  ar: {
    title: 'كيف تسير خطوات التمويل العقاري في الإمارات',
    sub: 'أربع مراحل واضحة من الاستشارة الأولى حتى استلام سند الملكية — استعرض كل خطوة أو اطلب اتصالاً مباشراً.',
    steps: [
      {
        title: 'تحدث مع مستشار وتحقق من الأهلية',
        body: 'نراجع فئة الإقامة والدخل أو بيانات الشركة وحدود البطاقات وسقف عبء الدين 50% قبل أي طلب بنكي.',
        deliverables: ['تحديد أقصى تمويل وتكاليف 4% DLD', 'تجنّب الاستعلامات الائتمانية غير الضرورية'],
      },
      {
        title: 'مقارنة عروض مكتوبة من 24 بنكاً',
        body: 'نقارن البنوك التقليدية والإسلامية جنباً إلى جنب مع تدقيق النسبة الثابتة وهامش EIBOR بعد الفترة الثابتة.',
        deliverables: ['جدول مقارنة شفاف لبيان الحقائق الرئيسية', 'خيارات بتحويل راتب أو بدون تحويل'],
      },
      {
        title: 'الموافقة المبدئية ونموذج F والتقييم',
        body: 'تسوّق بثقة بعد الموافقة المبدئية، وبعد توقيع نموذج F ننسّق التقييم البنكي وشهادة عدم الممانعة.',
        deliverables: ['خطاب موافقة مبدئية للتفاوض بثقة', 'مواءمة التقييم مع شروط العقد'],
      },
      {
        title: 'خطاب العرض النهائي ونقل الملكية',
        body: 'نراجع بنود العرض النهائي وننسق شيكات المدير وموعد أمين التسجيل حتى صرف التمويل واستلام المفاتيح.',
        deliverables: ['تدقيق كامل لخطاب العرض النهائي والرسوم', 'تنسيق شيكات التحويل ويوم نقل الملكية'],
      },
    ],
    formTitle: 'ابدأ موافقتك المبدئية الآن',
    formSub: 'شارك أربع بيانات سريعة ليتواصل معك مستشار تمويل عقاري مباشرة.',
    nameLabel: 'الاسم الكامل',
    phoneLabel: 'رقم الهاتف / واتساب',
    emailLabel: 'البريد الإلكتروني',
    foundLabel: 'هل اخترت العقار؟',
    yes: 'نعم',
    no: 'ليس بعد',
    emirateLabel: 'الإمارة',
    prefLabel: 'طريقة التواصل المفضلة',
    submit: 'اطلب اتصال المستشار',
    submitting: 'جارٍ الإرسال…',
    successTitle: 'تم استلام طلبك بنجاح',
    successSub: 'رقم المرجع جاهز، وسيتواصل معك مستشار بيترواي عبر وسيلتك المفضلة.',
    waFallback: 'تواصل عبر واتساب',
  },
  ru: {
    title: 'Как проходит оформление ипотеки в ОАЭ',
    sub: 'Четыре прозрачных этапа от первой беседы до выдачи ключей — выберите шаг или оставьте заявку на звонок.',
    steps: [
      {
        title: 'Консультация и проверка лимита DBR',
        body: 'Проверяем резидентство, доходы, лимиты кредитных карт и потолок 50% DBR ЦБ ОАЭ до обращения в банки.',
        deliverables: ['Точный бюджет и смета 4% DLD', 'Без лишних запросов в AECB'],
      },
      {
        title: 'Сравнение предложений 24 банков ОАЭ',
        body: 'Сопоставляем классические и исламские программы: фикс-ставку, маржу EIBOR, минимальный порог и страховку.',
        deliverables: ['Письменное сравнение KFS банков', 'Варианты с переводом зарплаты и без'],
      },
      {
        title: 'Предодобрение, Form F и оценка объекта',
        body: 'Получив пре-апрувал, подписываете Form F, а мы координируем банковскую оценку и NOC застройщика.',
        deliverables: ['Письмо о предодобрении для торга', 'Контроль оценки и защитной оговорки Form F'],
      },
      {
        title: 'Final Offer Letter и сделка в DLD',
        body: 'Проверяем каждый пункт финального оффера, распределяем чеки и сопровождаем сделку до выдачи средств.',
        deliverables: ['Аудит Final Offer Letter и сборов', 'Координация чеков и дня передачи'],
      },
    ],
    formTitle: 'Начните предодобрение сейчас',
    formSub: 'Оставьте контакты — старший ипотечный консультант Betterway свяжется напрямую.',
    nameLabel: 'Имя и фамилия',
    phoneLabel: 'Телефон / WhatsApp',
    emailLabel: 'Электронная почта',
    foundLabel: 'Вы уже выбрали объект?',
    yes: 'Да',
    no: 'Пока нет',
    emirateLabel: 'Эмират',
    prefLabel: 'Удобный способ связи',
    submit: 'Запросить звонок эксперта',
    submitting: 'Отправка…',
    successTitle: 'Заявка принята',
    successSub: 'Ваш номер обращения создан. Консультант Betterway свяжется выбранным способом.',
    waFallback: 'Написать в WhatsApp',
  },
  zh: {
    title: '阿联酋房贷四步标准流程',
    sub: '从首次沟通到过户拿钥匙共四个清晰阶段，可点击查看每一步交付内容或直接预约顾问回电。',
    steps: [
      {
        title: '顾问评估与 50% DBR 资格审查',
        body: '正式递件前核查居住身份、收入证明、信用卡额度及阿联酋央行 50% 负债比空间。',
        deliverables: ['明确贷款上限与 4% DLD 资金清单', '避免不必要的 AECB 征信查询'],
      },
      {
        title: '横向对比24家持牌银行书面方案',
        body: '同步筛选传统与伊斯兰银行，提前核对固定利率、后期 EIBOR 加点、利率下限与保险成本。',
        deliverables: ['清晰的银行 KFS 对比清单', '涵盖转薪与非转薪方案'],
      },
      {
        title: '获取预批、签署 Form F 与银行估值',
        body: '拿到预批后安心议价；签署 Form F 后全程统筹独立估值及开发商 NOC。',
        deliverables: ['用于议价的正式预批函', '估值与 Form F 保护条款衔接'],
      },
      {
        title: '审核最终批复函与 DLD 过户放款',
        body: '逐条复核银行 Final Offer Letter，规划银行本票拆分并协调过户放款拿钥匙。',
        deliverables: ['最终批复函与费用逐项复核', '过户日支票拆分与放款协调'],
      },
    ],
    formTitle: '立即启动预批评估',
    formSub: '填写四项简明信息，Betterway 资深按揭顾问直接与您联系。',
    nameLabel: '您的姓名',
    phoneLabel: '电话 / WhatsApp',
    emailLabel: '电子邮箱',
    foundLabel: '是否已选定心仪房产？',
    yes: '已选定',
    no: '尚未选定',
    emirateLabel: '所在酋长国',
    prefLabel: '首选联系方式',
    submit: '预约顾问回电',
    submitting: '提交中…',
    successTitle: '咨询已收到',
    successSub: '您的参考编号已生成，Betterway 顾问将按您的首选方式联系您。',
    waFallback: '立即 WhatsApp 沟通',
  },
  fr: {
    title: 'Les 4 étapes de votre prêt immobilier aux Émirats',
    sub: 'Quatre étapes claires du premier échange jusqu’aux clés — explorez chaque phase ou demandez un rappel direct.',
    steps: [
      {
        title: 'Échange expert & vérification DBR',
        body: 'Nous auditons votre résidence, vos revenus, vos limites de cartes et votre plafond DBR 50 % CBUAE en amont.',
        deliverables: ['Budget exact et feuille de frais 4 % DLD', 'Zéro interrogation AECB inutile'],
      },
      {
        title: 'Comparaison écrite de 24 banques des EAU',
        body: 'Nous comparons les banques conventionnelles et islamiques : taux fixe, marge EIBOR post-fixe, plancher et assurance.',
        deliverables: ['Tableau KFS comparatif détaillé', 'Options avec ou sans transfert de salaire'],
      },
      {
        title: 'Pré-approbation, Form F & évaluation',
        body: 'Achetez sereinement avec votre pré-approbation. Après le Form F, nous coordonnons l’évaluation et le NOC.',
        deliverables: ['Lettre de pré-approbation prête à négocier', 'Suivi d’évaluation et clause Form F'],
      },
      {
        title: 'Offre finale & transfert au DLD',
        body: 'Nous vérifions chaque clause de la Final Offer Letter, préparons les chèques de banque et suivons le transfert.',
        deliverables: ['Contrôle ligne par ligne de l’offre finale', 'Coordination des chèques et du transfert'],
      },
    ],
    formTitle: 'Lancez votre pré-approbation',
    formSub: 'Partagez quatre informations simples — un conseiller senior Betterway vous répond directement.',
    nameLabel: 'Nom complet',
    phoneLabel: 'Téléphone / WhatsApp',
    emailLabel: 'Adresse e-mail',
    foundLabel: 'Avez-vous trouvé un bien ?',
    yes: 'Oui',
    no: 'Pas encore',
    emirateLabel: 'Émirat',
    prefLabel: 'Canal préféré',
    submit: 'Demander un rappel expert',
    submitting: 'Envoi…',
    successTitle: 'Demande enregistrée',
    successSub: 'Votre référence est prête. Un spécialiste Betterway vous contactera par votre canal préféré.',
    waFallback: 'Écrire sur WhatsApp',
  },
  es: {
    title: 'Cómo funciona el proceso hipotecario en EAU',
    sub: 'Cuatro pasos claros desde la primera conversación hasta las llaves — explora cada etapa o solicita llamada.',
    steps: [
      {
        title: 'Habla con un especialista y valida DBR',
        body: 'Revisamos residencia, ingresos, límites de tarjetas y tu margen del 50% DBR CBUAE antes de acudir al banco.',
        deliverables: ['Presupuesto exacto y hoja de gastos 4% DLD', 'Sin consultas AECB innecesarias'],
      },
      {
        title: 'Compara ofertas escritas de 24 bancos',
        body: 'Contrastamos bancos convencionales e islámicos: tipo fijo, margen EIBOR posterior, suelo y seguro.',
        deliverables: ['Cuadro comparativo KFS por escrito', 'Opciones con o sin domiciliación de nómina'],
      },
      {
        title: 'Preaprobación, Form F y tasación bancaria',
        body: 'Negocia con respaldo. Tras firmar el Form F, coordinamos la tasación independiente y el NOC del promotor.',
        deliverables: ['Carta de preaprobación lista para ofertar', 'Alineación de tasación y cláusula Form F'],
      },
      {
        title: 'Oferta final y transferencia en DLD',
        body: 'Auditamos cada cláusula de la Final Offer Letter, dividimos cheques bancarios y coordinamos el día de firma.',
        deliverables: ['Revisión integral de oferta final y tasas', 'Desglose de cheques y desembolso'],
      },
    ],
    formTitle: 'Inicia tu preaprobación ahora',
    formSub: 'Comparte cuatro datos rápidos y un especialista senior de Betterway te contactará directamente.',
    nameLabel: 'Nombre completo',
    phoneLabel: 'Teléfono / WhatsApp',
    emailLabel: 'Correo electrónico',
    foundLabel: '¿Ya encontraste propiedad?',
    yes: 'Sí',
    no: 'Aún no',
    emirateLabel: 'Emirato',
    prefLabel: 'Contacto preferido',
    submit: 'Solicitar llamada de asesor',
    submitting: 'Enviando…',
    successTitle: 'Solicitud recibida',
    successSub: 'Tu código de referencia está listo. Un especialista de Betterway te contactará por el medio elegido.',
    waFallback: 'Escribir por WhatsApp',
  },
};

const PILLAR_ICONS = [Landmark, SlidersHorizontal, ShieldCheck] as const;

export function TrustPillarsStrip() {
  const { locale } = useLocaleCurrency();
  const items = PILLARS[locale];

  return (
    <div className="pm-pillars">
      {items.map(([title, body], idx) => {
        const Icon = PILLAR_ICONS[idx];
        return (
          <div key={title} className="pm-pillar">
            <span className="pm-pillar__ic" aria-hidden="true">
              <Icon size={18} strokeWidth={1.9} />
            </span>
            <div>
              <h3>{title}</h3>
              <p>{body}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function InteractiveProcessEnquiry({
  id = 'process',
  sourcePage = '/',
  tinted = true,
}: {
  id?: string;
  sourcePage?: string;
  tinted?: boolean;
}) {
  const { locale } = useLocaleCurrency();
  const L = PROCESS_COPY[locale];

  const [activeStep, setActiveStep] = useState(0);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [foundProperty, setFoundProperty] = useState<'yes' | 'no'>('no');
  const [emirate, setEmirate] = useState<(typeof EMIRATES)[number]>('Dubai');
  const [contactPref, setContactPref] = useState<ContactPref>('WhatsApp');
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<LeadResult | null>(null);

  const current = L.steps[activeStep];

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || submitting) return;
    setSubmitting(true);
    try {
      const res = await submitWebsiteLeadToOs(
        {
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim(),
          goal: foundProperty === 'yes' ? `Property found in ${emirate}` : `Pre-approval in ${emirate}`,
          topic: `Pre-Approval Callback (${emirate} · ${contactPref})`,
          preferredSlot: `Preferred channel: ${contactPref}`,
          sourcePage,
        },
        'home-inline-preapproval',
      );
      setResult(res);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id={id} className={`pm-section ${tinted ? 'pm-section--tint' : ''}`} aria-labelledby={`${id}-title`}>
      <div className="wrap">
        <div className="pm-proc-grid">
          {/* LEFT: Interactive 1-2-3-4 Stepper */}
          <div>
            <h2 id={`${id}-title`} className="pm-h2">
              {L.title}
            </h2>
            <p className="mt-4 max-w-xl text-[16px] leading-[1.62] text-[#566275]">{L.sub}</p>

            {/* One stepper: titled tabs (no duplicate number pills), then the active step. */}
            <div className="mt-8 grid gap-2 sm:grid-cols-2" role="tablist" aria-label="Mortgage process stages">
              {L.steps.map((st, idx) => {
                const active = idx === activeStep;
                return (
                  <button
                    key={st.title}
                    type="button"
                    role="tab"
                    id={`${id}-tab-${idx}`}
                    aria-selected={active}
                    aria-controls={`${id}-panel`}
                    tabIndex={active ? 0 : -1}
                    onClick={() => setActiveStep(idx)}
                    onKeyDown={(e) => {
                      const dir = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
                      if (!dir) return;
                      e.preventDefault();
                      const next = (idx + dir + L.steps.length) % L.steps.length;
                      setActiveStep(next);
                      document.getElementById(`${id}-tab-${next}`)?.focus();
                    }}
                    className={`pm-step-mini ${active ? 'is-on' : ''}`}
                  >
                    <span className="num pm-step-mini__n">{idx + 1}</span>
                    <span className="text-start">{st.title}</span>
                  </button>
                );
              })}
            </div>

            <div className="pm-step-detail mt-4" role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${activeStep}`}>
              <span className="num text-[13px] font-semibold text-[#566275]">
                0{activeStep + 1} / 0{L.steps.length}
              </span>
              <h3 className="mt-2 font-display text-[clamp(1.3rem,2vw,1.65rem)] font-semibold tracking-[-0.024em] text-[#0e2238]">
                {current.title}
              </h3>
              <p className="mt-2.5 text-[15.5px] leading-[1.65] text-[#566275]">{current.body}</p>
              <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                {current.deliverables.map((d) => (
                  <li key={d} className="flex items-start gap-2.5 rounded-[10px] border border-[#e2e5ea] bg-[#f8f9fb] px-3.5 py-2.5 text-[13.5px] font-medium text-[#14202e]">
                    <Check size={14} className="mt-0.5 shrink-0 text-[#0e2238]" aria-hidden="true" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* RIGHT: Huspy-inspired Inline Pre-Approval Callback Form */}
          <div className="pm-enquiry-card">
            {result ? (
              <div className="flex h-full flex-col justify-center space-y-5 py-6">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-[#0e2238] text-[#e3cb9c]">
                  <CheckCircle2 size={24} />
                </span>
                <div>
                  <h3 className="font-display text-2xl font-semibold text-[#0e2238]">{L.successTitle}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-[#566275]">{L.successSub}</p>
                </div>
                <div className="rounded-[12px] border border-[#e2e5ea] bg-[#f8f9fb] px-4 py-3 text-[13.5px]">
                  <span className="text-[#566275]">Reference: </span>
                  <strong className="num font-semibold text-[#0e2238]">{result.referenceCode}</strong>
                </div>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={waLink(`Hi Betterway, my reference is ${result.referenceCode} (${emirate}).`)}
                    rel="noopener"
                    className="pm-btn pm-btn--primary"
                  >
                    <WhatsAppIcon size={16} brand />
                    {L.waFallback}
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <h3 className="font-display text-[22px] font-semibold tracking-[-0.02em] text-[#0e2238]">
                    {L.formTitle}
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-[#566275]">{L.formSub}</p>
                </div>

                <div className="grid gap-3.5 sm:grid-cols-2">
                  <label className="pm-field">
                    <span>{L.nameLabel} *</span>
                    <input
                      type="text"
                      required
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Sarah Al Mansoori"
                    />
                  </label>
                  <label className="pm-field">
                    <span>{L.phoneLabel} *</span>
                    <input
                      type="tel"
                      required
                      autoComplete="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+971 50 000 0000"
                    />
                  </label>
                </div>

                <div className="grid gap-3.5 sm:grid-cols-2">
                  <label className="pm-field">
                    <span>{L.emailLabel}</span>
                    <input
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                    />
                  </label>
                  <label className="pm-field">
                    <span>{L.emirateLabel}</span>
                    <select value={emirate} onChange={(e) => setEmirate(e.target.value as (typeof EMIRATES)[number])}>
                      {EMIRATES.map((em) => (
                        <option key={em} value={em}>
                          {em}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <div className="grid gap-3.5 sm:grid-cols-2">
                  <div>
                    <span className="pm-field__label">{L.foundLabel}</span>
                    <div className="mt-1.5 grid grid-cols-2 gap-1.5 rounded-[10px] border border-[#e2e5ea] bg-[#f3f4f6] p-1">
                      <button
                        type="button"
                        aria-pressed={foundProperty === 'yes'}
                        onClick={() => setFoundProperty('yes')}
                        className={`pm-seg-btn ${foundProperty === 'yes' ? 'is-on' : ''}`}
                      >
                        {L.yes}
                      </button>
                      <button
                        type="button"
                        aria-pressed={foundProperty === 'no'}
                        onClick={() => setFoundProperty('no')}
                        className={`pm-seg-btn ${foundProperty === 'no' ? 'is-on' : ''}`}
                      >
                        {L.no}
                      </button>
                    </div>
                  </div>

                  <div>
                    <span className="pm-field__label">{L.prefLabel}</span>
                    <div className="mt-1.5 grid grid-cols-3 gap-1 rounded-[10px] border border-[#e2e5ea] bg-[#f3f4f6] p-1">
                      {(['WhatsApp', 'Call', 'Email'] as const).map((pref) => (
                        <button
                          key={pref}
                          type="button"
                          aria-pressed={contactPref === pref}
                          onClick={() => setContactPref(pref)}
                          className={`pm-seg-btn ${contactPref === pref ? 'is-on' : ''}`}
                        >
                          {pref}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <button type="submit" disabled={submitting} className="pm-btn pm-btn--primary mt-2 w-full">
                  {submitting ? L.submitting : L.submit}
                  <ArrowRight size={16} aria-hidden="true" className="rtl:rotate-180" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
