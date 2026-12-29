const level = getLevel();
const params = new URLSearchParams(location.search);
const p = Number(params.get("paper"));
const q = Number(params.get("part"));
const paper = level ? EXAMS[level].papers[p] : undefined;
const part = paper ? paper.parts[q] : undefined;

// Parts with sets (Reading Part 1) open a list of sets first, then one set of questions
const SET_COUNT = part && part.sets ? part.sets : 0;
let set = 0;
let inSet = false;

function readSet() {
  set = Number(new URLSearchParams(location.search).get("set")) || 0;
  inSet = SET_COUNT > 0 && set >= 1 && set <= SET_COUNT;
}
readSet();

// Index of the question whose tab is open
let activeTab = 0;

function currentSlot() {
  return inSet ? slotKey(q, set) : q;
}

function setUrl(setNo) {
  return `part.html?level=${level}&paper=${p}&part=${q}&set=${setNo}`;
}

/* Previous and next set: a bar that stays at the top of the screen while the set scrolls, and a bar at the end of the set
   without the previous button. At the end, "Next set" appears only after the set is concluded */
function renderSetNav() {
  const step = (setNo, label, look = "btn ghost") => setNo >= 1 && setNo <= SET_COUNT
    ? `<a class="${look}" href="${setUrl(setNo)}">${label}</a>`
    : `<span class="btn ghost off" aria-disabled="true">${label}</span>`;
  const done = inSet && setResult(getItems(level, p, currentSlot())).done;
  for (const id of ["set-nav", "set-nav-bottom"]) {
    const bottom = id === "set-nav-bottom";
    $(id).hidden = !inSet;
    if (inSet) $(id).innerHTML = (bottom ? `<span class="btn ghost" style="visibility:hidden" aria-hidden="true">← Previous set</span>` : step(set - 1, "← Previous set")) +
      `<span class="set-pos">Set ${set} of ${SET_COUNT}</span>` +
      (bottom && !done ? `<span class="btn" style="visibility:hidden" aria-hidden="true">Next set →</span>` : step(set + 1, "Next set →", bottom ? "btn" : "btn ghost"));
  }
}

/* Opens the set (or the list of sets) in the address without loading the page again */
function showAddress() {
  document.querySelectorAll("audio").forEach(audio => audio.pause());
  document.querySelectorAll(".modal-backdrop").forEach(modal => modal.remove());
  readSet();
  activeTab = 0;
  renderPage();
  window.scrollTo({ top: 0, behavior: "instant" });
}

/* Every link to a set of this part (list, previous, next, results) changes the set in place */
function followSetLink(event) {
  const link = event.target.closest("a[href]");
  if (!link || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const url = new URL(link.href);
  const query = url.searchParams;
  if (url.pathname !== location.pathname || query.get("level") !== level ||
      query.get("paper") !== String(p) || query.get("part") !== String(q)) return;
  event.preventDefault();
  if (document.activeElement) document.activeElement.blur();   // keeps the text being typed
  history.pushState(null, "", url.href);
  showAddress();
}

/* Refreshes only the conclude bar (its count and enabled button), without rebuilding the page */
function refreshConclude() {
  const bar = document.querySelector("#part .panel.conclude");
  if (bar) bar.replaceWith(concludeBar(setResult(getItems(level, p, slotKey(q, set)))));
}

function giveAnswer(item, value, wrap) {
  if (SET_COUNT) {
    // Inside a set the choice can be changed until the set is concluded.
    // Only the chosen option and the conclude bar are updated, so the page does not flicker or jump
    if (item.done) return;
    item.given = value;
    saveStore();
    if (wrap && wrap.querySelector(".option")) {
      wrap.querySelectorAll(".option").forEach(b => b.classList.toggle("chosen", b.dataset.opt === value));
      wrap.classList.remove("missing");
      refreshConclude();
    } else {
      renderPage();
    }
    return;
  }
  if (item.given !== undefined) return;
  item.given = value;
  item.stats = item.stats || { correct: 0, total: 0 };
  item.stats.total += 1;
  if (isRightAnswer(item)) item.stats.correct += 1;
  saveStore();
  renderPage();
}

function tabButton(label, selected, onClick) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "tab";
  button.setAttribute("role", "tab");
  button.setAttribute("aria-selected", selected ? "true" : "false");
  button.textContent = label;
  button.onclick = onClick;
  return button;
}

/* Speaking: example answers stay closed until the learner asks for them */
function exampleAnswers(item) {
  if (!item.examples || !item.examples.length) return "";
  const rows = item.examples.map(([question, lines]) =>
    `<p><strong>${escapeHtml(question)}</strong>${lines.map(line => `<br>${escapeHtml(line)}`).join("")}</p>`).join("");
  return `<details class="examples"><summary>Show example answers</summary>${rows}</details>`;
}

