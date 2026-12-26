/* Daisy fundraiser content — payments are fetched live from the "Daisy Fundraiser Payments" Google Sheet.
   The donations list below is only a fallback if the sheet cannot be reached. */
const fundraiser = {
  puppyName: "Daisy",
  targetAmount: 30000,
  totalSpent: 5000,
  upiIds: ["7019920800@ptyes", "8768244559@ybl"],
  lastUpdated: "25 Dec 2026",
  paymentsSheetId: "1Md6_q0-pShLJZPcJfCJWqQ-k1vgielmzNGlKpO8Fmf8",
  intro: "Daisy is a brave 7-month-old stray puppy girl from Wakad, Pune. She survived a horrific accident where a vehicle ran over her, and now she needs urgent surgery and treatment to save her life.",
  story: "The accident caused severe injuries to her leg and lower body. She has a hematoma and herniation and is currently unable to urinate — her urinary bladder is at risk of rupturing. Despite everything, Daisy is fighting: she is stable and doing better, but she can't make it through this final step without our help. We are raising funds for her surgery and treatment. Please contribute and give Daisy a chance at a pain-free life — no amount is too small, and even a share can help her reach the care she needs.",
  treatmentNote: "Surgery goal: ₹30,000. Daisy is under care at PET AID Small Animal Clinic, Pune. Procedure breakdown and paid bills will be added when confirmed.",
  updates: [
    { date: "25 Dec 2026, 11:29 PM", status: "Stable", text: "The doctor has drained Daisy's urine, which has reduced the risk of her bladder rupturing. She is stable now. Surgery to reposition her organs is planned for Monday (28 Dec). We'll keep you posted. 🙏🐾" }
  ],
  donations: [
    { donor: "B*****a Hrangkhawl", amount: 500, date: "24 Dec 2026, 10:49 PM" },
    { donor: "Z**a Debbarma", amount: 200, date: "24 Dec 2026, 11:30 PM" },
    { donor: "P****k Routray", amount: 5000, date: "24 Dec 2026, 11:31 PM" },
    { donor: "N****m A*i A***s Khan", amount: 3000, date: "24 Dec 2026, 11:39 PM" },
    { donor: "S****h S****l Kukreja", amount: 100, date: "24 Dec 2026, 11:43 PM" },
    { donor: "D******i Ghosh", amount: 500, date: "24 Dec 2026, 11:49 PM" },
    { donor: "N***n Barari", amount: 1001, date: "24 Dec 2026, 11:55 PM" },
    { donor: "N****m A*i A***s Khan", amount: 2000, date: "25 Dec 2026, 12:03 AM" },
    { donor: "L***s B*****d Rego", amount: 500, date: "25 Dec 2026, 12:32 AM" },
    { donor: "V****a K******n Kuniyil", amount: 1000, date: "25 Dec 2026, 3:01 AM" },
    { donor: "T*******i Dhar", amount: 1000, date: "25 Dec 2026, 8:32 AM" },
    { donor: "S*******u Chaudhuri", amount: 2000, date: "25 Dec 2026, 9:54 AM" },
    { donor: "M****a R******d Sharma", amount: 1000, date: "25 Dec 2026, 10:36 AM" },
    { donor: "A**n Das", amount: 2000, date: "25 Dec 2026, 11:41 AM" },
    { donor: "S*******i Ghosh", amount: 500, date: "25 Dec 2026, 11:59 AM" },
    { donor: "O****n M****h Rawat", amount: 1280, date: "25 Dec 2026, 12:47 PM" },
    { donor: "B****a Jain", amount: 1000, date: "25 Dec 2026, 1:40 PM" },
    { donor: "D****k S***l Zope", amount: 1000, date: "25 Dec 2026, 2:57 PM" }
  ]
};

let donations = fundraiser.donations;
let totalSpent = fundraiser.totalSpent;
let expenses = [{ date: "26 Dec 2026", item: "Surgery slot booking for Monday (28 Dec)", amount: 5000 }];
const inr = value => new Intl.NumberFormat("en-IN", {style:"currency",currency:"INR",maximumFractionDigits:0}).format(Number(value)||0);
const safe = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const maskName = name => { const parts = String(name || "Anonymous").trim().split(/\s+/); if (parts.length < 2) return parts[0] || "Anonymous"; return parts.map((p, i) => i === parts.length - 1 || p.includes("*") ? p : (p.length > 2 ? p[0] + "*".repeat(p.length - 2) + p[p.length - 1] : p[0] + "*")).join(" "); };
const byId = id => document.getElementById(id);

