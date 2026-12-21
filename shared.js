/* ------------------------------------------------------------------
   EXAM STRUCTURE (names, parts and counts), based on the official
   Cambridge English format pages
------------------------------------------------------------------- */
const EXAMS = {
  A2: {
    name: "A2 Key",
    lead: "Elementary level. Three papers: Reading and Writing, Listening and Speaking.",
    papers: [
      {
        name: "Reading and Writing",
        time: "1 hour",
        share: "50% of total marks",
        total: "32 questions",
        parts: [
          { name: "Multiple choice", count: "6 questions · 1 mark each", description: "Read six short real-world texts and choose the answer that gives the main message." },
          { name: "Multiple matching", count: "7 questions · 1 mark each", description: "Match seven questions to three short texts on the same topic." },
          { name: "Multiple choice", count: "5 questions · 1 mark each", description: "Read one long text and answer questions about detail and main ideas." },
          { name: "Multiple-choice cloze", count: "6 questions · 1 mark each", description: "Choose the correct vocabulary to fill gaps in a factual text." },
          { name: "Open cloze", count: "6 questions · 1 mark each", description: "Fill gaps in an email, and sometimes the reply, with one word." },
          { name: "Guided writing", count: "1 task · maximum 15 marks", description: "Write an email or note of 25 words or more." },
          { name: "Picture story", count: "1 task · maximum 15 marks", description: "Write a story of 35 words or more based on three pictures." }
        ]
      },
      {
        name: "Listening",
        time: "30 minutes, including 6 minutes to transfer answers",
        share: "25% of total marks",
        total: "25 questions",
        parts: [
          { name: "Multiple choice", count: "5 questions · 1 mark each", description: "Listen to five short dialogues and choose the correct picture." },
          { name: "Gap fill", count: "5 questions · 1 mark each", description: "Listen to a talk and complete gaps in notes." },
          { name: "Multiple choice", count: "5 questions · 1 mark each", description: "Listen to a dialogue and answer five questions with three options each." },
          { name: "Multiple choice", count: "5 questions · 1 mark each", description: "Listen to short monologues and dialogues and identify the main idea." },
          { name: "Matching", count: "5 questions · 1 mark each", description: "Listen to a dialogue and match five items." }
        ]
      },
      {
        name: "Speaking",
        time: "8–10 minutes per pair; 13–15 minutes per trio",
        share: "25% of total marks",
        total: "Assessed in pairs or trios",
        parts: [
          { name: "Interview", count: "3–4 minutes", description: "Answer questions that ask for factual or personal information." },
          { name: "Discussion", count: "5–6 minutes", description: "Talk about likes and dislikes and give reasons." }
        ]
      }
    ]
  },

  B1: {
    name: "B1 Preliminary",
    lead: "Intermediate level. Four papers: Reading, Writing, Listening and Speaking.",
    papers: [
      {
        name: "Reading",
        time: "45 minutes",
        share: "25% of total marks",
        total: "32 questions",
        parts: [
          { name: "Multiple choice", count: "5 questions · 1 mark each", description: "Read short texts and answer multiple-choice questions." },
          { name: "Matching", count: "5 questions · 1 mark each", description: "Match questions or statements to texts." },
          { name: "Multiple choice", count: "5 questions · 1 mark each", description: "Read a longer text and answer multiple-choice questions." },
          { name: "Gapped text", count: "5 questions · 1 mark each", description: "Put sentences back into the gaps in a text." },
          { name: "Multiple-choice cloze", count: "6 questions · 1 mark each", description: "Choose the correct word to fill each gap in a text." },
          { name: "Open cloze", count: "6 questions · 1 mark each", description: "Write one word in each gap in a text." }
        ]
      },
      {
        name: "Writing",
        time: "45 minutes",
        share: "25% of total marks",
        total: "2 tasks",
        parts: [
          { name: "Email", count: "1 task · about 100 words · maximum 20 marks", description: "Write an email." },
          { name: "Article or story", count: "1 task chosen from 2 · about 100 words · maximum 20 marks", description: "Write an article or a story. Choose one of the two options." }
        ]
      },
      {
        name: "Listening",
        time: "30 minutes, including 6 minutes to transfer answers",
        share: "25% of total marks",
        total: "25 questions",
        parts: [
          { name: "Multiple choice", count: "7 questions · 1 mark each", description: "Listen to short recordings and choose the correct answer." },
          { name: "Multiple choice", count: "6 questions · 1 mark each", description: "Listen to a longer recording and answer multiple-choice questions." },
          { name: "Gap fill", count: "6 questions · 1 mark each", description: "Listen and complete gaps with information from the recording." },
          { name: "Multiple choice", count: "6 questions · 1 mark each", description: "Listen to a conversation or talk and answer multiple-choice questions." }
        ]
      },
      {
        name: "Speaking",
        time: "10–12 minutes per pair; 15–17 minutes per trio",
        share: "25% of total marks",
        total: "Assessed in pairs or trios",
        parts: [
          { name: "Interview", count: "2 minutes", description: "Answer questions about yourself and your life." },
          { name: "Extended turn", count: "3 minutes", description: "Describe one colour photograph for about one minute." },
          { name: "Discussion", count: "4 minutes", description: "Talk with the other candidate about a topic and reach a decision together." },
          { name: "General conversation", count: "3 minutes", description: "Answer questions with the examiner on topics from the discussion." }
        ]
      }
    ]
  },

  B2: {
    name: "B2 First",
    lead: "Upper intermediate level. Four papers: Reading and Use of English, Writing, Listening and Speaking.",
    papers: [
      {
        name: "Reading and Use of English",
        time: "1 hour 15 minutes",
        share: "40% of total marks",
        total: "52 questions",
        parts: [
          { name: "Multiple-choice cloze", count: "8 questions · 1 mark each", description: "Choose the correct word to fill each gap in a text." },
          { name: "Open cloze", count: "8 questions · 1 mark each", description: "Write one word in each gap in a text." },
          { name: "Word formation", count: "8 questions · 1 mark each", description: "Form the correct word from the word given in capitals." },
          { name: "Key word transformations", count: "6 questions · up to 2 marks each", description: "Complete a sentence so it means the same as the first one, using the key word." },
          { name: "Multiple choice", count: "6 questions · 2 marks each", description: "Read a long text and answer multiple-choice questions." },
          { name: "Gapped text", count: "6 questions · 2 marks each", description: "Put the missing paragraphs back into a text." },
          { name: "Multiple matching", count: "10 questions · 1 mark each", description: "Match questions to parts of a text, or to several short texts." }
        ]
      },
      {
        name: "Writing",
        time: "1 hour 20 minutes",
        share: "20% of total marks",
        total: "2 tasks",
        parts: [
          { name: "Essay", count: "1 compulsory task · 140–190 words", description: "Write an essay, giving your opinion and supporting it." },
          { name: "Writing task", count: "1 task chosen from the options · 140–190 words", description: "Choose one of these tasks: an article, an email, a letter, a report, a review or a story. One option is a question on a set text." }
        ]
      },
      {
        name: "Listening",
        time: "about 40 minutes",
        share: "Share not stated on the official page",
        total: "30 questions",
        parts: [
          { name: "Multiple choice", count: "8 questions · 1 mark each", description: "Choose the correct option from three for each question." },
          { name: "Sentence completion", count: "10 questions · 1 mark each", description: "Complete the sentences with information from the recording." },
          { name: "Multiple matching", count: "5 questions · 1 mark each", description: "Match each speaker or item to the correct option." },
          { name: "Multiple choice", count: "7 questions · 1 mark each", description: "Choose the correct option from three for each question." }
        ]
      },
      {
        name: "Speaking",
        time: "14 minutes per pair; 20 minutes per trio",
        share: "Share not stated on the official page",
        total: "Assessed in pairs or trios",
        parts: [
          { name: "Interview", count: "2 minutes per candidate", description: "Answer questions about yourself and your life." },
          { name: "Long turn", count: "1 minute per candidate, plus a 30-second response", description: "Talk about two photographs and answer a question about your partner's photographs." },
          { name: "Collaborative task", count: "2 minutes discussion + 1 minute decision", description: "Discuss a task with your partner and reach a decision together." },
          { name: "Discussion", count: "about 4 minutes", description: "Discuss questions related to the collaborative task with the examiner." }
        ]
      }
    ]
  },

  C1: {
    name: "C1 Advanced",
    lead: "Advanced level. Four papers: Reading and Use of English, Writing, Listening and Speaking.",
    papers: [
      {
        name: "Reading and Use of English",
        time: "1 hour 30 minutes",
        share: "Share not stated on the official page",
        total: "56 questions",
        parts: [
          { name: "Multiple-choice cloze", count: "8 questions · 1 mark each", description: "Choose the correct word to fill each gap in a text." },
          { name: "Open cloze", count: "8 questions · 1 mark each", description: "Write one word in each gap in a text." },
          { name: "Word formation", count: "8 questions · 1 mark each", description: "Form the correct word from the word given in capitals." },
          { name: "Key word transformations", count: "6 questions · up to 2 marks each", description: "Complete a sentence so it means the same as the first one, using the key word." },
          { name: "Multiple choice", count: "6 questions · 2 marks each", description: "Read a long text and answer multiple-choice questions." },
          { name: "Cross-text multiple matching", count: "4 questions · 2 marks each", description: "Match statements to several short texts that share a topic." },
          { name: "Gapped text", count: "6 questions · 2 marks each", description: "Put the missing paragraphs back into a text." },
          { name: "Multiple matching", count: "10 questions · 1 mark each", description: "Match questions to parts of a text." }
        ]
      },
      {
        name: "Writing",
        time: "1 hour 30 minutes",
        share: "Share not stated on the official page",
        total: "2 tasks",
        parts: [
          { name: "Essay", count: "1 compulsory task · 220–260 words", description: "Write an academic essay giving your opinion and supporting it." },
          { name: "Writing task", count: "1 task chosen from 3 · 220–260 words", description: "Choose one of three tasks: a letter or email, a proposal, a report or a review." }
        ]
      },
      {
        name: "Listening",
        time: "about 40 minutes",
        share: "Share not stated on the official page",
        total: "30 questions",
        parts: [
          { name: "Multiple choice", count: "6 questions · 1 mark each", description: "Listen to a recording and choose the correct option." },
          { name: "Sentence completion", count: "8 questions · 1 mark each", description: "Complete the sentences with information from the recording." },
          { name: "Multiple choice", count: "6 questions · 1 mark each", description: "Listen to an interview or talk and answer multiple-choice questions." },
          { name: "Multiple matching", count: "10 questions · 1 mark each", description: "Match each speaker or statement to the correct option." }
        ]
      },
      {
        name: "Speaking",
        time: "15 minutes per pair; 23 minutes per trio",
        share: "Share not stated on the official page",
        total: "Assessed in pairs or trios",
        parts: [
          { name: "Interview", count: "2 minutes", description: "Answer questions about yourself and your life." },
          { name: "Long turn", count: "1 minute per candidate, plus a 30-second response", description: "Talk about two photographs and then respond to your partner's long turn." },
          { name: "Collaborative task", count: "3 minutes (2 minutes discussion, 1 minute decision)", description: "Discuss a task with your partner and reach a decision together." },
          { name: "Discussion", count: "5 minutes", description: "Discuss questions related to the collaborative task with the examiner." }
        ]
      }
    ]
  },

  C2: {
    name: "C2 Proficiency",
    lead: "Proficiency level. Four papers: Reading and Use of English, Writing, Listening and Speaking.",
    papers: [
      {
        name: "Reading and Use of English",
        time: "1 hour 30 minutes",
        share: "Share not stated on the official page",
        total: "53 questions",
        parts: [
          { name: "Multiple-choice cloze", count: "8 questions · 1 mark each", description: "Choose the correct word to fill each gap in a text." },
          { name: "Open cloze", count: "8 questions · 1 mark each", description: "Write one word in each gap in a text." },
          { name: "Word formation", count: "8 questions · 1 mark each", description: "Form the correct word from the word given in capitals." },
          { name: "Key word transformations", count: "6 questions · up to 2 marks each", description: "Complete a sentence so it means the same as the first one, using the key word." },
          { name: "Multiple choice", count: "6 questions · 2 marks each", description: "Read a long text and answer multiple-choice questions." },
          { name: "Gapped text", count: "7 questions · 2 marks each", description: "Put the missing paragraphs back into a text." },
          { name: "Multiple matching", count: "10 questions · 1 mark each", description: "Match questions to parts of a text." }
        ]
      },
      {
        name: "Writing",
        time: "1 hour 30 minutes",
        share: "Share not stated on the official page",
        total: "2 tasks",
        parts: [
          { name: "Essay", count: "1 compulsory task · 240–280 words", description: "Write a discursive essay based on two short texts." },
          { name: "Writing task", count: "1 task chosen from 3 · 280–320 words", description: "Choose one of three tasks: an article, a letter, a report or a review." }
        ]
      },
      {
        name: "Listening",
        time: "about 40 minutes",
        share: "Share not stated on the official page",
        total: "30 questions",
        parts: [
          { name: "Multiple choice", count: "6 questions · 1 mark each", description: "Listen to a recording and choose the correct option." },
          { name: "Sentence completion", count: "9 questions · 1 mark each", description: "Complete the sentences with information from the recording." },
          { name: "Multiple choice", count: "5 questions · 1 mark each", description: "Listen to an interview or talk and answer multiple-choice questions." },
          { name: "Multiple matching", count: "10 questions · 1 mark each", description: "Match each speaker or statement to the correct option." }
        ]
      },
      {
        name: "Speaking",
        time: "16 minutes per pair; 24 minutes per trio",
        share: "Share not stated on the official page",
        total: "Assessed in pairs or trios",
        parts: [
          { name: "Interview", count: "2 minutes", description: "Answer questions about yourself and your life." },
          { name: "Collaborative task", count: "4 minutes", description: "Discuss a task with your partner and reach a decision together." },
          { name: "Long turn and discussion", count: "10 minutes", description: "Give a long turn on a topic, then discuss related questions with the examiner." }
        ]
      }
    ]
  }
};