/* Writing: the task and a text box with a word counter. Speaking: the examiner's questions */
function buildOpenTask(item, locked) {
  const wrap = document.createElement("div");
  wrap.className = "question";
  // "images" holds photographs to compare, shown side by side (one under the other on a phone)
  const pictures = item.images
    ? `<div class="task-pair${item.images.length === 3 ? " three" : ""}">${item.images.map((src, k) => { const img = `<img class="task-img" src="${escapeHtml(src)}" alt="${escapeHtml(item.alts[k])}">`; return item.letters ? `<figure class="task-fig">${img}<figcaption>${"ABCD"[k]}</figcaption></figure>` : img; }).join("")}</div>`
    : item.image
    ? `<img class="task-img" src="${escapeHtml(item.image)}" alt="${escapeHtml(item.alt || "")}">`
    : "";
  if (item.kind === "speaking") {
    wrap.innerHTML =
      `<strong>${escapeHtml(item.prompt)}</strong>` +
      `<div class="passage spoken">${escapeHtml(item.passage)}</div>` +
      pictures +
      (item.questions.length
        ? `<ol class="spoken-list">${item.questions.map(text => `<li>${escapeHtml(text)}</li>`).join("")}</ol>` : "") +
      exampleAnswers(item);
    return wrap;
  }
  wrap.innerHTML =
    `<div class="passage">${escapeHtml(item.passage)}</div>` +
    pictures +
    `<strong>${escapeHtml(item.prompt)}</strong>` +
    `<textarea class="writing-box" rows="9" maxlength="3000" aria-label="Your ${escapeHtml(item.label.toLowerCase())}" ` +
    `placeholder="Write your ${escapeHtml(item.label.toLowerCase())} here"${locked ? " disabled" : ""}></textarea>` +
    `<div class="word-count" aria-live="polite"></div>`;
  const box = wrap.querySelector("textarea");
  const counter = wrap.querySelector(".word-count");
  box.value = item.given || "";
  const count = () => {
    const words = wordCount(box.value);
    counter.textContent = `${words} ${words === 1 ? "word" : "words"} · aim for ${item.min} to ${item.max}`;
    counter.classList.toggle("enough", words >= item.min);
  };
  count();
  if (!locked) {
    box.oninput = () => {
      if (box.value.trim()) item.given = box.value;
      else delete item.given;
      count();
      if (isAnswered(item)) wrap.classList.remove("missing");
      refreshConclude();
      // Saved shortly after the last key, so the text is not lost if the page is closed
      clearTimeout(box.saveTimer);
      box.saveTimer = setTimeout(saveStore, 400);
    };
    box.onchange = saveStore;
  }
  return wrap;
}

/* The instruction of the part, worded as in the exam paper. It is shown only above the questions of a set.
   {q} becomes the question numbers and {abc} the letters of the options, as they are in this set.
   A2 and B1 papers carry the numbers in the heading ("Questions 1–6"); the others have them in the sentence */
function commandBox(items) {
  const numbers = `1–${items.length}`;
  const options = items[0].options || [];
  const lastLetter = (String(options[options.length - 1] || "").match(/^([A-Z])(?= –|$)/) || [])[1];
  const text = part.command.replace(/\{q\}/g, numbers).replace(/ \{abc\}/g, lastLetter ? ` A–${lastLetter}` : "");
  const numbered = (level === "A2" || level === "B1") && !isOpenTask(items[0]);
  const box = document.createElement("div");
  box.className = "panel command";
  box.innerHTML = `<h2>${numbered ? `Questions ${numbers}` : "Instructions"}</h2><p>${escapeHtml(text)}</p>`;
  return box;
}

/* One picture of a question. The file holds the whole set: a row for each question, with pictures A, B and C.
   "rows" is the number of questions in the file (5 when it is not given) */
function optionPicture(item, k) {
  const rows = item.rows || 5;
  return `<span class="option-pic" role="img" aria-label="${escapeHtml(item.alts[k])}" ` +
    `style="background-image:url('${escapeHtml(item.pictures)}');background-size:300% ${rows * 100}%;background-position:${k * 50}% ${item.row * 100 / (rows - 1)}%"></span>`;
}

/* The recording of a Listening set, or a notice while it has not been added yet.
   "recordings" in the part lists the sets that have one: audio/<level>-listening-p<part>/s01.mp3 (or the file type in "audio").
   With "extracts" each set has several recordings: s01-1, s01-2…, each shown with its own questions */
function audioTag(extract) {
  const name = `s${String(set).padStart(2, "0")}${extract ? `-${extract}` : ""}`;
  return `<audio controls preload="metadata" src="audio/${level.toLowerCase()}-listening-p${q + 1}/${name}.${part.audio || "mp3"}"></audio>`;
}

function recordingBox() {
  const box = document.createElement("div");
  box.className = "panel recording";
  box.innerHTML = `<h2>Recording</h2>` + (hasRecording()
    ? audioTag() + `<p class="meta">In the exam you hear each recording twice.</p>`
    : `<p>The recording for this set will be added soon. You can read the questions now.</p>`);
  return box;
}

/* True for every part without recordings, so only a Listening set can be waiting for one */
function hasRecording() {
  return !part.recordings || part.recordings.includes(set);
}

/* ---------- Answers inside the text ----------
   Which parts are answered in the gaps, by level, paper and part (counted from 0):
   "pick" a word from a menu, "type" a word, "drag" a sentence or paragraph, "sentence" a gap inside each question */
const GAP_PARTS = {
  A2: { "0.3": "pick", "0.4": "type" },
  B1: { "0.3": "drag", "0.4": "pick", "0.5": "type", "2.2": "sentence" },
  B2: { "0.0": "pick", "0.1": "type", "0.2": "type", "0.3": "sentence", "0.5": "drag", "2.1": "sentence" },
  C1: { "0.0": "pick", "0.1": "type", "0.2": "type", "0.3": "sentence", "0.6": "drag", "2.1": "sentence" },
  C2: { "0.0": "pick", "0.1": "type", "0.2": "type", "0.3": "sentence", "0.5": "drag", "2.1": "sentence" },
};
const GAP_MODE = part ? (GAP_PARTS[level] || {})[`${p}.${q}`] : undefined;

/* The box grows with its text and pushes the words after it along, up to the width of the line */
const boxRuler = document.createElement("canvas").getContext("2d");
function growBox(input) {
  if (!input.isConnected) return;
  const look = getComputedStyle(input);
  boxRuler.font = `${look.fontStyle} ${look.fontWeight} ${look.fontSize} ${look.fontFamily}`;
  const edges = ["paddingLeft", "paddingRight", "borderLeftWidth", "borderRightWidth"]
    .reduce((sum, side) => sum + parseFloat(look[side]), 0);
  // The smallest width comes from the style sheet
  if (input.closest(".answer-row")) return;   // already as wide as the page
  input.style.width = `${Math.ceil(boxRuler.measureText(input.value).width + edges + 6)}px`;
}
function growBoxes() {
  document.querySelectorAll(".gap-type, .typed").forEach(growBox);
}
if (document.fonts) document.fonts.addEventListener("loadingdone", growBoxes);

