/** Strict parser for the CBUAE public EIBOR chart payload; never accepts a client-supplied source URL. */
export const EIBOR_SOURCE = 'https://centralbank.ae/en/forex-eibor/eibor-rates/';
export const EIBOR_ENDPOINT = 'https://centralbank.ae/umbraco/surface/eibor/GetEiborData';
export type Fixing = { date: string; valueDate: string; overnight: number; oneMonth: number; threeMonth: number; sixMonth: number; oneYear: number };
/** The newest 65 publication days (about three months) are kept. */
export const HISTORY_DAYS = 65;
const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
export function isoDate(value: unknown): string {
  if (typeof value !== 'string') throw new Error('Missing fixing date');
  const m = /^(\d{2}) ([A-Z][a-z]{2}) (\d{4})$/.exec(value);
  if (!m || !months.includes(m[2])) throw new Error('Invalid fixing date');
  const iso = `${m[3]}-${String(months.indexOf(m[2]) + 1).padStart(2,'0')}-${m[1]}`;
  if (new Date(iso).toISOString().slice(0,10) !== iso) throw new Error('Invalid calendar date');
  return iso;
}
export function parseEibor(html: string): Fixing[] {
  if (html.length > 3_000_000) throw new Error('Upstream payload too large');
  const match = /<script[^>]+id="eibor-chart-data"[^>]*>([\s\S]*?)<\/script>/i.exec(html);
  if (!match) throw new Error('CBUAE data format changed');
  const d = JSON.parse(match[1]) as Record<string, unknown>;
  const fields = ['historicalDates','historicalValueDates','historicalOnRates','historicalOneMonth','historicalThreeMonth','historicalSixMonth','historicalOneYear'];
  const count = Array.isArray(d.historicalDates) ? d.historicalDates.length : 0;
  if (!count || fields.some(k => !Array.isArray(d[k]) || (d[k] as unknown[]).length !== count)) throw new Error('Incomplete EIBOR series');
  const rate = (k: string, i: number) => { const n = (d[k] as unknown[])[i]; if (typeof n !== 'number' || !Number.isFinite(n) || n < 0 || n > 30) throw new Error('Invalid rate'); return n; };
  const rows = (d.historicalDates as string[]).slice(-HISTORY_DAYS).map((v,j) => { const i=Math.max(0,count-HISTORY_DAYS)+j; return ({ date:isoDate(v), valueDate:isoDate((d.historicalValueDates as string[])[i]), overnight:rate('historicalOnRates',i), oneMonth:rate('historicalOneMonth',i), threeMonth:rate('historicalThreeMonth',i), sixMonth:rate('historicalSixMonth',i), oneYear:rate('historicalOneYear',i) }); });
  rows.sort((a,b) => a.date.localeCompare(b.date));
  if (new Set(rows.map(r=>r.date)).size !== rows.length) throw new Error('Duplicate fixing dates');
  return rows.slice(-HISTORY_DAYS);
}

const HEADERS = { 'Accept-Language': 'en', 'User-Agent': 'Mozilla/5.0 (compatible; EiborReader/1.0)' };

/** CBUAE sits behind Cloudflare, which answers many automated requests with a "Just a moment..." bot check instead of the data. */
function isBotCheck(res: Response, body: string): boolean {
  return res.headers.get('cf-mitigated') === 'challenge' || /_cf_chl_opt|<title>Just a moment/i.test(body);
}

function notInFuture(history: Fixing[]): Fixing[] {
  if (Date.parse(history[history.length - 1].date) > Date.now() + 86400000) throw new Error('Future fixing date');
  return history;
}

/**
 * Reads the published fixings from the CBUAE data address, or throws saying why it could not. The public rates page is
 * not a second source: since late 2026 it loads its figures from this same address and carries none itself.
 */
export async function fetchEiborHistory(init: RequestInit & { next?: { revalidate: number } } = {}, timeoutMs = 12000): Promise<Fixing[]> {
  try {
    const res = await fetch(EIBOR_ENDPOINT, { ...init, headers: { ...HEADERS, Accept: 'text/html,application/xhtml+xml' }, signal: AbortSignal.timeout(timeoutMs) });
    const body = await res.text();
    if (isBotCheck(res, body)) throw new Error('blocked by a bot check');
    if (!res.ok) throw new Error(`responded ${res.status}`);
    try { return notInFuture(parseEibor(body)); } catch (e) {
      // Name the page that came back so a failed run shows what CBUAE sent instead of the rates.
      const title = /<title[^>]*>([\s\S]*?)<\/title>/i.exec(body)?.[1].replace(/\s+/g, ' ').trim().slice(0, 80);
      throw new Error(`${e instanceof Error ? e.message : String(e)}${title ? ` (page title "${title}")` : ''}`);
    }
  } catch (e) {
    throw new Error(`CBUAE unavailable (${new URL(EIBOR_ENDPOINT).pathname}: ${e instanceof Error ? e.message : String(e)})`);
  }
}

/**
 * Checks the answer of our own /api/market/eibor and returns its fixings. Only an answer the site itself just read from
 * CBUAE counts: 'cached' is the saved snapshot coming back, so taking it would make old rates look new.
 */