/* Short level names shown on the home page */
const LEVEL_TAGS = {
  A2: "Elementary",
  B1: "Intermediate",
  B2: "Upper intermediate",
  C1: "Advanced",
  C2: "Proficiency"
};

/* ------------------------------------------------------------------
   SHARED STORE (same key as before, so saved questions are kept)
   store[level][paper][part] = [questions]
------------------------------------------------------------------- */
const STORE_KEY = "english-exam-questions-v1";   // legacy key, used before accounts existed
const LEVEL_KEY = "english-exam-practice-level";
const SESSION_KEY = "english-exam-session";
const USERS_KEY = "english-exam-users-v1";
const $ = id => document.getElementById(id);

/* Brand: name and logo (white Union Jack silhouette on the green square) */
const APP_NAME = "English Life";
const LOGO_SVG =
  `<svg viewBox="0 0 60 30" width="36" height="36" preserveAspectRatio="xMidYMid slice" aria-hidden="true">` +
  `<rect width="60" height="30" fill="#012169"/>` +
  `<path d="M0 0L60 30M60 0L0 30" stroke="#ffffff" stroke-width="6"/>` +
  `<path d="M0 0L60 30M60 0L0 30" stroke="#c8102e" stroke-width="2"/>` +
  `<path d="M30 0V30M0 15H60" stroke="#ffffff" stroke-width="10"/>` +
  `<path d="M30 0V30M0 15H60" stroke="#c8102e" stroke-width="6"/>` +
  `</svg>`;

