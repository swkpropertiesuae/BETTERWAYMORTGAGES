'use client';

/**
 * MortgageMap — the Betterway "city as a live mortgage map" hero.
 *
 * Recreated from the GoRide ride-hailing hero, re-themed for UAE mortgages:
 *   - the page is a paper map of Dubai (districts, main roads, the Creek);
 *   - the coins moving along its streets are bank offers (conventional, Islamic, off-plan);
 *   - the phone is a window onto the map, showing the street under it in the Betterway app;
 *   - tap a community to set your home, hold to get pre-approved, the nearest offer comes to you,
 *     then the journey runs to the keys.
 *
 * Every figure the phone shows is an estimate from the props (example price, assumed rate, CBUAE
 * LTV caps) and is labelled as such; nothing here is a bank offer.
 */

import {
  createContext,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
  type Ref,
  type RefObject,
  type SVGProps,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';
import {
  AnimatePresence,
  LazyMotion,
  MotionConfig,
  animate,
  domMax,
  m,
  type MotionValue,
  useMotionValue,
  useTransform,
} from 'motion/react';
import {
  ArrowUpRight,
  BatteryFull,
  Building2,
  Check,
  ChevronRight,
  FileCheck2,
  Home,
  Landmark,
  LoaderCircle,
  MapPin,
  MessageCircle,
  Moon,
  Phone,
  Share2,
  ShieldCheck,
  Signal,
  Star,
  Wifi,
} from 'lucide-react';
import { cn } from '@/lib/utils';

// ---------- config ----------

/** Colour roles, written to --mm-* variables. Defaults are the Betterway Master Brand palette. */
const THEME = {
  page: '#f1efe9',
  panel: '#f3f0e9',
  card: '#ffffff',
  ink: '#070e1a',
  grey: '#5b6675',
  line: 'rgba(7, 14, 26, 0.08)',

  // Sovereign Emerald: headline line, route, progress
  accent: '#0e6954',
  accentSoft: '#e2f1eb',
  // Champagne Brass: pin, CTA tile, hold-to-apply fill
  gold: '#d7b158',
  goldSoft: '#f6ecd2',

  // The app's own map, seen only through the phone
  mapBlock: '#ece8de',
  mapRoad: '#ffffff',
  mapPark: '#d3e5d5',
  mapWater: '#bcd9e2',

  // The paper map on the page
  paperBlock: '#e7e2d6',
  paperWater: '#d6e3e5',
  paperPark: '#dce5d5',
};

export interface MortgageMapLink {
  label: string;
  href: string;
}
export interface MortgageMapCta extends MortgageMapLink {
  /** Second label that rolls in on hover. */
  hover: string;
}
export interface MortgageMapCopy {
  headline: string;
  /** Second headline line, in the accent colour; rolls word by word through these (keep ≤ 14 chars). */
  phrases: string[];
  phraseEvery: number;
  lede: string;
  primary: MortgageMapCta;
  secondary: MortgageMapLink;
  /** Contact links under the buttons; `whatsapp` and `phone` ids get their icons. */
  contacts: { id: string; label: string; href: string }[];
  /** Team avatars: real staff portraits. */
  team: { name: string; src: string }[];
  teamNote: string;
  stat: { value: string; label: string };
  /** Small print under the figures. */
  disclaimer: string;
}
export interface MortgageMapLive {
  /** Tag on the left of the ticker, e.g. CBUAE. */
  tag: string;
  /** Published figures the ticker rotates through. */
  items: { value: string; label: string }[];
  every: number;
}
export interface MortgageMapAdvisor {
  name: string;
  initials: string;
  role: string;
  caseRef: string;
}
/** A mortgage type in the phone, with its LTV cap and the banks whose offers roam the map. */
export interface MortgageMapProduct {
  id: 'conv' | 'islamic' | 'offplan';
  label: string;
  note: string;
  ltv: number;
  banks: string[];
}
export interface MortgageMapExample {
  /** Example property value used for every estimate (AED). */
  price: number;
  /** Assumed profit/interest rate for the estimate, % a year. */
  ratePct: number;
  years: number;
}

export interface MortgageMapProps {
  className?: string;
  theme?: Partial<typeof THEME>;
  brand?: { name: string; href: string; logoSrc: string };
  copy?: Partial<MortgageMapCopy>;
  live?: Partial<MortgageMapLive>;
  advisor?: Partial<MortgageMapAdvisor>;
  products?: MortgageMapProduct[];
  example?: Partial<MortgageMapExample>;
  tagline?: string;
  /** Forces reduced motion on or off; undefined follows the visitor's setting. */
  reducedMotion?: boolean;
}

const EMPTY_CTA: MortgageMapCta = { label: '', hover: '', href: '#' };

const DEFAULT_PRODUCTS: MortgageMapProduct[] = [
  { id: 'conv', label: 'Conventional', note: 'EIBOR-linked', ltv: 0.8, banks: ['Bank'] },
  { id: 'islamic', label: 'Islamic', note: 'Ijara', ltv: 0.8, banks: ['Bank'] },
  { id: 'offplan', label: 'Off-plan', note: 'Handover', ltv: 0.5, banks: ['Bank'] },
];

const DEFAULTS = {
  brand: { name: 'Betterway', href: '/', logoSrc: '/brand/icon.svg' },
  copy: {
    headline: '',
    phrases: [] as string[],
    phraseEvery: 2.8,
    lede: '',
    primary: EMPTY_CTA,
    secondary: { label: '', href: '#' },
    contacts: [],
    team: [],
    teamNote: '',
    stat: { value: '', label: '' },
    disclaimer: '',
  } as MortgageMapCopy,
  live: { tag: 'LIVE', items: [], every: 3.2 } as MortgageMapLive,
  advisor: { name: '', initials: '', role: '', caseRef: '' } as MortgageMapAdvisor,
  products: DEFAULT_PRODUCTS,
  example: { price: 2_500_000, ratePct: 4.49, years: 25 } as MortgageMapExample,
  tagline: '',
  reducedMotion: undefined as boolean | undefined,
};

type Content = typeof DEFAULTS;
const MapContext = createContext<Content>(DEFAULTS);
const useMap = () => useContext(MapContext);

const useReducedMotionPref = () => {
  const { reducedMotion } = useMap();
  const system = useMediaQuery('(prefers-reduced-motion: reduce)');
  return reducedMotion ?? system;
};

/** The city plan: sizes in px, positions as fractions of the panel. */
const CITY = {
  spacing: 46,
  spacingSmall: 38,
  spacingLarge: 58,
  angle: -12,
  avenueEvery: 4,
  centerY: 0.55,
  roads: ['Sheikh Zayed Rd', 'Al Khail Rd', 'Al Wasl Rd', 'Jumeirah St', 'Hessa St', 'Emirates Rd', 'Al Asayel St'],
  districts: [
    { name: 'Downtown', x: 0.55, y: 0.26 },
    { name: 'Business Bay', x: 0.86, y: 0.2 },
    { name: 'JVC', x: 0.66, y: 0.56 },
    { name: 'Creek Harbour', x: 0.9, y: 0.66 },
    { name: 'Dubai Hills', x: 0.5, y: 0.84 },
    { name: 'Dubai Marina', x: 0.8, y: 0.93 },
  ],
  parks: [
    { x: 0.6, y: 0.4 },
    { x: 0.84, y: 0.82 },
    { x: 0.44, y: 0.62 },
    { x: 0.74, y: 0.12 },
  ],
};

const LENS = { zoom: 1.45, pinY: 0.43 };

const FLEET = {
  count: 12,
  cruise: 0.9,
  dispatch: 2.4,
  minutesPerBlock: 0.45,
  nearby: 6,
};

const BOOKING = { search: 1.4, arrived: 1.8, hold: 3.8, press: 0.7 };

const SPLASH = { hold: 1.7, shrink: 0.9, fade: 0.45, skip: '(max-width: 767px)' };
const INTRO_AT = SPLASH.hold + SPLASH.shrink * 0.6;

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const aed = new Intl.NumberFormat('en-AE', { maximumFractionDigits: 0 });
const aedShort = (n: number) => (n >= 1_000_000 ? `AED ${(n / 1_000_000).toFixed(n % 1_000_000 ? 1 : 0)}M` : `AED ${aed.format(n)}`);

/** Monthly instalment, the same formula as src/lib/math.ts `emi`. */
const monthly = (principal: number, ratePct: number, years: number) => {
  const r = ratePct / 1200;
  const n = years * 12;
  return r === 0 ? principal / n : (principal * r) / (1 - (1 + r) ** -n);
};

// ---------- hooks ----------

const useMediaQuery = (query: string) => {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const list = window.matchMedia(query);
      list.addEventListener('change', onChange);
      return () => list.removeEventListener('change', onChange);
    },
    [query],
  );
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  );
};

const MotionProvider = ({ children }: { children: ReactNode }) => {
  const { reducedMotion } = useMap();
  return (
    <LazyMotion features={domMax}>
      <MotionConfig reducedMotion={reducedMotion === undefined ? 'user' : reducedMotion ? 'always' : 'never'}>{children}</MotionConfig>
    </LazyMotion>
  );
};

// ---------- offer tokens ----------

const TOKEN_FILL: Record<MortgageMapProduct['id'], { bg: string; fg: string }> = {
  conv: { bg: '#070e1a', fg: '#ffffff' },
  islamic: { bg: '#0e6954', fg: '#ffffff' },
  offplan: { bg: '#d7b158', fg: '#070e1a' },
};

/** A bank offer seen from above: a coin with a nose pointing right, so rotation shows its heading. */
const OfferToken = ({ kind, size, className }: { kind: MortgageMapProduct['id']; size: number; className?: string }) => {
  const { bg, fg } = TOKEN_FILL[kind];
  return (
    <svg viewBox="0 0 30 24" width={size * 1.25} height={size} fill="none" aria-hidden className={cn('-translate-x-1/2 -translate-y-1/2', className)}>
      <path d="M22 7.5 29 12l-7 4.5Z" fill={bg} />
      <circle cx="12" cy="12" r="10.5" fill={bg} stroke="#ffffff" strokeWidth="1.5" />
      {kind === 'conv' && (
        <g fill={fg}>
          <path d="M12 5.6 17.6 8.4H6.4Z" />
          <rect x="7.4" y="9.4" width="1.6" height="5.4" rx=".4" />
          <rect x="11.2" y="9.4" width="1.6" height="5.4" rx=".4" />
          <rect x="15" y="9.4" width="1.6" height="5.4" rx=".4" />
          <rect x="6.4" y="15.6" width="11.2" height="1.6" rx=".4" />
        </g>
      )}
      {kind === 'islamic' && <path d="M14.6 6.4a6 6 0 1 0 0 11.2 6.6 6.6 0 1 1 0-11.2Z" fill={fg} />}
      {kind === 'offplan' && (
        <g fill={fg}>
          <rect x="7" y="9" width="5" height="9" rx=".6" />
          <rect x="13" y="6" width="4.5" height="12" rx=".6" />
          <rect x="6" y="17.2" width="12.5" height="1.4" rx=".4" />
        </g>
      )}
    </svg>
  );
};