/* Saves what is typed without rebuilding the page, so the other gaps keep their text */
function bindTyped(input, item, wrap) {
  input.oninput = () => {
    growBox(input);
    const value = input.value.trim();
    if (value) item.given = value;
    else delete item.given;
    if (value) wrap.classList.remove("missing");
    refreshConclude();
  };
  input.onchange = saveStore;
}

/* A finished gap: the right answer in green, or the wrong one crossed out with the right one after it */
function gapResult(item, reveal) {
  const given = escapeHtml(item.given === undefined ? "" : item.given);
  if (!reveal || !hasKey(item)) return `<span class="gap-done">${given}</span>`;
  if (isRightAnswer(item)) return `<span class="gap-done right">${given} ✓</span>`;
  return `<span class="gap-done wrong"><s>${given}</s></span> <span class="gap-done right">${escapeHtml(item.answer)}</span>`;
}

/* The text of the set, with every "(1) ____" turned into the place of its answer */
function buildGapText(items, done) {
  const box = document.createElement("div");
  box.className = "gap-text" + (GAP_MODE === "drag" ? " dnd" : "") + (done ? " done" : "");
  const [text, listed] = items[0].passage.split(/\n+The missing paragraphs\n+/);
  const passage = document.createElement("div");
  passage.className = "passage";
  // A gap for a whole paragraph is a block of its own, so the blank lines around it are not needed
  passage.innerHTML = escapeHtml(text).replace(listed ? /\n*\((\d+)\)\s*_{3,}\n*/g : /\((\d+)\)\s*_{3,}/g, (_, n) =>
    `<span class="gap" data-q="${n - 1}"><span class="gap-n">${n}</span></span>`);
  box.appendChild(passage);
  const gaps = items.map((_, i) => passage.querySelector(`.gap[data-q="${i}"]`));

  if (GAP_MODE === "drag") {
    buildDrag(box, items, gaps, listed, done);
    return box;
  }
  items.forEach((item, i) => {
    const gap = gaps[i];
    if (done) {
      gap.insertAdjacentHTML("beforeend", gapResult(item, true));
      return;
    }
    if (GAP_MODE === "pick") {
      const select = document.createElement("select");
      select.className = "gap-pick";
      select.setAttribute("aria-label", `Gap ${i + 1}`);
      select.innerHTML = `<option value="">Choose</option>` +
        item.options.map(o => `<option value="${escapeHtml(o)}"${o === item.given ? " selected" : ""}>${escapeHtml(o)}</option>`).join("");
      const look = () => gap.classList.toggle("filled", !!select.value);
      look();
      select.onchange = () => {
        if (select.value) item.given = select.value;
        else delete item.given;
        look();
        gap.classList.remove("missing");
        saveStore();
        refreshConclude();
      };
      gap.appendChild(select);
    } else {
      const input = document.createElement("input");
      input.className = "gap-type";
      input.type = "text";
      input.value = item.given || "";
      input.setAttribute("aria-label", `Gap ${i + 1}`);
      for (const name of ["autocomplete", "autocapitalize", "autocorrect"]) input.setAttribute(name, "off");
      input.spellcheck = false;
      bindTyped(input, item, gap);
      gap.appendChild(input);
    }
  });
  return box;
}

/* Sentences and paragraphs to drag into the gaps. With a mouse the whole card is dragged; on a touch
   screen the handle is, so the page still scrolls. A click on a card and then on a gap does the same */
