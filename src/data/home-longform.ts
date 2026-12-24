import type { LocaleCode } from '@/data/i18n';

// Long-form home sections and their UI labels, per locale. Merged into HOME_COPY in home-copy.ts.
// Rule figures (LTV, terms, fees) are identical in every language; only the wording changes.

type Profile = { id: string; title: string; summary: string; body: string; facts: [string, string][]; docs: string[]; href: string };

export type HomeProfiles = { eyebrow: string; title: string; sub: string; items: Profile[] };
export type HomeProcess = { eyebrow: string; title: string; sub: string; items: { kicker: string; title: string; body: string; list: string[] }[] };

export type HomeUi = {
  docs: string;
  pause: string;
  play: string;
  calculators: string;
  /** Printed under the bank logos in every language. */
  trademark: string;
};

/** For real estate agents. Every point is a promise already made in the Agent Protection Pledge on /partners. */
export type HomeAgents = { eyebrow: string; title: string; sub: string; points: [string, string][]; cta: string; signIn: string };

export type HomeLongform = {
  hero?: { metrics: [string, string][] };
  profiles?: HomeProfiles;
  process?: HomeProcess;
  agents: HomeAgents;
  ui: HomeUi;
};

const SLUGS = {
  expat: 'uae-residents',
  nationals: 'uae-nationals',
  nonres: 'non-resident-dubai',
  self: 'self-employed',
  switch: 'mortgage-buyout-refinance',
  offplan: 'under-construction-off-plan',
} as const;
const href = (id: keyof typeof SLUGS, prefix = '') => `${prefix}/mortgages/${SLUGS[id]}`;

/* ------------------------------------------------------------------ EN (labels and agents section; the rest is in home-copy.ts) */
const enUi: HomeUi = {
  trademark: 'Bank names and logos are trademarks of their owners and identify the lenders on our panel. Their use does not mean any bank endorses Betterway Mortgages.',
  pause: 'Pause',
  play: 'Play',
  calculators: 'Free calculators and tools',
  docs: 'Documents you will need',
};

const enAgents: HomeAgents = {
  eyebrow: 'For real estate agents',
  title: 'Agents: we do finance only. Your buyer stays yours.',
  sub: 'Introduce your buyer early. One senior adviser takes the finance from first check to keys, and you follow the case live in the partner dashboard.',
  points: [
    ['We never sell property', 'No in-house agents, no listings, no project sales.'],
    ['Your buyer is locked to you', 'Your referral link records you as the introducer from the first submission.'],
    ['Repeat business stays yours', 'If your buyer returns within 24 months, you are offered your referral share again, as set in your agreement.'],
    ['Paid within 14 days', 'Your share of our bank-paid fee is paid within 14 days of loan disbursal.'],
  ],
  cta: 'Become a partner',
  signIn: 'Partner sign in',
};

