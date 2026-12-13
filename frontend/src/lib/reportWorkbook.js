const MONEY = '#,##0.00';
const COUNT = '#,##0';
const PERCENT = '0.00%';

function text(value) {
  if (typeof value !== 'string' || !value.trim()) throw new TypeError('Missing report label');
  return { value, type: String };
}

function number(value, format) {
  if (!Number.isFinite(value)) throw new TypeError('Missing or invalid report number');
  return { value, type: Number, format };
}

function count(value) {
  if (!Number.isSafeInteger(value) || value < 0) throw new TypeError('Invalid report count');
  return number(value, COUNT);
}

function percentage(value) {
  if (!Number.isFinite(value) || value < 0 || value > 100) throw new TypeError('Invalid category percentage');
  return number(value / 100, PERCENT);
}

function sheet(name, widths, headings, rows) {
  return {
    sheet: name,
    rightToLeft: true,
    stickyRowsCount: 1,
    columns: widths.map(width => ({ width })),
    data: [headings.map(value => ({ value, fontWeight: 'bold' })), ...rows],
  };
}

export function buildReportSheets(data) {
  if (!data?.statistics || !Array.isArray(data.trends) || !Array.isArray(data.categoryDistribution)) {
    throw new TypeError('Report data is unavailable');
  }
  const { statistics, trends, categoryDistribution } = data;
  return [
    sheet('مؤشرات اللوحة', [33, 19, 13], ['المؤشر', 'القيمة', 'الوحدة'], [
      [text('إجمالي أموال الأسر المحصلة'), number(statistics.totalDonationsAmount, MONEY), text('ج.م')],
      [text('صندوق دعم تشغيل المنصة'), number(statistics.totalPlatformDonations, MONEY), text('ج.م')],
      [text('إجمالي المتبرعين المساهمين'), count(statistics.donorsCount), text('متبرع')],
      [text('الخدمات والاحتياجات المكتملة'), count(statistics.completedNeedsCount), text('حالة')],
    ]),
    sheet('الاتجاهات الشهرية', [28, 23, 23, 22], ['الشهر', 'تبرعات الأسر (ج.م)', 'دعم المنصة (ج.م)', 'عدد المتبرعين'],
      trends.map(row => [
        text(row?.monthAr), number(row.families, MONEY), number(row.platform, MONEY), count(row.donors),
      ])),
    sheet('توزيع الفئات', [31, 17], ['الفئة', 'نسبة التبرعات'],
      categoryDistribution.map(row => [text(row?.nameAr), percentage(row.value)])),
  ];
}

export async function downloadReportWorkbook(data) {
  const sheets = buildReportSheets(data);
  const { default: writeExcelFile } = await import('write-excel-file/browser');
  await writeExcelFile(sheets, { worker: false }).toFile('ataa-dashboard-report.xlsx');
}
