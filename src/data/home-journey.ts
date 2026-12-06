import type { LocaleCode } from '@/data/i18n';
import type { StepsPathLabels } from '@/components/ui/cd-steps-path';

export type JourneyIconKey = 'check' | 'compare' | 'approve' | 'offer' | 'keys';
export type JourneyStep = { id: JourneyIconKey; title: string; body: string };
export type JourneyCopy = { title: string; steps: JourneyStep[]; labels: StepsPathLabels };

/** The Betterway client journey shown in the home hero: eligibility -> 24-bank comparison -> approval -> offer -> keys. */
export const HOME_JOURNEY: Record<LocaleCode, JourneyCopy> = {
  en: {
    title: 'Your route to the keys',
    steps: [
      { id: 'check', title: 'Free eligibility check', body: 'Share your income, residency and target price. We confirm your DBR headroom and realistic loan size in one call.' },
      { id: 'compare', title: 'Compare 24 UAE banks', body: 'We request written offers from conventional and Islamic lenders and line up rate, fees and lock-in side by side.' },
      { id: 'approve', title: 'Pre-approval secured', body: 'One clean, bank-ready file goes to the lender you choose, so you can make an offer with confidence.' },
      { id: 'offer', title: 'Valuation & final offer', body: 'We coordinate the valuation and check the offer letter and KFS line by line before you sign anything.' },
      { id: 'keys', title: 'Transfer & keys', body: 'We see the trustee and DLD transfer through to handover. Your broker fee to us: AED 0.' },
    ],
    labels: { step: 'Step', of: 'of', autoplaying: 'autoplaying', hint: 'Drag the knob or swipe the cards', next: 'Next', startOver: 'Start over', previous: 'Previous step', play: 'Play autoplay', pause: 'Pause autoplay', darkTheme: 'Dark theme' },
  },
  ar: {
    title: 'طريقك إلى المفاتيح',
    steps: [
      { id: 'check', title: 'فحص أهلية مجاني', body: 'شاركنا دخلك وإقامتك وسعر العقار المستهدف، ونؤكد لك نسبة عبء الدين وحجم التمويل الواقعي في مكالمة واحدة.' },
      { id: 'compare', title: 'مقارنة 24 بنكاً إماراتياً', body: 'نطلب عروضاً مكتوبة من البنوك التقليدية والإسلامية ونضع السعر والرسوم وفترة التثبيت جنباً إلى جنب.' },
      { id: 'approve', title: 'الحصول على الموافقة المبدئية', body: 'ملف واحد متكامل وجاهز يُرسل إلى البنك الذي تختاره لتتفاوض على العقار بثقة.' },
      { id: 'offer', title: 'التقييم والعرض النهائي', body: 'ننسق التقييم ونراجع خطاب العرض وبيان الحقائق الأساسية بنداً بنداً قبل أن توقّع.' },
      { id: 'keys', title: 'نقل الملكية والمفاتيح', body: 'نتابع النقل لدى أمين التسجيل ودائرة الأراضي حتى التسليم. رسوم الوساطة عليك: 0 درهم.' },
    ],
    labels: { step: 'الخطوة', of: 'من', autoplaying: 'تشغيل تلقائي', hint: 'اسحب المؤشر أو مرّر البطاقات', next: 'التالي', startOver: 'من البداية', previous: 'الخطوة السابقة', play: 'تشغيل', pause: 'إيقاف مؤقت', darkTheme: 'الوضع الداكن' },
  },
  ru: {
    title: 'Ваш путь к ключам',
    steps: [
      { id: 'check', title: 'Бесплатная проверка', body: 'Расскажите о доходе, статусе и цене объекта. За один звонок мы определим DBR и реальную сумму кредита.' },
      { id: 'compare', title: 'Сравнение 24 банков ОАЭ', body: 'Запрашиваем письменные предложения у классических и исламских банков и сравниваем ставку, комиссии и фиксацию.' },
      { id: 'approve', title: 'Предварительное одобрение', body: 'Один готовый пакет документов уходит в выбранный вами банк, и вы уверенно делаете предложение продавцу.' },
      { id: 'offer', title: 'Оценка и финальная оферта', body: 'Организуем оценку и построчно проверяем оферту и KFS до того, как вы что-либо подпишете.' },
      { id: 'keys', title: 'Регистрация и ключи', body: 'Сопровождаем сделку у трасти и в DLD до передачи ключей. Комиссия брокера для вас: 0 AED.' },
    ],
    labels: { step: 'Шаг', of: 'из', autoplaying: 'автопоказ', hint: 'Перетащите ползунок или листайте карточки', next: 'Далее', startOver: 'Сначала', previous: 'Предыдущий шаг', play: 'Запустить автопоказ', pause: 'Пауза', darkTheme: 'Тёмная тема' },
  },
  zh: {
    title: '通往交钥匙的路线',
    steps: [
      { id: 'check', title: '免费资格评估', body: '告诉我们您的收入、居留身份和目标房价，一通电话即可确认负债比空间与实际可贷额度。' },
      { id: 'compare', title: '对比24家阿联酋银行', body: '向传统与伊斯兰银行索取书面报价，并排对比利率、费用与锁定期。' },
      { id: 'approve', title: '获得预批', body: '一份完整的申请材料提交给您选定的银行，让您有底气出价。' },
      { id: 'offer', title: '估值与最终贷款要约', body: '我们协调估值，并在您签字前逐条核对要约函与关键事实说明书。' },
      { id: 'keys', title: '过户与交钥匙', body: '全程跟进托管与DLD过户直至交房。您需支付的经纪费：0 迪拉姆。' },
    ],
    labels: { step: '步骤', of: '/', autoplaying: '自动播放中', hint: '拖动滑块或滑动卡片', next: '下一步', startOver: '重新开始', previous: '上一步', play: '自动播放', pause: '暂停', darkTheme: '深色模式' },
  },
  fr: {
    title: 'Votre parcours jusqu’aux clés',
    steps: [
      { id: 'check', title: 'Éligibilité gratuite', body: 'Revenus, statut, prix visé : en un appel, nous confirmons votre marge de DBR et un montant de prêt réaliste.' },
      { id: 'compare', title: 'Comparer 24 banques', body: 'Nous obtenons des offres écrites de banques conventionnelles et islamiques et comparons taux, frais et période fixe.' },
      { id: 'approve', title: 'Pré-accord obtenu', body: 'Un dossier complet part vers la banque de votre choix pour que vous fassiez une offre en toute confiance.' },
      { id: 'offer', title: 'Évaluation et offre finale', body: 'Nous coordonnons l’évaluation et vérifions l’offre et le KFS ligne par ligne avant toute signature.' },
      { id: 'keys', title: 'Transfert et clés', body: 'Nous suivons le transfert au trustee et au DLD jusqu’à la remise des clés. Frais de courtage pour vous : 0 AED.' },
    ],
    labels: { step: 'Étape', of: 'sur', autoplaying: 'lecture auto', hint: 'Faites glisser le curseur ou les cartes', next: 'Suivant', startOver: 'Recommencer', previous: 'Étape précédente', play: 'Lecture automatique', pause: 'Pause', darkTheme: 'Thème sombre' },
  },
  es: {
    title: 'Tu ruta hasta las llaves',
    steps: [
      { id: 'check', title: 'Elegibilidad gratuita', body: 'Cuéntanos ingresos, residencia y precio objetivo. En una llamada confirmamos tu margen de DBR y un préstamo realista.' },
      { id: 'compare', title: 'Compara 24 bancos', body: 'Pedimos ofertas por escrito a bancos convencionales e islámicos y comparamos tipo, comisiones y periodo fijo.' },
      { id: 'approve', title: 'Preaprobación lista', body: 'Un expediente completo va al banco que elijas para que puedas ofertar con total confianza.' },
      { id: 'offer', title: 'Tasación y oferta final', body: 'Coordinamos la tasación y revisamos la oferta y el KFS línea a línea antes de que firmes nada.' },
      { id: 'keys', title: 'Traspaso y llaves', body: 'Acompañamos el traspaso ante el trustee y el DLD hasta la entrega. Tu comisión de bróker: 0 AED.' },
    ],
    labels: { step: 'Paso', of: 'de', autoplaying: 'reproducción automática', hint: 'Arrastra el control o desliza las tarjetas', next: 'Siguiente', startOver: 'Volver a empezar', previous: 'Paso anterior', play: 'Reproducir', pause: 'Pausa', darkTheme: 'Tema oscuro' },
  },
};
