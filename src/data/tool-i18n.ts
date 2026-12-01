import type { LocaleCode } from '@/data/i18n';

// Localized names and one-line descriptions for the calculators & tools carousel.
// English uses the name and capsule in tools.ts; Arabic names also live there (`ar`).
type Entry = { name?: string; blurb: string };

export const TOOL_I18N: Record<string, Partial<Record<Exclude<LocaleCode, 'en'>, Entry>>> = {
  'mortgage-calculator': {
    ar: { blurb: 'قدّر قسطك الشهري والنقد المطلوب مقدماً، بما فيه رسوم دائرة الأراضي والأملاك والتسجيل، دون أي تسجيل.' },
    ru: { name: 'Ипотека и расходы на покупку', blurb: 'Ежемесячный платёж и вся сумма наличных на старте, включая сборы DLD и регистрацию, без регистрации на сайте.' },
    zh: { name: '房贷月供与前期费用计算器', blurb: '估算月供以及前期所需全部现金，包括 DLD 过户费和登记费，无需注册。' },
    fr: { name: 'Mensualités et frais d’achat', blurb: 'Estimez la mensualité et toute la trésorerie à prévoir, frais DLD et d’enregistrement compris, sans inscription.' },
    es: { name: 'Cuota y gastos de compra', blurb: 'Calcula la cuota mensual y todo el dinero inicial, con la tasa DLD y el registro incluidos, sin registrarte.' },
  },
  'dbr-borrowing-power': {
    ar: { blurb: 'اعرف كم يمكنك اقتراضه ضمن سقف عبء الدين 50%، وكيف تؤثر حدود بطاقاتك الائتمانية على ذلك.' },
    ru: { name: 'Долговая нагрузка и лимиты карт', blurb: 'Сколько можно занять при пределе нагрузки 50% и как лимиты кредитных карт уменьшают эту сумму.' },
    zh: { name: '负债比与信用卡额度优化', blurb: '在 50% 负债收入比上限内能贷多少，以及信用卡额度如何拉低您的贷款额。' },
    fr: { name: 'Taux d’endettement et cartes', blurb: 'Ce que vous pouvez emprunter sous le plafond de 50 % et l’effet des plafonds de vos cartes de crédit.' },
    es: { name: 'Endeudamiento y tarjetas', blurb: 'Cuánto puedes pedir con el límite del 50 % y cómo los límites de tus tarjetas reducen esa cifra.' },
  },
  'fixed-to-revert-analyzer': {
    ar: { blurb: 'قارن قسطك خلال فترة السعر الثابت بما سيصبح عليه بعد التحول إلى إيبور مع الهامش.' },
    ru: { name: 'Фиксированная ставка или EIBOR', blurb: 'Сравните платёж в период фиксации с платежом после перехода на EIBOR плюс маржа.' },
    zh: { name: '固定利率与 EIBOR 转换分析', blurb: '对比固定期内的月供与转为 EIBOR 加点之后的月供。' },
    fr: { name: 'Taux fixe ou EIBOR', blurb: 'Comparez la mensualité pendant la période fixe et après le passage à l’EIBOR plus la marge.' },
    es: { name: 'Fijo o EIBOR', blurb: 'Compara la cuota durante el periodo fijo con la que pagarás al pasar a EIBOR más diferencial.' },
  },
  'buyout-refinance-savings': {
    ar: { blurb: 'احسب صافي التوفير من نقل قرضك بعد رسوم السداد المبكر والتسجيل والتقييم.' },
    ru: { name: 'Выгода от рефинансирования', blurb: 'Чистая экономия от перехода в другой банк после комиссии за досрочное погашение, регистрации и оценки.' },
    zh: { name: '转按净节省计算器', blurb: '扣除提前还款费、登记费和评估费后，转贷到底能省多少。' },
    fr: { name: 'Gain net d’un rachat de prêt', blurb: 'L’économie réelle d’un changement de banque après indemnité anticipée, enregistrement et évaluation.' },
    es: { name: 'Ahorro neto al cambiar de banco', blurb: 'El ahorro real de una subrogación tras la comisión por amortización, el registro y la tasación.' },
  },
  'handover-equity-release': {
    ar: { blurb: 'خطط لتمويل الدفعة الأخيرة عند تسليم العقار على الخارطة وفق التقييم الجديد.' },
    ru: { name: 'Передача off-plan объекта', blurb: 'Спланируйте кредит на последний платёж застройщику при передаче, исходя из новой оценки.' },
    zh: { name: '期房交付与尾款计算器', blurb: '按交房时的新评估价，规划支付开发商尾款所需的贷款。' },
    fr: { name: 'Livraison sur plan et solde', blurb: 'Préparez le financement du dernier versement au promoteur à la livraison, sur la nouvelle évaluation.' },
    es: { name: 'Entrega sobre plano y saldo', blurb: 'Planifica la financiación del último pago al promotor en la entrega, según la nueva tasación.' },
  },
  'golden-visa-mortgage-calculator': {
    ar: { blurb: 'تحقق من قيمة العقار مقارنة بحد الإقامة الذهبية واطّلع على التكاليف المقدمة.' },
    ru: { name: 'Порог для Golden Visa', blurb: 'Проверьте стоимость объекта относительно порога Golden Visa и посчитайте начальные расходы.' },
    zh: { name: '黄金签证房产门槛', blurb: '核对房产价值是否达到黄金签证门槛，并估算前期费用。' },
    fr: { name: 'Seuil du Golden Visa', blurb: 'Vérifiez la valeur du bien par rapport au seuil du Golden Visa et les frais à prévoir.' },
    es: { name: 'Umbral de la Golden Visa', blurb: 'Comprueba el valor del inmueble frente al umbral de la Golden Visa y los gastos iniciales.' },
  },
  'non-resident-rental-coverage': {
    ar: { name: 'تغطية الإيجار لغير المقيمين', blurb: 'هل يغطي الإيجار المتوقع قسطك الشهري والرسوم؟ مفيد للمستثمرين من الخارج.' },
    ru: { name: 'Покрытие аренды для нерезидентов', blurb: 'Покроет ли ожидаемая аренда ежемесячный платёж и сборы — для инвесторов из-за рубежа.' },
    zh: { name: '非居民租金覆盖率', blurb: '预期租金能否覆盖月供和各项费用，适合海外投资者。' },
    fr: { name: 'Couverture locative non-résident', blurb: 'Le loyer attendu couvre-t-il la mensualité et les charges ? Utile aux investisseurs à l’étranger.' },
    es: { name: 'Cobertura del alquiler', blurb: '¿Cubre el alquiler previsto la cuota y los gastos? Útil para inversores que viven fuera.' },
  },
  'rent-vs-buy-dubai': {
    ar: { blurb: 'قارن تكلفة الإيجار بتكلفة التملك بالتمويل العقاري في دبي على مدى السنوات.' },
    ru: { name: 'Аренда или покупка', blurb: 'Сравните, во что обойдётся аренда и покупка в ипотеку в Дубае за несколько лет.' },
    zh: { name: '租房还是买房', blurb: '比较在迪拜租房与贷款买房多年下来的总成本。' },
    fr: { name: 'Louer ou acheter', blurb: 'Comparez le coût de la location et de l’achat avec prêt à Dubaï sur plusieurs années.' },
    es: { name: 'Alquilar o comprar', blurb: 'Compara el coste de alquilar y de comprar con hipoteca en Dubái a lo largo de los años.' },
  },
  'overpayment-early-settlement': {
    ar: { blurb: 'كم توفّر من الفوائد والمدة عند السداد الجزئي السنوي لقرضك؟' },
    ru: { name: 'Частичное досрочное погашение', blurb: 'Сколько процентов и лет вы сэкономите, ежегодно гася часть кредита досрочно.' },
    zh: { name: '提前部分还款计算器', blurb: '每年提前偿还部分本金，能省下多少利息、缩短多少年。' },
    fr: { name: 'Remboursements anticipés', blurb: 'Les intérêts et les années économisés en remboursant chaque année une partie du prêt.' },
    es: { name: 'Amortizaciones anticipadas', blurb: 'Los intereses y años que ahorras amortizando cada año una parte del préstamo.' },
  },
  'form-f-clause-generator': {
    ar: { name: 'صياغة بنود النموذج F', blurb: 'مسودات شروط خاصة لمذكرة التفاهم تحميك إذا لم يُعتمد التمويل أو جاء التقييم منخفضاً.' },
    ru: { name: 'Оговорки для формы F', blurb: 'Черновики особых условий для меморандума, которые защищают вас при отказе банка или низкой оценке.' },
    zh: { name: 'Form F 条款生成器', blurb: '为谅解备忘录起草特别条款，在贷款未获批或评估偏低时保护您。' },
    fr: { name: 'Clauses du formulaire F', blurb: 'Modèles de conditions particulières qui vous protègent si le prêt est refusé ou l’évaluation trop basse.' },
    es: { name: 'Cláusulas del formulario F', blurb: 'Borradores de condiciones especiales que te protegen si el banco no aprueba o la tasación sale baja.' },
  },
  'life-insurance-assignment-audit': {
    ar: { name: 'مقارنة تأمين الحياة', blurb: 'قارن تأمين الحياة المتناقص المرتبط بالتمويل بين ما يعرضه البنك والبدائل.' },
    ru: { name: 'Сравнение страхования жизни', blurb: 'Сравните убывающее страхование жизни под ипотеку: предложение банка и альтернативы.' },
    zh: { name: '房贷寿险比较', blurb: '比较银行提供的递减型房贷寿险与其他可选方案。' },
    fr: { name: 'Comparer l’assurance emprunteur', blurb: 'Comparez l’assurance décès dégressive proposée par la banque et les alternatives.' },
    es: { name: 'Comparar el seguro de vida', blurb: 'Compara el seguro de vida decreciente del banco con otras alternativas.' },
  },
  'transfer-day-cheque-calculator': {
    ar: { name: 'شيكات يوم نقل الملكية', blurb: 'حدّد الشيكات المصرفية المطلوبة يوم النقل: للبائع وبنكه والرسوم.' },
    ru: { name: 'Чеки на день регистрации', blurb: 'Какие менеджерские чеки нужны в день сделки: продавцу, его банку и на сборы.' },
    zh: { name: '过户日本票规划', blurb: '列出过户当天所需的银行本票：付给卖家、卖家银行以及各项费用。' },
    fr: { name: 'Chèques du jour du transfert', blurb: 'Les chèques de banque à préparer le jour J : vendeur, banque du vendeur et frais.' },
    es: { name: 'Cheques del día de la transferencia', blurb: 'Los cheques bancarios que necesitas ese día: vendedor, banco del vendedor y tasas.' },
  },
};
