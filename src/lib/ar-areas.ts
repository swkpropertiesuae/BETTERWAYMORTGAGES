// Puts together the Arabic community pages (/ar/areas/...): headings, first lines, tables and questions, from the price
// files and the points in src/data/ar-areas.ts. The sums are the ones the English pages use.
import { AR_AREAS, type AreaFacts } from '@/data/ar-areas';
import { AR_STOCK } from '@/data/ar';
import { AR_COMMUNITIES, COMMUNITIES, EMIRATES, type Community } from '@/data/communities';
import { PROJECTS, areasOf } from '@/data/handover';
import { areaPlaces, homeCost, longDate, PRICE_SOURCE, START_INCOME, type AreaPlace } from '@/lib/area-costs';
import { COMPARED, money } from '@/lib/bank-terms';
import { ILLUSTRATIVE_RATE } from '@/lib/math';
import type { FigureTable } from '@/lib/mortgage-figures';
import { lendingLimit, purchase } from '@/lib/mortgage-figures';
import { headline, projectRecords } from '@/lib/project-records';
import { leadVilla, villaGroups, villaPlace, VILLA_SOURCE, type VillaGroup } from '@/lib/villa-prices';

const m = (n: number) => money(Math.round(n / 100) * 100, 'ar');
/** Developers as Arabic readers know them. */
const DEVELOPERS: Record<string, string> = {
  Emaar: 'إعمار', Nakheel: 'نخيل', DAMAC: 'داماك', Aldar: 'الدار', 'Majid Al Futtaim': 'ماجد الفطيم', 'Dubai Properties': 'دبي للعقارات', Meydan: 'ميدان', Meraas: 'مراس', Sobha: 'شوبا', Azizi: 'عزيزي',
  'Select Group': 'سيلكت جروب', LIV: 'ليف', Omniyat: 'أمنيات', Binghatti: 'بن غاطي', Ellington: 'إلينغتون',
};
export const arDevelopers = (c: Community) => {
  const names = c.devs.split(', ').map((d) => DEVELOPERS[d.replace(' (master)', '')]);
  if (names.some((n) => !n)) throw new Error(`No Arabic name for a developer of ${c.slug}: ${c.devs}`);
  return names.length > 1 ? `${names.slice(0, -1).join('، ')} و${names.at(-1)}` : names[0];
};

const facts = (slug: string): AreaFacts => {
  const flat = areaPlaces(slug)[0];
  const need = <T,>(x: T | undefined, what: string): T => {
    if (x === undefined) throw new Error(`${slug}: no ${what}`);
    return x;
  };
  const ceilings = COMPARED.flatMap((t) => t.loanMax ?? []);
  return {
    flat,
    beds: (n) => need(flat?.beds.find((b) => b.beds === n), `price for ${n} bedrooms`).price,
    villa: (en) => need(villaGroups(slug).find((g) => g.en === en), `villas called ${en}`),
    m,
    down: (p) => homeCost(p).cash.down,
    monthly: (p) => homeCost(p).monthly,
    income: (p) => homeCost(p).income,
    loan: (p) => homeCost(p).cash.loan,
    banksFor: (loan) => ceilings.filter((c) => c >= loan).length,
    highestLoan: Math.max(...ceilings),
  };
};

/** The price a page leads with: apartments where the Land Department publishes them, else the busiest villa group. */
export function arLead(slug: string): { price: number; flat?: AreaPlace; villa?: VillaGroup } | null {
  const flat = areaPlaces(slug)[0];
  if (flat) return { price: flat.price, flat };
  const villa = leadVilla(slug);
  return villa ? { price: villa.price, villa } : null;
}

