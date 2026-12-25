/**
 * Daisy fundraiser — private Google Drive payment screenshot intake.
 *
 * SETUP:
 * 1. Create a private Drive folder for incoming UPI screenshots.
 * 2. Create a Google Apps Script project at https://script.google.com and paste this file.
 * 3. In Project Settings > Script Properties add:
 *      PAYMENT_FOLDER_ID = <your private Drive folder ID>
 *      VISION_API_KEY = <Google Cloud Vision API key>
 * 4. Run setupLedger() once and authorize the requested permissions.
 * 5. Run scanPaymentFolder() once to test. Add a time-driven trigger for scanPaymentFolder
 *    (e.g. every 15 minutes) in Apps Script > Triggers.
 * 6. Deploy > New deployment > Web app; Execute as you, access Anyone.
 * 7. Copy the /exec URL into PAYMENT_FEED_URL in the website's script.js.
 *
 * IMPORTANT:
 * OCR is only a suggestion. A screenshot is not proof that money settled.
 * Check each payment in the UPI/bank app before changing Status to APPROVED.
 * Only APPROVED rows are exposed by doGet(). Never put the private folder URL or
 * unredacted screenshots on the public website.
 */

const LEDGER_NAME = "Daisy Fundraiser — Private Payment Review";
const TAB_NAME = "Payment review";
const HEADERS = [
  "Drive File ID", "Screenshot name", "Uploaded at", "OCR text",
  "Amount INR (review)", "Payment date (review)", "UTR last 4 (private)",
  "Public donor label", "Status", "Reviewer notes"
];

function setupLedger() {
  const props = PropertiesService.getScriptProperties();
  let id = props.getProperty("LEDGER_SPREADSHEET_ID");
  let ss = id ? SpreadsheetApp.openById(id) : SpreadsheetApp.create(LEDGER_NAME);
  if (!id) props.setProperty("LEDGER_SPREADSHEET_ID", ss.getId());
  let sheet = ss.getSheetByName(TAB_NAME) || ss.insertSheet(TAB_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
  }
  Logger.log("Private review sheet: " + ss.getUrl());
  return ss.getUrl();
}

function scanPaymentFolder() {
  const props = PropertiesService.getScriptProperties();
  const folderId = props.getProperty("PAYMENT_FOLDER_ID");
  const apiKey = props.getProperty("VISION_API_KEY");
  if (!folderId || !apiKey) throw new Error("Set PAYMENT_FOLDER_ID and VISION_API_KEY in Script Properties first.");
  const ss = SpreadsheetApp.openById(props.getProperty("LEDGER_SPREADSHEET_ID"));
  const sheet = ss.getSheetByName(TAB_NAME);
  const known = new Set(sheet.getLastRow() > 1
    ? sheet.getRange(2, 1, sheet.getLastRow() - 1, 1).getValues().flat().filter(String)
    : []);
  const files = DriveApp.getFolderById(folderId).getFiles();
  while (files.hasNext()) {
    const file = files.next();
    if (known.has(file.getId())) continue;
    const mime = file.getMimeType();
    if (!mime.startsWith("image/")) continue;
    const bytes = file.getBlob().getBytes();
    const payload = {
      requests: [{
        image: { content: Utilities.base64Encode(bytes) },
        features: [{ type: "TEXT_DETECTION", maxResults: 1 }]
      }]
    };
    const response = UrlFetchApp.fetch(
      "https://vision.googleapis.com/v1/images:annotate?key=" + encodeURIComponent(apiKey),
      { method: "post", contentType: "application/json", payload: JSON.stringify(payload), muteHttpExceptions: true }
    );
    if (response.getResponseCode() !== 200) {
      sheet.appendRow([file.getId(), file.getName(), new Date(), "OCR_ERROR: " + response.getContentText(), "", "", "", "Anonymous", "REVIEW", "OCR failed; inspect screenshot manually"]);
      continue;
    }
    const result = JSON.parse(response.getContentText());
    const ocr = result.responses && result.responses[0] && result.responses[0].fullTextAnnotation
      ? result.responses[0].fullTextAnnotation.text : "";
    sheet.appendRow([file.getId(), file.getName(), file.getDateCreated(), ocr, "", "", "", "Anonymous", "REVIEW", "Enter confirmed amount/date after checking UPI or bank statement"]);
  }
}

/**
 * Public feed: only approved rows and safe fields. UTR, OCR text, filenames and
 * Drive IDs are never returned. Approve only after independently confirming settlement.
 */
function doGet(e) {
  const props = PropertiesService.getScriptProperties();
  const id = props.getProperty("LEDGER_SPREADSHEET_ID");
  if (!id) return output_({ error: "Ledger not initialized" }, e);
  const sheet = SpreadsheetApp.openById(id).getSheetByName(TAB_NAME);
  if (!sheet || sheet.getLastRow() < 2) return output_({ amountRaised: 0, donations: [], updatedAt: new Date().toISOString() }, e);
  const rows = sheet.getRange(2, 1, sheet.getLastRow() - 1, HEADERS.length).getValues();
  const donations = rows.filter(r => String(r[8]).trim().toUpperCase() === "APPROVED" && Number(r[4]) > 0)
    .map(r => ({
      date: r[5] instanceof Date ? Utilities.formatDate(r[5], Session.getScriptTimeZone(), "dd MMM yyyy") : String(r[5] || ""),
      amount: Number(r[4]),
      donor: String(r[7] || "Anonymous").slice(0, 40)
    }));
  return json_({
    amountRaised: donations.reduce((sum, d) => sum + d.amount, 0),
    donations: donations,
    updatedAt: new Date().toISOString()
  });
}

function output_(value, e) {\n  const callback = e && e.parameter && e.parameter.callback;\n  if (callback && /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(callback)) {\n    return ContentService.createTextOutput(callback + "(" + JSON.stringify(value) + ");")\n      .setMimeType(ContentService.MimeType.JAVASCRIPT);\n  }\n  return json_(value);\n}\n\nfunction json_(value) {
  return ContentService.createTextOutput(JSON.stringify(value))
    .setMimeType(ContentService.MimeType.JSON);
}
