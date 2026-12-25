/*
  PUPPY SURGERY FUNDRAISER — EDIT THIS FILE TO UPDATE YOUR WEBSITE.
  Add each verified contribution to "donations" below (donor name, amount, date/time).
  amountRaised is calculated automatically from the donations list.
  Never publish donor phone numbers, UPI IDs, transaction reference numbers or bank details.
*/

const fundraiser = {
  puppyName: "Daisy",
  targetAmount: 30000,       // Fundraising goal in INR
  totalSpent: 0,             // Sum of actual expenses paid
  supporterNote: "11 contributions",
  urgencyNote: "Urgent care needed",
  upiId: "7019920800@ptyes",
  upiHolder: "Aman Das",
  intro: "Daisy is a brave stray girl who was hit by a vehicle in Wakad, Pune. She needs urgent veterinary treatment and surgery. Every contribution and every share can help.",
  story: "Daisy is a brave stray girl who survived an accident in which a vehicle ran over her, causing severe injuries to her leg and lower body. She has a hematoma and herniation. At the time of the appeal, Daisy was unable to urinate and her urinary bladder was at risk of rupturing. She was described as stable and doing better, but in need of urgent surgery and continued treatment. The appeal asks for help towards a surgery cost of ₹30,000. Please share this page even if you are unable to donate.",
  treatmentNote: "The fundraiser post lists the surgery cost as ₹30,000. The veterinary clinic name, detailed procedure and final bill will be added here when available.",
  lastUpdated: "25 Dec 2026, 1:38 PM IST",

  // Verified contributions received (oldest first). Add new payments at the end.
  donations: [
    { donor: "Suyash Sushil Kukreja", amount: 100,  date: "24 Dec 2026, 11:43 PM" },
    { donor: "Debarshi Ghosh", amount: 500,  date: "24 Dec 2026, 11:49 PM" },
    { donor: "Nayan Barari", amount: 1001, date: "24 Dec 2026, 11:55 PM" },
    { donor: "Nadeem Ali Abbas Khan", amount: 2000, date: "25 Dec 2026, 12:03 AM" },
    { donor: "Logos Bernard Rego", amount: 500,  date: "25 Dec 2026, 12:32 AM" },
    { donor: "Vrinda Krishnan Kuniyil", amount: 1000, date: "25 Dec 2026, 3:01 AM" },
    { donor: "Tamajyoti Dhar", amount: 1000, date: "25 Dec 2026, 8:32 AM" },
    { donor: "Shyamtanu Chaudhuri", amount: 2000, date: "25 Dec 2026, 9:54 AM" },
    { donor: "Meghna Ramanand Sharma", amount: 1000, date: "25 Dec 2026, 10:36 AM" },
    { donor: "Aman Das", amount: 2000, date: "25 Dec 2026, 11:41 AM" },
    { donor: "Saptarshi Ghosh", amount: 500,  date: "25 Dec 2026, 11:59 AM" }
  ],

  expenses: [
    // Example: { date: "25 Dec 2026", item: "Veterinary consultation", details: "Initial examination", amount: 800, proof: "assets/proofs/consultation.jpg" }
  ],
  proofs: [
    // Example: { title: "Hospital estimate", date: "25 Dec 2026", file: "assets/proofs/hospital-estimate.jpg", type: "image" }
  ],
  updates: [
    { date: "25 Dec 2026", title: "Fundraiser update", text: "Contributions have started coming in — thank you to everyone who has donated and shared Daisy's appeal. Surgery and treatment updates will be posted here." }
  ]
};

// Total raised is the sum of the verified contributions listed above.
fundraiser.amountRaised = fundraiser.donations.reduce((sum, d) => sum + (Number(d.amount) || 0), 0);

const inr = value => new Intl.NumberFormat("en-IN", {
  style: "currency", currency: "INR", maximumFractionDigits: 0
}).format(Number(value) || 0);

function setText(id, value) {
  const element = document.getElementById(id);
  if (element) element.textContent = value;
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function safeLocalPath(path) {
  const value = String(path || "");
  return value.startsWith("assets/") && !value.includes("..") ? value : "#";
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
  if (bar) bar.setAttribute("aria-valuenow", String(Math.round(percent)));
  const fill = document.getElementById("progress-fill");
  if (fill) fill.style.width = `${percent}%`;

  setText("contrib-count", String(fundraiser.donations.length));

  // Contributions received: who paid, how much, and when (newest first).
  const donationFeed = document.getElementById("donation-feed");
  if (donationFeed) {
    if (fundraiser.donations.length) {
      const rows = fundraiser.donations.slice().reverse().map(d => `
        <tr>
          <td><strong>${escapeHTML(d.donor || "Anonymous")}</strong></td>
          <td>${escapeHTML(d.date || "")}</td>
          <td class="amount-cell">${inr(d.amount)}</td>
        </tr>`).join("");
      donationFeed.innerHTML = `
        <div class="table-scroll">
          <table>
            <thead><tr><th>Contributor</th><th>Received on</th><th class="amount-cell">Amount</th></tr></thead>
            <tbody>${rows}</tbody>
            <tfoot><tr><td colspan="2"><strong>Total received</strong></td><td class="amount-cell"><strong>${inr(fundraiser.amountRaised)}</strong></td></tr></tfoot>
          </table>
        </div>
        <p class="muted">Thank you to every contributor. This list is updated as payments are verified.</p>`;
    } else {
      donationFeed.innerHTML = `<p class="muted">Verified contributions will appear here after payment review.</p>`;
    }
  }

  const spent = fundraiser.expenses.reduce((sum, expense) => sum + (Number(expense.amount) || 0), 0);
  if (fundraiser.expenses.length) {
    setText("total-spent", inr(spent));
    setText("balance-remaining", inr(fundraiser.amountRaised - spent));
    const expenseRows = document.getElementById("expense-rows");
    if (expenseRows) {
      expenseRows.innerHTML = fundraiser.expenses.map(expense => `
        <tr>
          <td>${escapeHTML(expense.date || "")}</td>
          <td><strong>${escapeHTML(expense.item || "")}</strong></td>
          <td>${escapeHTML(expense.details || "")}</td>
          <td class="amount-cell">${inr(expense.amount)}</td>
          <td>${expense.proof ? `<a href="${safeLocalPath(expense.proof)}" target="_blank" rel="noopener">View proof ↗</a>` : "—"}</td>
        </tr>`).join("");
    }
  }

  const proofGrid = document.getElementById("proof-grid");
  if (proofGrid && fundraiser.proofs.length) {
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
  if (updates && fundraiser.updates.length) {
    updates.innerHTML = fundraiser.updates.map(update => `
      <article class="timeline-item"><span class="timeline-dot"></span><div>
        <span class="timeline-date">${escapeHTML(update.date || "")}</span>
        <h3>${escapeHTML(update.title || "Update")}</h3>
        <p>${escapeHTML(update.text || "")}</p>
      </div></article>`).join("");
  }
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    showToast("UPI ID copied");
  } catch {
    showToast("Please copy the UPI ID manually");
  }
}
const copyButton = document.getElementById("copy-upi");
if (copyButton) copyButton.addEventListener("click", () => copyText(fundraiser.upiId));
document.querySelectorAll(".copy-upi-2").forEach(btn =>
  btn.addEventListener("click", () => copyText(btn.dataset.upi)));

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 2200);
}

const footerYear = document.getElementById("footer-year");
if (footerYear) footerYear.textContent = `© ${new Date().getFullYear()}`;
renderFundraiser();
