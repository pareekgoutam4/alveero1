/**
 * Alveero Website Leads — Google Apps Script
 * Paste this whole file into the Google Sheet "Alveero Website Leads" → Extensions → Apps Script,
 * then Deploy → New deployment → Web app (Execute as: Me, Who has access: Anyone).
 * Copy the Web app URL into GOOGLE_SHEETS_WEBHOOK_URL (.env.local and Vercel env vars).
 *
 * Every POST from /api/leads:
 *   1. adds the header row if the sheet is empty,
 *   2. appends the lead as a new row,
 *   3. emails the lead to the Alveero team,
 *   4. emails a confirmation to the customer (when they gave an email).
 */

var TEAM_EMAIL = "alveero.official@gmail.com";
var WHATSAPP_URL = "https://wa.me/918732979515";
var PHONE = "+91 87329 79515";
var SHOWROOM = "227 SK Industrial Society 2, Saga Furniture Lane, near Sosyo Circle, U M Road, Surat, Gujarat 395 017";

var HEADERS = [
  "Timestamp (IST)", "Form Type", "Name", "Phone", "Email", "Interested Product", "Customer Type", "City",
  "Requirements / Notes", "Preferred Date", "Preferred Time", "Source Page", "Reference",
];
var KEYS = [
  "timestamp", "formType", "name", "phone", "email", "product", "customerType", "city",
  "requirements", "preferredDate", "preferredTime", "sourcePage", "ref",
];

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var lead = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    if (!lead.name || !lead.phone) return json_({ ok: false, error: "missing name/phone" });

    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    ensureHeaders_(sheet);
    // leading apostrophe keeps phone numbers / dates as plain text
    sheet.appendRow(KEYS.map(function (k) {
      var v = lead[k] == null ? "" : String(lead[k]);
      return (k === "phone" || k === "preferredDate") && v ? "'" + v : v;
    }));

    try { notifyTeam_(lead); } catch (err) { console.error("team mail failed", err); }
    if (lead.email) { try { confirmCustomer_(lead); } catch (err) { console.error("customer mail failed", err); } }

    return json_({ ok: true, ref: lead.ref || "" });
  } catch (err) {
    console.error(err);
    return json_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

/** Optional: open the Web app URL in a browser to check the deployment is live. */
function doGet() { return json_({ ok: true, service: "Alveero leads" }); }

function ensureHeaders_(sheet) {
  var first = sheet.getRange(1, 1, 1, HEADERS.length).getValues()[0];
  var empty = first.every(function (c) { return c === ""; });
  if (empty) {
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]).setFontWeight("bold").setBackground("#111010").setFontColor("#ffffff");
    sheet.setFrozenRows(1);
  } else if (first[HEADERS.length - 1] === "") {
    sheet.getRange(1, HEADERS.length).setValue(HEADERS[HEADERS.length - 1]).setFontWeight("bold");
  }
}

function rows_(lead) {
  return HEADERS.map(function (h, i) {
    var v = lead[KEYS[i]];
    if (!v) return "";
    return '<tr><td style="padding:8px 14px 8px 0;color:#6b6b6b;font-size:13px;vertical-align:top;white-space:nowrap">' + esc_(h) +
      '</td><td style="padding:8px 0;color:#111010;font-size:14px">' + esc_(v).replace(/\n/g, "<br>") + "</td></tr>";
  }).join("");
}

function notifyTeam_(lead) {
  var subject = "New " + (lead.formType || "inquiry") + " — " + lead.name + (lead.city ? ", " + lead.city : "") + " [" + (lead.ref || "") + "]";
  var digits = String(lead.phone || "").replace(/\D/g, "");
  if (digits.length === 10) digits = "91" + digits;
  var html = wrap_(
    "<h2 style=\"margin:0 0 6px;font-weight:500;font-size:20px\">New website lead</h2>" +
    '<p style="margin:0 0 18px;color:#6b6b6b;font-size:14px">' + esc_(lead.formType || "") + " · " + esc_(lead.timestamp || "") + "</p>" +
    '<table style="border-collapse:collapse">' + rows_(lead) + "</table>" +
    '<p style="margin:22px 0 0"><a href="https://wa.me/' + digits + '" style="background:#111010;color:#fff;padding:10px 18px;border-radius:999px;text-decoration:none;font-size:14px">WhatsApp customer</a>' +
    ' &nbsp; <a href="tel:' + esc_(lead.phone) + '" style="color:#111010;font-size:14px">Call ' + esc_(lead.phone) + "</a></p>"
  );
  var opts = { htmlBody: html, name: "Alveero Website" };
  if (lead.email) opts.replyTo = lead.email;
  MailApp.sendEmail(TEAM_EMAIL, subject, plain_(lead), opts);
}

function confirmCustomer_(lead) {
  var first = String(lead.name).split(" ")[0];
  var visit = lead.formType === "Showroom Visit";
  var html = wrap_(
    '<h2 style="margin:0 0 14px;font-weight:500;font-size:22px">Thank you, ' + esc_(first) + ".</h2>" +
    '<p style="margin:0 0 14px;font-size:15px;line-height:1.6;color:#333">We have received your ' + esc_((lead.formType || "inquiry").toLowerCase()) +
    " request. Our team will call or WhatsApp you shortly" + (visit ? " to confirm your showroom visit" : "") + ".</p>" +
    '<table style="border-collapse:collapse;margin:8px 0 18px">' +
    rowIf_("Reference", lead.ref) + rowIf_("Interested in", lead.product) + rowIf_("City", lead.city) +
    rowIf_("Preferred visit", lead.preferredDate ? lead.preferredDate + (lead.preferredTime ? " · " + lead.preferredTime : "") : "") + "</table>" +
    '<p style="margin:0 0 18px;font-size:14px;color:#333">Need it urgently? <a href="' + WHATSAPP_URL + '" style="color:#111010">WhatsApp us</a> or call ' + PHONE + ".</p>" +
    '<p style="margin:0;font-size:13px;color:#6b6b6b">Showroom: ' + esc_(SHOWROOM) + "</p>"
  );
  MailApp.sendEmail(lead.email, "We've received your request — Alveero" + (lead.ref ? " [" + lead.ref + "]" : ""),
    "Thank you, " + first + ". We have received your request" + (lead.ref ? " (reference " + lead.ref + ")" : "") +
    ". Our team will get back to you shortly. WhatsApp: " + WHATSAPP_URL + " · Phone: " + PHONE,
    { htmlBody: html, name: "Alveero", replyTo: TEAM_EMAIL });
}

function rowIf_(k, v) {
  return v ? '<tr><td style="padding:6px 14px 6px 0;color:#6b6b6b;font-size:13px">' + esc_(k) + '</td><td style="padding:6px 0;font-size:14px;color:#111010">' + esc_(v) + "</td></tr>" : "";
}
function wrap_(inner) {
  return '<div style="background:#f4f4f4;padding:28px 12px;font-family:Helvetica,Arial,sans-serif"><div style="max-width:560px;margin:0 auto;background:#ffffff;border-radius:14px;padding:28px">' +
    '<div style="letter-spacing:.28em;font-size:12px;font-weight:600;color:#111010;margin-bottom:22px">ALVEERO</div>' + inner +
    '<p style="margin:26px 0 0;padding-top:16px;border-top:1px solid #ececec;font-size:12px;color:#8a8a8a">Alveero · Architectural aluminium systems · Surat</p></div></div>';
}
function plain_(lead) {
  return HEADERS.map(function (h, i) { return lead[KEYS[i]] ? h + ": " + lead[KEYS[i]] : ""; }).filter(String).join("\n");
}
function esc_(s) {
  return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
