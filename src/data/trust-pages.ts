// Copy for /how-we-get-paid and /data-security in EN, RU, ZH, FR, ES.
// Arabic lives in src/app/(ar)/ar/* because the Arabic site has its own layout and components.
import { BENCH, LICENCE, SITE } from '@/data/site';

export const TRUST_LOCALES = ['en', 'ru', 'zh', 'fr', 'es'] as const;
export type TrustLocale = (typeof TRUST_LOCALES)[number];

type Faq = { q: string; a: string };

export interface PaidCopy {
  metaTitle: string;
  metaDescription: string;
  crumb: string;
  eyebrow: string;
  title: string;
  capsule: string;
  stepsTitle: string;
  steps: [string, string][];
  steerTitle: string;
  steerIntro: string;
  steer: [string, string][];
  faqTitle: string;
  faqs: Faq[];
}

export interface SecurityCopy {
  metaTitle: string;
  metaDescription: string;
  crumb: string;
  eyebrow: string;
  title: string;
  capsule: string;
  blocksTitle: string;
  blocks: [string, string[]][];
  faqTitle: string;
  faqs: Faq[];
}

/** Footer, breadcrumb and call-to-action labels shared across the EN/RU/ZH/FR/ES site. */
export interface TrustLabels {
  home: string;
  paid: string;
  security: string;
  licence: string;
  reply: string;
  follow: string;
  ctaTag: string;
  ctaTitle: string;
  ctaBody: string;
  ctaBook: string;
  ctaWhatsApp: string;
  /** Translation of DISCLOSURE_FULL (src/data/site.ts); EN uses the original. */
  disclosure?: string;
}

const L = LICENCE.number;
const D = LICENCE.dul;

export const TRUST_LABELS: Record<TrustLocale, TrustLabels> = {
  en: {
    home: 'Home', paid: 'How we get paid', security: 'Data security',
    licence: `Licensed Mortgage Broker · DET Dubai licence no. ${L} · DUL ${D}`,
    reply: 'We reply within 30 minutes, Mon–Sat 09:00–19:00 GST',
    follow: 'Follow us',
    ctaTag: '1-on-1 Dubai advisory desk',
    ctaTitle: 'Talk to an adviser, free.',
    ctaBody: 'No fee, no obligation. We reply within 30 minutes, Mon–Sat 09:00–19:00 GST.',
    ctaBook: 'Book a call', ctaWhatsApp: 'Ask on WhatsApp',
  },
  ru: {
    home: 'Главная', paid: 'Как мы зарабатываем', security: 'Защита данных',
    licence: `Лицензированный ипотечный брокер · лицензия DET Дубай № ${L} · DUL ${D}`,
    reply: 'Отвечаем в течение 30 минут, пн–сб 09:00–19:00 (GST)',
    follow: 'Мы в соцсетях',
    ctaTag: 'Персональная консультация в Дубае',
    ctaTitle: 'Поговорите с консультантом бесплатно.',
    ctaBody: 'Без комиссии и обязательств. Отвечаем в течение 30 минут, пн–сб 09:00–19:00 (GST).',
    ctaBook: 'Записаться на звонок', ctaWhatsApp: 'Написать в WhatsApp',
    disclosure: 'Опубликованные ставки EIBOR указываются с датой официального источника ЦБ ОАЭ. Калькуляторы моделируют выбранные пользователем допущения вместе с опубликованными правилами ЦБ ОАЭ и земельного реестра исключительно для планирования и не являются ипотечным предложением или финансовой консультацией. Перед подачей заявки письменно подтвердите действующие процентные ставки или ставки прибыли, маржу после фиксированного периода, минимальную ставку, банковские сборы, требования к страхованию и вознаграждение брокера. Решения о кредитовании и оценке принимает исключительно лицензированное финансовое учреждение.',
  },
  zh: {
    home: '首页', paid: '我们如何收费', security: '数据安全',
    licence: `持牌房贷经纪 · 迪拜经济与旅游局牌照号 ${L} · DUL ${D}`,
    reply: '周一至周六 09:00–19:00（海湾标准时间），30 分钟内回复',
    follow: '关注我们',
    ctaTag: '迪拜一对一顾问服务',
    ctaTitle: '免费咨询顾问。',
    ctaBody: '无费用，无义务。周一至周六 09:00–19:00（海湾标准时间），30 分钟内回复。',
    ctaBook: '预约通话', ctaWhatsApp: 'WhatsApp 咨询',
    disclosure: '公布的 EIBOR 定价均标注阿联酋中央银行的官方来源日期。计算器仅基于用户选择的假设以及已公布的中央银行和土地登记规则进行规划测算，不构成贷款要约或财务建议。申请前，请以书面形式确认当前利率或利润率、浮动利差、最低利率条款、银行费用、保险要求以及任何经纪报酬。贷款和估值决定完全由持牌金融机构作出。',
  },
  fr: {
    home: 'Accueil', paid: 'Notre rémunération', security: 'Sécurité des données',
    licence: `Courtier en prêts immobiliers agréé · licence DET Dubaï n° ${L} · DUL ${D}`,
    reply: 'Réponse sous 30 minutes, du lundi au samedi, 9 h–19 h (GST)',
    follow: 'Suivez-nous',
    ctaTag: 'Conseil individuel à Dubaï',
    ctaTitle: 'Parlez gratuitement à un conseiller.',
    ctaBody: 'Sans frais ni engagement. Réponse sous 30 minutes, du lundi au samedi, 9 h–19 h (GST).',
    ctaBook: 'Réserver un appel', ctaWhatsApp: 'Écrire sur WhatsApp',
    disclosure: 'Les taux EIBOR publiés indiquent la date de leur source officielle (Banque centrale des EAU). Les simulateurs appliquent les hypothèses choisies par l’utilisateur ainsi que les règles publiées de la Banque centrale et du registre foncier, à des fins de planification uniquement ; ils ne constituent ni une offre de prêt ni un conseil financier. Avant toute demande, faites confirmer par écrit les taux d’intérêt ou de profit en vigueur, les marges après la période fixe, les taux planchers, les frais bancaires, les exigences d’assurance et toute rémunération du courtier. Les décisions de prêt et d’évaluation relèvent exclusivement de l’établissement financier agréé.',
  },
  es: {
    home: 'Inicio', paid: 'Cómo cobramos', security: 'Seguridad de datos',
    licence: `Bróker hipotecario autorizado · licencia DET Dubái n.º ${L} · DUL ${D}`,
    reply: 'Respondemos en 30 minutos, de lunes a sábado, 09:00–19:00 (GST)',
    follow: 'Síguenos',
    ctaTag: 'Asesoría personal en Dubái',
    ctaTitle: 'Hable con un asesor, gratis.',
    ctaBody: 'Sin comisiones ni compromiso. Respondemos en 30 minutos, de lunes a sábado, 09:00–19:00 (GST).',
    ctaBook: 'Reservar llamada', ctaWhatsApp: 'Preguntar por WhatsApp',
    disclosure: 'Los tipos EIBOR publicados muestran la fecha de su fuente oficial (Banco Central de los EAU). Las calculadoras aplican los supuestos elegidos por el usuario junto con las normas publicadas del Banco Central y del registro de la propiedad, solo con fines de planificación; no constituyen una oferta hipotecaria ni asesoramiento financiero. Antes de solicitar, confirme por escrito los tipos de interés o de beneficio vigentes, los márgenes tras el periodo fijo, los tipos mínimos, las comisiones bancarias, los requisitos de seguro y cualquier remuneración del bróker. Las decisiones de préstamo y tasación corresponden exclusivamente a la entidad financiera autorizada.',
  },
};

