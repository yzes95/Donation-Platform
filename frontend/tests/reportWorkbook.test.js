import assert from 'node:assert/strict';
import test from 'node:test';
import { buildReportSheets, downloadReportWorkbook } from '../src/lib/reportWorkbook.js';

const report = {
  statistics: { totalDonationsAmount: 199.25, totalPlatformDonations: 12.5, donorsCount: 4, completedNeedsCount: 0 },
  trends: [
    { monthAr: 'أبريل (رمضان)', families: 40.5, platform: 5, donors: 2 },
    { monthAr: 'مايو', families: 11.75, platform: 0, donors: 0 },
  ],
  categoryDistribution: [{ nameAr: 'علاج وصحة', value: 38.5 }, { nameAr: '=عنوان', value: 0 }],
};

const values = sheet => sheet.data.slice(1).map(row => row.map(cell => cell.value));

test('keeps the supplied report sections, labels and number types', () => {
  const [summary, trends, categories] = buildReportSheets(report);
  assert.deepEqual([summary.sheet, trends.sheet, categories.sheet], [
    'مؤشرات اللوحة', 'الاتجاهات الشهرية', 'توزيع الفئات',
  ]);
  assert.ok([summary, trends, categories].every(sheet => sheet.rightToLeft));
  assert.deepEqual(values(summary).map(row => row[1]), [199.25, 12.5, 4, 0]);
  assert.deepEqual(values(trends), [['أبريل (رمضان)', 40.5, 5, 2], ['مايو', 11.75, 0, 0]]);
  assert.deepEqual(values(categories), [['علاج وصحة', 0.385], ['=عنوان', 0]]);
  assert.equal(categories.data[1][1].format, '0.00%');
  assert.equal(categories.data[2][0].type, String);
  assert.equal(trends.data[1][1].type, Number);
  assert.equal(trends.data[2][3].type, Number);
});

test('rejects unavailable or malformed values instead of filling them with zeros', () => {
  for (const bad of [
    null,
    { ...report, trends: null },
    { ...report, trends: [{ ...report.trends[0], monthAr: ' ' }] },
    { ...report, statistics: { ...report.statistics, totalDonationsAmount: null } },
    { ...report, statistics: { ...report.statistics, donorsCount: 0.5 } },
    { ...report, categoryDistribution: [{ nameAr: 'فئة', value: 101 }] },
  ]) assert.throws(() => buildReportSheets(bad), TypeError);
  const blank = buildReportSheets({ ...report, trends: [], categoryDistribution: [] });
  assert.deepEqual(blank.slice(1).map(sheet => sheet.data.length), [1, 1]);
});

test('uses the real XLSX writer and initiates one download', async t => {
  const downloads = [];
  const objectUrls = new Map();
  let removeAnchor;
  const removed = new Promise(resolve => { removeAnchor = resolve; });
  t.mock.method(URL, 'createObjectURL', blob => {
    objectUrls.set('blob:report-fixture', blob);
    return 'blob:report-fixture';
  });
  t.mock.method(URL, 'revokeObjectURL', url => objectUrls.delete(url));
  const originalDocument = globalThis.document;
  t.after(() => { globalThis.document = originalDocument; });
  globalThis.document = {
    createElement(tag) {
      assert.equal(tag, 'a');
      return { style: {}, click() {
        downloads.push({ name: this.download, blob: objectUrls.get(this.href) });
      } };
    },
    body: { appendChild() {}, removeChild() { removeAnchor(); } },
  };

  await assert.rejects(downloadReportWorkbook(null), TypeError);
  assert.deepEqual(downloads, []);
  await downloadReportWorkbook(report);
  assert.equal(downloads.length, 1);
  assert.equal(downloads[0].name, 'ataa-dashboard-report.xlsx');
  assert.match(downloads[0].blob.type, /spreadsheetml\.sheet/);
  const bytes = Buffer.from(await downloads[0].blob.arrayBuffer());
  assert.deepEqual([...bytes.subarray(0, 4)], [0x50, 0x4b, 0x03, 0x04]);
  await removed;
  assert.equal(objectUrls.size, 0);
});