/* ------------------------------------------------------------------ AR */
const ar: HomeLongform = {
  hero: {
    metrics: [
      ['0 درهم', 'لا رسوم وساطة عليك. البنك يدفع لنا عند الإتمام.'],
      ['80%', 'الحد الأقصى للتمويل لأول مسكن للمقيم الوافد حتى 5 ملايين درهم'],
      ['50%', 'سقف عبء الدين الذي نتحقق منه قبل أي بنك'],
    ],
  },
  profiles: {
    eyebrow: 'من نساعد',
    title: 'استشارة تمويل عقاري تناسب وضعك أنت',
    sub: 'الأهلية في الإمارات تعتمد على من أنت بقدر ما تعتمد على دخلك. اختر الحالة الأقرب إليك لترى الحدود المطبقة وما ستطلبه البنوك.',
    items: [
      {
        id: 'expat',
        title: 'المقيمون الوافدون',
        summary: 'موظفون مقيمون يشترون مسكنهم الأول أو الثاني في دبي أو أي إمارة أخرى.',
        body: 'معظم عملائنا من الموظفين الوافدين. تنظر البنوك بدقة إلى جهة عملك ومدة خدمتك وما إذا كنت ستحوّل راتبك إليها. دخل شهري لا يقل عن 15,000 درهم يفتح لك معظم السوق، وبعض البنوك تقبل أقل من ذلك لموظفي الشركات المعروفة.',
        facts: [['أقصى تمويل، مسكن أول حتى 5 ملايين درهم', '80%'], ['أقصى تمويل، مسكن أول فوق 5 ملايين درهم', '70%'], ['أقصى تمويل، مسكن ثانٍ', '60%'], ['أطول مدة', '25 سنة، حتى سن 65']],
        docs: ['جواز السفر والإقامة والهوية الإماراتية', 'شهادة راتب', 'كشوف حساب لستة أشهر', 'قسائم راتب لثلاثة أشهر'],
        href: href('expat', '/ar'),
      },
      {
        id: 'nationals',
        title: 'مواطنو الإمارات',
        summary: 'نسب تمويل أعلى وبنوك تمنح الأولوية للمقترضين المواطنين.',
        body: 'يستطيع المواطن الإماراتي اقتراض نسبة أكبر من سعر الشراء وغالباً ما يحصل على مدد أطول. ونساعدك أيضاً في التخطيط مع دعم برامج الإسكان حيث ينطبق، بحيث يعمل التمويل والمنحة معاً لا ضد بعضهما.',
        facts: [['أقصى تمويل، مسكن أول حتى 5 ملايين درهم', '85%'], ['أقصى تمويل، مسكن أول فوق 5 ملايين درهم', '75%'], ['أقصى تمويل، مسكن ثانٍ', '65%'], ['أطول مدة', '25 سنة']],
        docs: ['الهوية الإماراتية وخلاصة القيد', 'شهادة راتب أو خطاب معاش', 'كشوف حساب لستة أشهر'],
        href: href('nationals', '/ar'),
      },
      {
        id: 'nonres',
        title: 'غير المقيمين',
        summary: 'الشراء في دبي من لندن أو مومباي أو الرياض أو أي مكان آخر دون الانتقال.',
        body: 'بعض البنوك الإماراتية فقط تموّل المشترين المقيمين في الخارج، ولكل منها قائمة بالدول المقبولة وحد أدنى للدخل. توقّع دفعة مقدمة أكبر وتدقيقاً أشد في المستندات. معظم الإجراءات تتم عن بُعد، وتحضر أنت أو وكيلك القانوني يوم نقل الملكية.',
        facts: [['أقصى تمويل معتاد', '50–60%'], ['إثبات الدخل', 'من ستة إلى اثني عشر شهراً'], ['نوع العقار', 'جاهز، في مناطق التملك الحر'], ['الإجراءات', 'معظمها عن بُعد']],
        docs: ['جواز السفر', 'تقرير ائتماني من بلد الإقامة', 'كشوف حساب لستة أشهر', 'إثبات الدخل والعنوان'],
        href: href('nonres', '/ar'),
      },
      {
        id: 'self',
        title: 'أصحاب الأعمال والعاملون لحسابهم',
        summary: 'حاملو الرخص التجارية الذين لا يناسب دخلهم شهادة الراتب.',
        body: 'تقيّم البنوك صاحب العمل من خلال شركته وشخصه معاً: منذ متى والرخصة سارية، وحجم الإيرادات في حسابات الشركة، وكم تسحب منها. إذا عُرض ملف صاحب العمل بشكل جيد فإنه يُقبل بقدر ما يُقبل ملف الموظف، وإذا عُرض بشكل سيئ فهو أكثر أسباب الرفض التي نراها.',
        facts: [['مدة النشاط التجاري', 'عادةً سنتان أو أكثر'], ['أقصى تمويل، مسكن أول حتى 5 ملايين درهم', '80%'], ['أطول مدة', '25 سنة، حتى سن 70'], ['الكشوف المطلوبة', 'شخصية وللشركة']],
        docs: ['الرخصة التجارية وعقد التأسيس', 'كشوف حساب الشركة لاثني عشر شهراً', 'حسابات مدققة إن وجدت', 'كشوف حساب شخصية لستة أشهر'],
        href: href('self', '/ar'),
      },
      {
        id: 'switch',
        title: 'إعادة التمويل ونقل القرض',
        summary: 'نقل تمويل عقاري قائم في الإمارات إلى سعر أقل أو شروط أفضل.',
        body: 'عند انتهاء فترة السعر الثابت، تنتقل معظم القروض إلى إيبور مضافاً إليه هامش، وهنا يدفع كثير من الملاك أكثر مما يجب. نقارن تكلفة البقاء بتكلفة الانتقال، بما فيها رسوم السداد المبكر التي يحدّها المصرف المركزي بنسبة 1% من الرصيد المتبقي أو 10,000 درهم، أيهما أقل.',
        facts: [['سقف رسوم السداد المبكر', '1% أو 10,000 درهم'], ['خطاب المديونية', 'نتولّى ترتيبه'], ['المدة المعتادة', '3–5 أسابيع'], ['سحب نقدي', 'ممكن من حقوق الملكية']],
        docs: ['آخر كشف لحساب التمويل', 'سند الملكية', 'مستندات الدخل كما في الشراء'],
        href: href('switch', '/ar'),
      },
      {
        id: 'offplan',
        title: 'تسليم العقارات على الخارطة',
        summary: 'تمويل الدفعة الأخيرة للمطوّر عند اكتمال مشروعك.',
        body: 'تموّل البنوك العقار على الخارطة عند التسليم، وعادةً على أساس تقييم جديد. إذا ارتفعت قيمة الوحدة فقد يغطي التمويل جزءاً أكبر من الرصيد مما تتوقع، وإذا جاء التقييم منخفضاً فعليك أن تعرف ذلك مبكراً. نبدأ العمل قبل إشعار الإنجاز بثمانية إلى اثني عشر أسبوعاً.',
        facts: [['موعد التمويل', 'عند التسليم أو قبله بقليل'], ['التقييم', 'جديد، عند الإنجاز'], ['ابدأ التخطيط', 'قبل 8–12 أسبوعاً'], ['المطوّرون', 'إعمار وداماك وشوبا وغيرهم']],
        docs: ['اتفاقية البيع والشراء وشهادة أوقود', 'كشف حساب من المطوّر', 'مستندات الدخل'],
        href: href('offplan', '/ar'),
      },
    ],
  },
  process: {
    eyebrow: 'كيف يعمل التمويل العقاري في الإمارات',
    title: 'من أول اتصال حتى سند الملكية، في خمس مراحل',
    sub: 'يستغرق الشراء بتمويل عقاري في دبي عادةً من أربعة إلى ثمانية أسابيع من الموافقة المبدئية حتى نقل الملكية. إليك ما يحدث في كل مرحلة وما تحتاج إلى تجهيزه.',
    items: [
      {
        kicker: 'اليوم 1',
        title: 'نحسب ميزانيتك الحقيقية',
        body: 'نبدأ بدخلك وقروضك الحالية وحدود بطاقاتك الائتمانية، لأن البنوك الإماراتية تحتسب 5% من حد كل بطاقة كقسط شهري سواء استخدمتها أم لا. ومن ذلك نحسب القرض الذي يمكنك تحمّله ضمن نسبة عبء الدين البالغة 50% وفق سعر الاختبار لدى كل بنك، والمبلغ النقدي الذي تحتاجه فوق الدفعة المقدمة.',
        list: ['لا استعلام ائتمانياً في هذه المرحلة', 'ميزانية مكتوبة يمكنك عرضها على الوسيط العقاري'],
      },
      {
        kicker: 'الأيام 2–7',
        title: 'موافقة مبدئية من البنوك المناسبة',
        body: 'نجهّز طلباً واحداً مكتملاً ونقدّمه إلى بنكين أو ثلاثة هم الأقرب للموافقة بأفضل الشروط. تكون الموافقة المبدئية عادةً سارية من 60 إلى 90 يوماً، وتُثبت للبائعين والوسطاء أن عرضك جاد.',
        list: ['المستندات تُجمع مرة واحدة وتُستخدم لكل البنوك', 'مقارنة العروض على أساس التكلفة الكلية لا السعر المعلن'],
      },
      {
        kicker: 'الأسابيع 1–3',
        title: 'العقار والعرض والتقييم',
        body: 'بعد توقيع مذكرة التفاهم (النموذج F) مع البائع، يطلب البنك تقييماً مستقلاً. وإذا جاء التقييم أقل من السعر المتفق عليه، يُحسب التمويل على الرقم الأقل، لذلك ننبهك إلى احتمال وجود فجوة في التقييم قبل أن تلتزم بالسعر.',
        list: ['رسوم التقييم نحو 2,500–3,500 درهم', 'التحقق من المطوّر والمبنى في قوائم البنوك'],
      },
      {
        kicker: 'الأسابيع 3–5',
        title: 'العرض النهائي وبيان الحقائق الأساسية',
        body: 'يُصدر البنك خطاب العرض النهائي وبيان الحقائق الأساسية الذي يوضح السعر وسعر ما بعد التثبيت وجميع الرسوم وشروط السداد المبكر. نراجعه معك بنداً بنداً قبل التوقيع، ونتأكد من مطابقته لما عُرض في الموافقة المبدئية.',
        list: ['ترتيب تأمين الحياة والعقار', 'الاعتراض على أي تغيير عن الشروط المعروضة'],
      },
      {
        kicker: 'الأسابيع 4–8',
        title: 'نقل الملكية في مكتب الأمين',
        body: 'نتفق على الموعد مع البائع والوسيط، ومع بنك البائع إن كان عقاره مرهوناً. تدفع رسوم نقل الملكية لدى دائرة الأراضي والأملاك البالغة 4% وباقي تكاليف الإتمام، ويُصدر البنك شيك المدير، وتغادر وسند الملكية باسمك.',
        list: ['متابعة خطاب مديونية البائع وبراءة الذمة', 'المفاتيح وسند الملكية في اليوم نفسه'],
      },
    ],
  },
  agents: {
    eyebrow: 'للوسطاء العقاريين',
    title: 'للوسطاء العقاريين: تمويل فقط، والمشتري يبقى عميلك.',
    sub: 'عرّفنا على المشتري مبكراً. يتولى مستشار أول واحد التمويل من أول فحص حتى المفاتيح، وتتابع أنت الملف مباشرة من لوحة الشركاء.',
    points: [
      ['لا نبيع العقارات أبداً', 'لا وسطاء عقاريين لدينا، ولا إعلانات عقارية، ولا مبيعات مشاريع.'],
      ['المشتري مسجّل باسمك', 'يسجّلك رابط الإحالة الخاص بك صاحباً للإحالة من أول طلب.'],
      ['العمليات اللاحقة تبقى لك', 'إذا عاد المشتري خلال 24 شهراً، نعرض عليك حصة الإحالة مجدداً وفق اتفاقيتك.'],
      ['الدفع خلال 14 يوماً', 'تُدفع حصتك من العمولة التي يدفعها لنا البنك خلال 14 يوماً من صرف التمويل.'],
    ],
    cta: 'كن شريكاً',
    signIn: 'دخول الشركاء',
  },
  ui: {
    trademark: 'أسماء البنوك وشعاراتها علامات تجارية مملوكة لأصحابها، وتُعرض للتعريف بالبنوك ضمن شبكتنا. ولا يعني استخدامها أن أي بنك يزكّي بيترواي.',
    pause: 'إيقاف',
    play: 'تشغيل',
    calculators: 'حاسبات وأدوات مجانية',
    docs: 'المستندات المطلوبة',
  },
};