/** Path of a trust page in a given locale: English has no prefix. */
export const trustPath = (locale: TrustLocale, slug: 'how-we-get-paid' | 'data-security') =>
  locale === 'en' ? `/${slug}` : `/${locale}/${slug}`;

/** hreflang map shared by every language version of a trust page. */
export const trustAlternates = (slug: 'how-we-get-paid' | 'data-security') => ({
  'en-AE': `/${slug}`,
  'ar-AE': `/ar/${slug}`,
  ru: `/ru/${slug}`,
  'zh-Hans': `/zh/${slug}`,
  fr: `/fr/${slug}`,
  es: `/es/${slug}`,
  'x-default': `/${slug}`,
});

const N = BENCH.bankCount;

export const PAID: Record<TrustLocale, PaidCopy> = {
  en: {
    metaTitle: 'How We Get Paid — Mortgage Broker Fees in Dubai Explained',
    metaDescription:
      'Betterway does not charge you an advisory fee. The bank you choose pays our commission when your mortgage completes. Here is exactly how that works, and how we keep it from steering advice.',
    crumb: 'How we get paid',
    eyebrow: 'Transparency',
    title: 'How we get paid: the bank pays us, you don’t',
    capsule:
      'You should know how your adviser earns a living before you take their advice. Ours is simple: the lender you choose pays us a commission when your mortgage completes. You pay no advisory fee.',
    stepsTitle: 'Three things to know',
    steps: [
      ['You pay us nothing for advice', 'No consultation fee, no file-opening fee, no success fee. That holds whether you buy, refinance or walk away.'],
      ['The bank pays us at completion', 'When your mortgage is disbursed, the lender pays us a commission under our broker agreement with them. If the deal never completes, we are not paid.'],
      ['Bank fees are still bank fees', 'Processing, valuation and Land Department charges belong to the bank and the government, not to us. We list each one for you before you apply.'],
    ],
    steerTitle: 'How we stop commission from steering advice',
    steerIntro:
      'A broker paid by banks has an obvious temptation: push the bank that pays best. We take that off the table in three ways.',
    steer: [
      ['We compare across the whole panel.', `Your file is checked against all ${N} banks we work with, conventional and Islamic, and we show you the ones that will actually lend on your profile.`],
      ['We rank on your cost.', 'Every comparison shows the fixed rate, the rate it reverts to, the floor, the fees and the early-settlement terms, so you can see the cost of the loan after the teaser period ends.'],
      ['You can ask what we earn.', 'On any offer, at any stage. It is a fair question and you will get a straight answer.'],
    ],
    faqTitle: 'Questions people ask us',
    faqs: [
      { q: 'Do mortgage brokers in Dubai charge a fee?', a: 'Some do, especially for complex or non-resident cases. We do not charge clients an advisory fee. Our income comes from the lending bank once your mortgage completes.' },
      { q: 'Does the bank’s commission make my mortgage more expensive?', a: 'The commission is paid by the bank from its own budget. It is not added to your loan or shown as a charge on your offer letter. Every fee you pay is listed in the bank’s written offer, and we go through it with you line by line.' },
      { q: 'Do some banks pay you more than others?', a: 'Commission levels differ a little between banks. That is why every comparison we send ranks offers on your total cost over the fixed period and after it, not on what we earn. Ask us what we earn from any offer and we will tell you.' },
      { q: 'Is there ever a case where I would pay you?', a: 'If a case ever needed a paid service, you would see the amount in writing and agree to it before any work starts. Nothing is charged by surprise.' },
      { q: 'Who regulates you?', a: `${SITE.legalName} holds a Dubai Department of Economy and Tourism licence for the activity “${LICENCE.activity}”, licence no. ${LICENCE.number}. Lending decisions are made by the banks, which are regulated by the Central Bank of the UAE.` },
    ],
  },
  ru: {
    metaTitle: 'Как мы зарабатываем — комиссия ипотечного брокера в Дубае',
    metaDescription:
      'Betterway не берёт с вас плату за консультацию. Комиссию нам платит выбранный вами банк после выдачи ипотеки. Объясняем, как это устроено и почему это не влияет на наши рекомендации.',
    crumb: 'Как мы зарабатываем',
    eyebrow: 'Прозрачность',
    title: 'Как мы зарабатываем: нам платит банк, а не вы',
    capsule:
      'Прежде чем следовать совету консультанта, стоит знать, как он зарабатывает. У нас всё просто: банк, который вы выберете, платит нам комиссию после выдачи ипотеки. Вы не платите за консультацию.',
    stepsTitle: 'Три вещи, которые важно знать',
    steps: [
      ['Консультация для вас бесплатна', 'Никакой платы за консультацию, открытие дела или успешную сделку. Это так, покупаете ли вы, рефинансируете или решаете отказаться.'],
      ['Банк платит нам после выдачи кредита', 'Когда ипотека выдана, банк выплачивает нам комиссию по брокерскому соглашению. Если сделка не состоялась, мы ничего не получаем.'],
      ['Банковские сборы остаются банковскими', 'Сборы за оформление, оценку и регистрацию в Земельном департаменте получают банк и государство, а не мы. Мы перечисляем каждый из них до подачи заявки.'],
    ],
    steerTitle: 'Почему комиссия не влияет на наш совет',
    steerIntro:
      'У брокера, которому платят банки, есть очевидный соблазн — направить клиента в банк, который платит больше. Мы исключаем это тремя способами.',
    steer: [
      ['Сравниваем все банки.', `Ваше дело проверяется во всех ${N} банках, с которыми мы работаем, — обычных и исламских. Мы показываем те, что действительно одобрят ваш профиль.`],
      ['Сортируем по вашим расходам.', 'В каждом сравнении — фиксированная ставка, ставка после фиксированного периода, минимальная ставка, сборы и условия досрочного погашения. Вы видите реальную стоимость кредита после окончания промо-периода.'],
      ['Вы можете спросить, сколько мы получаем.', 'По любому предложению и на любом этапе. Это честный вопрос, и вы получите прямой ответ.'],
    ],
    faqTitle: 'Частые вопросы',
    faqs: [
      { q: 'Берут ли ипотечные брокеры в Дубае плату?', a: 'Некоторые берут, особенно за сложные случаи или для нерезидентов. Мы не берём с клиентов плату за консультацию. Наш доход — комиссия банка после выдачи ипотеки.' },
      { q: 'Делает ли комиссия банка мою ипотеку дороже?', a: 'Банк платит комиссию из собственного бюджета. Она не добавляется к сумме кредита и не указывается как сбор в предложении банка. Все расходы, которые платите вы, перечислены в письменном предложении банка, и мы разбираем его с вами построчно.' },
      { q: 'Одни банки платят вам больше других?', a: 'Размер комиссии немного различается между банками. Поэтому в каждом сравнении предложения отсортированы по вашим общим расходам в течение фиксированного периода и после него, а не по нашему доходу. Спросите, сколько мы получаем с любого предложения, — мы ответим.' },
      { q: 'Бывает ли так, что я должен вам платить?', a: 'Если в каком-то случае понадобится платная услуга, вы увидите сумму в письменном виде и согласуете её до начала работы. Никаких неожиданных платежей.' },
      { q: 'Кто вас лицензирует?', a: `${SITE.legalName} имеет лицензию Департамента экономики и туризма Дубая на деятельность «Ипотечный брокер», лицензия № ${LICENCE.number}. Решения о кредитовании принимают банки, которые регулирует Центральный банк ОАЭ.` },
    ],
  },
  zh: {
    metaTitle: '我们如何收费 — 迪拜房贷经纪佣金说明',
    metaDescription:
      'Betterway 不向您收取咨询费。您选择的银行在贷款发放后向我们支付佣金。本页说明具体运作方式，以及我们如何确保佣金不影响建议。',
    crumb: '我们如何收费',
    eyebrow: '透明度',
    title: '我们如何收费：由银行付费，您无需付费',
    capsule:
      '在采纳顾问的建议之前，您有权知道他们靠什么赚钱。我们的方式很简单：您选择的贷款银行在房贷发放后向我们支付佣金，您无需支付任何咨询费。',
    stepsTitle: '您需要了解的三点',
    steps: [
      ['咨询对您完全免费', '没有咨询费、开户费或成功费。无论您购房、转贷还是决定不继续，都是如此。'],
      ['银行在放款时向我们付费', '房贷发放后，银行根据与我们的经纪协议支付佣金。如果交易未能完成，我们不收取任何费用。'],
      ['银行费用仍归银行', '手续费、估值费和土地局费用归银行和政府所有，而不是我们。在您申请之前，我们会逐项列明。'],
    ],
    steerTitle: '我们如何避免佣金影响建议',
    steerIntro: '由银行付费的经纪人有一个明显的诱惑：推荐佣金最高的银行。我们通过三种方式杜绝这一点。',
    steer: [
      ['覆盖全部合作银行比较。', `我们会将您的资料与合作的全部 ${N} 家传统及伊斯兰银行逐一比对，只向您展示真正会批准您的银行。`],
      ['按您的成本排序。', '每份比较都列出固定利率、固定期结束后的浮动利率、最低利率、各项费用和提前还款条款，让您看清优惠期结束后的真实贷款成本。'],
      ['您可以询问我们的收入。', '任何报价、任何阶段都可以。这是合理的问题，我们会如实回答。'],
    ],
    faqTitle: '常见问题',
    faqs: [
      { q: '迪拜的房贷经纪人收费吗？', a: '有些会收费，尤其是复杂案例或非居民客户。我们不向客户收取咨询费，我们的收入来自房贷发放后的银行佣金。' },
      { q: '银行佣金会让我的房贷更贵吗？', a: '佣金由银行从自身预算中支付，不会加到您的贷款金额中，也不会作为费用出现在贷款要约中。您需支付的每项费用都列在银行的书面要约里，我们会与您逐行核对。' },
      { q: '有些银行付给你们的佣金更高吗？', a: '各银行的佣金水平略有差异。因此，我们发送的每份比较都按您在固定期内及之后的总成本排序，而不是按我们的收入。任何报价您都可以问我们赚多少，我们都会告诉您。' },
      { q: '有没有需要我付费的情况？', a: '如果某个案例确实需要付费服务，您会事先看到书面金额并同意后，我们才会开始工作。绝不会有意外收费。' },
      { q: '谁为你们颁发牌照？', a: `${SITE.legalName} 持有迪拜经济与旅游局颁发的“房贷经纪”业务牌照，牌照号 ${LICENCE.number}。贷款决定由受阿联酋中央银行监管的银行作出。` },
    ],
  },
  fr: {
    metaTitle: 'Notre rémunération — frais de courtier immobilier à Dubaï expliqués',
    metaDescription:
      'Betterway ne vous facture aucun frais de conseil. La banque que vous choisissez nous verse une commission au déblocage du prêt. Voici comment cela fonctionne, et comment nous évitons que cela oriente nos conseils.',
    crumb: 'Notre rémunération',
    eyebrow: 'Transparence',
    title: 'Notre rémunération : la banque nous paie, pas vous',
    capsule:
      'Avant de suivre un conseil, il est légitime de savoir comment votre conseiller gagne sa vie. Chez nous, c’est simple : la banque que vous choisissez nous verse une commission au déblocage de votre prêt. Vous ne payez aucuns frais de conseil.',
    stepsTitle: 'Trois choses à savoir',
    steps: [
      ['Le conseil ne vous coûte rien', 'Pas de frais de consultation, pas de frais de dossier, pas de commission de succès. Que vous achetiez, renégociiez ou renonciez.'],
      ['La banque nous paie au déblocage', 'Lorsque votre prêt est débloqué, la banque nous verse une commission prévue par notre accord de courtage. Si l’opération n’aboutit pas, nous ne sommes pas payés.'],
      ['Les frais bancaires restent des frais bancaires', 'Les frais de dossier, d’évaluation et du Land Department reviennent à la banque et à l’administration, pas à nous. Nous vous les détaillons avant toute demande.'],
    ],
    steerTitle: 'Comment la commission n’oriente pas nos conseils',
    steerIntro:
      'Un courtier payé par les banques peut être tenté de pousser celle qui rémunère le mieux. Nous écartons ce risque de trois façons.',
    steer: [
      ['Nous comparons tout le panel.', `Votre dossier est étudié auprès des ${N} banques avec lesquelles nous travaillons, conventionnelles et islamiques, et nous vous présentons celles qui financeront réellement votre profil.`],
      ['Nous classons selon votre coût.', 'Chaque comparaison indique le taux fixe, le taux appliqué ensuite, le taux plancher, les frais et les conditions de remboursement anticipé, pour voir le vrai coût du prêt après la période promotionnelle.'],
      ['Vous pouvez demander ce que nous gagnons.', 'Sur n’importe quelle offre, à n’importe quel moment. C’est une question légitime et vous aurez une réponse claire.'],
    ],
    faqTitle: 'Les questions que l’on nous pose',
    faqs: [
      { q: 'Les courtiers immobiliers à Dubaï sont-ils payants ?', a: 'Certains le sont, notamment pour les dossiers complexes ou les non-résidents. Nous ne facturons aucuns frais de conseil à nos clients. Nos revenus proviennent de la banque prêteuse après le déblocage du prêt.' },
      { q: 'La commission de la banque rend-elle mon prêt plus cher ?', a: 'La commission est payée par la banque sur son propre budget. Elle n’est ni ajoutée à votre prêt ni mentionnée comme frais dans l’offre. Chaque frais que vous payez figure dans l’offre écrite de la banque, que nous passons en revue avec vous ligne par ligne.' },
      { q: 'Certaines banques vous paient-elles davantage ?', a: 'Les niveaux de commission varient légèrement d’une banque à l’autre. C’est pourquoi chaque comparaison classe les offres selon votre coût total pendant et après la période fixe, et non selon ce que nous gagnons. Demandez-nous ce que nous touchons sur une offre : nous vous le dirons.' },
      { q: 'Existe-t-il un cas où je devrais vous payer ?', a: 'Si un dossier nécessitait un service payant, vous verriez le montant par écrit et l’accepteriez avant le début du travail. Rien n’est facturé par surprise.' },
      { q: 'Qui vous délivre votre licence ?', a: `${SITE.legalName} détient une licence du Department of Economy and Tourism de Dubaï pour l’activité « Mortgage Broker », licence n° ${LICENCE.number}. Les décisions de prêt sont prises par les banques, régulées par la Banque centrale des Émirats arabes unis.` },
    ],
  },
  es: {
    metaTitle: 'Cómo cobramos — comisiones de bróker hipotecario en Dubái',
    metaDescription:
      'Betterway no le cobra honorarios de asesoría. El banco que usted elija nos paga una comisión cuando se desembolsa la hipoteca. Le explicamos cómo funciona y cómo evitamos que influya en nuestro consejo.',
    crumb: 'Cómo cobramos',
    eyebrow: 'Transparencia',
    title: 'Cómo cobramos: nos paga el banco, no usted',
    capsule:
      'Antes de seguir un consejo, conviene saber cómo se gana la vida quien lo da. En nuestro caso es sencillo: el banco que usted elija nos paga una comisión cuando se desembolsa su hipoteca. Usted no paga honorarios de asesoría.',
    stepsTitle: 'Tres cosas que debe saber',
    steps: [
      ['El asesoramiento no le cuesta nada', 'Sin honorarios de consulta, sin gastos de apertura, sin comisión de éxito. Tanto si compra, refinancia o decide no seguir.'],
      ['El banco nos paga al desembolso', 'Cuando su hipoteca se desembolsa, el banco nos paga una comisión según nuestro acuerdo de intermediación. Si la operación no se completa, no cobramos.'],
      ['Las comisiones bancarias siguen siendo del banco', 'Los gastos de tramitación, tasación y del Land Department corresponden al banco y a la administración, no a nosotros. Se los detallamos todos antes de solicitar.'],
    ],
    steerTitle: 'Cómo evitamos que la comisión influya en el consejo',
    steerIntro:
      'Un bróker al que pagan los bancos tiene una tentación evidente: recomendar el banco que mejor paga. La eliminamos de tres maneras.',
    steer: [
      ['Comparamos todo el panel.', `Revisamos su expediente con los ${N} bancos con los que trabajamos, convencionales e islámicos, y le mostramos los que realmente financiarán su perfil.`],
      ['Ordenamos por su coste.', 'Cada comparación muestra el tipo fijo, el tipo posterior, el tipo mínimo, las comisiones y las condiciones de amortización anticipada, para que vea el coste real del préstamo tras el periodo promocional.'],
      ['Puede preguntarnos cuánto ganamos.', 'En cualquier oferta y en cualquier momento. Es una pregunta justa y recibirá una respuesta directa.'],
    ],
    faqTitle: 'Preguntas que nos hacen',
    faqs: [
      { q: '¿Cobran los brókers hipotecarios en Dubái?', a: 'Algunos sí, sobre todo en casos complejos o para no residentes. Nosotros no cobramos honorarios de asesoría a los clientes. Nuestros ingresos proceden del banco prestamista una vez desembolsada la hipoteca.' },
      { q: '¿La comisión del banco encarece mi hipoteca?', a: 'El banco paga la comisión de su propio presupuesto. No se suma a su préstamo ni aparece como cargo en la oferta. Todos los gastos que usted paga figuran en la oferta escrita del banco, y la revisamos con usted línea por línea.' },
      { q: '¿Algunos bancos les pagan más que otros?', a: 'Las comisiones varían ligeramente entre bancos. Por eso cada comparación ordena las ofertas según su coste total durante el periodo fijo y después, no según lo que ganamos. Pregúntenos cuánto ganamos con cualquier oferta y se lo diremos.' },
      { q: '¿Hay algún caso en que tenga que pagarles?', a: 'Si algún caso necesitara un servicio de pago, vería el importe por escrito y lo aceptaría antes de empezar. Nada se cobra por sorpresa.' },
      { q: '¿Quién les otorga la licencia?', a: `${SITE.legalName} tiene licencia del Department of Economy and Tourism de Dubái para la actividad «Mortgage Broker», licencia n.º ${LICENCE.number}. Las decisiones de préstamo las toman los bancos, regulados por el Banco Central de los Emiratos Árabes Unidos.` },
    ],
  },
};