function buildDrag(box, items, gaps, listed, done) {
  const options = items[0].options;
  const letterOf = o => o.split(" – ")[0];
  // The options of the paragraph parts are shortened, and the full paragraphs come after the text
  const full = {};
  (listed || "").split(/\n\n+/).forEach(block => {
    const m = block.match(/^([A-Z]) – ([\s\S]+)$/);
    if (m) full[m[1]] = m[2].trim();
  });
  const textOf = o => full[letterOf(o)] || o.slice(letterOf(o).length + 3);
  const kind = listed ? "paragraph" : "sentence";
  if (listed) box.classList.add("long");
  const piece = o => `<b class="piece-letter">${escapeHtml(letterOf(o))}</b><span class="piece-text">${escapeHtml(textOf(o))}</span>`;

  if (done) {
    gaps.forEach((gap, i) => {
      const item = items[i];
      const right = isRightAnswer(item);
      gap.classList.add("filled", !hasKey(item) ? "neutral" : right ? "right" : "wrong");
      if (item.given !== undefined) gap.insertAdjacentHTML("beforeend", piece(item.given));
      if (hasKey(item) && !right) {
        gap.insertAdjacentHTML("afterend", `<span class="gap filled right"><span class="gap-n">${i + 1}</span>${piece(item.answer)}</span>`);
      }
    });
    return;
  }

  const bank = document.createElement("div");
  bank.className = "bank";
  bank.innerHTML = `<p class="bank-help">Drag each ${kind} to its gap, or click it and then click the gap.</p><div class="bank-cards"></div>`;
  const cards = options.map(o => {
    const card = document.createElement("div");
    card.className = "piece";
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.innerHTML = `<span class="piece-grip" aria-hidden="true"></span>${piece(o)}<span class="piece-used"></span>`;
    bank.querySelector(".bank-cards").appendChild(card);
    return card;
  });
  box.appendChild(bank);

  let picked = null;   // the option chosen with a click, waiting for its gap
  const paint = () => {
    gaps.forEach((gap, i) => {
      const given = items[i].given;
      gap.classList.toggle("filled", given !== undefined);
      gap.classList.toggle("waiting", picked !== null);
      gap.tabIndex = 0;
      gap.setAttribute("role", "button");
      gap.setAttribute("aria-label", given === undefined ? `Gap ${i + 1}, empty` : `Gap ${i + 1}: ${textOf(given)}`);
      gap.innerHTML = `<span class="gap-n">${i + 1}</span>` + (given === undefined
        ? `<span class="gap-empty">${picked !== null ? `Put ${escapeHtml(letterOf(picked))} here` : `Drop a ${kind} here`}</span>`
        : piece(given) + `<button class="gap-clear" type="button" aria-label="Take ${escapeHtml(letterOf(given))} out of gap ${i + 1}">×</button>`);
    });
    options.forEach((o, k) => {
      const at = items.findIndex(item => item.given === o);
      cards[k].classList.toggle("used", at >= 0);
      cards[k].classList.toggle("picked", picked === o);
      cards[k].setAttribute("aria-pressed", picked === o ? "true" : "false");
      cards[k].querySelector(".piece-used").textContent = at >= 0 ? `In gap ${at + 1}` : "";
    });
  };
  const place = (option, i) => {
    // Each piece is used once: it leaves the gap where it was, and what was in the new gap goes back to the list
    items.forEach(item => { if (item.given === option) delete item.given; });
    if (i >= 0) {
      items[i].given = option;
      gaps[i].classList.remove("missing");
    }
    picked = null;
    saveStore();
    paint();
    refreshConclude();
  };

  let justDragged = false;
  const startDrag = (event, option, source) => {
    if (event.button || event.target.closest(".gap-clear")) return;
    const touch = event.pointerType !== "mouse";
    if (touch && !event.target.closest(".piece-grip")) return;
    const from = { x: event.clientX, y: event.clientY };
    let ghost = null, over = -1, point = from, frame = 0;
    const gapAt = () => {
      const el = document.elementFromPoint(point.x, point.y);
      return el ? gaps.indexOf(el.closest(".gap")) : -1;
    };
    const follow = () => {
      ghost.style.transform = `translate(${point.x + 12}px, ${point.y + 12}px)`;
      over = gapAt();
      gaps.forEach((gap, i) => gap.classList.toggle("over", i === over));
    };
    // The page scrolls by itself while a piece is held near the top or the bottom of the screen
    let last = 0;
    const scroll = now => {
      const ms = last && now ? Math.min(now - last, 50) : 16.7;   // same speed on 60 Hz and 120 Hz screens
      last = now || 0;
      const edge = 90;
      const step = point.y < edge ? point.y - edge : point.y > innerHeight - edge ? point.y - innerHeight + edge : 0;
      if (step) { window.scrollBy({ top: step / 6 * ms / 16.7, behavior: "instant" }); follow(); }
      frame = requestAnimationFrame(scroll);
    };
    const move = e => {
      point = { x: e.clientX, y: e.clientY };
      if (!ghost) {
        if (Math.hypot(point.x - from.x, point.y - from.y) < 6) return;
        ghost = document.createElement("div");
        ghost.className = "piece ghost";
        ghost.innerHTML = piece(option);
        document.body.appendChild(ghost);
        document.body.classList.add("dragging");
        source.classList.add("lifted");
        scroll();
      }
      e.preventDefault();
      follow();
    };
    const end = e => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", end);
      window.removeEventListener("pointercancel", end);
      if (!ghost) return;
      cancelAnimationFrame(frame);
      ghost.remove();
      document.body.classList.remove("dragging");
      source.classList.remove("lifted");
      gaps.forEach(gap => gap.classList.remove("over"));
      justDragged = true;
      setTimeout(() => { justDragged = false; }, 0);
      if (e.type === "pointercancel") return;
      if (over >= 0) place(option, over);
      else if (gaps.includes(source)) place(option, -1);   // dropped outside the text: back to the list
    };
    window.addEventListener("pointermove", move, { passive: false });
    window.addEventListener("pointerup", end);
    window.addEventListener("pointercancel", end);
  };
  const onKey = (el, act) => el.addEventListener("keydown", e => {
    if (e.target === el && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); act(e); }
  });
  options.forEach((o, k) => {
    const pick = () => { if (!justDragged) { picked = picked === o ? null : o; paint(); } };
    cards[k].addEventListener("pointerdown", e => startDrag(e, o, cards[k]));
    cards[k].addEventListener("click", pick);
    onKey(cards[k], pick);
  });
  gaps.forEach((gap, i) => {
    const press = e => {
      if (justDragged) return;
      if (e.target.closest(".gap-clear")) place(items[i].given, -1);
      else if (picked !== null) place(picked, i);
      else if (items[i].given !== undefined) { picked = items[i].given; paint(); }
    };
    gap.addEventListener("pointerdown", e => { if (items[i].given !== undefined) startDrag(e, items[i].given, gap); });
    gap.addEventListener("click", press);
    onKey(gap, press);
  });
  paint();
}

/* Several recordings in one set: each one is followed by its own questions */
function buildExtracts(items, done) {
  const starts = items.map((item, i) => (/^Extract \d+/.test(item.passage || "") ? i : -1)).filter(i => i >= 0);
  return starts.map((from, k) => {
    const block = document.createElement("div");
    block.className = "panel question-block extract";
    block.innerHTML = `<h2>Extract ${k + 1}</h2>` + (hasRecording() ? audioTag(k + 1) : "");
    items.slice(from, starts[k + 1]).forEach((item, j) => block.appendChild(buildQuestion(item, from + j, done, done)));
    return block;
  });
}

