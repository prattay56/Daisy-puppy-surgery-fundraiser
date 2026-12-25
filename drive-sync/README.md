# Private Google Drive payment intake for Daisy

This integration scans a **private** Google Drive folder for UPI payment screenshots, runs OCR, and creates review rows in a private Google Sheet. The website reads a public JSON feed containing **only manually approved** donations.

## Why approval is required
A screenshot can be edited, duplicated, pending, failed, or later reversed. OCR cannot verify settlement. Check each transaction in your UPI/bank app, fill in the confirmed amount and date, and change Status to `APPROVED`. Only then will it appear in the public total. Do not enter UTRs or donor personal details in public fields.

## Setup

1. Create a private Google Drive folder named `Daisy UPI Incoming`. Do not share it publicly.
2. Open [Google Apps Script](https://script.google.com), create a project, and paste `Code.gs` from this folder.
3. In Apps Script **Project Settings → Script Properties**, add:
   - `PAYMENT_FOLDER_ID`: the folder ID from its Drive URL.
   - `VISION_API_KEY`: a Google Cloud Vision API key with Vision API enabled and billing configured.
4. Run `setupLedger()` once and approve permissions. It creates a private review spreadsheet; find its URL in the execution log.
5. Run `scanPaymentFolder()` once. Upload a test screenshot to the Drive folder and run it again. It records each image once by Drive file ID.
6. In Apps Script **Triggers**, add a time-driven trigger for `scanPaymentFolder`, e.g. every 15 minutes.
7. In **Deploy → New deployment → Web app**, choose **Execute as: Me** and **Who has access: Anyone**. Deploy and copy the URL ending in `/exec`.
8. In the repository's `script.js`, set `PAYMENT_FEED_URL` to that URL. Commit the change.
9. For each new review row, independently confirm the payment in the UPI/bank app, enter the amount and date, optionally set a safe public donor label (or leave Anonymous), then set Status to `APPROVED`. The public feed updates on its next page load.

## Sheet columns
- Drive File ID, screenshot name, upload date and OCR text are private review data.
- Amount INR and Payment date are blank until checked by a human.
- UTR last 4 is optional and private.
- Public donor label defaults to Anonymous.
- Status must be exactly `APPROVED` to publish.

## Privacy and operating notes
- The Drive folder and review spreadsheet should remain private.
- Do not share the Apps Script project with donors.
- The web app feed reveals only date, amount and the public donor label for approved rows.
- Do not upload screenshots containing unnecessary personal details; redact them where possible.
- The Apps Script web app URL is public because the static website needs to read it. It does not expose the private folder or spreadsheet.
- This uses Google Cloud Vision OCR, which may incur charges under Google's current pricing and quota rules.
- This is not a bank/UPI API integration. It cannot independently confirm payment settlement or detect refunds. Re-check approved donations and remove/revoke approval if a payment is reversed.
