/* ------------------------------------------------------------------
   AI CORRECTION OF A WRITING TASK (Supabase function correct-writing)
   Shown under a concluded writing set. While the function is not switched on, nothing appears.
------------------------------------------------------------------- */
const CRITERIA_NAMES = {
  content: "Content",
  communicative_achievement: "Communicative Achievement",
  organisation: "Organisation",
  language: "Language"
};

const CORRECTION_ERRORS = {
  limit: "You have used all your corrections for this month.",
  busy: "Another text of yours is being corrected. Wait a moment and try again.",
  plus: "AI correction is part of the Plus plan.",
  short: "Your text is too short to be corrected.",
  long: "Your text is too long to be corrected.",
  login: "Log in again to have your text corrected."
};

/* Languages for the comments of a correction. The menu itself is always in English, like the rest of the site */
const CORRECTION_LANGUAGES = {
  en: "English", es: "Spanish", pt: "Portuguese", fr: "French", it: "Italian", de: "German",
  ja: "Japanese", zh: "Chinese", ko: "Korean"
};
const LANGUAGE_KEY = "english-exam-correction-language";

function correctionLanguage() {
  try {
    const code = localStorage.getItem(LANGUAGE_KEY);
    return Object.hasOwn(CORRECTION_LANGUAGES, code) ? code : "en";
  } catch (e) { return "en"; }
}

/* The correction with its comments in another language. The learner's sentences and the marks do not change */
function translatedResult(result, code) {
  const done = (result.translations || {})[code];
  if (!done) return null;
  return {
    criteria: Object.fromEntries(Object.entries(result.criteria).map(([name, mark]) =>
      [name, { score: mark.score, comment: done.criteria[name] || mark.comment }])),
    summary: done.summary,
    strengths: done.strengths,
    corrections: result.corrections.map((fix, i) => ({ ...fix, explanation: done.explanations[i] || fix.explanation })),
    next_steps: done.next_steps
  };
}

/* Set being corrected right now: it stays "running" if the learner opens another set and comes back */
const correctionsRunning = new Map();

async function askCorrection(body) {
  if (!authClient || !savedSession()) return { error: "login" };
  const { data, error } = await authClient.functions.invoke("correct-writing", { body });
  if (!error) return data;
  try { return await error.context.json(); } catch (e) { return { error: "connection" }; }
}

async function textHash(text) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text.trim()));
  return Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, "0")).join("");
}

function correctionHtml(result, code) {
  const names = Object.keys(CRITERIA_NAMES).filter(name => result.criteria && result.criteria[name]);
  const total = names.reduce((sum, name) => sum + result.criteria[name].score, 0);
  const said = `lang="${code}"`;   // the browser picks the right letters and voice for each language
  const list = items => `<ul ${said}>${items.map(text => `<li>${escapeHtml(text)}</li>`).join("")}</ul>`;
  return `<div class="score">${total} out of ${names.length * 5}</div>` +
    `<p ${said}>${escapeHtml(result.summary)}</p>` +
    `<div class="criteria">` + names.map(name => {
      const { score, comment } = result.criteria[name];
      return `<div class="criterion"><div class="criterion-head"><strong>${CRITERIA_NAMES[name]}</strong><span>${score} / 5</span></div>` +
        `<div class="set-bar"><span style="width:${score * 20}%"></span></div><p ${said}>${escapeHtml(comment)}</p></div>`;
    }).join("") + `</div>` +
    (result.strengths.length ? `<h3>What you did well</h3>${list(result.strengths)}` : "") +
    (result.corrections.length
      ? `<h3>Corrections</h3><ol class="fixes">` + result.corrections.map(fix =>
        `<li><del>${escapeHtml(fix.original)}</del> <ins>${escapeHtml(fix.corrected)}</ins>` +
        `<span class="meta" ${said}>${escapeHtml(fix.explanation)}</span></li>`).join("") + `</ol>`
      : `<h3>Corrections</h3><p>No important errors found.</p>`) +
    (result.next_steps.length ? `<h3>To get a higher mark</h3>${list(result.next_steps)}` : "");
}