export function arArea(c: Community) {
  const { points, faq } = AR_AREAS[c.slug];
  const d = facts(c.slug);
  const say = (t: string | ((f: AreaFacts) => string)) => (typeof t === 'string' ? t : t(d));
  const name = c.ar!;
  const lead = arLead(c.slug);
  const groups = villaGroups(c.slug);
  const own = { points: points.map(([title, text]) => [title, say(text)] as [string, string]), faqs: faq ? [{ q: faq.q, a: say(faq.a) }] : [] };
  const emirate = EMIRATES[c.emirate].ar;

  if (!lead) {
    return {
      ...own, name, lead, groups,
      title: `تمويل عقاري في ${name}: الدفعة الأولى والقسط`,
      heading: `الشراء في ${name} بتمويل عقاري: الدفعة والقسط والتسجيل`,
      capsule: `${name} في ${emirate} من تطوير ${arDevelopers(c)}، وفيها شقق وفلل. يموّل البنك للوافد المقيم حتى 80% من مسكنه الأول و85% للمواطن حتى سعر 5 ملايين درهم، ثم تقل النسبة. يوضح الجدول أدناه الدفعة والقسط عند ثلاثة أسعار.`,
      table: limitsTable(c.slug === 'yas-island' ? [1_500_000, 2_500_000, 4_000_000] : [3_000_000, 5_000_000, 8_000_000], name),
    };
  }

  const cost = homeCost(lead.price);
  const { flat, villa } = lead;
  const until = longDate(flat ? PRICE_SOURCE.through : VILLA_SOURCE.through, 'ar');
  const title = flat && groups.length ? `تمويل عقاري في ${name}: أسعار الشقق والفلل` : flat ? `تمويل عقاري في ${name}: أسعار الشقق والقسط` : `تمويل فلل ${name}: الأسعار والدفعة الأولى`;
  const heading = flat && groups.length ? `شقة أو فيلا في ${name} بتمويل عقاري: كم تكلف؟` : flat ? `شراء شقة في ${name} بتمويل عقاري: كم تكلف؟` : `شراء فيلا في ${name} بتمويل عقاري: كم تكلف؟`;
  const cheapest = [...groups].sort((a, b) => a.price - b.price)[0];
  const capsule = flat
    ? `السعر المعتاد للشقة في ${name} ${m(flat.price)}، من ${flat.sales.toLocaleString('en-US')} عملية بيع مسجلة خلال 12 شهراً حتى ${until}. يحتاج الوافد المقيم في شرائه الأول إلى نحو ${m(cost.cash.total)} نقداً مع الرسوم، ثم قسط نحو ${m(cost.monthly)} شهرياً بنسبة مثال ${ILLUSTRATIVE_RATE}%.${cheapest ? ` وتبدأ أسعار الفلل المعتادة من ${m(cheapest.price)}.` : ''}`
    : `السعر المعتاد للمنزل في ${villaPlace(villa!, name, 'ar')} ${m(villa!.price)}، وفق آخر ${villa!.sales} عملية بيع مسجلة حتى ${until}. النقد المطلوب من الوافد المقيم نحو ${m(cost.cash.total)}: دفعة أولى ${cost.downPct}% ورسوم الشراء. والقسط نحو ${m(cost.monthly)} شهرياً بنسبة مثال ${ILLUSTRATIVE_RATE}%.`;

  return { ...own, name, lead, groups, title, heading, capsule, faqs: [...sums(name, lead, groups), ...own.faqs], table: undefined };
}