/* ------------------------------------------------------------------
   ACCOUNTS (stored in this browser only)
------------------------------------------------------------------- */
function currentUser() {
  try { return localStorage.getItem(SESSION_KEY); } catch (e) { return null; }
}

function userStoreKey(username) {
  return STORE_KEY + ":" + username;
}

function getUsers() {
  try { return JSON.parse(localStorage.getItem(USERS_KEY) || "{}"); } catch (e) { return {}; }
}

function toBase64(buffer) {
  return btoa(String.fromCharCode(...new Uint8Array(buffer)));
}

async function hashPassword(password, saltB64) {
  const salt = saltB64
    ? Uint8Array.from(atob(saltB64), c => c.charCodeAt(0))
    : crypto.getRandomValues(new Uint8Array(16));
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt, iterations: 200000, hash: "SHA-256" }, key, 256);
  return { salt: toBase64(salt), hash: toBase64(bits) };
}

/* Password rules, applied when an account is created */
function passwordProblem(password) {
  if (password.length < 8) return "Password must have at least 8 characters.";
  if (!/[A-Z]/.test(password)) return "Password must include at least one uppercase letter.";
  if (!/[0-9]/.test(password)) return "Password must include at least one number.";
  return null;
}

/* Profile: each account has a name and an optional photo */
function currentProfile() {
  const email = currentUser();
  const record = email ? getUsers()[email] : null;
  return {
    email,
    name: (record && record.name) || (email ? email.split("@")[0] : ""),
    photo: (record && record.photo) || null
  };
}