/* ------------------------------------------------------------------ RU */
const ru: HomeLongform = {
  hero: {
    metrics: [
      ['0 AED', 'Вы не платите брокеру. Комиссию платит банк при выдаче.'],
      ['80%', 'Максимум кредита на первое жильё экспата до 5 млн AED'],
      ['50%', 'Предел долговой нагрузки — проверяем раньше банка'],
    ],
  },
  profiles: {
    eyebrow: 'Кому мы помогаем',
    title: 'Ипотечный совет под вашу ситуацию, а не общий',
    sub: 'В ОАЭ одобрение зависит не только от дохода, но и от того, кто вы. Выберите самый близкий профиль, чтобы увидеть действующие лимиты и список документов.',
    items: [
      {
        id: 'expat',
        title: 'Экспаты-резиденты',
        summary: 'Резиденты по найму, покупающие первое или второе жильё в Дубае или другом эмирате.',
        body: 'Большинство наших клиентов — экспаты по найму. Банки внимательно смотрят на работодателя, стаж и готовность перевести зарплату к ним. Доход от 15 000 AED в месяц открывает большую часть рынка, а для сотрудников известных компаний некоторые банки снижают порог.',
        facts: [['Максимум, первое жильё до 5 млн AED', '80%'], ['Максимум, первое жильё дороже 5 млн AED', '70%'], ['Максимум, второе жильё', '60%'], ['Максимальный срок', '25 лет, до 65 лет']],
        docs: ['Паспорт, виза и Emirates ID', 'Справка о зарплате', 'Выписки за шесть месяцев', 'Расчётные листы за три месяца'],
        href: href('expat'),
      },
      {
        id: 'nationals',
        title: 'Граждане ОАЭ',
        summary: 'Более высокая доля кредита и банки, для которых граждане в приоритете.',
        body: 'Граждане ОАЭ могут занять большую часть стоимости и часто получают более длинный срок. Мы также помогаем учесть поддержку жилищных программ, если она положена, чтобы ипотека и субсидия работали вместе, а не мешали друг другу.',
        facts: [['Максимум, первое жильё до 5 млн AED', '85%'], ['Максимум, первое жильё дороже 5 млн AED', '75%'], ['Максимум, второе жильё', '65%'], ['Максимальный срок', '25 лет']],
        docs: ['Emirates ID и семейная книга', 'Справка о зарплате или пенсии', 'Выписки за шесть месяцев'],
        href: href('nationals'),
      },
      {
        id: 'nonres',
        title: 'Нерезиденты',
        summary: 'Покупка в Дубае из Лондона, Москвы, Мумбаи или откуда угодно — без переезда.',
        body: 'Кредитуют покупателей из-за рубежа лишь некоторые банки ОАЭ, и у каждого свой список стран и минимальный доход. Будьте готовы к большему первому взносу и более строгой проверке документов. Почти всё проходит удалённо; на регистрацию сделки приезжаете вы или ваш представитель по доверенности.',
        facts: [['Обычный максимум кредита', '50–60%'], ['Подтверждение дохода', 'От шести до двенадцати месяцев'], ['Тип объекта', 'Готовый, во фрихолд-зонах'], ['Процесс', 'В основном удалённо']],
        docs: ['Паспорт', 'Кредитная история из страны проживания', 'Выписки за шесть месяцев', 'Подтверждение дохода и адреса'],
        href: href('nonres'),
      },
      {
        id: 'self',
        title: 'Предприниматели и самозанятые',
        summary: 'Владельцы торговой лицензии, чей доход не укладывается в справку о зарплате.',
        body: 'Банк оценивает владельца бизнеса и как человека, и через компанию: сколько действует лицензия, какой оборот идёт по счетам компании и какую часть вы забираете себе. При грамотной подаче такие досье одобряют не реже, чем у наёмных сотрудников. При плохой — это самая частая причина отказа, которую мы видим.',
        facts: [['История бизнеса', 'Обычно от 2 лет'], ['Максимум, первое жильё до 5 млн AED', '80%'], ['Максимальный срок', '25 лет, до 70 лет'], ['Выписки', 'Личные и компании']],
        docs: ['Торговая лицензия и устав', 'Выписки компании за двенадцать месяцев', 'Аудированная отчётность, если есть', 'Личные выписки за шесть месяцев'],
        href: href('self'),
      },
      {
        id: 'switch',
        title: 'Рефинансирование',
        summary: 'Перевод действующей ипотеки в ОАЭ на более низкую ставку или лучшие условия.',
        body: 'Когда фиксированный период заканчивается, большинство кредитов переходит на EIBOR плюс маржа — и именно тогда многие владельцы переплачивают. Мы сравниваем стоимость остаться и стоимость перейти, включая комиссию за досрочное погашение, которую Центральный банк ограничивает 1% остатка или 10 000 AED, в зависимости от того, что меньше.',
        facts: [['Предел комиссии за досрочное погашение', '1% или 10 000 AED'], ['Письмо об остатке долга', 'Запрашиваем мы'], ['Обычный срок', '3–5 недель'], ['Выдача наличных', 'Возможна из капитала']],
        docs: ['Последняя выписка по ипотеке', 'Свидетельство о собственности', 'Документы о доходе, как при покупке'],
        href: href('switch'),
      },
      {
        id: 'offplan',
        title: 'Передача off-plan объекта',
        summary: 'Финансирование последнего платежа застройщику при завершении проекта.',
        body: 'Банки кредитуют off-plan объекты в момент передачи, обычно по новой оценке. Если квартира подорожала, кредит может покрыть больше остатка, чем вы ожидаете; если оценка окажется низкой, узнать об этом нужно заранее. Мы начинаем за восемь–двенадцать недель до уведомления о завершении.',
        facts: [['Когда выдаётся кредит', 'При передаче или незадолго до неё'], ['Оценка', 'Новая, на момент завершения'], ['Начать подготовку', 'За 8–12 недель'], ['Застройщики', 'Emaar, DAMAC, Sobha и другие']],
        docs: ['Договор SPA и Oqood', 'Выписка по счёту от застройщика', 'Документы о доходе'],
        href: href('offplan'),
      },
    ],
  },
  process: {
    eyebrow: 'Как устроена ипотека в ОАЭ',
    title: 'От первого звонка до свидетельства о собственности — пять этапов',
    sub: 'Покупка с ипотекой в Дубае обычно занимает от четырёх до восьми недель от предварительного одобрения до регистрации. Вот что происходит на каждом этапе и что нужно подготовить.',
    items: [
      {
        kicker: 'День 1',
        title: 'Считаем ваш реальный бюджет',
        body: 'Начинаем с дохода, текущих кредитов и лимитов по картам: банки ОАЭ считают 5% лимита каждой карты ежемесячным платежом, даже если вы ею не пользуетесь. Отсюда рассчитываем кредит, который укладывается в 50% долговой нагрузки по стресс-ставке каждого банка, и сумму наличных сверх первого взноса.',
        list: ['На этом этапе нет запроса в кредитное бюро', 'Письменный бюджет, который можно показать агенту'],
      },
      {
        kicker: 'Дни 2–7',
        title: 'Предварительное одобрение в подходящих банках',
        body: 'Готовим одну полную заявку и подаём её в два-три банка, которые с наибольшей вероятностью одобрят её на лучших условиях. Предварительное одобрение обычно действует 60–90 дней и показывает продавцу и агенту, что ваше предложение серьёзно.',
        list: ['Документы собираются один раз для всех банков', 'Сравнение по полной стоимости, а не по рекламной ставке'],
      },
      {
        kicker: 'Недели 1–3',
        title: 'Объект, предложение и оценка',
        body: 'После подписания меморандума о взаимопонимании (форма F) банк заказывает независимую оценку. Если она ниже согласованной цены, кредит считается от меньшей суммы, поэтому о возможном разрыве в оценке мы предупреждаем до того, как вы согласитесь на цену.',
        list: ['Оценка стоит около 2 500–3 500 AED', 'Застройщик и здание проверяются по спискам банков'],
      },
      {
        kicker: 'Недели 3–5',
        title: 'Окончательное предложение и Key Facts Statement',
        body: 'Банк выдаёт окончательное предложение и Key Facts Statement со ставкой, ставкой после фиксации, всеми комиссиями и условиями досрочного погашения. Мы разбираем документ с вами построчно до подписания и сверяем его с тем, что было в предварительном одобрении.',
        list: ['Оформление страхования жизни и имущества', 'Любые отличия от обещанных условий оспариваем'],
      },
      {
        kicker: 'Недели 4–8',
        title: 'Регистрация в офисе трасти',
        body: 'Согласовываем дату с продавцом, агентом и, если объект продавца в ипотеке, с его банком. Вы оплачиваете 4% сбора DLD и остальные расходы, банк выдаёт менеджерский чек, и вы уходите со свидетельством о собственности на своё имя.',
        list: ['Контроль письма об остатке долга продавца и справки об отсутствии задолженности', 'Ключи и свидетельство — в один день'],
      },
    ],
  },
  agents: {
    eyebrow: 'Агентам по недвижимости',
    title: 'Агентам: только финансирование. Ваш покупатель остаётся вашим.',
    sub: 'Познакомьте нас с покупателем заранее. Один старший консультант ведёт финансирование от первой проверки до ключей, а вы следите за сделкой в кабинете партнёра.',
    points: [
      ['Мы никогда не продаём недвижимость', 'У нас нет своих агентов, объявлений и продаж проектов.'],
      ['Покупатель закреплён за вами', 'Ваша реферальная ссылка фиксирует вас с первой заявки.'],
      ['Повторные сделки остаются вашими', 'Если покупатель вернётся в течение 24 месяцев, вам снова предложат вашу долю по условиям договора.'],
      ['Выплата в течение 14 дней', 'Ваша доля комиссии, которую нам платит банк, выплачивается в течение 14 дней после выдачи кредита.'],
    ],
    cta: 'Стать партнёром',
    signIn: 'Вход для партнёров',
  },
  ui: {
    trademark: 'Названия и логотипы банков являются товарными знаками их владельцев и обозначают банки, с которыми мы работаем. Их использование не означает, что какой-либо банк рекомендует Betterway Mortgages.',
    pause: 'Пауза',
    play: 'Продолжить',
    calculators: 'Бесплатные калькуляторы и инструменты',
    docs: 'Какие документы понадобятся',
  },
};

