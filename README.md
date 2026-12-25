# Puppy Surgery Fundraiser — GitHub Pages

A static, mobile-friendly fundraising transparency page. No build tools, server or paid hosting required.

## Files

- `index.html` — page structure and content sections
- `styles.css` — colours, layout and responsive design
- `script.js` — fundraiser details, amounts, expenses, proofs and updates
- `assets/puppy-photo.jpg` — replace with the puppy's photo
- `assets/upi-qr.png` — replace with your working UPI QR image
- `assets/proofs/` — add redacted estimates, bills and receipts here

## Publish with GitHub Pages

1. Sign in to GitHub and create a **public** repository, for example `puppy-surgery-fundraiser`.
2. Upload all files and folders from this project to the repository root. Keep the folder structure.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Choose branch `main` and folder `/ (root)`, then save.
6. Wait for GitHub Pages to publish. Your URL will usually be `https://YOUR-USERNAME.github.io/puppy-surgery-fundraiser/`.

For a repository named `YOUR-USERNAME.github.io`, the URL is `https://YOUR-USERNAME.github.io/`.

## Update the website directly on GitHub

1. Open `script.js` in your repository.
2. Click the pencil icon to edit.
3. Change the values in the `fundraiser` object.
4. Click **Commit changes**. GitHub Pages will publish the update automatically.
5. To add a photo or bill, upload it into the relevant `assets` folder, then add its path to `proofs` or `expenses` in `script.js`.

## Main settings to edit

At the top of `script.js`:

- `puppyName`
- `targetAmount`
- `amountRaised`
- `totalSpent`
- `upiId`
- `upiHolder`
- `intro`
- `story`
- `treatmentNote`

All currency values are in INR. `amountRaised` should be the total of verified contributions, not an estimate. If expense rows are entered, the displayed spent total is calculated from those rows.

### Add an expense

Add an object inside `expenses`:

```js
{ date: "25 Dec 2026", item: "Veterinary consultation", details: "Initial examination", amount: 800, proof: "assets/proofs/consultation.jpg" }
```

### Add a proof document

Add an object inside `proofs`:

```js
{ title: "Hospital estimate", date: "25 Dec 2026", file: "assets/proofs/hospital-estimate.pdf", type: "pdf" }
```

For an image, use `type: "image"` or omit `type`.

### Add an update

Add an object inside `updates`:

```js
{ date: "25 Dec 2026", title: "Initial veterinary visit", text: "The puppy was examined and the recommended treatment is being arranged." }
```

## Before publishing

- Replace `assets/puppy-photo.jpg` with an appropriate puppy photo.
- Replace `assets/upi-qr.png` with the exact working QR code. Do not redraw or stylise the QR.
- Replace all placeholder text and UPI details in `script.js`.
- Verify the recipient name and UPI ID in your payment app.
- Redact donor phone numbers, UPI IDs, bank details and transaction reference numbers from public proof images.
- Do not publish private medical or personal information without permission.
- Keep a private copy of the original bills and transaction records.

## Notes

This is a static site. GitHub Pages does not provide a private database or automatically verify UPI payments. You must update the amounts from your own verified payment records. Anyone can view files in a public repository, so only upload information you intend to make public.
