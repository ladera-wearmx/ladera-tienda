// Google Sheets → Extensiones → Apps Script → pega esto → Implementar → Aplicación web
// (Ejecutar como: yo · Acceso: cualquier usuario). Copia la URL /exec en CONFIG.formEndpoint.
const HOJA = "Registros";
function doPost(e) {
  const lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    const d = JSON.parse(e.postData.contents);
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sh = ss.getSheetByName(HOJA) || ss.insertSheet(HOJA);
    if (sh.getLastRow() === 0) sh.appendRow(["Fecha","Nombre","WhatsApp","Producto","Talla","utm_source","utm_campaign","Referrer","Estado"]);
    const c = s => String(s || "").slice(0, 200).replace(/^[=+\-@]+/, "");
    sh.appendRow([new Date(), c(d.nombre), String(d.whatsapp || "").replace(/\D/g, "").slice(0, 15), c(d.producto), c(d.talla), c(d.utm_source), c(d.utm_campaign), c(d.referrer), "Nuevo"]);
    return out({ ok: true });
  } catch (err) { return out({ ok: false }); }
  finally { lock.releaseLock(); }
}
function out(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