/** Questions answered from the page's own figures. */
function sums(name: string, lead: NonNullable<ReturnType<typeof arLead>>, groups: VillaGroup[]) {
  const { flat, villa } = lead;
  const one = flat?.beds.find((b) => b.beds === 1);
  const home = one ? { what: `شقة بغرفة نوم واحدة في ${name}`, price: one.price } : flat ? { what: `شقة في ${name}`, price: flat.price } : { what: `منزل في ${villaPlace(villa!, name, 'ar')}`, price: villa!.price };
  const other = groups.filter((g) => g !== villa).sort((a, b) => a.price - b.price)[0];
  const next = other ? { what: `منزل في ${villaPlace(other, name, 'ar')}`, price: other.price } : home;
  const [a, b] = [homeCost(home.price), homeCost(next.price)];
  const national = purchase(next.price, lendingLimit(next.price, 'national'));
  return [
    { q: `كم القسط الشهري لتمويل ${home.what}؟`, a: `نحو ${m(a.monthly)} إذا كان السعر ${m(home.price)} والدفعة الأولى ${a.downPct}% والمدة 25 سنة، بنسبة مثال ${ILLUSTRATIVE_RATE}%. تتغير النسبة حسب البنك وملفك.` },
    { q: `كم أحتاج نقداً لشراء ${next.what}؟`, a: `نحو ${m(b.cash.total)}: ${m(b.cash.down)} دفعة أولى للوافد المقيم، و${m(b.cash.fees)} رسوم نقل وتسجيل وتقييم ووساطة. وتقل دفعة المواطن إلى ${m(national.down)} في مسكنه الأول.` },
    {
      q: `ما الراتب المطلوب لتمويل ${home.what}؟`,
      a: a.income === START_INCOME ? `${m(START_INCOME)} شهرياً يكفي عند هذا السعر، وهو ما تبدأ منه معظم البنوك، بشرط ألا تكون لديك قروض أو بطاقات كبيرة.` : `نحو ${m(a.income)} شهرياً دون قروض أخرى. يجب أن يبقى القسط مع بقية التزاماتك ضمن نصف دخلك، فكل قرض قائم يرفع هذا الرقم.`,
    },
  ];
}

/** Deposits and payments at three prices, for communities outside Dubai, where no sales record is open to quote. */
function limitsTable(prices: number[], name: string): FigureTable {
  return {
    title: `الدفعة والقسط عند ثلاثة أسعار في ${name}`,
    intro: 'هذه أسعار مثال وليست أسعار السوق، والحساب للمسكن الأول.',
    head: ['سعر المسكن', 'دفعة الوافد المقيم', 'دفعة المواطن', 'قسط الوافد الشهري', 'الدخل المطلوب من الوافد'],
    rows: prices.map((p) => {
      const c = homeCost(p);
      return { name: money(p, 'ar'), cells: [`${m(c.cash.down)} (${c.downPct}%)`, `${m(purchase(p, lendingLimit(p, 'national')).down)} (${c.downPct - 5}%)`, m(c.monthly), m(c.income)] };
    }),
    note: `القسط على 25 سنة بنسبة مثال ${ILLUSTRATIVE_RATE}%. لا تشمل الأرقام رسوم التسجيل في أبوظبي ولا عمولة الوسيط.`,
  };
}

/** Off-plan projects of the community, with what the register says about them. The project pages are in English. */
export const arProjects = (c: Community) =>
  PROJECTS.filter((p) => areasOf(p).includes(c)).slice(0, 4).map((p) => {
    const typical = headline(p.slug);
    const building = projectRecords(p.slug).find((r) => r.register && !r.register.completed)?.register;
    const body = [typical && `السعر المعتاد ${m(typical.price)}`, building && `${building.built ? `أُنجز ${building.built}%، و` : ''}التسليم المخطط ${new Date(building.planned).getUTCFullYear()}`].filter(Boolean).join('. ');
    return { title: p.name, body: body || undefined, href: `/handover/${p.dev}/${p.slug}` };
  });

/** The Arabic community pages closest in price. Where there is no price: the other pages of the emirate first. */
export function arSimilar(c: Community, count = 4) {
  const pages = AR_COMMUNITIES.filter((s) => s !== c.slug).map((s) => COMMUNITIES.find((x) => x.slug === s)!);
  const own = arLead(c.slug);
  const gap = (x: Community) => {
    const its = arLead(x.slug);
    return own && its ? Math.abs(Math.log(its.price / own.price)) : x.emirate === c.emirate ? 0 : its ? 1 / its.price : 9;
  };
  return pages.sort((a, b) => gap(a) - gap(b)).slice(0, count).map((x) => {
    const its = arLead(x.slug);
    return { title: x.ar!, body: its ? `${its.flat ? 'الشقة المعتادة' : 'المنزل المعتاد'} ${m(its.price)}` : AR_STOCK[x.stock], href: `/ar/areas/${x.emirate}/${x.slug}` };
  });
}
