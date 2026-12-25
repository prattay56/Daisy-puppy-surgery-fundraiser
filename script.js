/* Daisy fundraiser content — add new verified payments to donations below. */
const fundraiser = {
  puppyName: "Daisy",
  targetAmount: 30000,
  totalSpent: 0,
  upiIds: ["7019920800@ptyes", "8768244559@ybl"],
  lastUpdated: "25 Dec 2026",
  intro: "Daisy is a brave 7-month-old stray puppy girl from Wakad, Pune. She survived a horrific accident where a vehicle ran over her, and now she needs urgent surgery and treatment to save her life.",
  story: "The accident caused severe injuries to her leg and lower body. She has a hematoma and herniation and is currently unable to urinate — her urinary bladder is at risk of rupturing. Despite everything, Daisy is fighting: she is stable and doing better, but she can't make it through this final step without our help. We are raising funds for her surgery and treatment. Please contribute and give Daisy a chance at a pain-free life — no amount is too small, and even a share can help her reach the care she needs.",
  treatmentNote: "Surgery goal: ₹30,000. Daisy is under care at PET AID Small Animal Clinic, Pune. Procedure breakdown and paid bills will be added when confirmed.",
  donations: [
    { donor: "Bipasha Hrangkhawl", amount: 500, date: "24 Dec 2026, 10:49 PM" },
    { donor: "Zeva Debbarma", amount: 200, date: "24 Dec 2026, 11:30 PM" },
    { donor: "Pratik Routray", amount: 5000, date: "24 Dec 2026, 11:31 PM" },
    { donor: "Nadeem Ali Abbas Khan", amount: 3000, date: "24 Dec 2026, 11:39 PM" },
    { donor: "Suyash Sushil Kukreja", amount: 100, date: "24 Dec 2026, 11:43 PM" },
    { donor: "Debarshi Ghosh", amount: 500, date: "24 Dec 2026, 11:49 PM" },
    { donor: "Nayan Barari", amount: 1001, date: "24 Dec 2026, 11:55 PM" },
    { donor: "Nadeem Ali Abbas Khan", amount: 2000, date: "25 Dec 2026, 12:03 AM" },
    { donor: "Logos Bernard Rego", amount: 500, date: "25 Dec 2026, 12:32 AM" },
    { donor: "Vrinda Krishnan Kuniyil", amount: 1000, date: "25 Dec 2026, 3:01 AM" },
    { donor: "Tamajyoti Dhar", amount: 1000, date: "25 Dec 2026, 8:32 AM" },
    { donor: "Shyamtanu Chaudhuri", amount: 2000, date: "25 Dec 2026, 9:54 AM" },
    { donor: "Meghna Ramanand Sharma", amount: 1000, date: "25 Dec 2026, 10:36 AM" },
    { donor: "Aman Das", amount: 2000, date: "25 Dec 2026, 11:41 AM" },
    { donor: "Saptarshi Ghosh", amount: 500, date: "25 Dec 2026, 11:59 AM" },
    { donor: "Osheen Mukesh Rawat", amount: 1280, date: "25 Dec 2026, 12:47 PM" },
    { donor: "Bhavya Jain", amount: 1000, date: "25 Dec 2026, 1:40 PM" },
    { donor: "Deepak Sunil Zope", amount: 1000, date: "25 Dec 2026, 2:57 PM" }
  ]
};

const amountRaised = fundraiser.donations.reduce((sum, item) => sum + Number(item.amount || 0), 0);
const inr = value => new Intl.NumberFormat("en-IN", {style:"currency",currency:"INR",maximumFractionDigits:0}).format(Number(value)||0);
const safe = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const byId = id => document.getElementById(id);

function render() {
  const count = fundraiser.donations.length;
  const percent = fundraiser.targetAmount ? Math.min(100, amountRaised / fundraiser.targetAmount * 100) : 0;
  const set = (id, value) => { const el = byId(id); if (el) el.textContent = value; };

  set("puppy-name-heading", fundraiser.puppyName);
  set("hero-intro", fundraiser.intro);
  set("story-text", fundraiser.story);
  set("treatment-note", fundraiser.treatmentNote);
  set("raised-amount", inr(amountRaised));
  set("progress-percent", Math.round(percent) + "%");
  set("target-amount", inr(fundraiser.targetAmount));
  set("remaining-amount", inr(Math.max(0, fundraiser.targetAmount - amountRaised)) + " to go");
  set("supporter-count", count + (count === 1 ? " contribution" : " contributions"));
  set("deadline-label", "Urgent care needed");
  set("total-received", inr(amountRaised));
  set("total-spent", inr(fundraiser.totalSpent));
  set("balance-remaining", inr(amountRaised - fundraiser.totalSpent));
  set("last-updated", fundraiser.lastUpdated);
  set("contrib-count", count);

  const bar = byId("progress-bar");
  if (bar) bar.setAttribute("aria-valuenow", String(Math.round(percent)));
  const fill = byId("progress-fill");
  if (fill) fill.style.width = percent + "%";

  const feed = byId("donation-feed");
  if (feed) {
    const rows = fundraiser.donations.slice().reverse().map(d =>
      "<tr><td>" + safe(d.donor || "Anonymous") + "</td><td>" + safe(d.date || "") +
      "</td><td class='amount-cell'>" + inr(d.amount) + "</td></tr>"
    ).join("");
    feed.innerHTML = "<table><thead><tr><th>Contributor</th><th>Date</th><th class='amount-cell'>Amount</th></tr></thead><tbody>" +
      rows + "</tbody><tfoot><tr><td colspan='2'>Total received</td><td class='amount-cell'>" +
      inr(amountRaised) + "</td></tr></tfoot></table>";
  }

  const year = byId("footer-year");
  if (year) year.textContent = " · " + new Date().getFullYear();
  document.title = "Help Daisy Heal | Surgery Fundraiser";
}

function showToast(message) {
  const toast = byId("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 2000);
}

async function copyText(value) {
  try {
    await navigator.clipboard.writeText(value);
    showToast("UPI ID copied");
  } catch {
    showToast("Copy unavailable — please copy the UPI ID manually");
  }
}

const copyPrimary = byId("copy-upi");
if (copyPrimary) copyPrimary.addEventListener("click", () => copyText(fundraiser.upiIds[0]));
document.querySelectorAll(".copy-upi-2").forEach(button =>
  button.addEventListener("click", () => copyText(button.dataset.upi || fundraiser.upiIds[1]))
);

render();
