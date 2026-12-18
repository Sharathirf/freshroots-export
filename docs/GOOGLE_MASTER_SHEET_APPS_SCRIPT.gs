/**
 * FreshRoots Export — Google Master Sheet Real-Time Sync Webhook (Apps Script)
 *
 * Setup (2 minutes):
 * 1. Open your Master Google Sheet -> Extensions -> Apps Script
 * 2. Paste this entire file into Code.gs and Save
 * 3. Click Deploy -> New deployment -> Type: Web app
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 4. Copy the Web App URL (https://script.google.com/macros/s/.../exec)
 * 5. Save it in Admin -> Service Integrations -> Google Sheets Master Database
 *    under `GOOGLE_SHEETS_WEBHOOK_URL` (or in .env.local / Vercel env vars).
 */

function doPost(e) {
  try {
    var payload = JSON.parse((e && e.postData && e.postData.contents) || '{}');

    if (payload.action === 'ping') {
      return jsonResponse({ success: true, message: 'FreshRoots Master Sheet webhook active' });
    }

    var tabName = payload.tab || 'Users';
    var keyColumn = payload.keyColumn || '';
    var keyValue = String(payload.keyValue || '').trim();
    var rowObj = payload.row || {};

    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName(tabName) || ss.insertSheet(tabName);

    var headers = Object.keys(rowObj);
    if (headers.length === 0) {
      return jsonResponse({ success: false, error: 'Empty row payload' });
    }

    var lastCol = sheet.getLastColumn();
    var existingHeaders = lastCol > 0 ? sheet.getRange(1, 1, 1, lastCol).getValues()[0] : [];

    // Initialize header row if the sheet is empty
    if (existingHeaders.length === 0 || existingHeaders.every(function (h) { return !String(h).trim(); })) {
      sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
      sheet.setFrozenRows(1);
      existingHeaders = headers;
    }

    // Build ordered row matching existing headers (append any new columns at end)
    for (var i = 0; i < headers.length; i++) {
      if (existingHeaders.indexOf(headers[i]) === -1) {
        existingHeaders.push(headers[i]);
        sheet.getRange(1, existingHeaders.length).setValue(headers[i]);
      }
    }

    var rowValues = existingHeaders.map(function (col) {
      var val = rowObj[col];
      return val === undefined || val === null ? '' : val;
    });

    // Upsert by keyColumn + keyValue to prevent duplicate rows on profile/order updates
    var keyIdx = keyColumn ? existingHeaders.indexOf(keyColumn) : -1;
    var lastRow = sheet.getLastRow();
    var targetRow = -1;

    if (keyIdx !== -1 && keyValue && lastRow > 1) {
      var keyRange = sheet.getRange(2, keyIdx + 1, lastRow - 1, 1).getValues();
      for (var r = 0; r < keyRange.length; r++) {
        if (String(keyRange[r][0]).trim() === keyValue) {
          targetRow = r + 2;
          break;
        }
      }
    }

    if (targetRow > 1) {
      sheet.getRange(targetRow, 1, 1, rowValues.length).setValues([rowValues]);
    } else {
      sheet.appendRow(rowValues);
    }

    return jsonResponse({ success: true, tab: tabName, updatedRow: targetRow > 1 ? targetRow : sheet.getLastRow() });
  } catch (err) {
    return jsonResponse({ success: false, error: String(err && err.message ? err.message : err) });
  }
}

function jsonResponse(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
