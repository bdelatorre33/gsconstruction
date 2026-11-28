/**
 * G&S Construction - estimate form backend (Google Apps Script)
 *
 * 1. Create a Google Sheet. Extensions > Apps Script. Paste this file in.
 * 2. Set NOTIFY_EMAIL below.
 * 3. Deploy > New deployment > Web app
 *      Execute as: Me
 *      Who has access: Anyone
 * 4. Copy the web app URL into FORM_ENDPOINT in script.js.
 * Re-deploy (Manage deployments > Edit > New version) after any change here.
 */
const NOTIFY_EMAIL = 'sales@gandsconstructionwi.com';
const FIELDS = ['submitted', 'name', 'phone', 'email', 'service', 'property', 'message', 'page'];

function doPost(e) {
  const p = (e && e.parameter) || {};

  // Basic sanity checks: required fields, sane lengths.
  if (!p.name || !p.phone || String(p.message || '').length > 5000) {
    return ContentService.createTextOutput('ignored');
  }

  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (sheet.getLastRow() === 0) sheet.appendRow(FIELDS);
  // Prefix values so a submission can't inject a spreadsheet formula.
  sheet.appendRow(FIELDS.map(f => {
    const v = String(p[f] || '');
    return /^[=+\-@]/.test(v) ? "'" + v : v;
  }));

  MailApp.sendEmail({
    to: NOTIFY_EMAIL,
    subject: 'New estimate request: ' + p.name + ' (' + (p.service || 'general') + ')',
    body: FIELDS.map(f => f + ': ' + (p[f] || '')).join('\n'),
    replyTo: p.email || undefined
  });

  return ContentService.createTextOutput('ok');
}
