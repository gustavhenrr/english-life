  // Level picker in the hero
  const select = $("lp-level");
  Object.keys(EXAMS).forEach(code => {
    const option = document.createElement("option");
    option.value = code;
    option.textContent = `${code} · ${EXAMS[code].name}`;
    select.appendChild(option);
  });
  $("lp-picker").onsubmit = e => {
    e.preventDefault();
    const code = select.value;
    location.href = currentUser()
      ? `questions.html?level=${code}`
      : "login.html?mode=signup";
  };

  // Feature tabs
  const TABS = [
    { title: "Practice by part", text: "Choose a level, a paper and a part. Answer multiple choice questions or type your answer, and see straight away whether you were right." },
    { title: "Accuracy tracker", text: "Each part shows your accuracy question by question, your overall result for the part, and your progress for every level." },
    { title: "Question bank", text: "Add the questions you want to keep. They are saved to your account, ready to practise again." },
    { title: "Your profile", text: "Set your name and a photo. Your profile appears in the sidebar on every page." }
  ];
  const tabsEl = $("lp-tabs");
  const panel = $("lp-panel");
  TABS.forEach((tab, i) => {
    const button = document.createElement("button");
    button.className = "lp-tab";
    button.type = "button";
    button.setAttribute("role", "tab");
    button.setAttribute("aria-selected", i === 0 ? "true" : "false");
    button.innerHTML = `<span class="lp-tab-num">0${i + 1}</span><strong>${escapeHtml(tab.title)}</strong>`;
    button.onclick = () => {
      tabsEl.querySelectorAll(".lp-tab").forEach(b => b.setAttribute("aria-selected", b === button ? "true" : "false"));
      panel.textContent = tab.text;
    };
    tabsEl.appendChild(button);
  });
  panel.textContent = TABS[0].text;

  // Example preview built from the real structure of B2 First, paper 1
  const pvExam = EXAMS.B2;
  const pvPaper = pvExam.papers[0];
  $("pv-title").textContent = `${pvExam.name} · ${pvPaper.name}`;
  const pvParts = $("pv-parts");
  pvPaper.parts.forEach((part, i) => {
    const row = document.createElement("div");
    row.className = "pv-row";
    row.innerHTML =
      `<span class="pv-num">${i + 1}</span>` +
      `<span>${escapeHtml(part.name)}</span>` +
      `<span class="pv-count">${escapeHtml(part.count)}</span>`;
    pvParts.appendChild(row);
  });

  // Level panels: the open one stretches sideways and shows its papers
  const lpLevels = $("lp-levels");
  const openLevel = panel => {
    const panels = [...lpLevels.querySelectorAll(".lv-panel")];
    panels.forEach((el, i) => {
      el.classList.toggle("open", el === panel);
      el.style.setProperty("--open", el === panel ? 1 : 0);
      el.style.setProperty("--after", i > panels.indexOf(panel) ? 1 : 0);   // moves along to make room
    });
  };
  Object.keys(EXAMS).forEach((code, i) => {
    const a = document.createElement("a");
    a.className = "lv-panel";
    a.href = "login.html?mode=signup";
    a.dataset.level = code;
    a.style.setProperty("--i", i);
    a.innerHTML =
      `<span class="lv-in">` +
      `<span class="lv-code">${code}</span>` +
      `<span class="lv-tag">${escapeHtml(LEVEL_TAGS[code])}</span>` +
      `<span class="lv-more">` +
        `<span class="lv-name">${escapeHtml(EXAMS[code].name)}</span>` +
        `<span class="lv-papers">${examTabs(code).map(tab => `<span>${escapeHtml(tab.name)}</span>`).join("")}</span>` +
        `<span class="lv-go">Practise ${code} →</span>` +
      `</span></span>`;
    a.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") openLevel(a); });
    a.addEventListener("focus", () => { if (a.matches(":focus-visible")) openLevel(a); });
    // On a touch screen the first tap opens the panel, the second follows the link
    a.addEventListener("click", e => {
      if (!a.classList.contains("open")) { e.preventDefault(); openLevel(a); }
    });
    lpLevels.appendChild(a);
  });
  openLevel(lpLevels.firstElementChild);

  // The panels follow the window straight away while it is resized
  let resizeTimer = 0;
  window.addEventListener("resize", () => {
    lpLevels.classList.add("resizing");
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => lpLevels.classList.remove("resizing"), 150);
  });

  // The panels stretch out from the left the first time they come into view
  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    lpLevels.classList.add("waiting");
    const seen = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      lpLevels.classList.remove("waiting");
      seen.disconnect();
    }, { threshold: .25 });
    seen.observe(lpLevels);
  }

  // Signed-in visitors see the way into the site instead of sign-up
  if (currentUser()) {
    document.querySelectorAll('[data-auth="out"]').forEach(el => { el.hidden = true; });
    document.querySelectorAll('[data-auth="in"]').forEach(el => { el.hidden = false; });
    document.querySelectorAll(".lv-panel").forEach(el => { el.href = "questions.html?level=" + el.dataset.level; });
  }