/* ------------------------------------------------------------------ ZH */
const zh: HomeLongform = {
  hero: {
    metrics: [
      ['0 AED', '您无需支付经纪费，放款后由银行支付给我们'],
      ['80%', '外籍人士首套房（500 万迪拉姆以内）最高贷款比例'],
      ['50%', '负债收入比上限，我们先于银行为您核查'],
    ],
  },
  profiles: {
    eyebrow: '我们服务谁',
    title: '针对您具体情况的房贷建议',
    sub: '在阿联酋，能否获批既取决于收入，也取决于您的身份。选择最接近您的情况，查看适用的额度限制和银行要求的材料。',
    items: [
      {
        id: 'expat',
        title: '外籍居民',
        summary: '在迪拜或其他酋长国购买首套或第二套住房的受薪居民。',
        body: '我们的大多数客户是受薪外籍人士。银行会仔细审查您的雇主、工作年限，以及您是否愿意把工资转到该行。月收入 15,000 迪拉姆以上即可申请市场上大部分产品，部分银行对知名企业员工的门槛更低。',
        facts: [['首套房 ≤ 500 万迪拉姆，最高贷款', '80%'], ['首套房 > 500 万迪拉姆，最高贷款', '70%'], ['第二套房，最高贷款', '60%'], ['最长期限', '25 年，至 65 岁']],
        docs: ['护照、签证和阿联酋身份证', '工资证明', '六个月银行流水', '三个月工资单'],
        href: href('expat'),
      },
      {
        id: 'nationals',
        title: '阿联酋公民',
        summary: '更高的贷款比例，以及优先服务本国公民的银行。',
        body: '阿联酋公民可以贷到更高比例的房价，且通常能获得更长的期限。如适用住房计划补助，我们也会帮您统筹规划，让房贷与补助相互配合。',
        facts: [['首套房 ≤ 500 万迪拉姆，最高贷款', '85%'], ['首套房 > 500 万迪拉姆，最高贷款', '75%'], ['第二套房，最高贷款', '65%'], ['最长期限', '25 年']],
        docs: ['阿联酋身份证和家庭簿', '工资证明或养老金证明', '六个月银行流水'],
        href: href('nationals'),
      },
      {
        id: 'nonres',
        title: '非居民',
        summary: '人在上海、伦敦或孟买，无需搬家即可在迪拜置业。',
        body: '只有部分阿联酋银行向海外买家放贷，且各自对国籍和最低收入有不同要求。首付会更高，材料审核也更严格。大部分流程可远程完成，过户时由您本人或授权代理人到场。',
        facts: [['通常最高贷款', '50–60%'], ['收入证明', '六至十二个月'], ['房产类型', '现房，永久产权区域'], ['办理方式', '基本远程']],
        docs: ['护照', '居住国征信报告', '六个月银行流水', '收入及地址证明'],
        href: href('nonres'),
      },
      {
        id: 'self',
        title: '个体经营者与企业主',
        summary: '持有营业执照、收入无法用工资证明体现的申请人。',
        body: '银行会同时审查企业主本人和公司：执照经营了多久、公司账户流水多少、您从中提取多少。材料准备得当，企业主的申请获批率与受薪人士相当；准备不当，则是我们见到最常见的拒贷原因。',
        facts: [['经营年限', '通常 2 年以上'], ['首套房 ≤ 500 万迪拉姆，最高贷款', '80%'], ['最长期限', '25 年，至 70 岁'], ['流水要求', '个人与公司']],
        docs: ['营业执照及公司章程', '十二个月公司流水', '审计报表（如有）', '六个月个人流水'],
        href: href('self'),
      },
      {
        id: 'switch',
        title: '转按与再融资',
        summary: '把现有的阿联酋房贷转到更低利率或更好的条件。',
        body: '固定期结束后，大多数贷款会转为 EIBOR 加点，很多业主正是在这时多付了利息。我们会比较留在原行与转贷的成本，包括提前还款费——央行规定其上限为剩余本金的 1% 或 10,000 迪拉姆，以较低者为准。',
        facts: [['提前还款费上限', '1% 或 10,000 迪拉姆'], ['欠款证明信', '由我们办理'], ['通常周期', '3–5 周'], ['套现', '可基于房屋净值']],
        docs: ['最新房贷对账单', '房产证', '与购房相同的收入材料'],
        href: href('switch'),
      },
      {
        id: 'offplan',
        title: '期房交付',
        summary: '项目竣工时为支付开发商尾款进行融资。',
        body: '银行在交房时为期房放贷，通常依据新的评估价。如果房子升值，贷款可覆盖的尾款可能比您预期的多；如果评估偏低，您需要尽早知道。我们会在竣工通知前八到十二周开始准备。',
        facts: [['放款时点', '交房时或临近交房'], ['评估', '竣工时重新评估'], ['开始准备', '提前 8–12 周'], ['开发商', 'Emaar、DAMAC、Sobha 等']],
        docs: ['买卖合同（SPA）及 Oqood', '开发商账户对账单', '收入材料'],
        href: href('offplan'),
      },
    ],
  },
  process: {
    eyebrow: '阿联酋房贷流程',
    title: '从第一通电话到拿到房产证，共五个阶段',
    sub: '在迪拜贷款买房，从预批到过户通常需要四到八周。以下是每个阶段会发生什么，以及您需要准备什么。',
    items: [
      {
        kicker: '第 1 天',
        title: '算清您的真实预算',
        body: '我们从您的收入、现有贷款和信用卡额度入手，因为阿联酋银行会把每张信用卡额度的 5% 计为月供，无论您是否使用。据此按各银行的压力测试利率，计算在 50% 负债收入比以内可承担的贷款，以及首付之外还需要多少现金。',
        list: ['此阶段不查征信', '一份可以交给中介的书面预算'],
      },
      {
        kicker: '第 2–7 天',
        title: '向合适的银行申请预批',
        body: '我们准备一份完整的申请，提交给最有可能以最优条件批准的两到三家银行。预批通常有效 60 到 90 天，能让卖家和中介确信您的报价是认真的。',
        list: ['材料只需提交一次，各家银行通用', '按总成本而非宣传利率比较方案'],
      },
      {
        kicker: '第 1–3 周',
        title: '选房、出价与评估',
        body: '与卖家签署谅解备忘录（Form F）后，银行会委托独立评估。如果评估价低于成交价，贷款按较低的数字计算，所以我们会在您确定价格之前提示可能的评估差额。',
        list: ['评估费约 2,500–3,500 迪拉姆', '核对开发商和楼盘是否在银行名单内'],
      },
      {
        kicker: '第 3–5 周',
        title: '正式贷款要约与关键事实说明书',
        body: '银行出具正式贷款要约和关键事实说明书（KFS），列明利率、转换利率、全部费用和提前还款条款。签字前我们会与您逐条核对，确保与预批时的报价一致。',
        list: ['安排人寿保险和房屋保险', '对任何与报价不符之处提出异议'],
      },
      {
        kicker: '第 4–8 周',
        title: '在受托办公室完成过户',
        body: '我们与卖家、中介以及卖家的贷款银行（如有）约定日期。您支付 4% 的 DLD 过户费及其他交易费用，银行开出本票，您当天即可拿到登记在您名下的房产证。',
        list: ['跟进卖家的欠款证明和结清证明', '钥匙与房产证同日到手'],
      },
    ],
  },
  agents: {
    eyebrow: '致房产经纪人',
    title: '致房产经纪人：我们只做贷款，您的客户始终属于您。',
    sub: '请尽早向我们介绍买家。一位资深顾问全程负责贷款，从首次评估到交钥匙，您可在合作伙伴后台实时跟进。',
    points: [
      ['我们从不销售房产', '没有自营经纪，没有房源，也不销售楼盘。'],
      ['买家登记在您名下', '自首次提交起，您的推荐链接即记录您为介绍人。'],
      ['回头业务仍归您', '若买家在 24 个月内再次委托我们，将按协议再次向您提供推荐分成。'],
      ['14 天内付款', '您在银行付给我们的佣金中的分成，于放款后 14 天内支付。'],
    ],
    cta: '成为合作伙伴',
    signIn: '合作伙伴登录',
  },
  ui: {
    trademark: '银行名称及标志均为其所有者的商标，仅用于标明与我们合作的银行，并不代表任何银行为 Betterway Mortgages 背书。',
    pause: '暂停',
    play: '播放',
    calculators: '免费计算器与工具',
    docs: '需要准备的材料',
  },
};

