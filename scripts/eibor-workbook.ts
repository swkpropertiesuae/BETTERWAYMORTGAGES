// Reads the official EIBOR workbook that CBUAE publishes for download on its rates page (one .xlsx a year, one sheet a
// month, updated at the start of each month). An .xlsx file is a zip of XML files, so Node's own zlib is enough.
import { inflateRawSync } from 'node:zlib';
import { EIBOR_SOURCE, type Fixing } from '../src/lib/eibor.ts';

const MAX_BYTES = 5_000_000;

/** The newest yearly workbook linked from the rates page, or an error if the page links none. */
export function workbookUrl(page: string): string {
  const links = [...page.matchAll(/\/media\/[a-z0-9]+\/eibor_(\d{4})\.xlsx/gi)].sort((a, b) => Number(b[1]) - Number(a[1]));
  if (!links.length) throw new Error('no yearly workbook is linked from the rates page');
  return new URL(links[0][0], EIBOR_SOURCE).href;
}

/** The text files inside a zip, by name. Reads the central directory, which always carries the sizes. */
function unzip(zip: Buffer): Map<string, string> {
  const end = zip.lastIndexOf(Buffer.from('PK\x05\x06', 'latin1'));
  if (end < 0) throw new Error('the workbook is not an .xlsx file');
  const files = new Map<string, string>();
  let at = zip.readUInt32LE(end + 16);
  for (let n = zip.readUInt16LE(end + 10); n > 0; n--) {
    const [method, size, nameLen, extraLen, commentLen, local] = [zip.readUInt16LE(at + 10), zip.readUInt32LE(at + 20), zip.readUInt16LE(at + 28), zip.readUInt16LE(at + 30), zip.readUInt16LE(at + 32), zip.readUInt32LE(at + 42)];
    const name = zip.toString('utf8', at + 46, at + 46 + nameLen);
    if (/\.xml$/.test(name)) {
      const start = local + 30 + zip.readUInt16LE(local + 26) + zip.readUInt16LE(local + 28);
      const data = zip.subarray(start, start + size);
      files.set(name, (method === 8 ? inflateRawSync(data, { maxOutputLength: MAX_BYTES }) : data).toString('utf8'));
    }
    at += 46 + nameLen + extraLen + commentLen;
  }
  return files;
}

const COLUMNS: Record<string, keyof Fixing> = { date: 'date', valuedate: 'valueDate', overnight: 'overnight', '1month': 'oneMonth', '3months': 'threeMonth', '6months': 'sixMonth', '1year': 'oneYear' };
const text = (xml: string) => xml.replace(/<[^>]+>/g, '');
/** Excel counts days from 30 December 1899. */
const serialToIso = (serial: number) => new Date(Date.UTC(1899, 11, 30) + Math.floor(serial) * 86400000).toISOString().slice(0, 10);

/** Every fixing in the workbook, oldest first. Columns are found by their headings, and anything unexpected is refused. */
export function parseWorkbook(file: Buffer): Fixing[] {
  if (file.length > MAX_BYTES) throw new Error('the workbook is too large');
  const files = unzip(file);
  const strings = [...(files.get('xl/sharedStrings.xml') ?? '').matchAll(/<si>([\s\S]*?)<\/si>/g)].map((m) => text(m[1]));
  const rows: Fixing[] = [];
  for (const [name, xml] of files) {
    if (!/^xl\/worksheets\/sheet\d+\.xml$/.test(name)) continue;
    let columns: Record<string, keyof Fixing> | undefined;
    for (const [row] of xml.matchAll(/<row [\s\S]*?<\/row>/g)) {
      const cells = [...row.matchAll(/<c r="([A-Z]+)\d+"([^>]*)>(?:<f[^>]*>[^<]*<\/f>)?<v>([^<]*)<\/v>/g)].map((m) => ({ col: m[1], value: / t="s"/.test(m[2]) ? strings[Number(m[3])] ?? '' : m[3] }));
      if (!cells.length) continue;
      if (!columns) {
        const found = cells.map((c) => [c.col, COLUMNS[c.value.toLowerCase().replace(/\s+/g, '')]] as const).filter(([, field]) => field);
        if (new Set(found.map(([, field]) => field)).size !== 7) throw new Error('the workbook’s columns changed');
        columns = Object.fromEntries(found);
        continue;
      }
      const fixing = {} as Record<keyof Fixing, string | number>;
      for (const { col, value } of cells) {
        const field = columns[col];
        if (!field) continue;
        const n = Number(value);
        const isDate = field === 'date' || field === 'valueDate';
        if (!Number.isFinite(n) || (isDate ? n < 40000 || n > 80000 : n < 0 || n > 30)) throw new Error(`the workbook has an invalid value (${field}: ${value.slice(0, 20)})`);
        fixing[field] = isDate ? serialToIso(n) : Number(n.toFixed(6));
      }
      if (Object.keys(fixing).length !== 7) throw new Error('the workbook has an incomplete row');
      rows.push({ overnight: fixing.overnight, oneMonth: fixing.oneMonth, threeMonth: fixing.threeMonth, sixMonth: fixing.sixMonth, oneYear: fixing.oneYear, date: fixing.date, valueDate: fixing.valueDate } as Fixing);
    }
  }
  if (!rows.length) throw new Error('the workbook has no fixings');
  rows.sort((a, b) => a.date.localeCompare(b.date));
  if (new Set(rows.map((r) => r.date)).size !== rows.length) throw new Error('the workbook repeats a date');
  if (Date.parse(rows[rows.length - 1].date) > Date.now() + 86400000) throw new Error('the workbook has a future date');
  return rows;
}
