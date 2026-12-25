/*
  PUPPY SURGERY FUNDRAISER — EDIT THIS FILE TO UPDATE YOUR WEBSITE.
  1) Change the values below.
  2) Add proof files to assets/proofs/ and list them in "proofs".
  3) Save and commit the changes on GitHub.
  Never publish donor phone numbers, full UPI transaction IDs, bank details or unredacted receipts.
*/

const fundraiser = {
  puppyName: "this puppy",
  targetAmount: 50000,       // Fundraising goal in INR
  amountRaised: 0,           // Update from your verified UPI transaction history
  totalSpent: 0,             // Sum of actual expenses paid
  supporterNote: "Thank you",
  urgencyNote: "Every day matters",
  upiId: "your-upi-id@bank",
  upiHolder: "Your Name",
  intro: "Every contribution, no matter the size, helps towards treatment, recovery and a safer tomorrow.",
  story: "Add the puppy's story here. Explain what happened, the diagnosis, why surgery is needed and what the veterinarian has advised. Keep the details factual and compassionate.",
  treatmentNote: "Add the veterinary clinic name, recommended procedure and estimated treatment date here.",
  lastUpdated: "Not yet updated",
  expenses: [
    // Example: { date: "25 Dec 2026", item: "Veterinary consultation", details: "Initial examination", amount: 800, proof: "assets/proofs/consultation.jpg" }
  ],
  proofs: [
    // Example: { title: "Hospital estimate", date: "25 Dec 2026", file: "assets/proofs/hospital-estimate.jpg", type: "image" }
    // For a PDF, use type: "pdf". The file must be inside this repository.
  ],
  updates: [
    // Example: { date: "25 Dec 2026", title: "Initial veterinary visit", text: "The puppy was examined. We are arranging the recommended treatment." }
  ]
};

const inr = value => new Intl.NumberFormat("en-IN", {
  style: "currency", currency: "INR", maximumFractionDigits: 0
}).format(Number(value) || 0);

function setText(id, value) {
  const element = document.getElementById(id);
  if (element) element.textContent = value;
}

function renderFundraiser() {
  setText("puppy-name-heading", fundraiser.puppyName);
  setText("hero-intro", fundraiser.intro);
  setText("story-text", fundraiser.story);
  setText("treatment-note", fundraiser.treatmentNote);
  setText("raised-amount", inr(fundraiser.amountRaised));
  setText("target-amount", inr(fundraiser.targetAmount));
  setText("total-received", inr(fundraiser.amountRaised));
  setText("total-spent", inr(fundraiser.totalSpent));
  setText("balance-remaining", inr(fundraiser.amountRaised - fundraiser.totalSpent));
  setText("supporter-count", fundraiser.supporterNote);
  setText("deadline-label", fundraiser.urgencyNote);
  setText("upi-id", fundraiser.upiId);
  setText("upi-holder", fundraiser.upiHolder);
  setText("last-updated", fundraiser.lastUpdated);
  document.title = `Help ${fundraiser.puppyName} | Puppy Surgery Fundraiser`;

  const percent = fundraiser.targetAmount > 0
    ? Math.min(100, Math.max(0, fundraiser.amountRaised / fundraiser.targetAmount * 100))
    : 0;
  setText("progress-percent", `${Math.round(percent)}%`);
  setText("remaining-amount", `${inr(Math.max(0, fundraiser.targetAmount - fundraiser.amountRaised))} to go`);
  const bar = document.getElementById("progress-bar");
  bar.setAttribute("aria-valuenow", String(Math.round(percent)));
  document.getElementById("progress-fill").style.width = `${percent}%`;

  const spent = fundraiser.expenses.reduce((sum, expense) => sum + (Number(expense.amount) || 0), 0);
  // Use the itemised expenses as the authoritative spent total when expense rows exist.
  if (fundraiser.expenses.length) {
    setText("total-spent", inr(spent));
    setText("balance-remaining", inr(fundraiser.amountRaised - spent));
  }

  const expenseRows = document.getElementById("expense-rows");
  if (fundraiser.expenses.length) {
    expenseRows.innerHTML = fundraiser.expenses.map(expense => `
      <tr>
        <td>${escapeHTML(expense.date || "")}</td>
        <td><strong>${escapeHTML(expense.item || "")}</strong></td>
        <td>${escapeHTML(expense.details || "")}</td>
        <td class="amount-cell">${inr(expense.amount)}</td>
        <td>${expense.proof ? `<a href="${safeLocalPath(expense.proof)}" target="_blank" rel="noopener">View proof ↗</a>` : "—"}</td>
      </tr>`).join("");
  }

  const proofGrid = document.getElementById("proof-grid");
  if (fundraiser.proofs.length) {
    proofGrid.innerHTML = fundraiser.proofs.map(proof => `
      <article class="proof-item">
        ${proof.type === "pdf"
          ? `<div class="proof-pdf" aria-hidden="true">PDF</div>`
          : `<img src="${safeLocalPath(proof.file)}" alt="${escapeHTML(proof.title || "Fundraising proof")}" loading="lazy">`}
        <div><strong>${escapeHTML(proof.title || "Supporting document")}</strong>
        <span>${escapeHTML(proof.date || "")}</span><br>
        <a href="${safeLocalPath(proof.file)}" target="_blank" rel="noopener">Open document ↗</a></div>
      </article>`).join("");
  }

  const updates = document.getElementById("updates-list");
  if (fundraiser.updates.length) {
    updates.innerHTML = fundraiser.updates.map(update => `
      <article class="timeline-item"><span class="timeline-dot"></span><div>
        <span class="timeline-date">${escapeHTML(update.date || "")}</span>
        <h3>${escapeHTML(update.title || "Update")}</h3>
        <p>${escapeHTML(update.text || "")}</p>
      </div></article>`).join("");
  }
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function safeLocalPath(path) {
  // Only allow relative files from this website; avoid arbitrary external links in data.
  const value = String(path || "");
  return value.startsWith("assets/") && !value.includes("..") ? value : "#";
}

document.getElementById("copy-upi").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(fundraiser.upiId);
    showToast("UPI ID copied");
  } catch {
    showToast("Please copy the UPI ID manually");
  }
});

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 2200);
}

document.getElementById("footer-year").textContent = `© ${new Date().getFullYear()}`;
renderFundraiser();