function saveProfile(changes) {
  const email = currentUser();
  const users = getUsers();
  if (!email || !users[email]) throw new Error("You need to be logged in.");
  Object.assign(users[email], changes);
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function avatarHtml(profile) {
  if (profile.photo) return `<img class="avatar" src="${profile.photo}" alt="">`;
  const initial = (profile.name || "?").charAt(0).toUpperCase();
  return `<span class="avatar" aria-hidden="true">${escapeHtml(initial)}</span>`;
}

async function signUp(username, password, name, photo) {
  const problem = passwordProblem(password);
  if (problem) throw new Error(problem);
  const cleanName = String(name || "").trim().slice(0, 40);
  if (!cleanName) throw new Error("Enter your name.");
  const users = getUsers();
  if (users[username]) throw new Error("This username already exists.");
  const { salt, hash } = await hashPassword(password);
  users[username] = { salt, hash, name: cleanName, photo: photo || null };
  localStorage.setItem(USERS_KEY, JSON.stringify(users));

  // Questions saved before accounts existed go to the first account created
  try {
    const legacy = localStorage.getItem(STORE_KEY);
    if (legacy && !localStorage.getItem(userStoreKey(username))) {
      localStorage.setItem(userStoreKey(username), legacy);
      localStorage.removeItem(STORE_KEY);
    }
  } catch (e) { /* storage unavailable */ }

  localStorage.setItem(SESSION_KEY, username);
}

// Resize the chosen image to a 256 x 256 square (centre crop) before storing it
function resizePhoto(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read the image."));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("This file is not a valid image."));
      img.onload = () => {
        const size = 256;
        const side = Math.min(img.width, img.height);
        const sx = (img.width - side) / 2;
        const sy = (img.height - side) / 2;
        const canvas = document.createElement("canvas");
        canvas.width = size;
        canvas.height = size;
        canvas.getContext("2d").drawImage(img, sx, sy, side, side, 0, 0, size, size);
        resolve(canvas.toDataURL("image/jpeg", 0.85));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

async function logIn(username, password) {
  const record = getUsers()[username];
  if (!record) throw new Error("Wrong username or password.");
  const { hash } = await hashPassword(password, record.salt);
  if (hash !== record.hash) throw new Error("Wrong username or password.");
  localStorage.setItem(SESSION_KEY, username);
}

function logOut() {
  localStorage.removeItem(SESSION_KEY);
  location.replace("landing.html");
}

/* ------------------------------------------------------------------
   SHARED STORE, one per account
   store[level][paper][part] = [questions]
------------------------------------------------------------------- */
let store = {};

function loadStore() {
  const user = currentUser();
  store = {};
  if (!user) return;
  try { store = JSON.parse(localStorage.getItem(userStoreKey(user)) || "{}"); } catch (e) { store = {}; }
}

function saveStore() {
  const user = currentUser();
  if (!user) return;
  try { localStorage.setItem(userStoreKey(user), JSON.stringify(store)); }
  catch (e) { alert("This browser could not save the questions."); }
}

function getItems(level, p, q) {
  return ((store[level] || {})[p] || {})[q] || [];
}

function setItems(level, p, q, items) {
  store[level] = store[level] || {};
  store[level][p] = store[level][p] || {};
  store[level][p][q] = items;
  saveStore();
}

function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, c => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;"
  }[c]));
}

