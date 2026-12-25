/* Daisy fundraiser content. Add new verified payments to donations below. */
const fundraiser = {
  puppyName: "Daisy",
  targetAmount: 30000,
  totalSpent: 0,
  upiIds: ["7019920800@ptyes", "8768244559@ybl"],
  lastUpdated: "25 Dec 2026",
  donations: [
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
    { donor: "Saptarshi Ghosh", amount: 500, date: "25 Dec 2026, 11:59 AM" }
  ]
};
const amountRaised = fundraiser.donations.reduce((sum, item) => sum + Number(item.amount || 0), 0);
const inr = value => new Intl.NumberFormat("en-IN", {style:"currency",currency:"INR",maximumFractionDigits:0}).format(Number(value)||0);
const safe = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

function render(){
  const count=fundraiser.donations.length;
  const percent=fundraiser.targetAmount ? Math.min(100,amountRaised/fundraiser.targetAmount*100):0;
  document.getElementById("raised-amount").textContent=inr(amountRaised);
  document.getElementById("progress-percent").textContent=Math.round(percent)+"% raised";
  document.getElementById("remaining-amount").textContent=inr(Math.max(0,fundraiser.targetAmount-amountRaised))+" to go";
  document.getElementById("progress-fill").style.width=percent+"%";
  document.getElementById("progress-bar").setAttribute("aria-valuenow",String(Math.round(percent)));
  document.getElementById("contrib-count").textContent=count;
  document.getElementById("history-count").textContent=count;
  document.getElementById("history-total").textContent=inr(amountRaised);
  document.getElementById("history-subtitle").textContent=count+" contributions";
  document.getElementById("donation-total").textContent=inr(amountRaised);
  document.getElementById("total-spent").textContent=inr(fundraiser.totalSpent);
  document.getElementById("balance-remaining").textContent=inr(amountRaised-fundraiser.totalSpent);
  document.getElementById("last-updated").textContent=fundraiser.lastUpdated;
  document.getElementById("donation-rows").innerHTML=fundraiser.donations.slice().reverse().map(d=>`<tr><td>${safe(d.donor||"Anonymous")}</td><td>${safe(d.date||"")}</td><td>${inr(d.amount)}</td></tr>`).join("");
}
function showPanel(name){
  document.querySelectorAll(".tab").forEach(tab=>{
    const active=tab.dataset.panel===name;
    tab.classList.toggle("active",active);
    tab.setAttribute("aria-selected",String(active));
  });
  document.querySelectorAll(".panel").forEach(panel=>{
    const active=panel.id==="panel-"+name;
    panel.hidden=!active;
    panel.classList.toggle("active",active);
  });
}
document.querySelectorAll(".tab").forEach(tab=>tab.addEventListener("click",()=>showPanel(tab.dataset.panel)));
document.querySelectorAll("[data-go]").forEach(button=>button.addEventListener("click",()=>showPanel(button.dataset.go)));
document.querySelectorAll("[data-copy]").forEach(button=>button.addEventListener("click",async()=>{
  try{await navigator.clipboard.writeText(button.dataset.copy);showToast("UPI ID copied");}
  catch{showToast("Copy not available — please copy the UPI ID manually");}
}));
function showToast(message){
  const toast=document.getElementById("toast");
  toast.textContent=message;toast.classList.add("show");
  window.setTimeout(()=>toast.classList.remove("show"),2000);
}
render();