export function parseSiteFeed(payload: unknown): Fixing[] {
  const d = (payload ?? {}) as { status?: unknown; source?: unknown; history?: unknown };
  if (d.status === 'cached') throw new Error('the site could not reach CBUAE either and is showing the saved fixing');
  if ((d.status !== 'current' && d.status !== 'stale') || d.source !== EIBOR_SOURCE || !Array.isArray(d.history) || !d.history.length) throw new Error('unexpected answer');
  const day = (v: unknown) => {
    if (typeof v !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(v) || Number.isNaN(Date.parse(v)) || new Date(v).toISOString().slice(0, 10) !== v) throw new Error('Invalid fixing date');
    return v;
  };
  const rate = (v: unknown) => {
    if (typeof v !== 'number' || !Number.isFinite(v) || v < 0 || v > 30) throw new Error('Invalid rate');
    return v;
  };
  const rows = (d.history as Record<string, unknown>[]).map((r) => ({ date: day(r?.date), valueDate: day(r?.valueDate), overnight: rate(r?.overnight), oneMonth: rate(r?.oneMonth), threeMonth: rate(r?.threeMonth), sixMonth: rate(r?.sixMonth), oneYear: rate(r?.oneYear) }));
  rows.sort((a, b) => a.date.localeCompare(b.date));
  if (new Set(rows.map((r) => r.date)).size !== rows.length) throw new Error('Duplicate fixing dates');
  return notInFuture(rows.slice(-HISTORY_DAYS));
}

/** Asks the live site for the fixings it read from CBUAE. For the refresh job, whose own requests CBUAE turns away. */
export async function fetchSiteHistory(siteUrl: string, timeoutMs = 30000): Promise<Fixing[]> {
  const url = `${siteUrl}/api/market/eibor`;
  try {
    const res = await fetch(url, { headers: { ...HEADERS, Accept: 'application/json' }, signal: AbortSignal.timeout(timeoutMs) });
    const body = await res.text();
    if (isBotCheck(res, body)) throw new Error('blocked by a bot check');
    if (!res.ok) throw new Error(`responded ${res.status}`);
    let json: unknown;
    try { json = JSON.parse(body); } catch { throw new Error('unexpected answer'); }
    return parseSiteFeed(json);
  } catch (e) {
    throw new Error(`Own site unavailable (${url}: ${e instanceof Error ? e.message : String(e)})`);
  }
}

const isoDay = (ms: number) => new Date(ms).toISOString().slice(0, 10);
const weekday = (iso: string) => new Date(iso + 'T00:00:00Z').getUTCDay();

/** Two UAE business days (Monday to Friday) after the fixing date, as CBUAE publishes; public holidays are not known here. */
export function defaultValueDate(date: string): string {
  let ms = Date.parse(date + 'T00:00:00Z');
  for (let added = 0; added < 2;) { ms += 86400000; const d = new Date(ms).getUTCDay(); if (d !== 0 && d !== 6) added++; }
  return isoDay(ms);
}

export type FixingInput = { date?: string; valueDate?: string; overnight?: string; oneMonth?: string; threeMonth?: string; sixMonth?: string; oneYear?: string };

/** Checks one fixing typed in from the CBUAE page ("4.20677" or "4.20677%") and returns it, or throws naming the first bad field. */
export function fixingFromInput(input: FixingInput, now = Date.now()): Fixing {
  const day = (label: string, v: string | undefined) => {
    const s = (v ?? '').trim();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(s) || Number.isNaN(Date.parse(s)) || isoDay(Date.parse(s)) !== s) throw new Error(`${label} must be a date like 2026-12-18`);
    return s;
  };
  const date = day('Fixing date', input.date);
  if (weekday(date) === 0 || weekday(date) === 6) throw new Error(`Fixing date ${date} is a weekend; CBUAE publishes Monday to Friday`);
  if (Date.parse(date) > now + 86400000) throw new Error(`Fixing date ${date} is in the future`);
  const valueDate = input.valueDate?.trim() ? day('Value date', input.valueDate) : defaultValueDate(date);
  if (valueDate < date) throw new Error('Value date cannot be before the fixing date');
  const rate = (label: string, v: string | undefined) => {
    const s = (v ?? '').trim().replace(/%$/, '').trim();
    const n = Number(s);
    if (!s || !Number.isFinite(n) || n <= 0 || n > 30) throw new Error(`${label} must be a rate in percent, such as 4.20677`);
    return n;
  };
  return { date, valueDate, overnight: rate('Overnight', input.overnight), oneMonth: rate('1 month', input.oneMonth), threeMonth: rate('3 months', input.threeMonth), sixMonth: rate('6 months', input.sixMonth), oneYear: rate('1 year', input.oneYear) };
}

/** Adds a fixing, or corrects the one already saved for that date, keeping the newest HISTORY_DAYS in date order. */
export function mergeFixing(history: Fixing[], fixing: Fixing): Fixing[] {
  return [...history.filter(r => r.date !== fixing.date), fixing].sort((a, b) => a.date.localeCompare(b.date)).slice(-HISTORY_DAYS);
}