function getLevel() {
  const fromUrl = new URLSearchParams(location.search).get("level");
  if (fromUrl && EXAMS[fromUrl]) {
    try { localStorage.setItem(LEVEL_KEY, fromUrl); } catch (e) { /* storage unavailable */ }
    return fromUrl;
  }
  let saved = null;
  try { saved = localStorage.getItem(LEVEL_KEY); } catch (e) { saved = null; }
  return saved && EXAMS[saved] ? saved : null;
}

/* Text colour follows the box colour: light text on dark boxes, dark text on light boxes */
function backgroundOf(el) {
  let node = el;
  while (node && node.nodeType === 1) {
    const bg = getComputedStyle(node).backgroundColor;
    const parts = bg.match(/[\d.]+/g);
    if (parts && (parts.length < 4 || Number(parts[3]) > 0)) return parts.map(Number);
    node = node.parentElement;
  }
  return [255, 255, 255];
}

function relativeLuminance([r, g, b]) {
  const channel = v => {
    v /= 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

function fitText(el) {
  const dark = relativeLuminance(backgroundOf(el)) < 0.4;
  const color = dark ? "#f5f7f6" : "#1f2328";
  // Only write when it changes, so the observer below does not loop
  if (el.style.color !== color) el.style.color = color;
  if (el.style.caretColor !== color) el.style.caretColor = color;
}

function fitAllText(root = document) {
  root.querySelectorAll("input, textarea").forEach(fitText);
}

document.addEventListener("DOMContentLoaded", () => fitAllText());
document.addEventListener("input", e => {
  if (e.target.matches("input, textarea")) fitText(e.target);
});
new MutationObserver(() => fitAllText()).observe(document.documentElement, {
  childList: true, subtree: true, attributes: true, attributeFilter: ["style", "class"]
});

/* Left sidebar on a part page: the parts of this paper, the open one highlighted */
function renderPartSidebar(level, p, q) {
  renderSidebar(level);
  const nav = $("side-nav");
  const label = document.querySelector(".section-label");
  const exam = EXAMS[level];
  const paper = exam.papers[p];
  if (!nav || !paper) return;
  if (label) label.textContent = `Paper ${p + 1} · ${paper.name}`;

  nav.innerHTML = "";
  const back = document.createElement("a");
  back.className = "nav-link";
  back.href = `questions.html?level=${level}`;
  back.innerHTML = `<span class="nav-code">←</span><span>All ${escapeHtml(exam.name)} parts</span>`;
  nav.appendChild(back);

  paper.parts.forEach((part, i) => {
    const a = document.createElement("a");
    a.className = "nav-link" + (i === q ? " active" : "");
    a.href = `part.html?level=${level}&paper=${p}&part=${i}`;
    a.innerHTML = `<span class="nav-code">${i + 1}</span><span>${escapeHtml(part.name)}</span>`;
    nav.appendChild(a);
  });
}

document.querySelectorAll(".logo").forEach(el => { el.innerHTML = LOGO_SVG; });
document.querySelectorAll(".brand span:last-child, .auth-brand span:last-child").forEach(el => {
  el.textContent = APP_NAME;
});
{
  // Titles look like "Name · Page": keep the page part, replace the name
  const pageParts = document.title.split("·").slice(1).map(s => s.trim());
  document.title = [APP_NAME, ...pageParts].join(" · ");
}

/* Totals for one level: questions saved and answers given (from the account's store) */
function levelStats(level) {
  let saved = 0, correct = 0, total = 0;
  Object.values(store[level] || {}).forEach(paper => {
    Object.values(paper || {}).forEach(items => {
      (items || []).forEach(item => {
        saved += 1;
        if (item.stats) {
          correct += item.stats.correct;
          total += item.stats.total;
        }
      });
    });
  });
  return { saved, correct, total };
}

/* Every page except the landing and login pages needs a signed-in account */
const IS_PUBLIC_PAGE = /(landing|login)\.html$/.test(location.pathname);
/* Login is enforced on the GitHub Pages site; elsewhere (e.g. the Claude artifact) the pages open directly */
const LOGIN_REQUIRED = /github\.io$/.test(location.hostname);
if (!IS_PUBLIC_PAGE && LOGIN_REQUIRED && !currentUser()) {
  location.replace("landing.html");
} else if (!IS_PUBLIC_PAGE) {
  loadStore();
}

/* Decorative book stack (SVG). More books for higher levels. */
function bookArt(count) {
  const colors = ["#c8102e", "#2b3035", "#e26d7e", "#9aa3ab", "#9b0d24"];
  let y = 92;
  let shapes = "";
  for (let i = 0; i < count; i++) {
    const h = 16;
    const x = 52 + (i % 2 ? 8 : -6);
    shapes +=
      `<rect x="${x}" y="${y - h}" width="136" height="${h}" rx="4" fill="${colors[i % colors.length]}"/>` +
      `<rect x="${x + 10}" y="${y - h + 5}" width="54" height="3" rx="1.5" fill="#fff" opacity=".55"/>`;
    y -= h + 3;
  }
  return `<svg viewBox="0 0 240 100" width="160" height="66" aria-hidden="true">${shapes}</svg>`;
}

/* Left sidebar: one link per level, the open level highlighted */
function renderSidebar(activeLevel) {
  const nav = $("side-nav");
  if (!nav) return;

  // Footer of the sidebar: who is signed in, and a log out button
  const foot = document.querySelector(".side-foot");
  const user = currentUser();
  if (foot && user) {
    const me = currentProfile();
    foot.innerHTML =
      `<div class="me">${avatarHtml(me)}<div class="me-text">` +
      `<strong>${escapeHtml(me.name)}</strong>` +
      `<a class="link-small" href="profile.html">Edit profile</a></div></div>` +
      `<button class="link-btn" id="logout" type="button">Log out</button>`;
    foot.querySelector("#logout").onclick = logOut;
  }

  nav.innerHTML = "";
  Object.keys(EXAMS).forEach(code => {
    const a = document.createElement("a");
    a.className = "nav-link" + (code === activeLevel ? " active" : "");
    a.href = `questions.html?level=${code}`;
    a.innerHTML = `<span class="nav-code">${code}</span><span>${escapeHtml(EXAMS[code].name)}</span>`;
    nav.appendChild(a);
  });
}
