renderSidebar(null);

/* Plan buttons: go to the PerfectPay checkout of each period when its link is set */
const CHECKOUT = {
  monthly: PLUS_CHECKOUT_URL,
  quarterly: PLUS_CHECKOUT_QUARTERLY_URL,
  yearly: PLUS_CHECKOUT_YEARLY_URL
};
document.querySelectorAll(".plan-btn").forEach(btn => {
  const url = CHECKOUT[btn.dataset.plan];
  if (url) {
    btn.href = url;
  } else {
    btn.textContent = "Coming soon";
    btn.classList.add("disabled");
    btn.setAttribute("aria-disabled", "true");
    btn.addEventListener("click", e => e.preventDefault());
  }
});