function render() {
  const amountRaised = donations.reduce((sum, item) => sum + Number(item.amount || 0), 0);
  const count = donations.length;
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
  set("total-spent", inr(totalSpent));
  set("balance-remaining", inr(amountRaised - totalSpent));
  set("last-updated", fundraiser.lastUpdated);
  set("contrib-count", count);

  const bar = byId("progress-bar");
  if (bar) bar.setAttribute("aria-valuenow", String(Math.round(percent)));
  const fill = byId("progress-fill");
  if (fill) fill.style.width = percent + "%";

  const feed = byId("donation-feed");
  if (feed) {
    const rows = donations.slice().reverse().map(d =>
      "<tr><td>" + safe(maskName(d.donor || "Anonymous")) + "</td><td>" + safe(d.date || "") +
      "</td><td class='amount-cell'>" + inr(d.amount) + "</td></tr>"
    ).join("");
    feed.innerHTML = "<table><thead><tr><th>Contributor</th><th>Date</th><th class='amount-cell'>Amount</th></tr></thead><tbody>" +
      rows + "</tbody><tfoot><tr><td colspan='2'>Total received</td><td class='amount-cell'>" +
      inr(amountRaised) + "</td></tr></tfoot></table>";
  }

  const expBox = byId("updates-list");
  if (expBox) {
    expBox.innerHTML = expenses.length
      ? "<ul class='expense-list'>" + expenses.slice().reverse().map(e =>
          "<li><span>" + safe(e.item) + " <span class='muted'>· " + safe(e.date) + "</span></span><strong>" + inr(e.amount) + "</strong></li>"
        ).join("") + "</ul>"
      : "";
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

async function loadPaymentsFromSheet() {
  try {
    const url = "https://docs.google.com/spreadsheets/d/" + fundraiser.paymentsSheetId +
      "/gviz/tq?tqx=out:json&sheet=Payments&headers=1&_=" + Date.now();
    const response = await fetch(url);
    if (!response.ok) return;
    const text = await response.text();
    const json = JSON.parse(text.substring(text.indexOf("{"), text.lastIndexOf("}") + 1));
    const rows = (json.table.rows || []).map(row => {
      const cells = row.c || [];
      return {
        donor: cells[0] ? String(cells[0].v || "").trim() : "",
        amount: cells[1] ? Number(cells[1].v) || 0 : 0,
        date: cells[2] ? String(cells[2].f || cells[2].v || "") : ""
      };
    }).filter(item => item.donor && item.amount > 0);
    if (rows.length) {
      donations = rows;
      render();
    }
  } catch {
    /* Keep the fallback list already on screen. */
  }
}

let liveUpdates = fundraiser.updates;
function renderUpdates() {
  const box = byId("live-updates");
  const badge = byId("status-badge");
  if (!liveUpdates.length) return;
  const latest = liveUpdates[liveUpdates.length - 1];
  if (badge) {
    const s = String(latest.status || "Update");
    badge.className = "status-badge " + s.toLowerCase().replace(/[^a-z]/g, "");
    badge.innerHTML = '<span class="pulse"></span>' + safe(s);
  }
  if (box) {
    box.innerHTML = liveUpdates.slice().reverse().map(u =>
      '<div class="live-item ' + safe(String(u.status || "").toLowerCase()) + '"><div class="live-date">' +
      safe(u.date || "") + " · " + safe(u.status || "") + "</div><p>" + safe(u.text || "") + "</p></div>"
    ).join("");
  }
}
async function loadUpdatesFromSheet() {
  try {
    const url = "https://docs.google.com/spreadsheets/d/" + fundraiser.paymentsSheetId +
      "/gviz/tq?tqx=out:json&sheet=Updates&headers=1&_=" + Date.now();
    const response = await fetch(url);
    if (!response.ok) return;
    const text = await response.text();
    const json = JSON.parse(text.substring(text.indexOf("{"), text.lastIndexOf("}") + 1));
    const rows = (json.table.rows || []).map(row => {
      const cells = row.c || [];
      return {
        date: cells[0] ? String(cells[0].f || cells[0].v || "") : "",
        status: cells[1] ? String(cells[1].v || "").trim() : "",
        text: cells[2] ? String(cells[2].v || "").trim() : ""
      };
    }).filter(item => item.text);
    if (rows.length) { liveUpdates = rows; renderUpdates(); }
  } catch { /* Keep fallback update. */ }
}

render();
renderUpdates();
loadPaymentsFromSheet();
loadUpdatesFromSheet();

async function loadVisitCount() {
  try {
    const r = await fetch("https://countapi.mileshilliard.com/api/v1/hit/prattay56-daisy-fundraiser-visits");
    const data = await r.json();
    const el = byId("visit-count");
    if (el && data.value) el.textContent = "👀 " + Number(data.value).toLocaleString("en-IN") + " visits";
  } catch { /* counter is optional */ }
}
loadVisitCount();

/* ---- Gallery: tap to maximise, swipe/arrows, sheet-fed bills & PDFs ---- */
const galleryItems = [];
function driveId(url) {
  const m = String(url || "").match(/\/file\/d\/([\w-]+)/) || String(url || "").match(/[?&]id=([\w-]+)/);
  return m ? m[1] : null;
}
function addGalleryItem(item, tile) {
  item.index = galleryItems.length;
  galleryItems.push(item);
  tile.addEventListener("click", () => openLightbox(item.index));
}
function initGallery() {
  document.querySelectorAll(".photo-grid img").forEach(img => {
    addGalleryItem({ type: "image", src: img.src, caption: img.dataset.caption || img.alt || "" }, img);
  });
}
async function loadGalleryFromSheet() {
  try {
    const url = "https://docs.google.com/spreadsheets/d/" + fundraiser.paymentsSheetId +
      "/gviz/tq?tqx=out:json&sheet=Gallery&headers=1&_=" + Date.now();
    const response = await fetch(url);
    if (!response.ok) return;
    const text = await response.text();
    const json = JSON.parse(text.substring(text.indexOf("{"), text.lastIndexOf("}") + 1));
    const grid = document.querySelector(".photo-grid");
    (json.table.rows || []).forEach(row => {
      const cells = row.c || [];
      const link = cells[0] ? String(cells[0].v || "").trim() : "";
      if (!link) return;
      const caption = cells[1] ? String(cells[1].v || "").trim() : "";
      const kind = (cells[2] ? String(cells[2].v || "") : "").toLowerCase();
      const id = driveId(link);
      const isPdf = kind.includes("pdf") || /\.pdf($|\?)/i.test(link);
      let tile;
      if (isPdf) {
        tile = document.createElement("div");
        tile.className = "doc-tile";
        tile.innerHTML = '<span class="doc-icon">📄</span><span>' + safe(caption || "Document") + "</span>";
        grid.appendChild(tile);
        addGalleryItem({ type: "pdf", src: id ? "https://drive.google.com/file/d/" + id + "/preview" : link, caption }, tile);
      } else {
        tile = document.createElement("img");
        tile.loading = "lazy";
        tile.alt = caption;
        tile.src = id ? "https://drive.google.com/thumbnail?id=" + id + "&sz=w800" : link;
        grid.appendChild(tile);
        addGalleryItem({ type: "image", src: id ? "https://drive.google.com/thumbnail?id=" + id + "&sz=w2000" : link, caption }, tile);
      }
    });
  } catch { /* gallery sheet is optional */ }
}
let lbIndex = 0;
function showLightboxItem() {
  const item = galleryItems[lbIndex];
  if (!item) return;
  const stage = byId("lb-stage");
  stage.innerHTML = item.type === "pdf"
    ? '<iframe src="' + safe(item.src) + '" allow="autoplay"></iframe>'
    : '<img src="' + safe(item.src) + '" alt="' + safe(item.caption) + '">';
  byId("lb-caption").textContent = item.caption || "";
  byId("lb-count").textContent = (lbIndex + 1) + " / " + galleryItems.length;
}
function openLightbox(i) {
  lbIndex = i;
  byId("lightbox").hidden = false;
  document.body.style.overflow = "hidden";
  showLightboxItem();
}
function closeLightbox() {
  byId("lightbox").hidden = true;
  byId("lb-stage").innerHTML = "";
  document.body.style.overflow = "";
}
function stepLightbox(d) {
  lbIndex = (lbIndex + d + galleryItems.length) % galleryItems.length;
  showLightboxItem();
}
byId("lb-close").addEventListener("click", closeLightbox);
byId("lb-prev").addEventListener("click", e => { e.stopPropagation(); stepLightbox(-1); });
byId("lb-next").addEventListener("click", e => { e.stopPropagation(); stepLightbox(1); });
byId("lightbox").addEventListener("click", e => { if (e.target.id === "lightbox" || e.target.id === "lb-stage") closeLightbox(); });
document.addEventListener("keydown", e => {
  if (byId("lightbox").hidden) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") stepLightbox(-1);
  if (e.key === "ArrowRight") stepLightbox(1);
});
let touchX = null;
byId("lightbox").addEventListener("touchstart", e => { touchX = e.changedTouches[0].clientX; }, { passive: true });
byId("lightbox").addEventListener("touchend", e => {
  if (touchX === null) return;
  const dx = e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 45) stepLightbox(dx < 0 ? 1 : -1);
  touchX = null;
}, { passive: true });
initGallery();
loadGalleryFromSheet();

async function loadExpensesFromSheet() {
  try {
    const url = "https://docs.google.com/spreadsheets/d/" + fundraiser.paymentsSheetId +
      "/gviz/tq?tqx=out:json&sheet=Expenses&headers=1&_=" + Date.now();
    const response = await fetch(url);
    if (!response.ok) return;
    const text = await response.text();
    const json = JSON.parse(text.substring(text.indexOf("{"), text.lastIndexOf("}") + 1));
    const rows = (json.table.rows || []).map(row => {
      const cells = row.c || [];
      return {
        date: cells[0] ? String(cells[0].f || cells[0].v || "") : "",
        item: cells[1] ? String(cells[1].v || "").trim() : "",
        amount: cells[2] ? Number(cells[2].v || 0) : 0
      };
    }).filter(e => e.item && e.amount > 0);
    if (rows.length) {
      expenses = rows;
      totalSpent = rows.reduce((sum, e) => sum + e.amount, 0);
      render();
    }
  } catch { /* Keep fallback expense. */ }
}
loadExpensesFromSheet();