/* Fills the box under a concluded writing set */
async function showCorrection(box, where, item) {
  const id = `${where.level}|${where.paper}|${where.slot}`;
  const text = item.given || "";
  const open = () => box.isConnected;   // false when another set was opened meanwhile

  const waiting = () => {
    box.hidden = false;
    box.innerHTML = `<h3>AI correction</h3><p class="correcting" role="status">Correcting your text. This can take up to two minutes…</p>`;
  };

  /* Asks for the comments in the chosen language, once, and shows them if the learner is still waiting for that language */
  const translate = async (state, code) => {
    const answer = await askCorrection({ action: "translate", ...where, language: code });
    if (!open() || correctionsRunning.has(id) || correctionLanguage() !== code) return;
    if (answer.latest && !answer.error) draw(answer);
    else draw(state, "", true);
  };

  const draw = async (state, problem, translationFailed) => {
    const latest = state.latest;
    const sameText = latest && latest.text_hash === await textHash(text);
    if (!open()) return;
    const left = Math.max(0, state.limit - state.used);
    const message = problem ? `<p class="correction-error" role="alert">${escapeHtml(CORRECTION_ERRORS[problem] ||
      "The correction did not work this time and was not counted. Please try again in a moment.")}</p>` : "";
    let action = "";
    if (!state.plus) {
      action = `<p>Get a mark for each exam criterion, your mistakes corrected and tips to improve. AI correction is part of the Plus plan.</p>` +
        `<a class="btn plus-btn" href="assinar.html">Upgrade to Plus</a>`;
    } else if (!sameText) {
      action = (latest ? `<p>You changed your text after the correction below.</p>`
        : `<p>Get a mark for each exam criterion, your mistakes corrected and tips to improve.</p>`) +
        `<button class="btn" type="button" id="correct"${left ? "" : " disabled"}>Correct my text</button>` +
        `<p class="meta">${left} of ${state.limit} corrections left this month. ` +
        `Your text is sent to Claude, an AI by Anthropic. Do not include personal information.</p>`;
    } else {
      action = `<p class="meta">${left} of ${state.limit} corrections left this month. To be corrected again, edit your text.</p>`;
    }
    const code = correctionLanguage();
    const translated = latest && code !== "en" ? translatedResult(latest.result, code) : null;
    const translating = latest && code !== "en" && !translated && state.plus && !translationFailed;
    const menu = state.plus || latest ? `<label class="correction-language">Correction language <select id="correction-language">` +
      Object.entries(CORRECTION_LANGUAGES).map(([key, name]) =>
        `<option value="${key}"${key === code ? " selected" : ""}>${name}</option>`).join("") + `</select></label>` : "";
    const note = translating ? `<p class="correcting" role="status">Translating the correction into ${CORRECTION_LANGUAGES[code]}…</p>`
      : latest && code !== "en" && !translated ? `<p class="meta" role="status">${state.plus
        ? "The translation did not work this time, so the correction is in English. Choose the language again to retry."
        : "Translation is part of the Plus plan, so the correction is in English."}</p>` : "";
    box.hidden = false;
    box.innerHTML = `<div class="correction-head"><h3>AI correction</h3>${menu}</div>` + message + (sameText ? "" : action) + note +
      (latest ? `<div class="correction">${correctionHtml(translated || latest.result, translated ? code : "en")}</div>` +
        `<p class="meta">This is a practice mark given by AI. It can be wrong and is not an official Cambridge result.</p>` : "") +
      (sameText ? action : "");
    const select = box.querySelector("#correction-language");
    if (select) select.onchange = async () => {
      try { localStorage.setItem(LANGUAGE_KEY, select.value); } catch (e) { /* storage unavailable */ }
      await draw(state);
      const again = box.querySelector("#correction-language");
      if (again) again.focus();
    };
    if (translating) translate(state, code);
    const button = box.querySelector("#correct");
    if (button) button.onclick = () => {
      const work = askCorrection({ action: "correct", ...where, text }).finally(() => correctionsRunning.delete(id));
      correctionsRunning.set(id, work);
      waiting();
      finish(work, state);
    };
  };

  const finish = async (work, before) => {
    const answer = await work;
    if (!open()) return;
    if (answer.latest && !answer.error) return draw(answer);
    draw({ ...before, ...(answer.limit ? answer : {}) }, answer.error || "connection");
  };

  const running = correctionsRunning.get(id);
  if (running) waiting();
  const state = await askCorrection({ action: "status", ...where });
  if (!open()) return;
  if (state.error || !state.ready) { if (!running) box.hidden = true; return; }
  if (correctionsRunning.has(id)) finish(correctionsRunning.get(id), state);
  else draw(state);
}