// ---------- city plan ----------

type CityPlanProps = SVGProps<SVGSVGElement> & {
  variant: 'ink' | 'app';
  width: number;
  height: number;
  spacing: number;
  angle: number;
  center: { x: number; y: number };
  reach: number;
  avenueEvery: number;
  river: string;
  parks: { i: number; j: number }[];
  labels?: { name: string; x: number; y: number }[];
  roads?: string[];
};

const range = (reach: number) => Array.from({ length: reach * 2 + 1 }, (_, k) => k - reach);

const tone = (i: number, j: number) => {
  const n = Math.sin(i * 127.1 + j * 311.7) * 43758.5453;
  return n - Math.floor(n);
};

const CityPlan = ({ variant, width, height, spacing, angle, center, reach, avenueEvery, river, parks, labels = [], roads = [], ...props }: CityPlanProps) => {
  const id = useId();
  const app = variant === 'app';
  const far = reach * spacing;
  const lines = range(reach);
  const rad = (angle * Math.PI) / 180;
  const gap = spacing * (app ? 0.1 : 0.09);

  const blocks = app
    ? []
    : lines.flatMap((i) =>
        lines
          .map((j) => ({ i, j, shade: tone(i, j) }))
          .filter(({ i: bi, j: bj, shade }) => {
            const cx = center.x + (bi + 0.5) * spacing * Math.cos(rad) - (bj + 0.5) * spacing * Math.sin(rad);
            const cy = center.y + (bi + 0.5) * spacing * Math.sin(rad) + (bj + 0.5) * spacing * Math.cos(rad);
            return shade > 0.28 && cx > -spacing && cx < width + spacing && cy > -spacing && cy < height + spacing;
          }),
      );

  const avenues = lines.filter((k) => k % avenueEvery === 0 && Math.abs(k) < reach - 1);

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} fill="none" aria-hidden {...props}>
      <defs>
        <pattern id={id} width="7" height="7" patternUnits="userSpaceOnUse">
          <circle cx="3.5" cy="3.5" r="0.9" fill="var(--mm-ink)" fillOpacity="0.16" />
        </pattern>
      </defs>

      {app && <rect width={width} height={height} fill="var(--mm-mapBlock)" />}

      <g transform={`translate(${center.x} ${center.y}) rotate(${angle})`}>
        {blocks.map((block) => (
          <rect
            key={`${block.i}:${block.j}`}
            x={block.i * spacing + gap}
            y={block.j * spacing + gap}
            width={spacing - gap * 2}
            height={spacing - gap * 2}
            rx="2"
            fill="var(--mm-paperBlock)"
            fillOpacity={0.35 + block.shade * 0.65}
          />
        ))}
        {parks.map((park) => (
          <g key={`${park.i}:${park.j}`}>
            <rect
              x={park.i * spacing + gap}
              y={park.j * spacing + gap}
              width={spacing * 2 - gap * 2}
              height={spacing - gap * 2}
              rx={app ? spacing * 0.12 : 3}
              fill={app ? 'var(--mm-mapPark)' : 'var(--mm-paperPark)'}
            />
            {!app && (
              <rect x={park.i * spacing + gap} y={park.j * spacing + gap} width={spacing * 2 - gap * 2} height={spacing - gap * 2} rx="3" fill={`url(#${id})`} />
            )}
          </g>
        ))}
      </g>

      <path d={river} strokeWidth={spacing * 0.8} strokeLinecap="round" stroke={app ? 'var(--mm-mapWater)' : 'var(--mm-paperWater)'} />

      <g transform={`translate(${center.x} ${center.y}) rotate(${angle})`}>
        {lines.map((k) => {
          const avenue = k % avenueEvery === 0;
          const stroke = app ? (avenue ? spacing * 0.32 : spacing * 0.2) : avenue ? spacing * 0.2 : 1;
          const paint = app || avenue ? 'var(--mm-mapRoad)' : 'var(--mm-ink)';
          const opacity = app || avenue ? 1 : 0.07;
          return (
            <g key={k}>
              <line x1={k * spacing} x2={k * spacing} y1={-far} y2={far} strokeWidth={stroke} stroke={paint} strokeOpacity={opacity} />
              <line x1={-far} x2={far} y1={k * spacing} y2={k * spacing} strokeWidth={stroke} stroke={paint} strokeOpacity={opacity} />
            </g>
          );
        })}

        {!app &&
          roads.length > 0 &&
          avenues.map((k, index) => (
            <g key={`road-${k}`} fill="var(--mm-ink)" fillOpacity="0.32">
              <text
                x={k * spacing}
                y={(index % 2 ? 1.5 : -2.5) * spacing}
                transform={`rotate(-90 ${k * spacing} ${(index % 2 ? 1.5 : -2.5) * spacing})`}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize={spacing * 0.17}
                fontWeight="600"
                letterSpacing="0.18em"
              >
                {roads[index % roads.length].toUpperCase()}
              </text>
              <text
                x={(index % 2 ? -1.5 : 2.5) * spacing}
                y={k * spacing}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize={spacing * 0.17}
                fontWeight="600"
                letterSpacing="0.18em"
              >
                {roads[(index + 3) % roads.length].toUpperCase()}
              </text>
            </g>
          ))}
      </g>

      {app &&
        labels.map((label) => (
          <text
            key={label.name}
            x={label.x}
            y={label.y}
            textAnchor="middle"
            fill="var(--mm-ink)"
            fillOpacity="0.5"
            fontWeight="600"
            fontSize={spacing * 0.2}
            letterSpacing="0.04em"
          >
            {label.name.toUpperCase()}
          </text>
        ))}
    </svg>
  );
};

type RouteLayerProps = SVGProps<SVGSVGElement> & {
  previewRef: Ref<SVGPathElement>;
  routeRef: Ref<SVGPathElement>;
  scale?: 'page' | 'lens';
};

const RouteLayer = ({ previewRef, routeRef, scale = 'page', ...props }: RouteLayerProps) => {
  const lens = scale === 'lens';
  return (
    <svg aria-hidden {...props}>
      <path
        ref={previewRef}
        fill="none"
        strokeWidth={lens ? 4 : 3}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={lens ? '1 8' : '1 9'}
        stroke="var(--mm-ink)"
        strokeOpacity={lens ? 0.55 : 0.7}
      />
      <path ref={routeRef} fill="none" strokeWidth={lens ? 5 : 4} strokeLinecap="round" strokeLinejoin="round" stroke="var(--mm-accent)" />
    </svg>
  );
};

// ---------- CTA ----------

const CtaButton = ({ href, label, hoverLabel, className }: { href: string; label: string; hoverLabel: string; className?: string }) => (
  <a href={href} className={cn('mm-cta mm-focus group', className)}>
    <span aria-hidden className="mm-cta-fill" />
    <span className="relative grid overflow-hidden">
      <span className="mm-cta-label mm-cta-label-rest">{label}</span>
      <span aria-hidden className="mm-cta-label mm-cta-label-hover">
        {hoverLabel}
      </span>
    </span>
    <span aria-hidden className="mm-cta-tile">
      <ArrowUpRight className="mm-cta-arrow" strokeWidth={2.4} />
    </span>
  </a>
);

// ---------- city & fleet model ----------

type NodeType = { i: number; j: number };
type PointType = { x: number; y: number };
type TokenType = { kind: MortgageMapProduct['id']; bank: string; from: NodeType; to: NodeType; t: number; heading: number; queue: NodeType[] };

const createCity = (width: number, height: number, spacing: number) => {
  const angle = (CITY.angle * Math.PI) / 180;
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  const center = { x: width / 2, y: height * CITY.centerY };
  const reach = Math.ceil(Math.hypot(width, height) / spacing / 2) + 2;

  const toWorld = (i: number, j: number): PointType => ({
    x: center.x + i * spacing * cos - j * spacing * sin,
    y: center.y + i * spacing * sin + j * spacing * cos,
  });
  const nearestNode = (x: number, y: number): NodeType => {
    const dx = x - center.x;
    const dy = y - center.y;
    return { i: Math.round((dx * cos + dy * sin) / spacing), j: Math.round((-dx * sin + dy * cos) / spacing) };
  };
  const inside = (node: NodeType, margin = spacing) => {
    const p = toWorld(node.i, node.j);
    return p.x > -margin && p.x < width + margin && p.y > -margin && p.y < height + margin;
  };
  const districtAt = (x: number, y: number) =>
    CITY.districts.reduce((best, item) =>
      Math.hypot(item.x * width - x, item.y * height - y) < Math.hypot(best.x * width - x, best.y * height - y) ? item : best,
    ).name;

  return { width, height, spacing, angle, center, reach, toWorld, nearestNode, inside, districtAt };
};
type CityType = ReturnType<typeof createCity>;

const STEPS = [
  { i: 1, j: 0 },
  { i: -1, j: 0 },
  { i: 0, j: 1 },
  { i: 0, j: -1 },
];
const same = (a: NodeType, b: NodeType) => a.i === b.i && a.j === b.j;

const walk = (a: NodeType, b: NodeType) => {
  const steps: NodeType[] = [];
  const cursor = { ...a };
  while (cursor.i !== b.i) {
    cursor.i += Math.sign(b.i - cursor.i);
    steps.push({ ...cursor });
  }
  while (cursor.j !== b.j) {
    cursor.j += Math.sign(b.j - cursor.j);
    steps.push({ ...cursor });
  }
  return steps;
};