const PDPL_EN = 'Federal Decree-Law No. 45 of 2021 on the Protection of Personal Data';
const DOMAIN = '@betterwaymortgages.com';

export const SECURITY: Record<TrustLocale, SecurityCopy> = {
  en: {
    metaTitle: 'Data Security & UAE PDPL — How We Handle Your Documents',
    metaDescription:
      'Passports, salary certificates and bank statements are sensitive. How Betterway collects them, who sees them, how long we keep them, and your rights under the UAE Personal Data Protection Law.',
    crumb: 'Data security',
    eyebrow: 'Your data',
    title: 'Data security: what we collect, who sees it, and when it is deleted',
    capsule:
      'A mortgage application asks for the most personal paperwork you own. This page explains, in plain terms, how we handle it under the UAE Personal Data Protection Law.',
    blocksTitle: 'How we handle your information',
    blocks: [
      ['What this website collects', [
        'The enquiry and calculator forms on this site ask only for contact details and the figures you type in. They never ask you to upload a passport, Emirates ID or bank statement, and you should not send those through any web form.',
        'Every page on this site is served over an encrypted HTTPS connection.',
      ]],
      ['How documents reach us during an application', [
        'Once you decide to apply, your adviser tells you exactly which documents your chosen banks need and how to send them to us. We ask only for what the banks require for your profile.',
        'We pass your documents to the banks you have agreed to apply with, and to nobody else. We do not sell personal data, and we do not share it with marketers.',
      ]],
      ['Who can see your file', ['Access is limited to the adviser and operations colleague handling your case.']],
      ['How long we keep it', [
        'We keep your file for as long as your application needs it and for any period UAE law requires afterwards. After that it is deleted. You can ask us to delete it sooner where the law allows.',
      ]],
      ['Your rights under UAE PDPL', [
        `${PDPL_EN} gives you the right to ask what we hold about you, to correct it, to have it deleted, to restrict or object to how it is used, and to receive a copy.`,
        `Write to ${SITE.supportEmail} with the subject “Data request”. We confirm receipt within one working day.`,
      ]],
    ],
    faqTitle: 'Common questions',
    faqs: [
      { q: 'Is it safe to send my passport to a mortgage broker?', a: `It is safe when the broker only asks for what the bank needs, sends it only to banks you have approved, and deletes it when the job is done. Never send identity documents to anyone you cannot verify, including people claiming to be from Betterway: check that their email ends in ${DOMAIN}.` },
      { q: 'Will you share my details with other banks without asking?', a: 'No. Your file goes only to the lenders you agree to apply with.' },
      { q: 'Do you sell or share data with property agents?', a: 'No. If an agent referred you to us, we only update them on progress if you say we can.' },
    ],
  },
  ru: {
    metaTitle: 'Защита данных и закон ОАЭ о персональных данных (PDPL)',
    metaDescription:
      'Паспорт, справка о зарплате и банковские выписки — конфиденциальные документы. Как Betterway их получает, кто их видит, сколько хранит и какие права у вас есть по закону ОАЭ о защите персональных данных.',
    crumb: 'Защита данных',
    eyebrow: 'Ваши данные',
    title: 'Защита данных: что мы собираем, кто это видит и когда удаляем',
    capsule:
      'Для ипотеки нужны самые личные документы. На этой странице простым языком объясняем, как мы с ними обращаемся в соответствии с законом ОАЭ о защите персональных данных.',
    blocksTitle: 'Как мы обращаемся с вашей информацией',
    blocks: [
      ['Что собирает этот сайт', [
        'Формы заявок и калькуляторы на сайте запрашивают только контактные данные и введённые вами цифры. Они никогда не просят загрузить паспорт, Emirates ID или банковскую выписку, и отправлять такие документы через веб-формы не следует.',
        'Все страницы сайта передаются по зашифрованному соединению HTTPS.',
      ]],
      ['Как документы попадают к нам при подаче заявки', [
        'Когда вы решите подавать заявку, консультант скажет, какие именно документы нужны выбранным банкам и как их нам передать. Мы запрашиваем только то, что банки требуют для вашего профиля.',
        'Мы передаём документы только банкам, в которые вы согласились подать заявку, и никому больше. Мы не продаём персональные данные и не передаём их маркетологам.',
      ]],
      ['Кто видит ваше дело', ['Доступ есть только у консультанта и сотрудника операционного отдела, которые ведут ваше дело.']],
      ['Сколько мы храним данные', [
        'Мы храним ваше дело столько, сколько нужно для заявки, и в течение срока, который после этого требует законодательство ОАЭ. Затем оно удаляется. Вы можете попросить удалить его раньше, если это допускает закон.',
      ]],
      ['Ваши права по закону ОАЭ (PDPL)', [
        'Федеральный указ-закон № 45 от 2021 года о защите персональных данных даёт вам право узнать, какие данные о вас у нас есть, исправить их, удалить, ограничить их использование или возразить против него, а также получить их копию.',
        `Напишите на ${SITE.supportEmail} с темой «Запрос данных». Мы подтвердим получение в течение одного рабочего дня.`,
      ]],
    ],
    faqTitle: 'Частые вопросы',
    faqs: [
      { q: 'Безопасно ли отправлять паспорт ипотечному брокеру?', a: `Да, если брокер запрашивает только то, что нужно банку, отправляет документы только в одобренные вами банки и удаляет их после завершения работы. Никогда не отправляйте документы тому, кого не можете проверить, даже если человек представляется сотрудником Betterway: убедитесь, что его почта заканчивается на ${DOMAIN}.` },
      { q: 'Передадите ли вы мои данные другим банкам без спроса?', a: 'Нет. Ваше дело уходит только в банки, в которые вы согласились подать заявку.' },
      { q: 'Продаёте ли вы данные или передаёте их агентам по недвижимости?', a: 'Нет. Если вас направил к нам агент, мы сообщаем ему о ходе дела только с вашего разрешения.' },
    ],
  },
  zh: {
    metaTitle: '数据安全与阿联酋个人数据保护法（PDPL）',
    metaDescription:
      '护照、工资证明和银行流水都是敏感文件。了解 Betterway 如何收集、谁能查看、保存多久，以及您在阿联酋个人数据保护法下的权利。',
    crumb: '数据安全',
    eyebrow: '您的数据',
    title: '数据安全：我们收集什么、谁能查看、何时删除',
    capsule: '申请房贷需要您最私密的文件。本页用简单的语言说明我们如何依照阿联酋个人数据保护法处理这些文件。',
    blocksTitle: '我们如何处理您的信息',
    blocks: [
      ['本网站收集什么', [
        '本网站的咨询表单和计算器只收集联系方式和您输入的数字。它们从不要求上传护照、阿联酋身份证或银行流水，您也不应通过任何网页表单发送这些文件。',
        '本网站所有页面均通过加密的 HTTPS 连接传输。',
      ]],
      ['申请时文件如何交给我们', [
        '当您决定申请时，顾问会告诉您所选银行需要的具体文件以及发送方式。我们只索取银行对您的情况所要求的文件。',
        '我们只把文件发送给您同意申请的银行，不会给任何其他方。我们不出售个人数据，也不与营销机构分享。',
      ]],
      ['谁能查看您的资料', ['只有负责您案件的顾问和运营同事可以查看。']],
      ['我们保存多久', ['我们在申请所需期间以及之后阿联酋法律规定的期限内保存您的资料，之后予以删除。在法律允许的情况下，您可以要求提前删除。']],
      ['您在个人数据保护法下的权利', [
        '2021 年第 45 号联邦法令《个人数据保护法》赋予您以下权利：查询我们持有的您的数据、更正、删除、限制或反对其使用，以及获取副本。',
        `请发邮件至 ${SITE.supportEmail}，主题注明“数据请求”。我们将在一个工作日内确认收到。`,
      ]],
    ],
    faqTitle: '常见问题',
    faqs: [
      { q: '把护照发给房贷经纪人安全吗？', a: `只要经纪人只索取银行需要的文件、只发送给您认可的银行，并在完成后删除，就是安全的。切勿把身份文件发给无法核实身份的人，包括自称来自 Betterway 的人：请确认对方邮箱以 ${DOMAIN} 结尾。` },
      { q: '你们会未经同意把我的资料发给其他银行吗？', a: '不会。您的资料只会发送给您同意申请的银行。' },
      { q: '你们会出售数据或与房产中介分享吗？', a: '不会。如果是中介把您介绍给我们，只有在您允许的情况下我们才会向其通报进度。' },
    ],
  },
  fr: {
    metaTitle: 'Sécurité des données et PDPL — comment nous traitons vos documents',
    metaDescription:
      'Passeport, attestation de salaire et relevés bancaires sont des documents sensibles. Comment Betterway les recueille, qui y a accès, combien de temps nous les conservons et vos droits selon la loi émiratie sur la protection des données.',
    crumb: 'Sécurité des données',
    eyebrow: 'Vos données',
    title: 'Sécurité des données : ce que nous collectons, qui y a accès et quand c’est supprimé',
    capsule:
      'Une demande de prêt exige vos documents les plus personnels. Cette page explique simplement comment nous les traitons conformément à la loi émiratie sur la protection des données personnelles.',
    blocksTitle: 'Comment nous traitons vos informations',
    blocks: [
      ['Ce que ce site collecte', [
        'Les formulaires de contact et les calculateurs de ce site ne demandent que vos coordonnées et les chiffres que vous saisissez. Ils ne demandent jamais de téléverser un passeport, une Emirates ID ou un relevé bancaire, et vous ne devez pas envoyer ces documents par un formulaire web.',
        'Toutes les pages de ce site sont servies via une connexion HTTPS chiffrée.',
      ]],
      ['Comment les documents nous parviennent lors d’une demande', [
        'Lorsque vous décidez de déposer une demande, votre conseiller vous indique précisément les documents exigés par les banques choisies et comment nous les transmettre. Nous ne demandons que ce que les banques exigent pour votre profil.',
        'Nous transmettons vos documents uniquement aux banques auprès desquelles vous avez accepté de postuler. Nous ne vendons pas de données personnelles et ne les partageons pas avec des tiers à des fins marketing.',
      ]],
      ['Qui a accès à votre dossier', ['L’accès est limité au conseiller et au collègue des opérations qui suivent votre dossier.']],
      ['Durée de conservation', [
        'Nous conservons votre dossier le temps nécessaire à votre demande, puis pendant la durée exigée par la loi émiratie. Il est ensuite supprimé. Vous pouvez demander une suppression anticipée lorsque la loi le permet.',
      ]],
      ['Vos droits selon la PDPL', [
        'Le décret-loi fédéral n° 45 de 2021 relatif à la protection des données personnelles vous donne le droit de savoir quelles données nous détenons sur vous, de les rectifier, de les faire supprimer, d’en limiter l’usage ou de vous y opposer, et d’en obtenir une copie.',
        `Écrivez à ${SITE.supportEmail} avec l’objet « Demande de données ». Nous accusons réception sous un jour ouvré.`,
      ]],
    ],
    faqTitle: 'Questions fréquentes',
    faqs: [
      { q: 'Est-il sûr d’envoyer mon passeport à un courtier ?', a: `Oui, si le courtier ne demande que ce dont la banque a besoin, ne l’envoie qu’aux banques que vous avez approuvées et le supprime une fois le travail terminé. N’envoyez jamais de pièce d’identité à quelqu’un que vous ne pouvez pas vérifier, y compris une personne se présentant comme Betterway : vérifiez que son adresse se termine par ${DOMAIN}.` },
      { q: 'Partagerez-vous mon dossier avec d’autres banques sans me demander ?', a: 'Non. Votre dossier n’est envoyé qu’aux banques auprès desquelles vous acceptez de postuler.' },
      { q: 'Vendez-vous ou partagez-vous les données avec des agents immobiliers ?', a: 'Non. Si un agent vous a recommandé, nous ne le tenons informé de l’avancement qu’avec votre accord.' },
    ],
  },
  es: {
    metaTitle: 'Seguridad de datos y PDPL — cómo tratamos sus documentos',
    metaDescription:
      'El pasaporte, el certificado de salario y los extractos bancarios son documentos sensibles. Cómo los recoge Betterway, quién los ve, cuánto tiempo los guardamos y sus derechos según la ley de protección de datos de los EAU.',
    crumb: 'Seguridad de datos',
    eyebrow: 'Sus datos',
    title: 'Seguridad de datos: qué recogemos, quién lo ve y cuándo se elimina',
    capsule:
      'Una solicitud hipotecaria exige sus documentos más personales. Esta página explica de forma sencilla cómo los tratamos conforme a la ley de protección de datos personales de los EAU.',
    blocksTitle: 'Cómo tratamos su información',
    blocks: [
      ['Qué recoge este sitio web', [
        'Los formularios de consulta y las calculadoras de este sitio solo piden datos de contacto y las cifras que usted introduce. Nunca piden subir un pasaporte, Emirates ID o extracto bancario, y no debe enviar esos documentos por ningún formulario web.',
        'Todas las páginas de este sitio se sirven mediante una conexión HTTPS cifrada.',
      ]],
      ['Cómo nos llegan los documentos al solicitar', [
        'Cuando decida solicitar, su asesor le indicará exactamente qué documentos necesitan los bancos elegidos y cómo enviárnoslos. Solo pedimos lo que los bancos exigen para su perfil.',
        'Enviamos sus documentos únicamente a los bancos con los que usted ha aceptado solicitar, a nadie más. No vendemos datos personales ni los compartimos con empresas de marketing.',
      ]],
      ['Quién puede ver su expediente', ['El acceso se limita al asesor y al compañero de operaciones que llevan su caso.']],
      ['Cuánto tiempo lo conservamos', [
        'Conservamos su expediente mientras lo necesite su solicitud y durante el plazo que exija después la ley de los EAU. Después se elimina. Puede pedir que se elimine antes cuando la ley lo permita.',
      ]],
      ['Sus derechos según la PDPL', [
        'El Decreto-Ley Federal n.º 45 de 2021 sobre la Protección de Datos Personales le da derecho a saber qué datos suyos tenemos, a corregirlos, a que se eliminen, a limitar u oponerse a su uso y a recibir una copia.',
        `Escriba a ${SITE.supportEmail} con el asunto «Solicitud de datos». Confirmamos la recepción en un día hábil.`,
      ]],
    ],
    faqTitle: 'Preguntas frecuentes',
    faqs: [
      { q: '¿Es seguro enviar mi pasaporte a un bróker hipotecario?', a: `Sí, si el bróker solo pide lo que necesita el banco, lo envía solo a los bancos que usted ha aprobado y lo elimina al terminar. Nunca envíe documentos de identidad a alguien que no pueda verificar, incluso si dice ser de Betterway: compruebe que su correo termina en ${DOMAIN}.` },
      { q: '¿Compartirán mis datos con otros bancos sin preguntarme?', a: 'No. Su expediente solo va a los bancos con los que usted acepte solicitar.' },
      { q: '¿Venden o comparten datos con agentes inmobiliarios?', a: 'No. Si un agente le recomendó, solo le informamos del avance si usted lo autoriza.' },
    ],
  },
};
