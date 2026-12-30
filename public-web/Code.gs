const SHEET_REGULASI = 'Regulasi';

function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Mading Digital Regulasi Pendidikan')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function getPublicRegulasi() {
  const sheetId = PropertiesService.getScriptProperties().getProperty('SHEET_ID');
  if (!sheetId) return [];

  const ss = SpreadsheetApp.openById(sheetId);
  const sheet = ss.getSheetByName(SHEET_REGULASI);
  if (!sheet) return [];

  const rows = sheet.getDataRange().getValues();
  if (rows.length < 2) return [];

  const headers = rows[0].map(h => String(h).trim());
  return rows.slice(1)
    .filter(r => r[0] && String(r[headers.indexOf('status_publikasi')] || '').toUpperCase() === 'TERBIT')
    .map(r => {
      const obj = {};
      headers.forEach((h, i) => {
        const val = r[i];
        obj[h] = val instanceof Date ? Utilities.formatDate(val, 'Asia/Jakarta', 'yyyy-MM-dd') : String(val || '');
      });
      return obj;
    });
}
