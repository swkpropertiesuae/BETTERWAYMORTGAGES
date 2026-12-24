import { test } from 'node:test';
import assert from 'node:assert/strict';
import { deflateRawSync } from 'node:zlib';
import { parseWorkbook, workbookUrl } from '../../scripts/eibor-workbook.ts';

/** A small zip, compressed the way Excel does it. */
function zip(files: Record<string, string>): Buffer {
  const body: Buffer[] = [];
  const index: Buffer[] = [];
  let at = 0;
  for (const [name, content] of Object.entries(files)) {
    const data = deflateRawSync(Buffer.from(content));
    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(name.length, 26);
    const entry = Buffer.alloc(46);
    entry.writeUInt32LE(0x02014b50, 0);
    entry.writeUInt16LE(8, 10);
    entry.writeUInt32LE(data.length, 20);
    entry.writeUInt16LE(name.length, 28);
    entry.writeUInt32LE(at, 42);
    body.push(local, Buffer.from(name), data);
    index.push(entry, Buffer.from(name));
    at += 30 + name.length + data.length;
  }
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(Object.keys(files).length, 10);
  end.writeUInt32LE(at, 16);
  return Buffer.concat([...body, ...index, end]);
}

const HEADINGS = ['Date', 'Overnight', '1 Week', '1 Month ', '3 Months', '6 Months ', '1 Year', 'ValueDate'];
const row = (n: number, values: (string | number)[], attrs = '') => `<row r="${n}">${values.map((v, i) => `<c r="${'ABCDEFGH'[i]}${n}"${attrs}><v>${v}</v></c>`).join('')}</row>`;
const workbook = (rows: (string | number)[][], headings = HEADINGS) =>
  zip({
    'xl/sharedStrings.xml': `<sst>${headings.map((h) => `<si><t xml:space="preserve">${h}</t></si>`).join('')}</sst>`,
    'xl/worksheets/sheet1.xml': `<worksheet><sheetData>${row(1, headings.map((_, i) => i), ' s="1" t="s"')}${rows.map((r, i) => row(i + 2, r, ' s="3"')).join('')}</sheetData></worksheet>`,
  });
const NOV_27 = [46353, 3.7, 3.9, 4.27, 4.41, 4.69, 4.79, 46357];
const NOV_30 = [46356, 3.7250000000000001, 3.97886, 4.2735200000000004, 4.4123799999999997, 4.6914999999999996, 4.79247, 46360];

test('the CBUAE workbook gives dated fixings, oldest first, from the right columns', () => {
  const rows = parseWorkbook(workbook([NOV_30, NOV_27]));
  assert.deepEqual(rows.map((r) => r.date), ['2026-11-27', '2026-11-30']);
  assert.deepEqual(rows[1], { overnight: 3.725, oneMonth: 4.27352, threeMonth: 4.41238, sixMonth: 4.6915, oneYear: 4.79247, date: '2026-11-30', valueDate: '2026-12-04' });
});

test('a workbook that changed or is damaged is refused, never guessed at', () => {
  assert.throws(() => parseWorkbook(workbook([NOV_30], HEADINGS.map((h) => h.replace('3 Months', 'Quarter')))), /columns changed/);
  assert.throws(() => parseWorkbook(workbook([NOV_30.with(4, 44)])), /invalid value \(threeMonth/);
  assert.throws(() => parseWorkbook(workbook([NOV_30.slice(0, 5)])), /incomplete row/);
  assert.throws(() => parseWorkbook(workbook([NOV_30, NOV_30])), /repeats a date/);
  assert.throws(() => parseWorkbook(workbook([NOV_30.with(0, 60000)])), /future date/);
  assert.throws(() => parseWorkbook(workbook([])), /no fixings/);
  assert.throws(() => parseWorkbook(Buffer.from('<title>Just a moment...</title>')), /not an \.xlsx/);
});

test('the newest yearly workbook is picked from the rates page, not the bank-by-bank files', () => {
  const page = '<a href="/media/al5io23t/eibor_2025.xlsx">2025</a><a href="/media/5mcjo1xz/eibor_2026.xlsx">2026</a><a href="/media/mrlg5qnc/eibor-bankwiseq32026.xlsx">Q3</a>';
  assert.equal(workbookUrl(page), 'https://centralbank.ae/media/5mcjo1xz/eibor_2026.xlsx');
  assert.throws(() => workbookUrl('<h1>Maintenance</h1>'), /no yearly workbook/);
});