/* ------------------------------------------------------------------ FR */
const fr: HomeLongform = {
  hero: {
    metrics: [
      ['0 AED', 'Aucun frais de courtage pour vous. La banque nous rémunère à la signature.'],
      ['80 %', 'Financement maximal d’une première résidence d’expatrié jusqu’à 5 M AED'],
      ['50 %', 'Plafond d’endettement que nous vérifions avant la banque'],
    ],
  },
  profiles: {
    eyebrow: 'Qui nous accompagnons',
    title: 'Un conseil adapté à votre situation, pas un discours générique',
    sub: 'Aux Émirats, l’éligibilité dépend autant de votre profil que de vos revenus. Choisissez la situation la plus proche de la vôtre pour voir les plafonds applicables et les pièces demandées.',
    items: [
      {
        id: 'expat',
        title: 'Expatriés résidents',
        summary: 'Salariés résidents qui achètent une première ou une deuxième résidence à Dubaï ou ailleurs aux Émirats.',
        body: 'La plupart de nos clients sont des expatriés salariés. Les banques examinent de près votre employeur, votre ancienneté et votre accord pour domicilier votre salaire chez elles. Un revenu mensuel de 15 000 AED ouvre l’essentiel du marché, et certaines banques descendent plus bas pour les salariés de grandes entreprises.',
        facts: [['Prêt max., 1re résidence ≤ 5 M AED', '80 %'], ['Prêt max., 1re résidence > 5 M AED', '70 %'], ['Prêt max., 2e résidence', '60 %'], ['Durée maximale', '25 ans, jusqu’à 65 ans']],
        docs: ['Passeport, visa et Emirates ID', 'Attestation de salaire', 'Six mois de relevés bancaires', 'Trois derniers bulletins de paie'],
        href: href('expat'),
      },
      {
        id: 'nationals',
        title: 'Ressortissants émiriens',
        summary: 'Des quotités plus élevées et des banques qui donnent la priorité aux Émiriens.',
        body: 'Les ressortissants émiriens peuvent emprunter une part plus importante du prix et obtiennent souvent des durées plus longues. Nous vous aidons aussi à articuler le prêt avec les aides des programmes de logement lorsqu’elles s’appliquent, pour qu’ils se complètent au lieu de se contrarier.',
        facts: [['Prêt max., 1re résidence ≤ 5 M AED', '85 %'], ['Prêt max., 1re résidence > 5 M AED', '75 %'], ['Prêt max., 2e résidence', '65 %'], ['Durée maximale', '25 ans']],
        docs: ['Emirates ID et livret de famille', 'Attestation de salaire ou de pension', 'Six mois de relevés bancaires'],
        href: href('nationals'),
      },
      {
        id: 'nonres',
        title: 'Non-résidents',
        summary: 'Acheter à Dubaï depuis Paris, Londres ou ailleurs, sans déménager.',
        body: 'Seules certaines banques émiriennes financent les acheteurs résidant à l’étranger, chacune avec sa liste de pays acceptés et son revenu minimum. Prévoyez un apport plus élevé et un contrôle des pièces plus strict. L’essentiel se fait à distance ; vous ou votre mandataire êtes présent le jour du transfert.',
        facts: [['Prêt max. habituel', '50–60 %'], ['Justificatifs de revenus', 'Six à douze mois'], ['Type de bien', 'Livré, en zone freehold'], ['Démarches', 'Surtout à distance']],
        docs: ['Passeport', 'Rapport de crédit du pays de résidence', 'Six mois de relevés bancaires', 'Justificatifs de revenus et de domicile'],
        href: href('nonres'),
      },
      {
        id: 'self',
        title: 'Indépendants et chefs d’entreprise',
        summary: 'Titulaires d’une licence commerciale dont les revenus ne tiennent pas dans une attestation de salaire.',
        body: 'La banque évalue le chef d’entreprise à travers sa société autant qu’à titre personnel : ancienneté de la licence, chiffre d’affaires sur les comptes de la société et part que vous en prélevez. Bien présenté, ce dossier est accepté aussi souvent que celui d’un salarié. Mal présenté, c’est le motif de refus le plus fréquent que nous voyons.',
        facts: [['Ancienneté de l’activité', 'En général 2 ans et plus'], ['Prêt max., 1re résidence ≤ 5 M AED', '80 %'], ['Durée maximale', '25 ans, jusqu’à 70 ans'], ['Relevés', 'Personnels et société']],
        docs: ['Licence commerciale et statuts', 'Douze mois de relevés de la société', 'Comptes audités le cas échéant', 'Six mois de relevés personnels'],
        href: href('self'),
      },
      {
        id: 'switch',
        title: 'Renégociation et rachat de prêt',
        summary: 'Transférer un prêt immobilier existant aux Émirats vers un meilleur taux ou de meilleures conditions.',
        body: 'À la fin de la période fixe, la plupart des prêts basculent sur l’EIBOR plus une marge, et c’est là que beaucoup de propriétaires paient trop. Nous comparons le coût de rester avec celui de changer, y compris l’indemnité de remboursement anticipé, plafonnée par la Banque centrale à 1 % du capital restant dû ou 10 000 AED, le montant le plus bas étant retenu.',
        facts: [['Plafond de l’indemnité anticipée', '1 % ou 10 000 AED'], ['Lettre de capital restant dû', 'Obtenue par nos soins'], ['Délai habituel', '3 à 5 semaines'], ['Déblocage de liquidités', 'Possible sur la valeur nette']],
        docs: ['Dernier relevé de prêt', 'Titre de propriété', 'Justificatifs de revenus comme pour un achat'],
        href: href('switch'),
      },
      {
        id: 'offplan',
        title: 'Livraison de biens sur plan',
        summary: 'Financer le dernier versement au promoteur à l’achèvement du projet.',
        body: 'Les banques financent le neuf sur plan à la livraison, généralement sur la base d’une nouvelle évaluation. Si le bien a pris de la valeur, le prêt peut couvrir davantage du solde que prévu ; si l’évaluation est basse, mieux vaut le savoir tôt. Nous commençons huit à douze semaines avant l’avis d’achèvement.',
        facts: [['Moment du financement', 'À la livraison ou juste avant'], ['Évaluation', 'Nouvelle, à l’achèvement'], ['Commencer à préparer', '8 à 12 semaines avant'], ['Promoteurs', 'Emaar, DAMAC, Sobha et d’autres']],
        docs: ['Contrat SPA et Oqood', 'Relevé de compte du promoteur', 'Justificatifs de revenus'],
        href: href('offplan'),
      },
    ],
  },
  process: {
    eyebrow: 'Comment fonctionne un prêt immobilier aux Émirats',
    title: 'Du premier appel au titre de propriété, en cinq étapes',
    sub: 'Un achat avec prêt à Dubaï prend généralement quatre à huit semaines entre l’accord de principe et le transfert. Voici ce qui se passe à chaque étape et ce qu’il faut préparer.',
    items: [
      {
        kicker: 'Jour 1',
        title: 'Nous calculons votre vrai budget',
        body: 'Nous partons de vos revenus, de vos crédits en cours et des plafonds de vos cartes, car les banques émiriennes comptent 5 % de chaque plafond comme une mensualité, que vous utilisiez la carte ou non. Nous en déduisons le prêt compatible avec le taux d’endettement de 50 % au taux de stress de chaque banque, et le montant à prévoir en plus de l’apport.',
        list: ['Aucune consultation de crédit à ce stade', 'Un budget écrit à montrer à votre agent'],
      },
      {
        kicker: 'Jours 2 à 7',
        title: 'Accord de principe auprès des bonnes banques',
        body: 'Nous préparons un dossier complet et le déposons auprès des deux ou trois banques les plus susceptibles de l’accepter aux meilleures conditions. L’accord de principe est généralement valable 60 à 90 jours et prouve aux vendeurs et aux agents que votre offre est sérieuse.',
        list: ['Pièces collectées une seule fois pour toutes les banques', 'Offres comparées sur le coût total, pas sur le taux d’appel'],
      },
      {
        kicker: 'Semaines 1 à 3',
        title: 'Bien, offre et évaluation',
        body: 'Une fois le protocole d’accord (formulaire F) signé avec le vendeur, la banque mandate une évaluation indépendante. Si elle est inférieure au prix convenu, le prêt est calculé sur le chiffre le plus bas : nous signalons donc les écarts probables avant que vous ne vous engagiez sur un prix.',
        list: ['Frais d’évaluation d’environ 2 500 à 3 500 AED', 'Promoteur et immeuble vérifiés sur les listes des banques'],
      },
      {
        kicker: 'Semaines 3 à 5',
        title: 'Offre définitive et Key Facts Statement',
        body: 'La banque émet l’offre de prêt définitive et le Key Facts Statement, qui précise le taux, le taux après la période fixe, tous les frais et les conditions de remboursement anticipé. Nous le relisons ligne par ligne avec vous avant signature et vérifions qu’il correspond à l’accord de principe.',
        list: ['Assurances vie et habitation mises en place', 'Tout écart avec les conditions annoncées contesté'],
      },
      {
        kicker: 'Semaines 4 à 8',
        title: 'Transfert au bureau du trustee',
        body: 'Nous fixons la date avec le vendeur, l’agent et, si le vendeur a un prêt, sa banque. Vous réglez les 4 % de frais de transfert DLD et les autres frais, la banque émet son chèque de banque, et vous repartez avec le titre de propriété à votre nom.',
        list: ['Suivi de la lettre de solde et de la mainlevée du vendeur', 'Clés et titre de propriété le même jour'],
      },
    ],
  },
  agents: {
    eyebrow: 'Pour les agents immobiliers',
    title: 'Agents immobiliers : le financement, rien d’autre. Votre acheteur reste le vôtre.',
    sub: 'Présentez-nous votre acheteur tôt. Un conseiller senior pilote le financement du premier bilan jusqu’aux clés, et vous suivez le dossier en direct dans l’espace partenaire.',
    points: [
      ['Nous ne vendons jamais de biens', 'Pas d’agents maison, pas d’annonces, pas de vente de programmes.'],
      ['Votre acheteur est enregistré à votre nom', 'Votre lien de recommandation vous enregistre comme apporteur dès la première demande.'],
      ['Les affaires suivantes restent les vôtres', 'Si votre acheteur revient dans les 24 mois, votre part vous est de nouveau proposée, selon votre contrat.'],
      ['Payé sous 14 jours', 'Votre part de la commission versée par la banque est réglée dans les 14 jours suivant le déblocage du prêt.'],
    ],
    cta: 'Devenir partenaire',
    signIn: 'Connexion partenaire',
  },
  ui: {
    trademark: 'Les noms et logos des banques sont des marques de leurs propriétaires et identifient les prêteurs de notre panel. Leur utilisation ne signifie pas qu’une banque recommande Betterway Mortgages.',
    pause: 'Pause',
    play: 'Lecture',
    calculators: 'Calculateurs et outils gratuits',
    docs: 'Pièces à fournir',
  },
};