function buildQuestion(item, i, reveal = true, locked = item.given !== undefined) {
  if (isOpenTask(item)) return buildOpenTask(item, locked);
  reveal = reveal && hasKey(item);
  const wrap = document.createElement("div");
  wrap.className = "question";
  wrap.dataset.q = i;
  const given = item.given;
  const answered = given !== undefined;
  const correct = answered && isRightAnswer(item);
  const rightText = String(item.answer).trim().toLowerCase();

  const picture = item.image
    ? `<img class="notice-img" src="${escapeHtml(item.image)}" alt="" loading="lazy">`
    : "";
  const passage = item.passage
    ? `<div class="passage">${escapeHtml(part.extracts ? item.passage.replace(/^Extract \d+\n/, "") : item.passage)}</div>`
    : "";

  let input;
  const typedBox = `<input class="typed" type="text" placeholder="${part.hint || (part.recordings ? "Type your answer" : "Type one word")}" aria-label="Answer to question ${i + 1}" ` +
    `autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" ` +
    `value="${answered ? escapeHtml(given) : ""}"${locked ? " disabled" : ""}>`;
  // The gap of the sentence itself is the place to write
  const inSentence = GAP_MODE === "sentence" && /_{3,}/.test(item.prompt);
  if (item.options && item.options.length) {
    const layout = item.pictures ? " pictures" : item.options.length > 4 ? " many" : "";
    input = `<div class="options${layout}">` + item.options.map((o, k) => {
      let cls = "option";
      if (reveal && answered && String(o).trim().toLowerCase() === rightText) cls += " right";
      else if (reveal && answered && o === given) cls += " wrong";
      else if (!reveal && answered && o === given) cls += " chosen";
      return `<button class="${cls}" type="button" data-opt="${escapeHtml(o)}"${locked ? " disabled" : ""}>${escapeHtml(o)}${item.captions ? " · " + escapeHtml(item.captions[k]) : ""}${item.pictures ? optionPicture(item, k) : ""}</button>`;
    }).join("") + `</div>`;
  } else if (SET_COUNT) {
    // Inside a set every gap stays open for changes until the set is concluded
    input = inSentence ? "" : `<div class="answer-row">${typedBox}</div>`;
  } else {
    input = `<div class="answer-row">` +
      `<input id="typed" placeholder="Type your answer"` +
      (answered ? ` value="${escapeHtml(given)}" disabled` : "") + `>` +
      (answered ? "" : `<button class="btn" id="check" type="button">Check</button>`) +
      `</div>`;
  }

  const verdict = reveal && answered
    ? `<div class="verdict ${correct ? "right" : "wrong"}">` +
      (correct ? "Correct." : `Not quite. The answer is: ${escapeHtml(item.answer)}.`) +
      `</div>`
    : "";
  const explanation = reveal && answered && item.explanation
    ? `<div class="meta">${escapeHtml(item.explanation)}</div>`
    : "";

  wrap.innerHTML =
    `<div class="item-head">` +
    `<div>${picture}${passage}` + (inSentence
      ? `<p class="gap-sentence${reveal && answered ? (correct ? " right" : " wrong") : ""}"><strong>${i + 1}</strong> ` +
        `<span>${escapeHtml(item.prompt).replace(/_{3,}/, () => typedBox)}</span></p>`
      : `<strong>Question ${i + 1}: ${escapeHtml(item.prompt)}</strong>`) +
    input + verdict + explanation + `</div>` +
    `</div>`;

  wrap.querySelectorAll(".option").forEach(button => {
    button.onclick = () => giveAnswer(item, button.dataset.opt, wrap);
  });
  const typed = wrap.querySelector(".typed");
  if (typed && !locked) {
    bindTyped(typed, item, wrap);
  }
  const check = wrap.querySelector("#check");
  if (check) {
    check.onclick = () => giveAnswer(item, wrap.querySelector("#typed").value, wrap);
  }

  return wrap;
}

function barClass(pct, total) {
  if (!total) return "";
  if (pct >= 70) return "good";
  if (pct >= 40) return "mid";
  return "low";
}

function renderProgress(items) {
  const panel = $("progress");
  if (!items.length) {
    panel.innerHTML =
      `<div class="progress-head"><strong>Accuracy per question</strong></div>` +
      `<p class="meta">Add questions to see their accuracy here.</p>`;
    return;
  }

  let correct = 0;
  let total = 0;
  const columns = items.map((item, i) => {
    const s = item.stats || { correct: 0, total: 0 };
    correct += s.correct;
    total += s.total;
    const pct = s.total ? Math.round((s.correct / s.total) * 100) : 0;
    return `<button class="col${i === activeTab ? " active" : ""}" type="button" data-i="${i}" ` +
      `title="Question ${i + 1}: ${s.correct} of ${s.total} correct">` +
      `<span class="col-val">${s.total ? pct + "%" : "–"}</span>` +
      `<span class="col-track"><span class="col-bar ${barClass(pct, s.total)}" style="height:${pct}%"></span></span>` +
      `<span class="col-label">Q${i + 1}</span>` +
      `</button>`;
  }).join("");

  const overall = total
    ? `Overall ${Math.round((correct / total) * 100)}% · ${correct} of ${total} correct`
    : "No attempts yet. Answer a question to see your accuracy.";

  panel.innerHTML =
    `<div class="progress-head"><strong>Accuracy per question</strong><span class="meta">${overall}</span></div>` +
    `<div class="chart">${columns}</div>`;

  panel.querySelectorAll(".col").forEach(button => {
    button.onclick = () => {
      activeTab = Number(button.dataset.i);
      renderPage();
    };
  });
}

/* Shown only when the whole set is answered: answer key, score, percentage and progress */
function renderSetResults(items, result) {
  const panel = $("progress");
  const progress = partResult(level, p, q, SET_COUNT);
  if (!result.marked) {
    panel.innerHTML =
      `<div class="progress-head"><strong>Set ${set} completed</strong></div>` +
      `<p class="meta">${openSetNote(items)}</p>` +
      (items[0].kind === "writing" ? `<div id="correction" hidden></div>` : "") +
      `<div class="progress-head"><strong>Your progress</strong>` +
      `<span class="meta">${progress.doneSets} of ${progress.setCount} sets completed</span></div>` +
      `<div class="set-bar"><span style="width:${Math.round((progress.doneSets / progress.setCount) * 100)}%"></span></div>`;
    if ($("correction")) showCorrection($("correction"), { level, paper: p, slot: currentSlot() }, items[0]);
    return;
  }
  const rows = items.map((item, i) => {
    const right = isRightAnswer(item);
    const note = right ? "Correct" : `Wrong: you ${item.options ? "chose" : "wrote"} "${escapeHtml(item.given)}"`;
    return `<li><strong>Question ${i + 1}:</strong> <span class="key-right">${escapeHtml(item.answer)}</span> ` +
      `<span class="meta">(${note})</span></li>`;
  }).join("");
  const next = set < SET_COUNT
    ? `<a class="btn" href="${setUrl(set + 1)}">Next set →</a>`
    : "";
  panel.innerHTML =
    `<div class="progress-head"><strong>Set ${set} results</strong></div>` +
    `<div class="score">${result.correct} of ${result.total} correct · ${result.pct}%</div>` +
    `<h3>Answer key</h3>` +
    `<ol class="answer-key">${rows}</ol>` +
    `<div class="progress-head"><strong>Your progress</strong>` +
    `<span class="meta">${progress.doneSets} of ${progress.setCount} sets completed` +
    (progress.total ? ` · ${progress.pct}% correct overall` : "") + `</span></div>` +
    `<div class="set-bar"><span style="width:${Math.round((progress.doneSets / progress.setCount) * 100)}%"></span></div>` +
    next;
}