const createFleet = (city: CityType, products: MortgageMapProduct[]) => {
  const tokens: TokenType[] = [];
  const state = { assigned: -1, target: null as NodeType | null, left: 0, total: 0, arrived: false };

  const randomNode = (): NodeType => {
    for (let k = 0; k < 80; k++) {
      const node = { i: Math.floor(Math.random() * city.reach * 2) - city.reach, j: Math.floor(Math.random() * city.reach * 2) - city.reach };
      if (city.inside(node, -city.spacing)) return node;
    }
    return { i: 0, j: 0 };
  };

  const roam = (t: TokenType) => {
    const back = { i: t.from.i - t.to.i, j: t.from.j - t.to.j };
    const options = STEPS.filter((s) => !(s.i === back.i && s.j === back.j))
      .map((s) => ({ i: t.to.i + s.i, j: t.to.j + s.j }))
      .filter((n) => city.inside(n, -city.spacing * 0.5));
    return options.length ? options[Math.floor(Math.random() * options.length)] : { ...t.from };
  };

  for (let k = 0; k < FLEET.count; k++) {
    const from = randomNode();
    const step = STEPS[Math.floor(Math.random() * 4)];
    const product = products[k % products.length];
    const bank = product.banks[Math.floor(k / products.length) % product.banks.length] ?? 'Bank';
    tokens.push({ kind: product.id, bank, from, to: { i: from.i + step.i, j: from.j + step.j }, t: Math.random(), heading: 0, queue: [] });
  }

  const position = (t: TokenType): PointType => {
    const a = city.toWorld(t.from.i, t.from.j);
    const b = city.toWorld(t.to.i, t.to.j);
    return { x: a.x + (b.x - a.x) * t.t, y: a.y + (b.y - a.y) * t.t };
  };
  const distance = (t: TokenType, node: NodeType) => 1 - t.t + Math.abs(node.i - t.to.i) + Math.abs(node.j - t.to.j);

  const nearest = (node: NodeType, kind?: string) => {
    let best = { index: -1, blocks: Infinity };
    tokens.forEach((t, index) => {
      if (kind && t.kind !== kind) return;
      const blocks = distance(t, node);
      if (blocks < best.blocks) best = { index, blocks };
    });
    return best;
  };
  const countNear = (node: NodeType, blocks: number) => tokens.filter((t) => distance(t, node) <= blocks).length;

  const dispatch = (node: NodeType, kind?: string) => {
    const { index } = nearest(node, kind);
    if (index < 0) return null;
    const t = tokens[index];
    t.queue = walk(t.to, node);
    state.assigned = index;
    state.target = node;
    state.left = distance(t, node);
    state.total = state.left;
    state.arrived = false;
    return t;
  };

  const driveTo = (node: NodeType) => {
    if (state.assigned < 0) return;
    const t = tokens[state.assigned];
    t.queue = walk(t.from, node);
    t.to = t.queue.shift() ?? { ...t.from };
    t.t = 0;
    state.target = node;
    state.arrived = same(t.from, node);
    state.left = distance(t, node);
    state.total = state.left;
  };

  const finish = () => {
    if (state.assigned < 0 || !state.target) return;
    const t = tokens[state.assigned];
    t.from = { ...state.target };
    t.to = { ...state.target };
    t.t = 0;
    t.queue = [];
    state.left = 0;
    state.arrived = true;
  };

  const release = () => {
    if (state.assigned >= 0) tokens[state.assigned].queue = [];
    state.assigned = -1;
    state.target = null;
    state.left = 0;
    state.total = 0;
    state.arrived = false;
  };

  const route = (): PointType[] => {
    if (state.assigned < 0 || !state.target) return [];
    const t = tokens[state.assigned];
    return [position(t), ...[t.to, ...t.queue].map((n) => city.toWorld(n.i, n.j))];
  };

  const step = (dt: number) => {
    tokens.forEach((t, index) => {
      const assigned = index === state.assigned;
      if (assigned && state.arrived) return;
      let move = (assigned ? FLEET.dispatch : FLEET.cruise) * dt;
      while (move > 0) {
        const remaining = 1 - t.t;
        if (move < remaining) {
          t.t += move;
          move = 0;
        } else {
          move -= remaining;
          t.from = t.to;
          t.t = 0;
          const next = t.queue.shift();
          if (next) t.to = next;
          else if (assigned) {
            t.to = { ...t.from };
            state.arrived = true;
            move = 0;
          } else t.to = roam(t);
        }
      }
      const a = city.toWorld(t.from.i, t.from.j);
      const b = city.toWorld(t.to.i, t.to.j);
      if (!same(t.from, t.to)) {
        const target = Math.atan2(b.y - a.y, b.x - a.x);
        const turn = Math.atan2(Math.sin(target - t.heading), Math.cos(target - t.heading));
        t.heading += turn * Math.min(1, dt * 10);
      }
    });
    if (state.assigned >= 0 && state.target) {
      state.left = state.arrived ? 0 : distance(tokens[state.assigned], state.target);
    }
  };

  return { tokens, state, position, nearest, countNear, dispatch, driveTo, finish, release, route, step };
};
type FleetType = ReturnType<typeof createFleet>;

// ---------- phone ----------

type Status = 'idle' | 'finding' | 'coming' | 'arrived' | 'journey' | 'keys';

const PRODUCT_ICONS = { conv: Landmark, islamic: Moon, offplan: Building2 };

const sheet = {
  initial: { opacity: 0, transform: 'translateY(10px)' },
  animate: { opacity: 1, transform: 'translateY(0px)' },
  exit: { opacity: 0, transform: 'translateY(-8px)' },
  transition: { duration: 0.3, ease: EASE_OUT },
};

const ACTIONS = [
  { label: 'Call', Icon: Phone },
  { label: 'Chat', Icon: MessageCircle },
  { label: 'Share', Icon: Share2 },
  { label: 'Secure', Icon: ShieldCheck },
];

const JOURNEY = ['Valuation', 'Final offer', 'Transfer'];

const ProgressBar = ({ progress, kind, home }: { progress: MotionValue<number>; kind: MortgageMapProduct['id']; home?: boolean }) => {
  const width = useTransform(progress, (v) => `${Math.min(Math.max(v, 0), 1) * 100}%`);
  return (
    <span aria-hidden className="relative mt-3 flex items-center">
      <span className="mm-bg-accent size-2 shrink-0 rounded-full" />
      <span className="mm-bg-ink-10 relative mx-1 h-1 flex-1 rounded-full">
        <m.span style={{ width }} className="mm-bg-accent absolute inset-y-0 left-0 rounded-full" />
        <m.span style={{ left: width }} className="absolute top-1/2">
          <OfferToken kind={kind} size={15} className="block max-w-none" />
        </m.span>
      </span>
      {home ? <Home className="size-3 shrink-0" /> : <MapPin className="size-3 shrink-0" />}
    </span>
  );
};

const RateJourney = () => {
  const [rating, setRating] = useState(0);
  return (
    <div className="mm-soft mt-auto flex w-full items-center justify-between rounded-[11px] px-3 py-2">
      <span className="text-[11px] font-semibold">{rating ? 'Thank you!' : 'Rate your journey'}</span>
      <span className="flex gap-0.5">
        {Array.from({ length: 5 }, (_, index) => (
          <button
            key={index}
            type="button"
            aria-label={`${index + 1} star${index ? 's' : ''}`}
            onClick={() => setRating(index + 1)}
            className="mm-focus cursor-pointer rounded-[4px] p-0.5"
          >
            <Star aria-hidden className={cn('size-4 transition-colors', index < rating ? 'mm-star-on' : 'mm-star-off')} />
          </button>
        ))}
      </span>
    </div>
  );
};

const holdStill = (event: ReactPointerEvent) => event.stopPropagation();

const HoldToApply = ({ label, kind, busy, onApply }: { label: string; kind: MortgageMapProduct['id']; busy: boolean; onApply: () => void }) => {
  const runRef = useRef<{ stop: () => void } | null>(null);
  const fill = useMotionValue(0);
  const width = useTransform(fill, (v) => `${v * 100}%`);
  const reveal = useTransform(fill, (v) => `inset(0 ${100 - v * 100}% 0 0)`);
  const shown = useTransform(fill, [0, 0.06], [0, 1]);

  const handleStart = (event: ReactPointerEvent<HTMLButtonElement>) => {
    if (busy || event.button !== 0) return;
    runRef.current?.stop();
    runRef.current = animate(fill, 1, {
      duration: BOOKING.press * (1 - fill.get()),
      ease: 'linear',
      onComplete: () => {
        onApply();
        fill.set(0);
      },
    });
  };
  const handleStop = () => {
    if (fill.get() >= 1) return;
    runRef.current?.stop();
    runRef.current = animate(fill, 0, { duration: 0.25, ease: EASE_OUT });
  };
  const handleKey = (event: ReactKeyboardEvent<HTMLButtonElement>) => {
    if (busy || (event.key !== 'Enter' && event.key !== ' ')) return;
    event.preventDefault();
    onApply();
  };

  return (
    <button
      type="button"
      disabled={busy}
      onPointerDown={handleStart}
      onPointerUp={handleStop}
      onPointerLeave={handleStop}
      onPointerCancel={handleStop}
      onKeyDown={handleKey}
      aria-label={busy ? label : `${label}. Press and hold, or press Enter`}
      className="mm-hold mm-focus relative mt-3 flex h-10 w-full cursor-pointer items-center justify-center overflow-hidden rounded-[11px] text-[12.5px] font-semibold select-none disabled:cursor-progress"
    >
      <m.span aria-hidden style={{ scaleX: fill }} className="mm-bg-gold absolute inset-0 origin-left" />
      <span className="relative flex items-center gap-2 text-white">
        {busy && <LoaderCircle aria-hidden className="size-4 animate-spin" />}
        {label}
      </span>
      <m.span aria-hidden style={{ clipPath: reveal }} className="mm-text-ink absolute inset-0 flex items-center justify-center gap-2">
        {busy && <LoaderCircle className="size-4 animate-spin" />}
        {label}
      </m.span>
      <m.span aria-hidden style={{ left: width, opacity: shown }} className="absolute top-1/2">
        <OfferToken kind={kind} size={18} />
      </m.span>
    </button>
  );
};

type HomeType = { name: string };

type PhoneLensProps = {
  city: CityType;
  river: string;
  parks: { i: number; j: number }[];
  screenRef: RefObject<HTMLDivElement | null>;
  mapRef: RefObject<HTMLDivElement | null>;
  routeRef: RefObject<SVGPathElement | null>;
  previewRef: RefObject<SVGPathElement | null>;
  tokenRefs: RefObject<(HTMLDivElement | null)[]>;
  district: string;
  nearby: number;
  minutes: number;
  home: HomeType | null;
  bank: string;
  progress: MotionValue<number>;
  status: Status;
  product: number;
  onProduct: (index: number) => void;
  onApply: () => void;
};

