let currentLevel = null;
let currentPaper = 0;

function partLink(p, q, part) {
  let status;
  let active;
  if (part.sets) {
    let done = 0;
    for (let s = 1; s <= part.sets; s++) {
      if (setSummary(currentLevel, p, slotKey(q, s)).done) done += 1;
    }
    status = `${done} of ${part.sets} sets done`;
    active = done > 0;
  } else {
    const count = getItems(currentLevel, p, q).length;
    status = `${count} added`;
    active = count > 0;
  }
  const row = document.createElement("div");
  row.className = "set-row";
  const link = document.createElement("a");
  link.className = "part-link";
  link.href = `part.html?level=${currentLevel}&paper=${p}&part=${q}`;
  link.innerHTML =
    `<span class="part-num">${q + 1}</span>` +
    `<div class="part-info"><h2>${escapeHtml(part.name)}</h2>` +
    `<div class="hint">Official format: ${escapeHtml(part.count)}</div></div>` +
    `<span class="badge ${active ? "" : "empty"}">${status}</span>`;
  row.appendChild(link);

  // Clears the whole part: all its sets (or questions) and their counted results.
  // The confirmation is drawn on the page, because native confirm() dialogs are blocked inside artifacts.
  const button = document.createElement("button");
  button.type = "button";
  button.className = "btn small restart";
  button.textContent = "Restart Part";
  button.onclick = () => {
    button.style.display = "none";
    const ask = document.createElement("div");
    ask.className = "restart-ask";
    ask.innerHTML = `<span>Clear all answers in this part?</span>`;
    const yes = document.createElement("button");
    yes.type = "button";
    yes.className = "btn small restart";
    yes.textContent = "Yes, restart";
    yes.onclick = () => {
      restartPart(currentLevel, p, q, part.sets || 0);
      showPaper(currentPaper);
    };
    const no = document.createElement("button");
    no.type = "button";
    no.className = "btn small";
    no.textContent = "Cancel";
    no.onclick = () => { ask.remove(); button.style.display = ""; };
    ask.append(yes, no);
    row.appendChild(ask);
  };
  row.appendChild(button);
  return row;
}

function infoCell(label, value) {
  return `<div class="info-cell"><span>${label}</span><strong>${escapeHtml(value)}</strong></div>`;
}

function showPaper(index) {
  currentPaper = index;
  const paper = examTabs(currentLevel)[index];

  document.querySelectorAll(".tab").forEach((tab, i) => {
    tab.setAttribute("aria-selected", i === index ? "true" : "false");
  });

  $("paper-info").innerHTML =
    infoCell("Time", paper.time) +
    infoCell("Total per paper", paper.total);

  const panel = $("paper");
  panel.innerHTML = "";
  EXAMS[currentLevel].papers[paper.p].parts.forEach((part, q) => {
    if (q >= paper.from && q < paper.to) panel.appendChild(partLink(paper.p, q, part));
  });
}

function init() {
  const exam = EXAMS[currentLevel];
  $("crumb-level").textContent = exam.name;
  $("exam-title").textContent = `${exam.name} · Parts`;

  const tabs = $("tabs");
  tabs.innerHTML = "";
  examTabs(currentLevel).forEach((paper, i) => {
    const tab = document.createElement("button");
    tab.className = "tab";
    tab.setAttribute("role", "tab");
    tab.type = "button";
    tab.textContent = `Paper ${i + 1}: ${paper.name}`;
    tab.onclick = () => showPaper(i);
    tabs.appendChild(tab);
  });

  showPaper(0);
}

/* START */
currentLevel = getLevel();
if (currentLevel) {
  renderSidebar(currentLevel);
  init();
  window.addEventListener("progresschange", () => showPaper(currentPaper));
} else {
  location.replace("index.html");
}