/* What is said about a finished set that has no right or wrong answers */
function openSetNote(items) {
  if (!isOpenTask(items[0])) return "Your answers are saved. This set is not marked yet: the answer key will be added soon.";
  if (items[0].kind === "speaking") return "Well done. Practise the questions again whenever you like.";
  return `You wrote ${wordCount(items[0].given)} words. Your text is saved.`;
}

/* Shown when the learner tries to conclude a set with something still to answer */
function showMissingModal(items) {
  const missing = items.map((item, i) => (isAnswered(item) ? -1 : i)).filter(i => i >= 0);
  const wraps = items.map((_, i) => document.querySelector(`#part [data-q="${i}"]`) || document.querySelector("#part .question"));
  missing.forEach(i => wraps[i].classList.add("missing"));
  const first = wraps[missing[0]];
  const writing = items[0].kind === "writing";
  const numbers = missing.map(i => i + 1);
  const list = numbers.length > 1 ? `${numbers.slice(0, -1).join(", ")} and ${numbers[numbers.length - 1]}` : numbers[0];
  const words = writing ? wordCount(items[0].given) : 0;
  const overlay = document.createElement("div");
  overlay.className = "modal-backdrop";
  overlay.innerHTML =
    `<div class="modal" role="alertdialog" aria-modal="true" aria-labelledby="missing-title">` +
    `<h2 id="missing-title">${writing ? "Your text is too short" : "Please answer all the questions"}</h2>` +
    `<p>${writing
      ? `You have written ${words} ${words === 1 ? "word" : "words"}. Write ${items[0].min} words or more to conclude the set.`
      : `You still need to answer question${numbers.length > 1 ? "s" : ""} ${list} before you conclude the set.`}</p>` +
    `<div class="modal-actions"><button class="btn" type="button" id="go-missing">${writing
      ? "Continue writing" : `Go to question ${numbers[0]}`}</button></div></div>`;
  const close = () => {
    overlay.remove();
    document.removeEventListener("keydown", onKey);
    first.scrollIntoView({ behavior: "smooth", block: "center" });
    const field = first.querySelector("textarea, input, select, .option") || first;
    if (field) field.focus({ preventScroll: true });
  };
  const onKey = event => { if (event.key === "Escape") close(); };
  overlay.querySelector("#go-missing").onclick = close;
  overlay.onclick = event => { if (event.target === overlay) close(); };
  document.addEventListener("keydown", onKey);
  document.body.appendChild(overlay);
  overlay.querySelector("#go-missing").focus();
}

/* Button to conclude the set; with something still to answer it opens the reminder instead */
function concludeBar(result) {
  const bar = document.createElement("div");
  bar.className = "panel conclude";
  if (result.done) {
    // The previous and next buttons are always in the bar at the top
    bar.innerHTML = `<p class="meta">Set ${set} is concluded.${result.marked ? " The answer key is shown above." : ""}</p>` +
      `<span class="conclude-actions">${result.open ? `<button class="btn small" type="button" id="reopen">${
        getItems(level, p, slotKey(q, set))[0].kind === "writing" ? "Edit my text" : "Practise again"}</button>` : ""}</span>`;
    const reopen = bar.querySelector("#reopen");
    if (reopen) reopen.onclick = () => {
      getItems(level, p, slotKey(q, set)).forEach(item => { delete item.done; });
      saveStore();
      renderPage();
    };
    return bar;
  }
  const items = getItems(level, p, slotKey(q, set));
  if (!hasRecording()) {
    bar.innerHTML = `<span class="meta">You can conclude this set when its recording is added.</span>`;
    return bar;
  }
  const ready = items.every(isAnswered);
  const openHint = items[0].kind === "speaking"
    ? "Practise your answers aloud, then conclude the set."
    : "You can still change your text before concluding.";
  bar.innerHTML =
    `<span class="meta">${result.open ? openHint : ready
      ? "All questions answered. You can still change an answer before concluding."
      : `${result.answered} of ${result.total} answered. Answer every question to conclude the set.`}</span>` +
    `<span class="conclude-actions"><button class="btn" type="button" id="conclude">Conclude set</button></span>`;
  bar.querySelector("#conclude").onclick = () => {
    if (!items.every(isAnswered)) { showMissingModal(items); return; }
    if (!concludeSet(level, p, q, set)) return;
    renderPage();
    showSetModal();
  };
  return bar;
}