const PhoneLens = ({
  city,
  river,
  parks,
  screenRef,
  mapRef,
  routeRef,
  previewRef,
  tokenRefs,
  district,
  nearby,
  minutes,
  home,
  bank,
  progress,
  status,
  product,
  onProduct,
  onApply,
}: PhoneLensProps) => {
  const { brand, advisor, products, example } = useMap();

  const plan = useMemo(
    () => (
      <CityPlan
        variant="app"
        width={city.width}
        height={city.height}
        spacing={city.spacing}
        angle={CITY.angle}
        center={city.center}
        reach={city.reach}
        avenueEvery={CITY.avenueEvery}
        river={river}
        parks={parks}
        labels={CITY.districts.map((d) => ({ name: d.name, x: d.x * city.width, y: d.y * city.height }))}
      />
    ),
    [city, river, parks],
  );

  const planning = status === 'idle' || status === 'finding';
  const travelling = status === 'journey' || status === 'keys';
  const current = products[product];
  const monthlyFor = (p: MortgageMapProduct) => monthly(example.price * p.ltv, example.ratePct, example.years);
  const down = example.price * (1 - current.ltv);
  const offers = `${nearby} offer${nearby === 1 ? '' : 's'}`;
  const pinChip = planning ? offers : status === 'arrived' ? 'Here' : `${minutes} min`;

  return (
    <div className="mm-phone relative">
      <div className="mm-bezel">
        <div ref={screenRef} className="mm-screen relative overflow-hidden">
          <div className="absolute inset-0">
            <div ref={mapRef} className="absolute top-0 left-0 origin-top-left will-change-transform">
              {plan}
            </div>
            <RouteLayer previewRef={previewRef} routeRef={routeRef} scale="lens" className="absolute inset-0 size-full overflow-visible" />
            {Array.from({ length: FLEET.count }, (_, index) => (
              <div
                key={index}
                ref={(el) => {
                  tokenRefs.current[index] = el;
                }}
                className="absolute top-0 left-0 will-change-transform"
              >
                <OfferToken kind={products[index % products.length].id} size={19} className="mm-token" />
              </div>
            ))}

            {!travelling && (
              <div className="absolute left-1/2" style={{ top: `${LENS.pinY * 100}%` }}>
                <span className="mm-pin-shadow absolute top-0 left-0 h-[6px] w-[16px] -translate-x-1/2 -translate-y-1/2 rounded-full" />
                <div className="absolute bottom-0 left-0 flex -translate-x-1/2 flex-col items-center">
                  <span className="mm-bg-ink mb-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap text-white">{pinChip}</span>
                  <span className="mm-bg-gold mm-border-ink grid size-[18px] place-items-center rounded-full border-[2.5px]">
                    <span className="mm-bg-ink size-[5px] rounded-full" />
                  </span>
                  <span className="mm-bg-ink h-[10px] w-[2px] rounded-full" />
                </div>
              </div>
            )}
          </div>

          <span aria-hidden className="mm-screen-top pointer-events-none absolute inset-x-0 top-0 z-10 h-[150px]" />

          <div className="mm-text-ink pointer-events-none absolute inset-x-0 top-0 z-10 flex items-center justify-between px-5 pt-[11px] text-[11px] font-semibold">
            <span>9:41</span>
            <span className="flex items-center gap-1">
              <Signal aria-hidden className="size-3" />
              <Wifi aria-hidden className="size-3" />
              <BatteryFull aria-hidden className="size-3.5" />
            </span>
          </div>
          <span className="absolute top-[8px] left-1/2 z-10 h-[20px] w-[72px] -translate-x-1/2 rounded-full bg-black" />

          <div className="absolute inset-x-3 top-[38px] z-10">
            <div className="flex items-center justify-between px-1">
              <span className="flex items-center gap-1.5 text-[13px] font-bold tracking-[-0.02em]">
                <img src={brand.logoSrc} alt="" width={18} height={18} className="size-[18px]" />
                {brand.name}
              </span>
              <span className="mm-avatar grid size-6 place-items-center rounded-full text-[9px] font-bold">You</span>
            </div>
            <div className="mm-search mt-2 rounded-[12px] px-3 py-2">
              <span className="flex items-center gap-2">
                <MapPin aria-hidden className="size-3.5 shrink-0" />
                <span className="min-w-0">
                  <span className="mm-text-grey block text-[9.5px] leading-tight">Searching in</span>
                  <AnimatePresence mode="popLayout" initial={false}>
                    <m.span
                      key={district}
                      initial={{ opacity: 0, transform: 'translateY(6px)' }}
                      animate={{ opacity: 1, transform: 'translateY(0px)' }}
                      exit={{ opacity: 0, transform: 'translateY(-6px)' }}
                      transition={{ duration: 0.25, ease: EASE_OUT }}
                      className="block truncate text-[12.5px] leading-tight font-semibold"
                    >
                      {district}
                    </m.span>
                  </AnimatePresence>
                </span>
              </span>
              <span className="mm-border-line mt-1.5 flex items-center gap-2 border-t pt-1.5">
                <Home aria-hidden className="size-3.5 shrink-0" />
                <span className={cn('truncate text-[11.5px]', home ? 'font-semibold' : 'mm-text-grey')}>
                  {home ? `Home in ${home.name}` : 'Tap the map to pick your home'}
                </span>
              </span>
            </div>
          </div>

          <div onPointerDown={holdStill} className="mm-sheet absolute inset-x-0 bottom-0 z-10 flex min-h-[33%] flex-col rounded-t-[22px] px-3.5 pt-2 pb-3">
            <span className="mm-bg-ink-15 mx-auto mb-2 block h-1 w-8 shrink-0 rounded-full" />

            <AnimatePresence mode="wait" initial={false}>
              {planning && (
                <m.div key="plan" {...sheet} className="flex min-h-0 flex-1 flex-col">
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="truncate text-[13px] leading-tight font-semibold">{home ? `Finance in ${home.name}` : 'Choose your mortgage'}</p>
                    <span className="mm-text-grey shrink-0 text-[10.5px]">{home ? `${aedShort(example.price)} example` : `${offers} nearby`}</span>
                  </div>
                  <div role="radiogroup" aria-label="Mortgage type" className="mt-2 grid grid-cols-3 gap-1.5">
                    {products.map((item, index) => {
                      const Icon = PRODUCT_ICONS[item.id] ?? Landmark;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          role="radio"
                          aria-checked={index === product}
                          disabled={status === 'finding'}
                          onClick={() => onProduct(index)}
                          className={cn(
                            'mm-focus flex cursor-pointer flex-col items-center rounded-[12px] border py-1.5 transition-colors duration-200',
                            index === product ? 'mm-border-ink mm-bg-accent-10' : 'mm-border-line mm-hover-border',
                          )}
                        >
                          <Icon aria-hidden className="size-4" />
                          <span className="mt-0.5 text-[10.5px] font-semibold">{item.label}</span>
                          <span className="mm-text-grey text-[9.5px]">
                            {home ? `AED ${aed.format(Math.round(monthlyFor(item) / 10) * 10)}/mo` : `${Math.round(item.ltv * 100)}% LTV`}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  <div className="mm-border-line mt-2 flex items-center gap-2 border-t pt-2 text-[11px]">
                    <span className="mm-tag flex h-5 shrink-0 items-center rounded-[5px] px-1.5 text-[9px] font-semibold">Down</span>
                    <span className="mm-text-grey min-w-0 flex-1 truncate">
                      {Math.round((1 - current.ltv) * 100)}% · {aedShort(down)} · est. {example.ratePct}%, {example.years} yrs
                    </span>
                    <ChevronRight aria-hidden className="mm-text-grey size-3.5" />
                  </div>
                  <HoldToApply
                    label={status === 'finding' ? 'Matching 24 UAE banks' : `Hold to get pre-approved`}
                    kind={current.id}
                    busy={status === 'finding'}
                    onApply={onApply}
                  />
                </m.div>
              )}

              {(status === 'coming' || status === 'arrived') && (
                <m.div key="offer" {...sheet} className="flex min-h-0 flex-1 flex-col">
                  <div className="flex items-center gap-2.5">
                    <span className="mm-avatar grid size-9 shrink-0 place-items-center rounded-full text-[11px] font-bold">{advisor.initials}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[12.5px] font-semibold">{advisor.name}</span>
                      <span className="mm-text-grey block truncate text-[10px]">{advisor.role}</span>
                    </span>
                    <span className="text-right leading-tight">
                      <span className="mm-plate block rounded-[5px] px-1.5 py-0.5 text-[9.5px] font-bold tracking-[0.04em]">{bank}</span>
                      <span className="mm-text-grey mt-0.5 block text-[9.5px]">{current.label}</span>
                    </span>
                  </div>
                  <div className="mt-2.5 flex items-end justify-between gap-2">
                    <p className="text-[16px] leading-none font-semibold tracking-[-0.02em]">{status === 'arrived' ? 'Your offer is here' : `Offer in ${minutes} min`}</p>
                    <span className="mm-chip rounded-[7px] px-2 py-1 text-[10px] font-semibold whitespace-nowrap">
                      Case <b className="tracking-[0.06em]">{advisor.caseRef}</b>
                    </span>
                  </div>
                  <ProgressBar progress={progress} kind={current.id} />
                  <div className="mt-auto grid grid-cols-4 gap-1.5 pt-2">
                    {ACTIONS.map((action) => (
                      <span key={action.label} className="mm-soft flex flex-col items-center gap-0.5 rounded-[10px] py-1.5">
                        <action.Icon aria-hidden className={cn('size-3.5', action.label === 'Secure' && 'mm-text-accent')} />
                        <span className="text-[9.5px] font-medium">{action.label}</span>
                      </span>
                    ))}
                  </div>
                </m.div>
              )}

              {status === 'journey' && (
                <m.div key="journey" {...sheet} className="flex min-h-0 flex-1 flex-col">
                  <span className="mm-text-grey flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.06em] uppercase">
                    <FileCheck2 aria-hidden className="mm-text-ink size-3" />
                    Towards your keys
                  </span>
                  <p className="mt-1.5 text-[16px] leading-none font-semibold tracking-[-0.02em]">Transfer in {home?.name}</p>
                  <ProgressBar progress={progress} kind={current.id} home />
                  <div className="mm-text-grey mt-1 flex justify-between text-[9.5px]">
                    {JOURNEY.map((s) => (
                      <span key={s}>{s}</span>
                    ))}
                  </div>
                  <div className="mm-border-line mt-2 flex items-center gap-2 border-t pt-2 text-[11px]">
                    <span className="mm-tag flex h-5 shrink-0 items-center rounded-[5px] px-1.5 text-[9px] font-semibold">Est.</span>
                    <span className="min-w-0 flex-1 truncate font-semibold">AED {aed.format(Math.round(monthlyFor(current) / 10) * 10)}/mo</span>
                    <span className="mm-text-grey truncate">{bank}</span>
                  </div>
                  <div className="mt-auto grid grid-cols-2 gap-1.5 pt-2">
                    {ACTIONS.slice(2).map((action) => (
                      <span key={action.label} className="mm-soft flex items-center justify-center gap-1.5 rounded-[10px] py-2">
                        <action.Icon aria-hidden className={cn('size-3.5', action.label === 'Secure' && 'mm-text-accent')} />
                        <span className="text-[10.5px] font-semibold">{action.label === 'Share' ? 'Share case' : 'Data secure'}</span>
                      </span>
                    ))}
                  </div>
                </m.div>
              )}

              {status === 'keys' && (
                <m.div key="keys" {...sheet} className="flex min-h-0 flex-1 flex-col items-center text-center">
                  <m.span
                    initial={{ transform: 'scale(0.5)' }}
                    animate={{ transform: 'scale(1)' }}
                    transition={{ type: 'spring', stiffness: 420, damping: 16 }}
                    className="mm-bg-gold grid size-9 place-items-center rounded-full"
                  >
                    <Check aria-hidden className="size-4.5" strokeWidth={3} />
                  </m.span>
                  <p className="mt-2 text-[15px] leading-tight font-semibold tracking-[-0.02em]">Keys to {home?.name}</p>
                  <p className="mm-text-grey mt-0.5 text-[10.5px]">Financed with {bank} · AED 0 broker fee</p>
                  <RateJourney />
                </m.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};

// ---------- stage ----------

type ReadingType = { district: string; nearby: number; minutes: number };

const riverPath = (w: number, h: number) =>
  `M ${w * 0.36} ${h * 1.04} C ${w * 0.5} ${h * 0.74}, ${w * 0.6} ${h * 0.66}, ${w * 0.74} ${h * 0.5} S ${w * 0.93} ${h * 0.12}, ${w * 1.04} ${h * 0.02}`;

const pathFrom = (points: PointType[]) => points.map((p, i) => `${i ? 'L' : 'M'}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');

const CityStage = ({ reduceMotion, start }: { reduceMotion: boolean; start: number }) => {
  const { products, example } = useMap();
  const [city, setCity] = useState<CityType | null>(null);
  const [status, setStatus] = useState<Status>('idle');
  const [product, setProduct] = useState(0);
  const [homeNode, setHomeNode] = useState<NodeType | null>(null);
  const [bank, setBank] = useState('');
  const [hover, setHover] = useState<string | null>(null);
  const [reading, setReading] = useState<ReadingType>({ district: CITY.districts[2].name, nearby: 3, minutes: 0 });

  const stageRef = useRef<HTMLDivElement>(null);
  const phoneRef = useRef<HTMLDivElement>(null);
  const screenRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<HTMLDivElement>(null);
  const routeRef = useRef<SVGPathElement>(null);
  const previewRef = useRef<SVGPathElement>(null);
  const pageRouteRef = useRef<SVGPathElement>(null);
  const pagePreviewRef = useRef<SVGPathElement>(null);
  const pageTokenRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const tokenRefs = useRef<(HTMLDivElement | null)[]>([]);
  const fleetRef = useRef<FleetType | null>(null);
  const statusRef = useRef<Status>('idle');
  const homeRef = useRef<NodeType | null>(null);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  const productsRef = useRef(products);

  const progress = useMotionValue(0);

  const river = useMemo(() => (city ? riverPath(city.width, city.height) : ''), [city]);
  const parks = useMemo(() => (city ? CITY.parks.map((p) => city.nearestNode(p.x * city.width, p.y * city.height)) : []), [city]);
  const plan = useMemo(
    () =>
      city ? (
        <CityPlan
          variant="ink"
          width={city.width}
          height={city.height}
          spacing={city.spacing}
          angle={CITY.angle}
          center={city.center}
          reach={city.reach}
          avenueEvery={CITY.avenueEvery}
          river={river}
          parks={parks}
          roads={CITY.roads}
          className="absolute inset-0"
        />
      ) : null,
    [city, river, parks],
  );

  const homePoint = city && homeNode ? city.toWorld(homeNode.i, homeNode.j) : null;
  const home: HomeType | null = city && homePoint ? { name: city.districtAt(homePoint.x, homePoint.y) } : null;
  const showToken = status !== 'idle' && status !== 'finding';
  const current = products[product];
  const monthlyNow = monthly(example.price * current.ltv, example.ratePct, example.years);

  useEffect(() => {
    statusRef.current = status;
  }, [status]);
  useEffect(() => {
    homeRef.current = homeNode;
  }, [homeNode]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    let size = { width: 0, height: 0 };
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      if (width === size.width && Math.abs(height - size.height) < 140 && statusRef.current !== 'idle') return;
      size = { width, height };
      const spacing = width >= 1800 ? CITY.spacingLarge : width >= 1024 ? CITY.spacing : CITY.spacingSmall;
      const next = createCity(width, height, spacing);
      timersRef.current.forEach(clearTimeout);
      timersRef.current = [];
      fleetRef.current = createFleet(next, productsRef.current);
      setCity(next);
      setStatus('idle');
      setHomeNode(null);
    });
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const timers = timersRef.current;
    return () => timers.forEach(clearTimeout);
  }, []);

  // One frame loop moves the offers, the phone's view, the routes and the readings.
  useEffect(() => {
    const stage = stageRef.current;
    if (!city || !stage) return;
    let frame = 0;
    let onScreen = true;
    let last = performance.now();
    let lastReading = '';
    const box = { width: 0, height: 0, left: 0, top: 0 };

    const measure = () => {
      const phone = phoneRef.current;
      const screen = screenRef.current;
      if (!phone || !screen) return;
      box.width = screen.offsetWidth;
      box.height = screen.offsetHeight;
      box.left = phone.offsetLeft + screen.offsetLeft;
      box.top = phone.offsetTop + screen.offsetTop;
    };
    measure();

    const section = stage.parentElement;
    const layoutObserver = new ResizeObserver(measure);
    const styleObserver = new MutationObserver(measure);
    layoutObserver.observe(stage);
    if (phoneRef.current) layoutObserver.observe(phoneRef.current);
    if (screenRef.current) layoutObserver.observe(screenRef.current);
    if (section) styleObserver.observe(section, { attributes: true, attributeFilter: ['style'] });
    window.addEventListener('resize', measure);
    document.fonts?.ready.then(measure);

    const loop = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      const fleet = fleetRef.current;
      last = now;

      if (fleet && box.width) {
        if (!reduceMotion) fleet.step(dt);
        else if (fleet.state.assigned >= 0 && !fleet.state.arrived) fleet.finish();

        const pin = { x: box.width / 2, y: box.height * LENS.pinY };
        const assigned = fleet.state.assigned >= 0 ? fleet.position(fleet.tokens[fleet.state.assigned]) : null;
        const focus = { x: box.left + pin.x, y: box.top + pin.y };
        const toScreen = (p: PointType) => ({ x: (p.x - focus.x) * LENS.zoom + pin.x, y: (p.y - focus.y) * LENS.zoom + pin.y });

        if (mapRef.current) {
          mapRef.current.style.transform = `translate(${pin.x - focus.x * LENS.zoom}px, ${pin.y - focus.y * LENS.zoom}px) scale(${LENS.zoom})`;
        }
        fleet.tokens.forEach((t, index) => {
          const seen = toScreen(fleet.position(t));
          const icon = tokenRefs.current[index];
          if (icon) icon.style.transform = `translate(${seen.x}px, ${seen.y}px) rotate(${t.heading}rad)`;
        });
        if (pageTokenRef.current && assigned) {
          const t = fleet.tokens[fleet.state.assigned];
          pageTokenRef.current.style.transform = `translate(${assigned.x}px, ${assigned.y}px) rotate(${t.heading}rad)`;
        }

        const route = fleet.route();
        progress.set(fleet.state.total > 0 ? 1 - fleet.state.left / fleet.state.total : 0);
        routeRef.current?.setAttribute('d', route.length > 1 ? pathFrom(route.map(toScreen)) : '');
        pageRouteRef.current?.setAttribute('d', route.length > 1 ? pathFrom(route) : '');

        const node = city.nearestNode(focus.x, focus.y);
        const target = homeRef.current;
        const planning = statusRef.current === 'idle' || statusRef.current === 'finding';
        const preview = target && planning ? [node, ...walk(node, target)].map((s) => city.toWorld(s.i, s.j)) : [];
        previewRef.current?.setAttribute('d', preview.length > 1 ? pathFrom(preview.map(toScreen)) : '');
        pagePreviewRef.current?.setAttribute('d', preview.length > 1 ? pathFrom(preview) : '');

        const next: ReadingType = {
          district: city.districtAt(focus.x, focus.y),
          nearby: fleet.countNear(node, FLEET.nearby),
          minutes: Math.max(1, Math.ceil(fleet.state.left * FLEET.minutesPerBlock)),
        };
        const key = `${next.district}|${next.nearby}|${next.minutes}`;
        if (key !== lastReading) {
          lastReading = key;
          setReading(next);
        }

        if (fleet.state.arrived && statusRef.current === 'coming') {
          statusRef.current = 'arrived';
          setStatus('arrived');
        }
        if (fleet.state.arrived && statusRef.current === 'journey') {
          statusRef.current = 'keys';
          setStatus('keys');
        }
      }
      frame = requestAnimationFrame(loop);
    };

    const sync = () => {
      const run = onScreen && !document.hidden;
      if (run && !frame) {
        last = performance.now();
        frame = requestAnimationFrame(loop);
      } else if (!run && frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      sync();
    });
    frame = requestAnimationFrame(loop);
    observer.observe(stage);
    document.addEventListener('visibilitychange', sync);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      layoutObserver.disconnect();
      styleObserver.disconnect();
      window.removeEventListener('resize', measure);
      document.removeEventListener('visibilitychange', sync);
    };
  }, [city, progress, reduceMotion]);

  // Offer here → the journey to the keys starts on its own; keys (or no home set) → reset.
  useEffect(() => {
    if (status !== 'arrived' && status !== 'keys') return;
    const timer = setTimeout(
      () => {
        const fleet = fleetRef.current;
        if (status === 'arrived' && homeRef.current && fleet) {
          fleet.driveTo(homeRef.current);
          setStatus('journey');
          return;
        }
        fleet?.release();
        setStatus('idle');
        setHomeNode(null);
      },
      (status === 'arrived' ? BOOKING.arrived : BOOKING.hold) * 1000,
    );
    return () => clearTimeout(timer);
  }, [status]);

  const handleApply = () => {
    const fleet = fleetRef.current;
    const phone = phoneRef.current;
    const screen = screenRef.current;
    if (!fleet || !phone || !screen || !city) return;
    setStatus('finding');
    const fx = phone.offsetLeft + screen.offsetLeft + screen.offsetWidth / 2;
    const fy = phone.offsetTop + screen.offsetTop + screen.offsetHeight * LENS.pinY;
    const pickup = city.nearestNode(fx, fy);
    timersRef.current.push(
      setTimeout(() => {
        if (fleetRef.current !== fleet) return;
        const token = fleet.dispatch(pickup, products[product].id);
        setBank(token?.bank ?? '');
        setStatus('coming');
      }, BOOKING.search * 1000),
    );
  };

  const onPhone = (target: EventTarget | null) => target instanceof Element && !!target.closest('.mm-phone-spot');
  const onCopy = (stage: HTMLElement, x: number, y: number) => {
    const copy = stage.parentElement?.querySelector('.mm-copy')?.getBoundingClientRect();
    const margin = 32;
    return !!copy && x > copy.left - margin && x < copy.right + margin && y > copy.top - margin && y < copy.bottom + margin;
  };

  const handleTap = (event: ReactMouseEvent<HTMLDivElement>) => {
    if (!city || onPhone(event.target) || status !== 'idle') return;
    if (onCopy(event.currentTarget, event.clientX, event.clientY)) return;
    const box = event.currentTarget.getBoundingClientRect();
    setHomeNode(city.nearestNode(event.clientX - box.left, event.clientY - box.top));
  };

  const handlePointer = (event: ReactPointerEvent<HTMLDivElement>) => {
    const tag = cursorRef.current;
    if (!city || !tag) return;
    const free = event.pointerType === 'mouse' && !onPhone(event.target) && status === 'idle' && !onCopy(event.currentTarget, event.clientX, event.clientY);
    const box = event.currentTarget.getBoundingClientRect();
    const px = event.clientX - box.left;
    const py = event.clientY - box.top;
    tag.style.transform = `translate(${px}px, ${py}px)`;
    tag.style.opacity = free ? '1' : '0';
    event.currentTarget.style.cursor = free ? 'crosshair' : '';
    const name = free ? city.districtAt(px, py) : null;
    if (name !== hover) setHover(name);
  };
  const handleLeave = () => {
    if (cursorRef.current) cursorRef.current.style.opacity = '0';
    setHover(null);
  };

  return (
    <div ref={stageRef} onClick={handleTap} onPointerMove={handlePointer} onPointerLeave={handleLeave} className="absolute inset-0">
      {city && (
        <>
          <m.div
            key={start}
            aria-hidden
            initial={{ '--mm-reveal': reduceMotion ? '170%' : '0%' } as Record<string, string>}
            animate={{ '--mm-reveal': '170%' } as Record<string, string>}
            transition={{ duration: reduceMotion ? 0 : 1.8, delay: reduceMotion ? 0 : start, ease: EASE_OUT }}
            className="mm-reveal pointer-events-none absolute inset-0"
          >
            <div className="mm-plan absolute inset-0">
              {plan}
              {CITY.districts.map((d) => (
                <span
                  key={d.name}
                  style={{ left: `${d.x * 100}%`, top: `${d.y * 100}%` }}
                  className={cn(
                    'mm-district mm-display absolute -translate-x-1/2 -translate-y-1/2 font-semibold whitespace-nowrap',
                    d.name === reading.district && 'mm-district-on',
                    d.name === hover && d.name !== reading.district && 'mm-district-hover',
                  )}
                >
                  {d.name}
                </span>
              ))}
              <RouteLayer previewRef={pagePreviewRef} routeRef={pageRouteRef} className="absolute inset-0 size-full overflow-visible" />
            </div>
          </m.div>

          <AnimatePresence>
            {homePoint && home && (
              <m.div
                key={`${homeNode?.i}:${homeNode?.j}`}
                initial={{ opacity: 0, transform: 'translateY(-16px) scale(0.8)' }}
                animate={{ opacity: 1, transform: 'translateY(0px) scale(1)' }}
                exit={{ opacity: 0, transform: 'translateY(0px) scale(0.8)' }}
                transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                style={{ left: homePoint.x, top: homePoint.y }}
                className="pointer-events-none absolute z-10"
              >
                <span className="mm-flag absolute bottom-[18px] left-0 flex -translate-x-1/2 items-center gap-2 rounded-full py-1.5 pr-3.5 pl-1.5 text-[12.5px] font-semibold whitespace-nowrap">
                  <span className="mm-bg-ink grid size-6 place-items-center rounded-full text-white">
                    <Home aria-hidden className="size-3" />
                  </span>
                  {home.name}
                  <span className="mm-text-grey font-medium">est. AED {aed.format(Math.round(monthlyNow / 10) * 10)}/mo</span>
                </span>
                <span className="mm-bg-ink absolute bottom-0 left-0 h-[18px] w-[2px] -translate-x-1/2" />
                <span className="mm-bg-ink absolute top-0 left-0 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full" />
              </m.div>
            )}
          </AnimatePresence>

          <div
            ref={pageTokenRef}
            aria-hidden
            className={cn('pointer-events-none absolute top-0 left-0 z-10 transition-opacity duration-300 will-change-transform', showToken ? 'opacity-100' : 'opacity-0')}
          >
            <OfferToken kind={current.id} size={22} className="mm-token" />
          </div>

          <div ref={cursorRef} aria-hidden className={cn('pointer-events-none absolute top-0 left-0 z-10 opacity-0 transition-opacity duration-200', status !== 'idle' && 'invisible')}>
            <span className="mm-cursor-ring absolute top-0 left-0 size-7 -translate-x-1/2 -translate-y-1/2 rounded-full" />
            <span className="mm-cursor-tag absolute top-4 left-4 rounded-full px-3 py-1.5 text-[12px] font-semibold whitespace-nowrap">Buy in {hover}</span>
          </div>

          <div ref={phoneRef} className="mm-phone-spot absolute z-20">
            <span aria-hidden className="mm-phone-glow pointer-events-none absolute" />
            <m.div
              initial={reduceMotion ? false : { opacity: 0, transform: 'translateY(-70px) rotate(-5deg)' }}
              animate={{ opacity: 1, transform: 'translateY(0px) rotate(0deg)' }}
              transition={{ type: 'spring', stiffness: 120, damping: 16, delay: 0.15 }}
              className="relative"
            >
              <PhoneLens
                city={city}
                river={river}
                parks={parks}
                screenRef={screenRef}
                mapRef={mapRef}
                routeRef={routeRef}
                previewRef={previewRef}
                tokenRefs={tokenRefs}
                district={reading.district}
                nearby={reading.nearby}
                minutes={reading.minutes}
                home={home}
                bank={bank}
                progress={progress}
                status={status}
                product={product}
                onProduct={setProduct}
                onApply={handleApply}
              />
            </m.div>
          </div>
        </>
      )}
    </div>
  );
};

// ---------- copy ----------

const HIDDEN = { opacity: 0.01, transform: 'translateY(16px)' };
const rise = (delay: number, ready: boolean) => ({
  initial: HIDDEN,
  animate: ready ? { opacity: 1, transform: 'translateY(0px)' } : HIDDEN,
  transition: { duration: 0.7, delay, ease: EASE_OUT },
});
const subscribeNever = () => () => {};

const repeatWhileShown = (target: Element, every: number, first: number, run: () => void) => {
  let timer: ReturnType<typeof setTimeout> | undefined;
  let onScreen = true;
  let due = first;
  let since = 0;
  const schedule = () => {
    since = performance.now();
    timer = setTimeout(() => {
      run();
      due = every;
      schedule();
    }, due);
  };
  const sync = () => {
    const go = onScreen && !document.hidden;
    if (go && timer === undefined) schedule();
    else if (!go && timer !== undefined) {
      clearTimeout(timer);
      timer = undefined;
      due = Math.max(0, due - (performance.now() - since));
    }
  };
  const observer = new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    sync();
  });
  schedule();
  observer.observe(target);
  document.addEventListener('visibilitychange', sync);
  return () => {
    clearTimeout(timer);
    observer.disconnect();
    document.removeEventListener('visibilitychange', sync);
  };
};

const Phrase = ({ text }: { text: string }) => (
  <span className="mm-phrase inline-flex flex-nowrap gap-x-[0.26em]">
    {text.split(' ').map((word, index) => (
      <m.span
        key={`${word}-${index}`}
        initial={{ opacity: 0, transform: 'translateY(0.35em)', filter: 'blur(10px)' }}
        animate={{ opacity: 1, transform: 'translateY(0px)', filter: 'blur(0px)' }}
        exit={{ opacity: 0, transform: 'translateY(-0.3em)', filter: 'blur(10px)', transition: { duration: 0.4, delay: index * 0.05, ease: [0.4, 0, 1, 1] } }}
        transition={{ duration: 0.75, delay: 0.15 + index * 0.09, ease: EASE_OUT }}
        className="inline-block"
      >
        {word}
      </m.span>
    ))}
  </span>
);

const WhatsAppGlyph = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
    <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.98L2 22l5.17-1.5A9.9 9.9 0 1 0 12.04 2Zm5.8 14.06c-.24.69-1.42 1.32-1.96 1.36-.5.05-.97.23-3.28-.68-2.78-1.1-4.54-3.95-4.68-4.13-.13-.18-1.1-1.47-1.1-2.8 0-1.33.7-1.99.95-2.26.24-.27.53-.34.71-.34h.51c.16 0 .39-.06.6.46.23.55.78 1.9.85 2.04.07.13.11.3.02.48-.09.18-.13.29-.27.45l-.4.47c-.13.13-.27.28-.12.55.16.27.7 1.15 1.5 1.86 1.03.92 1.9 1.2 2.17 1.34.27.13.43.11.58-.07.16-.18.67-.78.85-1.05.18-.27.36-.22.6-.13.25.09 1.57.74 1.84.88.27.13.45.2.51.31.07.11.07.65-.17 1.33Z" />
  </svg>
);

const HeroCopy = ({ reduceMotion, start }: { reduceMotion: boolean; start: number }) => {
  const { copy, live } = useMap();
  const [phrase, setPhrase] = useState(0);
  const [item, setItem] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const ready = useSyncExternalStore(
    subscribeNever,
    () => true,
    () => false,
  );
  const at = (delay: number) => (reduceMotion ? 0 : start + delay);

  useEffect(() => {
    const root = rootRef.current;
    if (reduceMotion || !root || copy.phrases.length < 2) return;
    return repeatWhileShown(root, copy.phraseEvery * 1000, (start + 1.4 + copy.phraseEvery) * 1000, () => setPhrase((v) => (v + 1) % copy.phrases.length));
  }, [reduceMotion, start, copy.phrases.length, copy.phraseEvery]);

  useEffect(() => {
    const root = rootRef.current;
    if (reduceMotion || !root || live.items.length < 2) return;
    return repeatWhileShown(root, live.every * 1000, live.every * 1000, () => setItem((v) => (v + 1) % live.items.length));
  }, [reduceMotion, live.items.length, live.every]);

  const fact = live.items[item];

  return (
    <div ref={rootRef} className="mm-copy pointer-events-auto relative z-10 flex flex-col items-start">
      {live.items.length > 0 && (
        <m.p {...rise(at(0), ready)} className="mm-ticker flex items-center gap-2.5 rounded-[12px] py-1.5 pr-3.5 pl-1.5 text-[13px]">
          <span className="mm-ticker-tag flex items-center gap-1.5 rounded-[8px] px-2 py-1 text-[10.5px] font-bold tracking-[0.12em]">
            <span aria-hidden className="mm-live-dot" />
            {live.tag}
          </span>
          <span className="relative inline-grid overflow-hidden align-bottom">
            {live.items.map((it) => (
              <span key={it.label} aria-hidden className="invisible col-start-1 row-start-1 whitespace-nowrap">
                <b>{it.value}</b> {it.label}
              </span>
            ))}
            <AnimatePresence mode="popLayout" initial={false}>
              <m.span
                key={fact?.label}
                initial={{ transform: 'translateY(100%)', opacity: 0 }}
                animate={{ transform: 'translateY(0%)', opacity: 1 }}
                exit={{ transform: 'translateY(-100%)', opacity: 0 }}
                transition={{ duration: 0.45, ease: EASE_OUT }}
                className="mm-text-ink-70 col-start-1 row-start-1 inline-block whitespace-nowrap"
              >
                <b className="mm-text-ink tabular-nums">{fact?.value}</b> {fact?.label}
              </m.span>
            </AnimatePresence>
          </span>
        </m.p>
      )}

      <h1 id="mm-title" className="mm-title mm-display mt-5 font-semibold">
        <span className="block overflow-hidden pb-[0.06em]">
          <m.span
            initial={{ transform: 'translateY(105%)' }}
            animate={{ transform: ready ? 'translateY(0%)' : 'translateY(105%)' }}
            transition={{ duration: 0.9, delay: at(0.08), ease: EASE_OUT }}
            className="block"
          >
            {copy.headline}
          </m.span>
        </span>
        <span className="sr-only">{copy.phrases[0]}</span>
        <span aria-hidden className="mm-title-line mm-text-accent block min-h-[1em] pb-[0.08em]">
          <m.span
            initial={{ transform: 'translateY(105%)' }}
            animate={{ transform: ready ? 'translateY(0%)' : 'translateY(105%)' }}
            transition={{ duration: 0.9, delay: at(0.2), ease: EASE_OUT }}
            className="block"
          >
            <AnimatePresence mode="wait" initial={false}>
              <Phrase key={copy.phrases[phrase]} text={copy.phrases[phrase] ?? ''} />
            </AnimatePresence>
          </m.span>
        </span>
      </h1>

      <m.p {...rise(at(0.3), ready)} className="mm-text-ink-65 mt-5 max-w-[28rem] text-[16px] leading-[1.6] sm:text-[17px]">
        {copy.lede}
      </m.p>

      <m.div {...rise(at(0.42), ready)} className="mt-8 grid w-full gap-2.5 sm:flex sm:w-auto sm:flex-wrap sm:items-center sm:gap-3">
        <CtaButton href={copy.primary.href} label={copy.primary.label} hoverLabel={copy.primary.hover} />
        <a href={copy.secondary.href} className="mm-ghost mm-focus group">
          <MessageCircle aria-hidden className="size-[18px]" />
          {copy.secondary.label}
        </a>
      </m.div>

      {copy.contacts.length > 0 && (
        <m.p {...rise(at(0.48), ready)} className="mm-text-ink-55 mt-3.5 flex flex-wrap items-center gap-1 pl-0.5 text-[13px]">
          Talk to us
          {copy.contacts.map((c, index) => {
            const Icon = c.id === 'whatsapp' ? WhatsAppGlyph : Phone;
            return (
              <span key={c.id} className="flex items-center gap-1">
                {index > 0 && <span aria-hidden>·</span>}
                <a href={c.href} className="mm-focus mm-text-ink mm-hover-soft flex items-center gap-1.5 rounded-[7px] px-1.5 py-1 font-medium transition-colors">
                  <Icon className={cn('size-[14px]', c.id === 'whatsapp' && 'text-[#25d366]')} />
                  {c.label}
                </a>
              </span>
            );
          })}
        </m.p>
      )}

      <m.div {...rise(at(0.56), ready)} className="mt-6 flex items-center gap-4">
        <span className="flex">
          {copy.team.map((person, index) => (
            <img
              key={person.name}
              src={person.src}
              alt={person.name}
              width={112}
              height={112}
              loading="lazy"
              decoding="async"
              style={{ zIndex: copy.team.length - index }}
              className="mm-person relative -ml-2.5 size-9 rounded-full object-cover first:ml-0"
            />
          ))}
        </span>
        <span className="leading-tight">
          <span className="mm-text-ink block text-[14px] font-bold">{copy.teamNote}</span>
          <span className="mm-text-ink-60 text-[12.5px] whitespace-nowrap">Licensed UAE mortgage brokerage</span>
        </span>
        <span aria-hidden className="mm-bg-ink-10 hidden h-8 w-px sm:block" />
        <span className="hidden leading-tight whitespace-nowrap sm:block">
          <span className="mm-text-ink block text-[15px] font-bold">{copy.stat.value}</span>
          <span className="mm-text-ink-60 text-[12.5px]">{copy.stat.label}</span>
        </span>
      </m.div>

      {copy.disclaimer && (
        <m.p {...rise(at(0.62), ready)} className="mm-text-ink-55 mt-4 max-w-[30rem] text-[11.5px] leading-relaxed">
          {copy.disclaimer}
        </m.p>
      )}
    </div>
  );
};

const HeroSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotionPref();
  const small = useMediaQuery(SPLASH.skip);
  const start = reduceMotion || small ? 0 : INTRO_AT;

  useEffect(() => {
    const section = sectionRef.current;
    const copy = copyRef.current;
    if (!section || !copy) return;
    const measure = () => {
      const bottom = copy.getBoundingClientRect().bottom - section.getBoundingClientRect().top;
      section.style.setProperty('--mm-copy-bottom', `${Math.round(bottom)}px`);
    };
    const observer = new ResizeObserver(measure);
    observer.observe(copy);
    observer.observe(section);
    measure();
    document.fonts?.ready.then(measure);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} aria-labelledby="mm-title" className="mm-panel relative isolate overflow-hidden">
      <CityStage reduceMotion={reduceMotion} start={start} />
      <div className="mm-layout pointer-events-none relative">
        <div className="mm-inset w-full">
          <div ref={copyRef} className="mm-container">
            <HeroCopy reduceMotion={reduceMotion} start={start} />
          </div>
        </div>
      </div>
    </section>
  );
};

// ---------- splash ----------

const IntroSplash = () => {
  const { brand, tagline, products } = useMap();
  const [done, setDone] = useState(false);
  const layerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotionPref();
  const small = useMediaQuery(SPLASH.skip);
  const skip = reduceMotion || small;

  useEffect(() => {
    const layer = layerRef.current;
    const content = contentRef.current;
    if (!layer || !content || skip) return;
    let cancelled = false;
    let current: { stop: () => void } | null = null;
    const play = async () => {
      await new Promise((r) => setTimeout(r, SPLASH.hold * 1000));
      if (cancelled) return;
      const screen = layer.parentElement?.querySelector('.mm-screen')?.getBoundingClientRect();
      const width = window.innerWidth;
      const height = window.innerHeight;
      if (screen && screen.bottom < height + 20) {
        const inset = [screen.top, width - screen.right, height - screen.bottom, screen.left];
        const target = `inset(${inset.map((v) => `${Math.round(v)}px`).join(' ')} round ${Math.round(screen.width * 0.13)}px)`;
        animate(content, { transform: ['scale(1)', 'scale(0.42)'], opacity: 0 }, { duration: SPLASH.shrink * 0.7, ease: EASE_OUT });
        current = animate(layer, { clipPath: ['inset(0px 0px 0px 0px round 0px)', target] }, { duration: SPLASH.shrink, ease: [0.76, 0, 0.24, 1] });
        await current;
      }
      if (cancelled) return;
      current = animate(layer, { opacity: 0 }, { duration: SPLASH.fade, ease: 'easeOut' });
      await current;
      if (!cancelled) setDone(true);
    };
    play();
    return () => {
      cancelled = true;
      current?.stop();
    };
  }, [skip]);

  if (done || skip) return null;

  return (
    <div ref={layerRef} aria-hidden className="mm-splash fixed inset-0 z-[70] grid place-items-center">
      <div ref={contentRef} className="flex flex-col items-center">
        <m.span
          initial={{ opacity: 0, transform: 'scale(0.6) rotate(-12deg)' }}
          animate={{ opacity: 1, transform: 'scale(1) rotate(0deg)' }}
          transition={{ type: 'spring', stiffness: 240, damping: 16, delay: 0.1 }}
          className="mm-splash-mark grid size-24 place-items-center rounded-[28px]"
        >
          <img src={brand.logoSrc} alt="" width={68} height={68} className="size-[68px]" />
        </m.span>
        <m.span
          initial={{ opacity: 0, transform: 'translateY(14px)' }}
          animate={{ opacity: 1, transform: 'translateY(0px)' }}
          transition={{ duration: 0.6, delay: 0.3, ease: EASE_OUT }}
          className="mm-display mt-6 text-[44px] leading-none font-bold tracking-[-0.05em]"
        >
          {brand.name}
        </m.span>
        <m.span initial={{ opacity: 0 }} animate={{ opacity: 0.75 }} transition={{ duration: 0.6, delay: 0.5 }} className="mt-2 text-[15px] font-medium">
          {tagline}
        </m.span>
        <span className="mm-splash-road relative mt-12 h-0 w-48">
          <span className="mm-splash-token absolute top-0 left-0">
            <OfferToken kind={products[0]?.id ?? 'conv'} size={24} className="block max-w-none" />
          </span>
        </span>
      </div>
    </div>
  );
};

// ---------- styles ----------

const BLOCK_CSS = `
.mm-root{--mm-max:1280px;--mm-ease:cubic-bezier(0.22,1,0.36,1);--mm-nav:80px;--mm-phone:min(258px,calc(100vw - 96px))}
@media (max-width:767px){.mm-root{--mm-nav:68px}}
@media (min-width:768px){.mm-root{--mm-phone:clamp(236px,calc((100dvh - var(--mm-nav) - 140px) * 0.47),268px)}}
@media (min-width:1024px){.mm-root{--mm-phone:clamp(236px,calc((100dvh - var(--mm-nav) - 110px) * 0.47),300px)}}
@media (min-width:1800px){.mm-root{--mm-phone:clamp(236px,calc((100dvh - var(--mm-nav) - 110px) * 0.47),340px)}}
.mm-root ::selection{background:var(--mm-gold);color:var(--mm-ink)}
.mm-display{font-family:'Bricolage Grotesque Variable','Plus Jakarta Sans Variable','Inter Variable',ui-sans-serif,system-ui,sans-serif}
.mm-focus:focus-visible{outline:2px solid color-mix(in srgb,var(--mm-ink) 45%,transparent);outline-offset:2px}
.mm-inset{padding-inline:var(--bw-rail-pad,20px)}
.mm-container{width:100%;max-width:var(--mm-max);margin-inline:auto}

.mm-panel{background:var(--mm-panel);min-height:calc(var(--mm-copy-bottom,600px) + 40px + var(--mm-phone) * 2.07 + 36px);border-radius:0 0 28px 28px}
.mm-panel::after{position:absolute;inset:0;z-index:1;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0.3 0 0 0 0 0.28 0 0 0 0 0.22 0 0 0 0.08 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");content:'';pointer-events:none}
.mm-layout{padding-top:calc(var(--mm-nav) + 28px)}
@media (min-width:768px){.mm-panel{height:100dvh;min-height:720px}.mm-layout{display:flex;height:100%;align-items:center;padding-top:calc(var(--mm-nav) * 0.6)}}
@media (min-width:1024px){.mm-panel{min-height:680px;border-radius:0 0 40px 40px}}

.mm-title{font-size:min(clamp(2.6rem,1.2rem + 8vw,5rem),calc(100cqi / 6.9));line-height:0.94;letter-spacing:-0.045em;color:var(--mm-ink)}
.mm-title-line{white-space:nowrap}
@media (min-width:768px){.mm-title{font-size:min(3.6rem,calc(100cqi / 6.9))}}
@media (min-width:1024px){.mm-title{font-size:min(clamp(3.4rem,1.6rem + 4.2vw,6.4rem),12dvh,calc(100cqi / 6.9))}}
.mm-copy{container-type:inline-size;max-width:540px;text-shadow:0 0 18px var(--mm-panel)}
@media (min-width:768px){.mm-copy{max-width:calc(100% - var(--mm-phone) - 40px)}}
@media (min-width:1024px){.mm-copy{max-width:min(580px,100% - var(--mm-phone) - 64px)}}
@media (min-width:1536px){.mm-copy{max-width:min(640px,100% - var(--mm-phone) - 64px)}}

@property --mm-reveal{syntax:'<percentage>';inherits:false;initial-value:0%}
.mm-reveal{--mm-origin:50% 74%;-webkit-mask-image:radial-gradient(circle at var(--mm-origin),#000 calc(var(--mm-reveal) - 16%),transparent var(--mm-reveal));mask-image:radial-gradient(circle at var(--mm-origin),#000 calc(var(--mm-reveal) - 16%),transparent var(--mm-reveal))}
.mm-plan{-webkit-mask-image:linear-gradient(to bottom,transparent 20%,#000 46%);mask-image:linear-gradient(to bottom,transparent 20%,#000 46%)}
@media (min-width:768px){.mm-reveal{--mm-origin:76% 50%}.mm-plan{-webkit-mask-image:linear-gradient(100deg,rgba(0,0,0,.12) 18%,rgba(0,0,0,.35) 34%,#000 56%);mask-image:linear-gradient(100deg,rgba(0,0,0,.12) 18%,rgba(0,0,0,.35) 34%,#000 56%)}}
.mm-district{color:color-mix(in srgb,var(--mm-ink) 8%,transparent);font-size:clamp(22px,3vw,52px);letter-spacing:-0.04em;transition:color .4s var(--mm-ease)}
.mm-district-on{color:color-mix(in srgb,var(--mm-accent) 55%,transparent)}
.mm-district-hover{color:color-mix(in srgb,var(--mm-ink) 18%,transparent)}

.mm-flag{background:var(--mm-card);color:var(--mm-ink);box-shadow:0 0 0 1px var(--mm-line),0 14px 28px -16px rgba(7,14,26,.45)}
.mm-cursor-ring{border:1.5px solid color-mix(in srgb,var(--mm-ink) 45%,transparent);background:color-mix(in srgb,var(--mm-gold) 18%,transparent)}
.mm-cursor-tag{background:var(--mm-ink);color:#fff}
.mm-phone-glow{inset:8% -55%;background:radial-gradient(closest-side,color-mix(in srgb,var(--mm-accent) 22%,transparent),transparent);filter:blur(12px)}

.mm-phone-spot{top:calc(var(--mm-copy-bottom,600px) + 40px);left:calc(50% - var(--mm-phone) / 2);border-radius:calc(var(--mm-phone) * .165)}
@media (min-width:768px){.mm-phone-spot{top:calc(50% + var(--mm-nav) / 2 - var(--mm-phone) * 1.03);left:auto;right:40px}}
@media (min-width:1024px){.mm-phone-spot{right:calc((100% - min(100% - 152px,var(--mm-max))) / 2 - 10px)}}
.mm-phone{width:var(--mm-phone);padding:calc(var(--mm-phone) * .026);border-radius:calc(var(--mm-phone) * .165);background:linear-gradient(150deg,#efe3c4 0%,#a38f63 22%,#2c2a25 52%,#c4ae7c 100%);box-shadow:0 60px 90px -45px rgba(7,14,26,.5),0 22px 40px -26px rgba(7,14,26,.45)}
.mm-bezel{padding:calc(var(--mm-phone) * .022);border-radius:calc(var(--mm-phone) * .142);background:#0b0d10}
.mm-screen{container-type:inline-size;aspect-ratio:.46;border-radius:calc(var(--mm-phone) * .12);background:var(--mm-mapBlock);color:var(--mm-ink);isolation:isolate}
.mm-screen-top{background:linear-gradient(to bottom,var(--mm-card) 34%,color-mix(in srgb,var(--mm-card) 70%,transparent) 70%,transparent)}
.mm-token{filter:drop-shadow(0 2px 3px rgba(7,14,26,.3))}
.mm-pin-shadow{background:radial-gradient(closest-side,rgba(7,14,26,.35),transparent)}
.mm-search{background:var(--mm-card);box-shadow:0 0 0 1px var(--mm-line),0 10px 20px -14px rgba(7,14,26,.5)}
.mm-sheet{background:var(--mm-card);color:var(--mm-ink);box-shadow:0 -12px 24px -18px rgba(7,14,26,.45)}
.mm-hold{background:var(--mm-ink);touch-action:none}
.mm-avatar{border:1.5px solid var(--mm-gold);background:var(--mm-goldSoft);color:var(--mm-ink)}
.mm-tag{background:var(--mm-ink);color:#fff}
.mm-plate{border:1px solid color-mix(in srgb,var(--mm-ink) 18%,transparent);background:var(--mm-panel)}
.mm-chip{background:var(--mm-accentSoft);color:var(--mm-accent)}
.mm-soft{background:var(--mm-panel);color:var(--mm-ink)}
.mm-star-on{fill:var(--mm-gold);color:var(--mm-gold)}
.mm-star-off{color:color-mix(in srgb,var(--mm-ink) 25%,transparent)}

.mm-splash{background:radial-gradient(70% 45% at 50% 42%,rgba(23,147,115,.35),transparent 70%),var(--mm-ink);color:#fff}
@media (max-width:767px){.mm-splash{display:none}}
.mm-splash-mark{background:#fff;box-shadow:0 18px 30px -14px rgba(0,0,0,.5)}
.mm-splash-road{border-top:2px dashed color-mix(in srgb,var(--mm-gold) 70%,transparent)}
.mm-splash-token{animation:mm-drive 1.6s cubic-bezier(.65,0,.35,1) .2s both}
@keyframes mm-drive{from{left:0}to{left:100%}}

.mm-ticker{background:color-mix(in srgb,var(--mm-card) 82%,transparent);box-shadow:0 0 0 1px var(--mm-line),0 10px 24px -18px rgba(7,14,26,.45);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}
.mm-ticker-tag{background:var(--mm-ink);color:#fff}
.mm-person{border:2.5px solid var(--mm-panel);background:var(--mm-goldSoft)}
.mm-live-dot{position:relative;width:8px;height:8px;border-radius:999px;background:#34dfac}
.mm-live-dot::after{position:absolute;inset:0;border-radius:inherit;background:#34dfac;content:'';animation:mm-ping 1.8s var(--mm-ease) infinite}
@keyframes mm-ping{from{transform:scale(1);opacity:.8}to{transform:scale(2.8);opacity:0}}

.mm-cta{position:relative;isolation:isolate;display:inline-flex;height:56px;flex-shrink:0;align-items:center;gap:14px;overflow:hidden;border-radius:14px;padding:0 7px 0 22px;background:linear-gradient(180deg,#1a2230 0%,var(--mm-ink) 100%);color:#fff;font-size:15.5px;font-weight:600;white-space:nowrap;text-shadow:none;box-shadow:inset 0 1px 0 rgba(255,255,255,.14),0 1px 2px rgba(7,14,26,.3),0 14px 28px -14px rgba(7,14,26,.55);transition:color .45s var(--mm-ease),box-shadow .3s var(--mm-ease),transform .15s var(--mm-ease)}
.mm-cta:hover{color:var(--mm-ink);box-shadow:inset 0 1px 0 rgba(255,255,255,.3),0 1px 2px rgba(7,14,26,.2),0 18px 32px -14px color-mix(in srgb,var(--mm-gold) 80%,transparent)}
.mm-cta:active{transform:scale(.97)}
.mm-cta-fill{position:absolute;inset:0;z-index:-1;background:var(--mm-gold);clip-path:inset(7px 7px 7px calc(100% - 49px) round 10px);transition:clip-path .55s var(--mm-ease)}
.mm-cta:hover .mm-cta-fill{clip-path:inset(0 0 0 0 round 14px)}
.mm-cta-tile{display:grid;width:42px;height:42px;flex-shrink:0;place-items:center;color:var(--mm-ink)}
.mm-cta-arrow{width:18px;height:18px;transition:transform .45s var(--mm-ease)}
.mm-cta:hover .mm-cta-arrow{transform:translate(2px,-2px) rotate(45deg)}
.mm-cta-label{grid-area:1/1;transition:transform .45s var(--mm-ease)}
.mm-cta-label-hover{transform:translateY(110%)}
.mm-cta:hover .mm-cta-label-rest{transform:translateY(-110%)}
.mm-cta:hover .mm-cta-label-hover{transform:translateY(0)}
@media (max-width:639px){.mm-copy .mm-cta{justify-content:space-between}.mm-copy .mm-ghost{justify-content:center}}
.mm-ghost{display:inline-flex;height:56px;align-items:center;gap:9px;border-radius:14px;padding:0 20px 0 18px;background:color-mix(in srgb,var(--mm-card) 70%,transparent);color:var(--mm-ink);font-size:15px;font-weight:600;white-space:nowrap;box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--mm-ink) 14%,transparent);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);transition:box-shadow .25s var(--mm-ease),background-color .25s var(--mm-ease),transform .15s var(--mm-ease)}
.mm-ghost:hover{background:var(--mm-card);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--mm-ink) 32%,transparent),0 12px 24px -16px rgba(7,14,26,.45)}
.mm-ghost:active{transform:scale(.97)}

.mm-bg-accent{background-color:var(--mm-accent)}
.mm-bg-accent-10{background-color:color-mix(in srgb,var(--mm-accent) 10%,transparent)}
.mm-bg-gold{background-color:var(--mm-gold)}
.mm-bg-ink{background-color:var(--mm-ink)}
.mm-bg-ink-10{background-color:color-mix(in srgb,var(--mm-ink) 10%,transparent)}
.mm-bg-ink-15{background-color:color-mix(in srgb,var(--mm-ink) 15%,transparent)}
.mm-border-ink{border-color:var(--mm-ink)}
.mm-border-line{border-color:var(--mm-line)}
.mm-hover-border:hover{border-color:color-mix(in srgb,var(--mm-ink) 30%,transparent)}
.mm-hover-soft:hover{background-color:color-mix(in srgb,var(--mm-ink) 5%,transparent)}
.mm-text-accent{color:var(--mm-accent)}
.mm-text-grey{color:var(--mm-grey)}
.mm-text-ink{color:var(--mm-ink)}
.mm-text-ink-55{color:color-mix(in srgb,var(--mm-ink) 55%,transparent)}
.mm-text-ink-60{color:color-mix(in srgb,var(--mm-ink) 60%,transparent)}
.mm-text-ink-65{color:color-mix(in srgb,var(--mm-ink) 65%,transparent)}
.mm-text-ink-70{color:color-mix(in srgb,var(--mm-ink) 70%,transparent)}

@media (prefers-reduced-motion:reduce){.mm-cta-fill,.mm-cta-label,.mm-cta-arrow{transition:none}.mm-live-dot::after,.mm-splash-token{animation:none}}
`;

// ---------- root ----------

const MortgageMap = ({ className, theme, brand, copy, live, advisor, products, example, tagline = '', reducedMotion }: MortgageMapProps) => {
  const content = useMemo<Content>(
    () => ({
      brand: { ...DEFAULTS.brand, ...brand },
      copy: { ...DEFAULTS.copy, ...copy },
      live: { ...DEFAULTS.live, ...live },
      advisor: { ...DEFAULTS.advisor, ...advisor },
      products: products?.length ? products : DEFAULTS.products,
      example: { ...DEFAULTS.example, ...example },
      tagline,
      reducedMotion,
    }),
    [brand, copy, live, advisor, products, example, tagline, reducedMotion],
  );

  const themeCss = `.mm-root{${Object.entries({ ...THEME, ...theme })
    .map(([role, value]) => `--mm-${role}:${value};`)
    .join('')}color-scheme:light}`;

  return (
    <MapContext.Provider value={content}>
      <style>{BLOCK_CSS}</style>
      <style>{themeCss}</style>
      <MotionProvider>
        <div data-slot="mortgage-map" className={cn('mm-root mm-text-ink w-full antialiased', className)}>
          <IntroSplash />
          <HeroSection />
        </div>
      </MotionProvider>
    </MapContext.Provider>
  );
};

export { MortgageMap };
export default MortgageMap;
