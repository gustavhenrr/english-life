// Only a signed-in Plus account sees this page; everyone else is sent to the plans page
(async () => {
  if (!savedSession()) {
    location.replace("login.html");
    return;
  }
  const plan = await fetchPlan();
  if (plan !== "plus") {
    location.replace("assinar.html");
    return;
  }
  document.getElementById("thanks-body").style.display = "";
})();