/* Results window shown when a set is concluded: score, accuracy and progress set by set */
function showSetModal() {
  const result = setResult(getItems(level, p, slotKey(q, set)));
  let doneSets = 0, correct = 0, total = 0;
  // Line chart: score (0 to the number of questions) for each set, like the score graph of the official practice tests
  const top = Math.max(1, result.total);
  const W = 560, H = 220, L = 30, R = 12, T = 12, B = 26;
  const xFor = s => L + (s - 1) * ((W - L - R) / Math.max(1, SET_COUNT - 1));
  const yFor = score => H - B - (score / top) * (H - B - T);
  let grid = "";
  for (let v = 0; v <= top; v++) {
    grid += `<line x1="${L}" x2="${W - R}" y1="${yFor(v)}" y2="${yFor(v)}" class="grid-line"/>` +
      `<text x="${L - 8}" y="${yFor(v) + 4}" text-anchor="end" class="axis-label">${v}</text>`;
  }
  const points = [];
  let dots = "";
  let labels = "";
  for (let s = 1; s <= SET_COUNT; s++) {
    const r = setSummary(level, p, slotKey(q, s));
    if (r.done) { doneSets += 1; correct += r.correct; total += r.total; }
    const x = xFor(s);
    if (SET_COUNT <= 25 || s === 1 || s % 5 === 0) labels += `<text x="${x}" y="${H - 8}" text-anchor="middle" class="axis-label">${s}</text>`;
    if (r.done) {
      points.push(`${x},${yFor(r.correct)}`);
      dots += `<circle cx="${x}" cy="${yFor(r.correct)}" r="${s === set ? 5 : 3.5}" class="${s === set ? "dot active" : "dot"}">` +
        `<title>Set ${s}: ${r.correct} of ${r.total} correct</title></circle>`;
    }
  }
  const line = points.length ? `<polyline points="${points.join(" ")}" class="score-line"/>` : "";
  const chart = `<svg viewBox="0 0 ${W} ${H}" class="score-chart" role="img" aria-label="Score per set">` +
    grid + line + dots + labels + `</svg>`;
  const overall = total ? Math.round((correct / total) * 100) : 0;
  const next = set < SET_COUNT ? `<a class="btn" href="${setUrl(set + 1)}">Next set →</a>` : "";
  const overlay = document.createElement("div");
  overlay.className = "modal-backdrop";
  overlay.innerHTML =
    `<div class="modal" role="dialog" aria-modal="true" aria-label="Set results">` +
    `<h2>Set ${set} concluded</h2>` +
    (!result.marked
      ? `<p>${openSetNote(getItems(level, p, slotKey(q, set)))}</p>`
      : `<div class="score-banner">Your score is: <strong>${result.correct} out of ${result.total}</strong> ${result.pct}% accuracy</div>`) +
    `<h3>Your progress</h3>` +
    `<p class="meta">${doneSets} of ${SET_COUNT} sets concluded${result.marked ? ` · ${overall}% correct overall` : ""}</p>` +
    `<div class="set-bar"><span style="width:${Math.round((doneSets / SET_COUNT) * 100)}%"></span></div>` +
    (result.marked ? chart : "") +
    `<div class="modal-actions"><button class="btn" type="button" id="close-modal">Close</button>${next}</div>` +
    `</div>`;
  overlay.querySelector("#close-modal").onclick = () => overlay.remove();
  overlay.onclick = event => { if (event.target === overlay) overlay.remove(); };
  document.body.appendChild(overlay);
}

/* Parts with sets: list of sets with their status */
function renderSetList() {
  $("count").textContent = `${SET_COUNT} sets`;
  $("count").classList.remove("empty");
  $("tabs").innerHTML = "";
  $("progress").hidden = true;

  const list = document.createElement("div");
  list.className = "part-list";
  // Sets that need Plus sit in one blurred block, with the call to action on top of it
  const lockedBlock = document.createElement("div");
  lockedBlock.className = "part-list locked-block";
  for (let s = 1; s <= SET_COUNT; s++) {
    const waiting = isWaiting(level, p, slotKey(q, s));
    const info = paidInfo(level, p, slotKey(q, s));
    const items = waiting ? Array(info.n).fill(info) : getItems(level, p, slotKey(q, s));
    const result = setSummary(level, p, slotKey(q, s));
    let status = "Not started";
    if (result.open) status = result.done ? "Completed" : result.answered ? "In progress" : "Not started";
    else if (result.done && !result.marked) status = "Completed";
    else if (result.done) status = `${result.correct} of ${result.total} · ${result.pct}%`;
    else if (result.answered) status = `${result.answered} of ${result.total} answered`;
    const locked = setIsLocked(s);
    if (locked) status = "Plus only";
    const row = document.createElement("div");
    row.className = "set-row";
    const label = items.length && items[0].label ? ` – ${items[0].label}` : "";
    const size = !result.open ? `${items.length} questions`
      : items[0].kind === "writing" ? `${items[0].min} to ${items[0].max} words` : `${items.length} phases`;
    // Locked sets are only a picture: not a link, not focusable
    const link = document.createElement(locked ? "div" : "a");
    link.className = "part-link" + (locked ? " locked" : "");
    if (!locked) link.href = setUrl(s);
    link.innerHTML =
      `<span class="part-num">${s}</span>` +
      `<div class="part-info"><h2>Set ${s}${escapeHtml(label)}</h2>` +
      `<div class="hint">${size}</div></div>` +
      `<span class="badge ${result.answered || result.done || locked ? "" : "empty"}">${status}</span>`;
    row.appendChild(link);
    (locked ? lockedBlock : list).appendChild(row);
  }
  if (lockedBlock.children.length) {
    // A sticky anchor keeps the button over the blurred sets while the page scrolls
    const anchor = document.createElement("div");
    anchor.className = "plus-anchor";
    const cta = document.createElement("a");
    cta.className = "btn plus-btn plus-overlay";
    cta.href = "assinar.html";
    cta.textContent = "Upgrade to Plus";
    anchor.appendChild(cta);
    lockedBlock.insertBefore(anchor, lockedBlock.firstChild);
    list.appendChild(lockedBlock);
  }
  const section = $("part");
  section.innerHTML = "";
  if (part.recordings && part.recordings.length < SET_COUNT) {
    const notice = document.createElement("p");
    notice.className = "panel meta";
    notice.textContent = part.recordings.length
      ? "Some recordings for this part will be added soon."
      : "The recordings for this part will be added soon. You can read the questions now.";
    section.appendChild(notice);
  }
  if (!isPlus() && SET_COUNT > FREE_SETS) {
    const cta = document.createElement("div");
    cta.className = "plus-cta";
    cta.innerHTML =
      `<div><strong>Sets ${FREE_SETS + 1} to ${SET_COUNT} are Plus sets</strong>` +
      `<p class="meta">Unlock every question and practise at the pace of the real exam.</p></div>`;
    section.appendChild(cta);
  }
  section.appendChild(list);
}

