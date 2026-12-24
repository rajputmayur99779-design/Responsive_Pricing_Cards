// Monthly / yearly pricing toggle
const billingButtons = {
  monthly: document.getElementById("monthly"),
  yearly: document.getElementById("yearly")
};
const prices = document.querySelectorAll(".price");
const units = document.querySelectorAll(".price-unit");
const annualHints = document.querySelectorAll(".annual-hint");
const billingNote = document.getElementById("billing-note");

function setBillingPeriod(period) {
  prices.forEach((price) => {
    price.textContent = price.dataset[period];
  });

  units.forEach((unit) => {
    unit.textContent = period === "monthly" ? "per month" : "per year";
  });

  annualHints.forEach((hint) => {
    hint.style.visibility = period === "monthly" ? "visible" : "hidden";
  });

  Object.entries(billingButtons).forEach(([key, button]) => {
    const selected = key === period;
    button.classList.toggle("active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });

  billingNote.textContent = period === "monthly"
    ? "Billed monthly. Cancel anytime."
    : "Billed annually. Save 20% compared with monthly billing.";
}

billingButtons.monthly.addEventListener("click", () => setBillingPeriod("monthly"));
billingButtons.yearly.addEventListener("click", () => setBillingPeriod("yearly"));

// Ensure the initial view and accessibility state are in sync.
setBillingPeriod("monthly");


/* Plan CTA: show a clear confirmation dialog (demo only; no payment backend). */
const planDialog = document.getElementById("plan-dialog");
const selectedPlan = document.getElementById("selected-plan");
const closeDialog = () => {
  if (planDialog.open) planDialog.close();
};

document.querySelectorAll(".choose-plan").forEach((button) => {
  button.addEventListener("click", () => {
    selectedPlan.textContent = button.dataset.plan;
    if (typeof planDialog.showModal === "function") {
      planDialog.showModal();
    } else {
      window.alert(`You selected the ${button.dataset.plan} plan. This is a front-end demo.`);
    }
  });
});

document.getElementById("dialog-close").addEventListener("click", closeDialog);
document.getElementById("dialog-ok").addEventListener("click", closeDialog);
planDialog.addEventListener("click", (event) => {
  if (event.target === planDialog) closeDialog();
});
