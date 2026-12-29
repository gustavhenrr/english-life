  renderSidebar(null);

  // Greeting uses the name from the profile

function renderHome() {
  // Totals across all levels
  let correctAll = 0, totalAll = 0;
  Object.keys(EXAMS).forEach(code => {
    const s = levelStats(code);
    correctAll += s.correct;
    totalAll += s.total;
  });
  $("stat-total").textContent = totalAll;
  $("stat-accuracy").textContent = totalAll ? Math.round((correctAll / totalAll) * 100) + "%" : "–";

  // One card per level, with its own accuracy bar
  // One colour per level for its progress bar
  const LEVEL_COLORS = { A2: "#c8102e", B1: "#4b5563", B2: "#e9a23b", C1: "#3b82f6", C2: "#e4572e" };

  const grid = $("level-grid");
  grid.innerHTML = "";
  Object.keys(EXAMS).forEach((code, i) => {
    const exam = EXAMS[code];
    const papers = exam.papers.length;
    const parts = exam.papers.reduce((n, paper) => n + paper.parts.length, 0);
    const s = levelStats(code);
    const pct = s.total ? Math.round((s.correct / s.total) * 100) : 0;
    const detail = s.total
      ? `${pct}% accuracy · ${s.correct} of ${s.total} correct`
      : "No answers yet";

    const card = document.createElement("button");
    card.className = "step";
    card.type = "button";
    card.style.setProperty("--i", i);
    card.innerHTML =
      `<span class="step-flag" aria-hidden="true"></span>` +
      `<span class="step-code">${code}</span>` +
      `<span class="step-name">${escapeHtml(exam.name.replace(code + " ", ""))}</span>` +
      `<span class="meter" aria-hidden="true"><span style="width:${pct}%"></span></span>` +
      `<span class="step-note">${s.total ? pct + "% correct" : "Not started"}</span>`;
    card.onclick = () => { location.href = "questions.html?level=" + code; };
    grid.appendChild(card);
  });
}

renderHome();
window.addEventListener("progresschange", renderHome);