/* Brings the questions of a Plus set from the database, then draws the page again */
async function openPaidSet() {
  const address = location.href;
  $("count").textContent = "Loading…";
  $("tabs").innerHTML = "";
  $("progress").hidden = true;
  $("part").innerHTML = `<div class="panel"><p class="meta">Loading the questions…</p></div>`;
  let answer;
  try { answer = await loadPaidSet(level, p, currentSlot()); } catch (e) { answer = "error"; }
  if (location.href !== address) return;   // the learner already opened another set
  if (answer === "ok" || (answer === "locked" && setIsLocked(set))) { renderPage(); return; }
  $("part").innerHTML = `<div class="panel"><p class="meta">The questions could not be loaded. Check your connection and try again.</p>` +
    `<button class="btn" type="button" id="try-again">Try again</button></div>`;
  $("count").textContent = "";
  $("part").querySelector("#try-again").onclick = () => renderPage();
}

function renderPage() {
  const exam = EXAMS[level];
  const tab = tabOfPart(level, p, q);
  const crumbSet = inSet ? ` / Set ${set}` : "";
  $("crumbs").innerHTML =
    `<a href="index.html">Levels</a> / ` +
    `<a href="questions.html?level=${level}">${escapeHtml(exam.name)}</a> / ` +
    `Paper ${tab.number} / Part ${q + 1}` + crumbSet;
  $("title").textContent = inSet ? `${part.name} · Set ${set}` : part.name;
  $("subtitle").textContent =
    `${exam.name} · Paper ${tab.number}: ${tab.name} · Official format: ${part.count}` +
    (SET_COUNT ? ` · ${SET_COUNT} sets` : "");
  $("back").href = inSet ? `part.html?level=${level}&paper=${p}&part=${q}` : `questions.html?level=${level}`;
  $("back").textContent = inSet ? "← Back to sets" : "← Back to parts";

  renderSetNav();

  if (SET_COUNT && !inSet) {
    renderSetList();
    return;
  }

  if (inSet && setIsLocked(set)) {
    $("count").textContent = "Plus";
    $("count").classList.add("empty");
    $("tabs").innerHTML = "";
    $("progress").hidden = true;
    // Only the question box is blurred; the Plus button is centred over it
    $("part").innerHTML =
      `<div class="panel locked-questions"><h2>Set ${set} is a Plus set</h2>` +
      `<p class="meta">Sets 1 and 2 of each part are free. Plus unlocks all the other sets.</p>` +
      `<div class="locked-box">` +
      `<div class="plus-sticky"><a class="btn plus-btn plus-over-box" href="assinar.html">Upgrade to Plus</a></div>` +
      `<div class="locked-body"></div></div></div>`;
    const body = $("part").querySelector(".locked-body");
    // The questions are not in this page: grey lines stand in for them
    body.innerHTML = Array.from({ length: 5 }, (_, i) => `<div class="question"><p>Question ${i + 1}</p>` +
      `<p>▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬</p><p>▬▬▬▬▬▬▬▬▬▬▬</p><p>▬▬▬▬▬▬▬▬▬▬▬▬▬</p></div>`).join("");
    return;
  }

  if (inSet && isWaiting(level, p, currentSlot())) {
    openPaidSet();
    return;
  }

  const items = getItems(level, p, currentSlot());
  const openSet = items.length > 0 && items.every(isOpenTask);
  $("count").textContent = openSet ? items[0].label : SET_COUNT ? `${items.length} questions` : `${items.length} added`;
  $("count").classList.toggle("empty", items.length === 0);

  if (activeTab >= items.length) {
    activeTab = 0;
  }

  $("tabs").hidden = false;
  if (SET_COUNT) {
    // Accuracy appears only after the whole set is answered
    const result = setResult(items);
    $("progress").hidden = !result.done;
    if (result.done) renderSetResults(items, result);
  } else {
    $("progress").hidden = false;
    renderProgress(items);
  }

  const tabs = $("tabs");
  tabs.innerHTML = "";
  const section = $("part");
  section.innerHTML = "";

  if (SET_COUNT) {
    // A set is one page: all its questions together. Answers and the key appear when the set is finished
    tabs.hidden = true;
    const result = setResult(items);
    if (!items.length) {
      section.innerHTML = `<div class="panel"><p class="meta">No questions have been added to this part yet.</p></div>`;
      return;
    }
    if (part.command) section.appendChild(commandBox(items));
    if (part.extracts && hasRecording()) {
      buildExtracts(items, result.done).forEach(block => section.appendChild(block));
      section.appendChild(concludeBar(result));
      return;
    }
    if (part.recordings) section.appendChild(recordingBox());
    // All the questions of the set share one white block
    const block = document.createElement("div");
    block.className = "panel question-block";
    if (GAP_MODE && GAP_MODE !== "sentence") block.appendChild(buildGapText(items, result.done));
    else items.forEach((item, i) => block.appendChild(buildQuestion(item, i, result.done, result.done)));
    section.appendChild(block);
    section.appendChild(concludeBar(result));
    growBoxes();
    return;
  }

  tabs.hidden = false;
  items.forEach((item, i) => {
    tabs.appendChild(tabButton(`Question ${i + 1}`, activeTab === i, () => { activeTab = i; renderPage(); }));
  });
  const panel = document.createElement("div");
  panel.className = "panel";
  if (items.length) {
    panel.appendChild(buildQuestion(items[activeTab], activeTab));
  } else {
    panel.innerHTML = `<p class="meta">No questions have been added to this part yet.</p>`;
  }
  section.appendChild(panel);
}

/* START */
if (part) {
  renderPartSidebar(level, p, q);
  renderPage();
  window.addEventListener("planchange", () => renderPage());
  // Progress that arrived from the account: an open set is drawn again only when it is the one that changed
  window.addEventListener("progresschange", event => {
    if (!inSet || event.detail.includes(slotId(level, p, currentSlot()))) renderPage();
  });
  if (SET_COUNT) {
    document.addEventListener("click", followSetLink);
    window.addEventListener("popstate", showAddress);
  }
} else {
  location.replace("index.html");
}
