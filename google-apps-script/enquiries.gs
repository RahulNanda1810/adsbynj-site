/**
 * ADSBYNJ — contact-form enquiries → this Google Sheet.
 * Paste into the sheet's Extensions → Apps Script, then Deploy → New deployment → Web app
 * (Execute as: Me, Who has access: Anyone). Put the Web app URL in Vercel as SHEETS_WEBHOOK_URL.
 * The sheet itself stays private to your Google account; the web app can only append rows.
 */
// New columns are added at the end so existing rows keep lining up. If your sheet already has a header row,
// type "Phone", "Preferred contact", "Reference URL", "Source" and "Brand details" into the next empty header cells.
const HEADERS = ['Received', 'Name', 'Email', 'Company', 'Services', 'Budget', 'Timeline', 'Project description', 'Page', 'Phone', 'Preferred contact', 'Reference URL', 'Source', 'Brand details'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const d = JSON.parse(e.postData.contents);
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheets()[0]; // always the first tab, whatever it's named
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      sheet.setFrozenRows(1);
      sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
    }
    sheet.appendRow([new Date(), d.name, d.email, d.company, (d.services || []).join(', '), d.budget, d.timeline, d.description, d.page, d.phone || '', d.contactMethod || '', d.referenceUrl || '', d.source || 'Website contact form', d.brandInfo || '']);
    return json({ ok: true });
  } catch (err) {
    return json({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
