const SHEET_REGULASI = 'Regulasi';
const SHEET_AUDIT = 'AuditLog';

function doGet() {
  return HtmlService.createHtmlOutputFromFile('Admin')
    .setTitle('Panel Admin Mading Regulasi')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function getAllRegulasi() {
  const sheetId = PropertiesService.getScriptProperties().getProperty('SHEET_ID');
  const sheet = SpreadsheetApp.openById(sheetId).getSheetByName(SHEET_REGULASI);
  const rows = sheet.getDataRange().getValues();
  if (rows.length < 2) return [];
  const headers = rows[0].map(h => String(h).trim());
  return rows.slice(1).filter(r => r[0]).map(r => {
    const obj = {};
    headers.forEach((h, i) => {
      const val = r[i];
      obj[h] = val instanceof Date ? Utilities.formatDate(val, 'Asia/Jakarta', 'yyyy-MM-dd') : String(val || '');
    });
    return obj;
  });
}

function upsertRegulasi(payload) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sheetId = PropertiesService.getScriptProperties().getProperty('SHEET_ID');
    const ss = SpreadsheetApp.openById(sheetId);
    const sheet = ss.getSheetByName(SHEET_REGULASI);
    const data = sheet.getDataRange().getValues();
    const headers = data[0].map(h => String(h).trim());
    const idxId = headers.indexOf('id');

    const isNew = !payload.id;
    payload.id = payload.id || ('REG-' + Utilities.getUuid().slice(0, 6).toUpperCase());
    payload.tanggal_update = Utilities.formatDate(new Date(), 'Asia/Jakarta', 'yyyy-MM-dd');
    payload.status_publikasi = payload.status_publikasi || 'DRAFT';
    payload.editor_label = payload.editor_label || Session.getActiveUser().getEmail() || 'Admin Dinas';

    const rowValues = headers.map(h => payload[h] ?? '');
    let foundRow = -1;
    for (let i = 1; i < data.length; i++) {
      if (String(data[i][idxId]).trim() === String(payload.id).trim()) {
        foundRow = i + 1;
        break;
      }
    }
    if (foundRow > 0) {
      sheet.getRange(foundRow, 1, 1, headers.length).setValues([rowValues]);
    } else {
      sheet.appendRow(rowValues);
    }

    const audit = ss.getSheetByName(SHEET_AUDIT);
    if (audit) {
      audit.appendRow([
        new Date().toISOString(),
        isNew ? 'CREATE' : 'UPDATE',
        payload.id,
        payload.judul_peraturan || '',
        payload.editor_label,
        'Simpan via Panel Admin'
      ]);
    }
    return { ok: true, id: payload.id };
  } finally {
    lock.releaseLock();
  }
}