/* ------------------------------------------------------------------ ES */
const es: HomeLongform = {
  hero: {
    metrics: [
      ['0 AED', 'No pagas comisión de intermediación. Nos paga el banco al formalizar.'],
      ['80 %', 'Financiación máxima de la primera vivienda de un expatriado hasta 5 M AED'],
      ['50 %', 'Límite de endeudamiento que revisamos antes que el banco'],
    ],
  },
  profiles: {
    eyebrow: 'A quién ayudamos',
    title: 'Asesoramiento hipotecario para tu situación, no uno genérico',
    sub: 'En los Emiratos, la aprobación depende tanto de quién eres como de lo que ganas. Elige el perfil más parecido al tuyo para ver los límites que se aplican y lo que pedirán los bancos.',
    items: [
      {
        id: 'expat',
        title: 'Expatriados residentes',
        summary: 'Residentes asalariados que compran su primera o segunda vivienda en Dubái o en otro emirato.',
        body: 'La mayoría de nuestros clientes son expatriados asalariados. Los bancos miran con detalle tu empresa, tu antigüedad y si domiciliarás tu nómina con ellos. Unos ingresos de 15.000 AED al mes abren casi todo el mercado, y algunos bancos aceptan menos para empleados de empresas reconocidas.',
        facts: [['Préstamo máx., 1.ª vivienda ≤ 5 M AED', '80 %'], ['Préstamo máx., 1.ª vivienda > 5 M AED', '70 %'], ['Préstamo máx., 2.ª vivienda', '60 %'], ['Plazo máximo', '25 años, hasta los 65']],
        docs: ['Pasaporte, visado y Emirates ID', 'Certificado de salario', 'Extractos de seis meses', 'Tres últimas nóminas'],
        href: href('expat'),
      },
      {
        id: 'nationals',
        title: 'Ciudadanos emiratíes',
        summary: 'Mayor porcentaje de financiación y bancos que dan prioridad a los emiratíes.',
        body: 'Los ciudadanos emiratíes pueden financiar una parte mayor del precio y suelen acceder a plazos más largos. También te ayudamos a coordinar la hipoteca con las ayudas de los programas de vivienda cuando corresponden, para que se complementen en lugar de estorbarse.',
        facts: [['Préstamo máx., 1.ª vivienda ≤ 5 M AED', '85 %'], ['Préstamo máx., 1.ª vivienda > 5 M AED', '75 %'], ['Préstamo máx., 2.ª vivienda', '65 %'], ['Plazo máximo', '25 años']],
        docs: ['Emirates ID y libro de familia', 'Certificado de salario o de pensión', 'Extractos de seis meses'],
        href: href('nationals'),
      },
      {
        id: 'nonres',
        title: 'No residentes',
        summary: 'Comprar en Dubái desde Madrid, Londres o cualquier otro lugar, sin mudarte.',
        body: 'Solo algunos bancos emiratíes financian a compradores que viven en el extranjero, y cada uno tiene su lista de países aceptados y su ingreso mínimo. Cuenta con una entrada mayor y una revisión de documentos más estricta. Casi todo se hace a distancia; tú o tu apoderado acudís el día de la transferencia.',
        facts: [['Préstamo máx. habitual', '50–60 %'], ['Justificación de ingresos', 'De seis a doce meses'], ['Tipo de vivienda', 'Terminada, en zonas freehold'], ['Gestión', 'Casi toda a distancia']],
        docs: ['Pasaporte', 'Informe de crédito del país de residencia', 'Extractos de seis meses', 'Justificante de ingresos y domicilio'],
        href: href('nonres'),
      },
      {
        id: 'self',
        title: 'Autónomos y empresarios',
        summary: 'Titulares de licencia comercial cuyos ingresos no caben en un certificado de salario.',
        body: 'El banco evalúa al empresario tanto por la empresa como por la persona: cuánto tiempo lleva activa la licencia, la facturación que pasa por las cuentas de la empresa y cuánto retiras de ella. Bien presentado, el expediente de un empresario se aprueba tanto como el de un asalariado. Mal presentado, es el motivo de rechazo más frecuente que vemos.',
        facts: [['Antigüedad del negocio', 'Normalmente 2 años o más'], ['Préstamo máx., 1.ª vivienda ≤ 5 M AED', '80 %'], ['Plazo máximo', '25 años, hasta los 70'], ['Extractos', 'Personales y de la empresa']],
        docs: ['Licencia comercial y estatutos', 'Extractos de la empresa de doce meses', 'Cuentas auditadas si las hay', 'Extractos personales de seis meses'],
        href: href('self'),
      },
      {
        id: 'switch',
        title: 'Refinanciación y subrogación',
        summary: 'Llevar una hipoteca existente en los Emiratos a un tipo más bajo o a mejores condiciones.',
        body: 'Cuando termina el periodo fijo, la mayoría de préstamos pasan a EIBOR más un diferencial, y ahí es donde muchos propietarios pagan de más. Comparamos el coste de quedarte con el de cambiar, incluida la comisión por amortización anticipada, que el Banco Central limita al 1 % del capital pendiente o a 10.000 AED, lo que sea menor.',
        facts: [['Límite de comisión por amortización', '1 % o 10.000 AED'], ['Certificado de deuda pendiente', 'Lo gestionamos nosotros'], ['Plazo habitual', '3–5 semanas'], ['Liquidez', 'Posible sobre el valor neto']],
        docs: ['Último extracto de la hipoteca', 'Título de propiedad', 'Documentos de ingresos como en una compra'],
        href: href('switch'),
      },
      {
        id: 'offplan',
        title: 'Entrega de obra nueva sobre plano',
        summary: 'Financiar el último pago al promotor cuando termina tu proyecto.',
        body: 'Los bancos financian la vivienda sobre plano en el momento de la entrega, normalmente con una nueva tasación. Si la vivienda se ha revalorizado, el préstamo puede cubrir más del saldo de lo que esperas; si la tasación sale baja, necesitas saberlo pronto. Empezamos entre ocho y doce semanas antes del aviso de finalización.',
        facts: [['Momento de la financiación', 'En la entrega o justo antes'], ['Tasación', 'Nueva, al terminar la obra'], ['Empieza a preparar', 'Con 8–12 semanas'], ['Promotores', 'Emaar, DAMAC, Sobha y otros']],
        docs: ['Contrato SPA y Oqood', 'Extracto de cuenta del promotor', 'Documentos de ingresos'],
        href: href('offplan'),
      },
    ],
  },
  process: {
    eyebrow: 'Cómo funciona una hipoteca en los Emiratos',
    title: 'De la primera llamada al título de propiedad, en cinco etapas',
    sub: 'Una compra con hipoteca en Dubái suele llevar de cuatro a ocho semanas desde la preaprobación hasta la transferencia. Esto es lo que ocurre en cada etapa y lo que necesitas tener listo.',
    items: [
      {
        kicker: 'Día 1',
        title: 'Calculamos tu presupuesto real',
        body: 'Empezamos por tus ingresos, tus préstamos actuales y los límites de tus tarjetas, porque los bancos emiratíes cuentan el 5 % del límite de cada tarjeta como una cuota mensual, la uses o no. Con eso calculamos el préstamo que cabe en el 50 % de endeudamiento al tipo de estrés de cada banco, y el dinero que necesitas además de la entrada.',
        list: ['Sin consulta de crédito en esta fase', 'Un presupuesto por escrito para enseñar a tu agente'],
      },
      {
        kicker: 'Días 2–7',
        title: 'Preaprobación en los bancos adecuados',
        body: 'Preparamos una única solicitud completa y la presentamos a los dos o tres bancos con más probabilidades de aprobarla en las mejores condiciones. La preaprobación suele ser válida de 60 a 90 días y demuestra a vendedores y agentes que tu oferta va en serio.',
        list: ['Documentos reunidos una sola vez para todos los bancos', 'Ofertas comparadas por coste total, no por el tipo anunciado'],
      },
      {
        kicker: 'Semanas 1–3',
        title: 'Vivienda, oferta y tasación',
        body: 'Cuando firmas el memorando de entendimiento (formulario F) con el vendedor, el banco encarga una tasación independiente. Si sale por debajo del precio pactado, el préstamo se calcula sobre la cifra más baja, así que te avisamos de posibles diferencias de tasación antes de que te comprometas con un precio.',
        list: ['Tasación de unos 2.500–3.500 AED', 'Promotor y edificio comprobados en las listas de los bancos'],
      },
      {
        kicker: 'Semanas 3–5',
        title: 'Oferta definitiva y Key Facts Statement',
        body: 'El banco emite la oferta definitiva y el Key Facts Statement, con el tipo, el tipo tras el periodo fijo, todas las comisiones y las condiciones de amortización anticipada. Lo revisamos contigo línea por línea antes de firmar y comprobamos que coincide con lo ofrecido en la preaprobación.',
        list: ['Seguros de vida y de hogar contratados', 'Cualquier cambio respecto a lo ofrecido, reclamado'],
      },
      {
        kicker: 'Semanas 4–8',
        title: 'Transferencia en la oficina del trustee',
        body: 'Acordamos la fecha con el vendedor, el agente y, si el vendedor tiene hipoteca, con su banco. Pagas el 4 % de la tasa de transferencia del DLD y los demás gastos, el banco emite su cheque bancario y sales con el título de propiedad a tu nombre.',
        list: ['Seguimiento del certificado de deuda y de cancelación del vendedor', 'Llaves y título de propiedad el mismo día'],
      },
    ],
  },
  agents: {
    eyebrow: 'Para agentes inmobiliarios',
    title: 'Agentes: solo financiación. Tu comprador sigue siendo tuyo.',
    sub: 'Preséntanos a tu comprador pronto. Un asesor sénior lleva la financiación del primer análisis hasta las llaves, y tú sigues el expediente en directo en el panel de socios.',
    points: [
      ['Nunca vendemos inmuebles', 'Sin agentes propios, sin anuncios, sin venta de proyectos.'],
      ['Tu comprador queda a tu nombre', 'Tu enlace de referido te registra como quien lo presentó desde la primera solicitud.'],
      ['Las operaciones futuras siguen siendo tuyas', 'Si tu comprador vuelve en 24 meses, te ofrecemos de nuevo tu parte, según tu contrato.'],
      ['Pago en 14 días', 'Tu parte de la comisión que nos paga el banco se abona en los 14 días siguientes al desembolso.'],
    ],
    cta: 'Hazte socio',
    signIn: 'Acceso de socios',
  },
  ui: {
    trademark: 'Los nombres y logotipos de los bancos son marcas de sus titulares e identifican a los bancos de nuestro panel. Su uso no implica que ningún banco respalde a Betterway Mortgages.',
    pause: 'Pausa',
    play: 'Reproducir',
    calculators: 'Calculadoras y herramientas gratuitas',
    docs: 'Documentos que necesitarás',
  },
};

export const HOME_LONGFORM: Record<LocaleCode, HomeLongform> = { en: { agents: enAgents, ui: enUi }, ar, ru, zh, fr, es };
