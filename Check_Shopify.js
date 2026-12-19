// Google Apps Script: checks whether each store in the Leads sheet runs on Shopify
// and counts its products. Writes Yes / No / Blocked to column J, the count to column D,
// and a note to column Q. Stores that block the script are verified by hand.
function checkShopify() {
  const sheet = SpreadsheetApp.getActive().getSheetByName('Leads');
  const last = sheet.getLastRow();
  for (let r = 2; r <= last; r++) {
    const raw = String(sheet.getRange(r, 2).getValue()).trim();
    if (!raw) continue;
    const m = raw.match(/^https?:\/\/[^\/]+/);
    if (!m) { sheet.getRange(r, 17).setValue('Bad URL'); continue; }
    const origin = m[0];
    let status = 'No', count = '', note = '';
    try {
      let total = 0;
      for (let page = 1; page <= 20; page++) {
        const resp = UrlFetchApp.fetch(
          origin + '/products.json?limit=250&page=' + page,
          { muteHttpExceptions: true, followRedirects: true });
        const code = resp.getResponseCode();
        if (code === 200) {
          let data = null;
          try { data = JSON.parse(resp.getContentText()); } catch (e) {}
          if (data && data.products) {
            status = 'Yes';
            total += data.products.length;
            if (data.products.length < 250) break;
          } else {
            if (page === 1) note = 'No product data';
            break;
          }
        } else {
          if (page === 1) {
            status = (code === 401 || code === 403 || code === 429) ? 'Blocked' : 'No';
            note = 'HTTP ' + code;
          }
          break;
        }
      }
      if (status === 'Yes') {
        count = total;
        if (total >= 5000) note = '5000+ (stopped counting)';
      }
    } catch (e) {
      status = 'Blocked';
      note = 'Fetch error';
    }
    sheet.getRange(r, 10).setValue(status);
    if (count !== '') sheet.getRange(r, 4).setValue(count);
    if (note) sheet.getRange(r, 17).setValue(note);
  }
}
