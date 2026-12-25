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
          { name: "Part 1", count: "6 questions · 1 mark each", sets: 24, description: "Read six short real-world texts and choose the answer that gives the main message." },
          { name: "Part 2", count: "7 questions · 1 mark each", sets: 35, description: "Match seven questions to three short texts on the same topic." },
          { name: "Part 3", count: "5 questions · 1 mark each", description: "Read one long text and answer questions about detail and main ideas." },
          { name: "Part 4", count: "6 questions · 1 mark each", description: "Choose the correct vocabulary to fill gaps in a factual text." },
          { name: "Part 5", count: "6 questions · 1 mark each", description: "Fill gaps in an email, and sometimes the reply, with one word." },
          { name: "Part 6", count: "1 task · maximum 15 marks", description: "Write an email or note of 25 words or more." },
          { name: "Part 7", count: "1 task · maximum 15 marks", description: "Write a story of 35 words or more based on three pictures." }
        ]
      },
      {
        name: "Listening",
        time: "30 minutes, including 6 minutes to transfer answers",
        share: "25% of total marks",
        total: "25 questions",
        parts: [
          { name: "Part 1", count: "5 questions · 1 mark each", description: "Listen to five short dialogues and choose the correct picture." },
          { name: "Part 2", count: "5 questions · 1 mark each", description: "Listen to a talk and complete gaps in notes." },
          { name: "Part 3", count: "5 questions · 1 mark each", description: "Listen to a dialogue and answer five questions with three options each." },
          { name: "Part 4", count: "5 questions · 1 mark each", description: "Listen to short monologues and dialogues and identify the main idea." },
          { name: "Part 5", count: "5 questions · 1 mark each", description: "Listen to a dialogue and match five items." }
        ]
      },
      {
        name: "Speaking",
        time: "8–10 minutes per pair; 13–15 minutes per trio",
        share: "25% of total marks",
        total: "Assessed in pairs or trios",
        parts: [
          { name: "Part 1", count: "3–4 minutes", description: "Answer questions that ask for factual or personal information." },
          { name: "Part 2", count: "5–6 minutes", description: "Talk about likes and dislikes and give reasons." }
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
          { name: "Part 1", count: "5 questions · 1 mark each", description: "Read short texts and answer multiple-choice questions." },
          { name: "Part 2", count: "5 questions · 1 mark each", description: "Match questions or statements to texts." },
          { name: "Part 3", count: "5 questions · 1 mark each", description: "Read a longer text and answer multiple-choice questions." },
          { name: "Part 4", count: "5 questions · 1 mark each", description: "Put sentences back into the gaps in a text." },
          { name: "Part 5", count: "6 questions · 1 mark each", description: "Choose the correct word to fill each gap in a text." },
          { name: "Part 6", count: "6 questions · 1 mark each", description: "Write one word in each gap in a text." }
        ]
      },
      {
        name: "Writing",
        time: "45 minutes",
        share: "25% of total marks",
        total: "2 tasks",
        parts: [
          { name: "Part 1", count: "1 task · about 100 words · maximum 20 marks", description: "Write an email." },
          { name: "Part 2", count: "1 task chosen from 2 · about 100 words · maximum 20 marks", description: "Write an article or a story. Choose one of the two options." }
        ]
      },
      {
        name: "Listening",
        time: "30 minutes, including 6 minutes to transfer answers",
        share: "25% of total marks",
        total: "25 questions",
        parts: [
          { name: "Part 1", count: "7 questions · 1 mark each", description: "Listen to short recordings and choose the correct answer." },
          { name: "Part 2", count: "6 questions · 1 mark each", description: "Listen to a longer recording and answer multiple-choice questions." },
          { name: "Part 3", count: "6 questions · 1 mark each", description: "Listen and complete gaps with information from the recording." },
          { name: "Part 4", count: "6 questions · 1 mark each", description: "Listen to a conversation or talk and answer multiple-choice questions." }
        ]
      },
      {
        name: "Speaking",
        time: "10–12 minutes per pair; 15–17 minutes per trio",
        share: "25% of total marks",
        total: "Assessed in pairs or trios",
        parts: [
          { name: "Part 1", count: "2 minutes", description: "Answer questions about yourself and your life." },
          { name: "Part 2", count: "3 minutes", description: "Describe one colour photograph for about one minute." },
          { name: "Part 3", count: "4 minutes", description: "Talk with the other candidate about a topic and reach a decision together." },
          { name: "Part 4", count: "3 minutes", description: "Answer questions with the examiner on topics from the discussion." }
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
          { name: "Part 1", count: "8 questions · 1 mark each", description: "Choose the correct word to fill each gap in a text." },
          { name: "Part 2", count: "8 questions · 1 mark each", description: "Write one word in each gap in a text." },
          { name: "Part 3", count: "8 questions · 1 mark each", description: "Form the correct word from the word given in capitals." },
          { name: "Part 4", count: "6 questions · up to 2 marks each", description: "Complete a sentence so it means the same as the first one, using the key word." },
          { name: "Part 5", count: "6 questions · 2 marks each", description: "Read a long text and answer multiple-choice questions." },
          { name: "Part 6", count: "6 questions · 2 marks each", description: "Put the missing paragraphs back into a text." },
          { name: "Part 7", count: "10 questions · 1 mark each", description: "Match questions to parts of a text, or to several short texts." }
        ]
      },
      {
        name: "Writing",
        time: "1 hour 20 minutes",
        share: "20% of total marks",
        total: "2 tasks",
        parts: [
          { name: "Part 1", count: "1 compulsory task · 140–190 words", description: "Write an essay, giving your opinion and supporting it." },
          { name: "Part 2", count: "1 task chosen from the options · 140–190 words", description: "Choose one of these tasks: an article, an email, a letter, a report, a review or a story. One option is a question on a set text." }
        ]
      },
      {
        name: "Listening",
        time: "about 40 minutes",
        share: "Share not stated on the official page",
        total: "30 questions",
        parts: [
          { name: "Part 1", count: "8 questions · 1 mark each", description: "Choose the correct option from three for each question." },
          { name: "Part 2", count: "10 questions · 1 mark each", description: "Complete the sentences with information from the recording." },
          { name: "Part 3", count: "5 questions · 1 mark each", description: "Match each speaker or item to the correct option." },
          { name: "Part 4", count: "7 questions · 1 mark each", description: "Choose the correct option from three for each question." }
        ]
      },
      {
        name: "Speaking",
        time: "14 minutes per pair; 20 minutes per trio",
        share: "Share not stated on the official page",
        total: "Assessed in pairs or trios",
        parts: [
          { name: "Part 1", count: "2 minutes per candidate", description: "Answer questions about yourself and your life." },
          { name: "Part 2", count: "1 minute per candidate, plus a 30-second response", description: "Talk about two photographs and answer a question about your partner's photographs." },
          { name: "Part 3", count: "2 minutes discussion + 1 minute decision", description: "Discuss a task with your partner and reach a decision together." },
          { name: "Part 4", count: "about 4 minutes", description: "Discuss questions related to the collaborative task with the examiner." }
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
          { name: "Part 1", count: "8 questions · 1 mark each", description: "Choose the correct word to fill each gap in a text." },
          { name: "Part 2", count: "8 questions · 1 mark each", description: "Write one word in each gap in a text." },
          { name: "Part 3", count: "8 questions · 1 mark each", description: "Form the correct word from the word given in capitals." },
          { name: "Part 4", count: "6 questions · up to 2 marks each", description: "Complete a sentence so it means the same as the first one, using the key word." },
          { name: "Part 5", count: "6 questions · 2 marks each", description: "Read a long text and answer multiple-choice questions." },
          { name: "Part 6", count: "4 questions · 2 marks each", description: "Match statements to several short texts that share a topic." },
          { name: "Part 7", count: "6 questions · 2 marks each", description: "Put the missing paragraphs back into a text." },
          { name: "Part 8", count: "10 questions · 1 mark each", description: "Match questions to parts of a text." }
        ]
      },
      {
        name: "Writing",
        time: "1 hour 30 minutes",
        share: "Share not stated on the official page",
        total: "2 tasks",
        parts: [
          { name: "Part 1", count: "1 compulsory task · 220–260 words", description: "Write an academic essay giving your opinion and supporting it." },
          { name: "Part 2", count: "1 task chosen from 3 · 220–260 words", description: "Choose one of three tasks: a letter or email, a proposal, a report or a review." }
        ]
      },
      {
        name: "Listening",
        time: "about 40 minutes",
        share: "Share not stated on the official page",
        total: "30 questions",
        parts: [
          { name: "Part 1", count: "6 questions · 1 mark each", description: "Listen to a recording and choose the correct option." },
          { name: "Part 2", count: "8 questions · 1 mark each", description: "Complete the sentences with information from the recording." },
          { name: "Part 3", count: "6 questions · 1 mark each", description: "Listen to an interview or talk and answer multiple-choice questions." },
          { name: "Part 4", count: "10 questions · 1 mark each", description: "Match each speaker or statement to the correct option." }
        ]
      },
      {
        name: "Speaking",
        time: "15 minutes per pair; 23 minutes per trio",
        share: "Share not stated on the official page",
        total: "Assessed in pairs or trios",
        parts: [
          { name: "Part 1", count: "2 minutes", description: "Answer questions about yourself and your life." },
          { name: "Part 2", count: "1 minute per candidate, plus a 30-second response", description: "Talk about two photographs and then respond to your partner's long turn." },
          { name: "Part 3", count: "3 minutes (2 minutes discussion, 1 minute decision)", description: "Discuss a task with your partner and reach a decision together." },
          { name: "Part 4", count: "5 minutes", description: "Discuss questions related to the collaborative task with the examiner." }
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
          { name: "Part 1", count: "8 questions · 1 mark each", description: "Choose the correct word to fill each gap in a text." },
          { name: "Part 2", count: "8 questions · 1 mark each", description: "Write one word in each gap in a text." },
          { name: "Part 3", count: "8 questions · 1 mark each", description: "Form the correct word from the word given in capitals." },
          { name: "Part 4", count: "6 questions · up to 2 marks each", description: "Complete a sentence so it means the same as the first one, using the key word." },
          { name: "Part 5", count: "6 questions · 2 marks each", description: "Read a long text and answer multiple-choice questions." },
          { name: "Part 6", count: "7 questions · 2 marks each", description: "Put the missing paragraphs back into a text." },
          { name: "Part 7", count: "10 questions · 1 mark each", description: "Match questions to parts of a text." }
        ]
      },
      {
        name: "Writing",
        time: "1 hour 30 minutes",
        share: "Share not stated on the official page",
        total: "2 tasks",
        parts: [
          { name: "Part 1", count: "1 compulsory task · 240–280 words", description: "Write a discursive essay based on two short texts." },
          { name: "Part 2", count: "1 task chosen from 3 · 280–320 words", description: "Choose one of three tasks: an article, a letter, a report or a review." }
        ]
      },
      {
        name: "Listening",
        time: "about 40 minutes",
        share: "Share not stated on the official page",
        total: "30 questions",
        parts: [
          { name: "Part 1", count: "6 questions · 1 mark each", description: "Listen to a recording and choose the correct option." },
          { name: "Part 2", count: "9 questions · 1 mark each", description: "Complete the sentences with information from the recording." },
          { name: "Part 3", count: "5 questions · 1 mark each", description: "Listen to an interview or talk and answer multiple-choice questions." },
          { name: "Part 4", count: "10 questions · 1 mark each", description: "Match each speaker or statement to the correct option." }
        ]
      },
      {
        name: "Speaking",
        time: "16 minutes per pair; 24 minutes per trio",
        share: "Share not stated on the official page",
        total: "Assessed in pairs or trios",
        parts: [
          { name: "Part 1", count: "2 minutes", description: "Answer questions about yourself and your life." },
          { name: "Part 2", count: "4 minutes", description: "Discuss a task with your partner and reach a decision together." },
          { name: "Part 3", count: "10 minutes", description: "Give a long turn on a topic, then discuss related questions with the examiner." }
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
   ACCOUNTS (Supabase Auth. supabase-js keeps the signed-in session in this browser)
------------------------------------------------------------------- */
const PROJECT_REF = new URL(SUPABASE_URL).hostname.split(".")[0];
const authClient = window.supabase
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY)
  : null;

/* The session supabase-js saves in this browser. Read synchronously so the page guard can use it. */
function savedSession() {
  try {
    const raw = localStorage.getItem(`sb-${PROJECT_REF}-auth-token`);
    const session = raw ? JSON.parse(raw) : null;
    return session && session.user ? session : null;
  } catch (e) { return null; }
}

function currentUser() {
  const session = savedSession();
  return session ? session.user.email : null;
}

function userStoreKey(email) {
  return STORE_KEY + ":" + email;
}

function photoKey(email) {
  return "english-exam-photo:" + email;
}

function requireAuthClient() {
  if (!authClient) throw new Error("Could not reach the account service. Check your connection and reload.");
  return authClient;
}

/* Password rules, applied when an account is created */
function passwordProblem(password) {
  if (password.length < 8) return "Password must have at least 8 characters.";
  if (!/[A-Z]/.test(password)) return "Password must include at least one uppercase letter.";
  if (!/[0-9]/.test(password)) return "Password must include at least one number.";
  return null;
}

function friendlyAuthError(error) {
  const msg = String(error.message || "").toLowerCase();
  if (msg.includes("invalid login")) return "Wrong e-mail or password.";
  if (msg.includes("not confirmed")) return "Confirm your e-mail first. Check your inbox for the link.";
  if (msg.includes("already registered") || msg.includes("already exists")) return "This e-mail already has an account.";
  if (msg.includes("rate limit") || msg.includes("too many") || msg.includes("security purposes")) {
    return "Too many attempts. Wait a minute and try again.";
  }
  return error.message || "Something went wrong. Please try again.";
}

/* Profile: name comes from the account; the photo is kept in this browser */
function currentProfile() {
  const session = savedSession();
  const email = session ? session.user.email : null;
  const meta = session ? (session.user.user_metadata || {}) : {};
  let photo = null;
  try { photo = email ? localStorage.getItem(photoKey(email)) : null; } catch (e) { /* storage unavailable */ }
  return {
    email,
    name: meta.name || (email ? email.split("@")[0] : ""),
    photo: photo || null
  };
}

async function saveProfile(changes) {
  const client = requireAuthClient();
  const email = currentUser();
  if (!email) throw new Error("You need to be logged in.");
  if (changes.name !== undefined) {
    const { error } = await client.auth.updateUser({ data: { name: changes.name } });
    if (error) throw new Error(error.message);
  }
  if (changes.photo !== undefined) {
    try {
      if (changes.photo) localStorage.setItem(photoKey(email), changes.photo);
      else localStorage.removeItem(photoKey(email));
    } catch (e) { throw new Error("Could not save the photo in this browser."); }
  }
}

function avatarHtml(profile) {
  if (profile.photo) return `<img class="avatar" src="${profile.photo}" alt="">`;
  const initial = (profile.name || "?").charAt(0).toUpperCase();
  return `<span class="avatar" aria-hidden="true">${escapeHtml(initial)}</span>`;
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

/* Returns { needsConfirmation: true } when the e-mail must be confirmed before the first log in */
async function signUp(email, password, name, photo) {
  const client = requireAuthClient();
  const problem = passwordProblem(password);
  if (problem) throw new Error(problem);
  const cleanName = String(name || "").trim().slice(0, 40);
  if (!cleanName) throw new Error("Enter your name.");

  const { data, error } = await client.auth.signUp({
    email,
    password,
    options: { data: { name: cleanName } }
  });
  if (error) throw new Error(friendlyAuthError(error));
  if (data.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) {
    throw new Error("This e-mail already has an account.");
  }

  try {
    if (photo) localStorage.setItem(photoKey(email), photo);
    // Questions saved before accounts existed go to the first account created in this browser
    const legacy = localStorage.getItem(STORE_KEY);
    if (legacy && !localStorage.getItem(userStoreKey(email))) {
      localStorage.setItem(userStoreKey(email), legacy);
      localStorage.removeItem(STORE_KEY);
    }
  } catch (e) { /* storage unavailable */ }

  return { needsConfirmation: !data.session };
}

async function logIn(email, password) {
  const client = requireAuthClient();
  const { error } = await client.auth.signInWithPassword({ email, password });
  if (error) throw new Error(friendlyAuthError(error));
}

/* Password recovery: Supabase e-mails a 6-digit code (the reset template must show {{ .Token }}) */
async function sendRecoveryCode(email) {
  const client = requireAuthClient();
  const { error } = await client.auth.resetPasswordForEmail(email);
  if (error) throw new Error(friendlyAuthError(error));
}

async function resetPasswordWithCode(email, code, newPassword) {
  const client = requireAuthClient();
  const problem = passwordProblem(newPassword);
  if (problem) throw new Error(problem);
  const { error: codeError } = await client.auth.verifyOtp({ email, token: code, type: "recovery" });
  if (codeError) throw new Error("The code is wrong or has expired. Ask for a new code.");
  const { error } = await client.auth.updateUser({ password: newPassword });
  if (error) throw new Error(friendlyAuthError(error));
}

/* Account class: 'standard' or 'plus', read from the profiles table (each user can read only their own row) */
const PLAN_LABELS = { standard: "Standard", plus: "Plus" };

/* Sets 1 and 2 of each part with sets are free; the other sets need the Plus class */
const FREE_SETS = 2;

function planCacheKey() {
  const email = currentUser();
  return email ? "english-exam-plan:" + email : null;
}

/* The last plan read from the database, kept in this browser so the pages can decide synchronously */
function cachedPlan() {
  try {
    const key = planCacheKey();
    const plan = key && localStorage.getItem(key);
    return plan in PLAN_LABELS ? plan : "standard";
  } catch (e) { return "standard"; }
}

function isPlus() {
  return cachedPlan() === "plus";
}

function setIsLocked(setNo) {
  return setNo > FREE_SETS && !isPlus();
}

async function fetchPlan() {
  if (!authClient || !savedSession()) return "standard";
  const { data, error } = await authClient
    .from("profiles")
    .select("plan")
    .eq("id", savedSession().user.id)
    .single();
  if (error || !data || !(data.plan in PLAN_LABELS)) return cachedPlan();
  const plan = data.plan;
  try {
    const key = planCacheKey();
    if (key && localStorage.getItem(key) !== plan) {
      localStorage.setItem(key, plan);
      window.dispatchEvent(new Event("planchange"));   // pages re-draw when the class changes
    }
  } catch (e) { /* storage unavailable */ }
  return plan;
}

async function logOut() {
  try { if (authClient) await authClient.auth.signOut(); } catch (e) { /* ignore */ }
  location.replace("landing.html");
}

/* ------------------------------------------------------------------
   SHARED STORE, one per account
   store[level][paper][part] = [questions]
------------------------------------------------------------------- */
let store = {};

const GUEST_STORE_KEY = "english-exam-guest-v1";

function storeKey() {
  const user = currentUser();
  return user ? userStoreKey(user) : GUEST_STORE_KEY;
}

function loadStore() {
  store = {};
  try { store = JSON.parse(localStorage.getItem(storeKey()) || "{}"); } catch (e) { store = {}; }
  seedBank();
}

/* Puts back built-in questions that are missing from a saved set, keeping the answers already given */
function restoreMissing(current, bankItems) {
  const keyOf = item => [item.passage, item.prompt, item.answer].join("|");
  const saved = new Map(current.map(item => [keyOf(item), item]));
  bankItems.forEach((item, k) => {
    const found = saved.get(keyOf(item));
    if (found) {
      if (item.image && !found.image) found.image = item.image;
    } else {
      current.splice(Math.min(k, current.length), 0, JSON.parse(JSON.stringify(item)));
    }
  });
}

/* Built-in questions fill any part the account has not touched yet */
function seedBank() {
  Object.entries(BANK).forEach(([level, papers]) => {
    Object.entries(papers).forEach(([p, parts]) => {
      Object.entries(parts).forEach(([q, items]) => {
        store[level] = store[level] || {};
        store[level][p] = store[level][p] || {};
        if (store[level][p][q] === undefined) {
          store[level][p][q] = JSON.parse(JSON.stringify(items));
        } else {
          restoreMissing(store[level][p][q], items);
        }
      });
    });
  });
}

function saveStore() {
  try { localStorage.setItem(storeKey(), JSON.stringify(store)); }
  catch (e) { alert("This browser could not save the questions."); }
}

function getItems(level, p, q) {
  return ((store[level] || {})[p] || {})[q] || [];
}

/* A part with sets stores each set under "part.set"; other parts use the part number */
function slotKey(q, setNo) {
  return setNo ? `${q}.${setNo}` : q;
}

function isRightAnswer(item) {
  return item.given !== undefined &&
    String(item.given).trim().toLowerCase() === String(item.answer).trim().toLowerCase();
}

/* Result of one set. Accuracy is shown only once every question in the set is answered */
function setResult(items) {
  const done = items.length > 0 && items.every(item => item.done === true);
  const correct = items.filter(isRightAnswer).length;
  return {
    done,
    answered: items.filter(item => item.given !== undefined).length,
    correct,
    total: items.length,
    pct: items.length ? Math.round((correct / items.length) * 100) : 0
  };
}

/* Concludes a set once every question has a choice. Stats are counted here, once per question */
function concludeSet(level, p, q, setNo) {
  const items = getItems(level, p, slotKey(q, setNo));
  if (!items.length || !items.every(item => item.given !== undefined)) return false;
  items.forEach(item => {
    if (item.done) return;
    item.done = true;
    item.stats = item.stats || { correct: 0, total: 0 };
    item.stats.total += 1;
    if (isRightAnswer(item)) item.stats.correct += 1;
  });
  saveStore();
  return true;
}

/* Clears one set so it can be answered again. Its counted results are taken back out of the stats */
function restartSet(level, p, q, setNo) {
  const items = getItems(level, p, slotKey(q, setNo));
  items.forEach(item => {
    if (item.done && item.stats) {
      item.stats.total = Math.max(0, item.stats.total - 1);
      if (isRightAnswer(item)) item.stats.correct = Math.max(0, item.stats.correct - 1);
    }
    delete item.given;
    delete item.done;
  });
  saveStore();
}

/* Clears a whole part: every set (or the question list of a part without sets) and their counted results */
function restartPart(level, p, q, setCount) {
  const keys = setCount ? Array.from({ length: setCount }, (_, i) => slotKey(q, i + 1)) : [q];
  keys.forEach(key => {
    getItems(level, p, key).forEach(item => {
      const counted = setCount ? item.done : item.given !== undefined;
      if (counted && item.stats) {
        item.stats.total = Math.max(0, item.stats.total - 1);
        if (isRightAnswer(item)) item.stats.correct = Math.max(0, item.stats.correct - 1);
      }
      delete item.given;
      delete item.done;
    });
  });
  saveStore();
}

/* Totals over every completed set of one part */
function partResult(level, p, q, setCount) {
  let doneSets = 0, correct = 0, total = 0;
  for (let s = 1; s <= setCount; s++) {
    const result = setResult(getItems(level, p, slotKey(q, s)));
    if (result.done) { doneSets += 1; correct += result.correct; total += result.total; }
  }
  return { doneSets, setCount, correct, total, pct: total ? Math.round((correct / total) * 100) : 0 };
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

/* PART 1 (Reading, A2 Key): built-in questions, added to every account on load.
   Source: teacher's questions. Keys are "part.set": 24 sets of 6 questions each. */
const BANK = { A2: { 0: {
 "0.1": [
  {
   "prompt": "What does the notice say?",
   "passage": "Cafe A service charge of 10% is added to all bills.",
   "image": "images/a2-reading-p1/t01-q1.jpg",
   "options": [
    "Some people get 10% off.",
    "The service here is very good.",
    "Everybody has to pay a little bit extra."
   ],
   "answer": "Everybody has to pay a little bit extra."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "On board Free headphones will be given to all passengers.",
   "image": "images/a2-reading-p1/t01-q2.jpg",
   "options": [
    "You don’t need to take your own headphones.",
    "You will be charged for using these headphones.",
    "There aren’t enough headphones for everybody."
   ],
   "answer": "You don’t need to take your own headphones."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "BICYCLES CHAINED TO THIS GATE WILL BE REMOVED AND DESTROYED.",
   "image": "images/a2-reading-p1/t01-q3.jpg",
   "options": [
    "Free bike chains are given here.",
    "You should take your bike through this gate to leave it.",
    "You will lose your bike if you leave it here."
   ],
   "answer": "You will lose your bike if you leave it here."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "Do not put advertising posters on this wall.",
   "image": "images/a2-reading-p1/t01-q4.jpg",
   "options": [
    "This place creates advertising posters.",
    "The owners don’t want anything on this wall.",
    "Advertising on this wall is not expensive."
   ],
   "answer": "The owners don’t want anything on this wall."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "Megan, Your friend Sally called to invite you to her birthday party on Saturday. She said she'd call back later. Dad.",
   "image": "images/a2-reading-p1/t01-q5.jpg",
   "options": [
    "Sally is having a party soon.",
    "Megan wants Dad to call her later.",
    "Dad has invited Sally to Megan’s birthday."
   ],
   "answer": "Sally is having a party soon."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "Laundry Separate your clothes into whites and coloured ones before loading the machine.",
   "image": "images/a2-reading-p1/t01-q6.jpg",
   "options": [
    "There are separate machines for white clothes.",
    "You cannot put coloured clothes in this machine.",
    "You have to sort your clothes out before washing them."
   ],
   "answer": "You have to sort your clothes out before washing them."
  }
 ],
 "0.2": [
  {
   "prompt": "What does the notice say?",
   "passage": "Free cake with every birthday party booked here.",
   "image": "images/a2-reading-p1/t02-q1.jpg",
   "options": [
    "Some people get free cake here.",
    "This place only serves birthday parties.",
    "Everybody gets free cake in this restaurant."
   ],
   "answer": "Some people get free cake here."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "This drink is made from over 70% cow's milk.",
   "image": "images/a2-reading-p1/t02-q2.jpg",
   "options": [
    "This drink is all milk.",
    "There is a lot of milk in this drink.",
    "This drink has over 70% milk which doesn’t come from a cow."
   ],
   "answer": "There is a lot of milk in this drink."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "You must carry identification at all times.",
   "image": "images/a2-reading-p1/t02-q3.jpg",
   "options": [
    "Everybody needs to carry identification some of the time.",
    "You will have a problem if you can’t show who you are.",
    "Some people don’t need to carry their identification."
   ],
   "answer": "You will have a problem if you can’t show who you are."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "Do not use your phone when buying petrol.",
   "image": "images/a2-reading-p1/t02-q4.jpg",
   "options": [
    "Put your phone away when you put petrol in your car.",
    "Phones don’t work very well here.",
    "You have to call if you want to buy petrol here."
   ],
   "answer": "Put your phone away when you put petrol in your car."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "Helen, I'm going shopping on Saturday to get mum a present for her birthday. If you want to come with me, give me a call and we can go together. That'll be fun. Phil",
   "image": "images/a2-reading-p1/t02-q5.jpg",
   "options": [
    "Helen wants to return a present she bought on Saturday.",
    "Phil wants to get Helen a birthday present.",
    "Mum has a birthday soon."
   ],
   "answer": "Mum has a birthday soon."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "Please leave your dog in the special place outside the shop.",
   "image": "images/a2-reading-p1/t02-q6.jpg",
   "options": [
    "People who own dogs cannot shop here.",
    "There is an area only for dogs.",
    "This shop lets people enter with their dogs."
   ],
   "answer": "There is an area only for dogs."
  }
 ],
 "0.3": [
  {
   "prompt": "What does the notice say?",
   "passage": "Free dog blanket with every big bag of dog food.",
   "image": "images/a2-reading-p1/t03-q1.jpg",
   "options": [
    "You get extra dog food here.",
    "The dog food comes with an extra present.",
    "You must pay for your dog’s present."
   ],
   "answer": "The dog food comes with an extra present."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "High Street will be closed for two hours for the cycle race to pass through.",
   "image": "images/a2-reading-p1/t03-q2.jpg",
   "options": [
    "You need a pass to enter.",
    "The road is closed all day.",
    "The street will close for two hours for a bike race."
   ],
   "answer": "The street will close for two hours for a bike race."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "People not wearing a seat belt will receive a fine.",
   "image": "images/a2-reading-p1/t03-q3.jpg",
   "options": [
    "If you don’t do this, you will have to pay.",
    "It will be difficult to find the seat belt.",
    "Only wear a seat belt if you want to."
   ],
   "answer": "If you don’t do this, you will have to pay."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "Passengers should only open the windows when the train is in the station.",
   "image": "images/a2-reading-p1/t03-q4.jpg",
   "options": [
    "You must always open the windows of the train in the station.",
    "Only passengers are allowed to open the windows.",
    "You can open the windows when the train is in the station."
   ],
   "answer": "You can open the windows when the train is in the station."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "Mark, I borrowed your bike because I was late for school. I hope you don't mind. I'll make you lunch to say thank you. Do you prefer hamburgers or pizza? Roger.",
   "image": "images/a2-reading-p1/t03-q5.jpg",
   "options": [
    "Roger is going to buy lunch for Mark.",
    "Roger didn’t ask Mark if he could borrow his bike.",
    "Roger wants to invite Mark to lunch in a fast food restaurant."
   ],
   "answer": "Roger didn’t ask Mark if he could borrow his bike."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "This plant may be dangerous for your pets.",
   "image": "images/a2-reading-p1/t03-q6.jpg",
   "options": [
    "Pets should not go near this plant.",
    "This plant is popular with people who have cats and dogs.",
    "People use this plant to make pet food."
   ],
   "answer": "Pets should not go near this plant."
  }
 ],
 "0.4": [
  {
   "prompt": "What does the notice say?",
   "passage": "Special pack. 3 for the price of 2.",
   "image": "images/a2-reading-p1/t04-q1.jpg",
   "options": [
    "You have to buy 2 special packs.",
    "You pay for more than you get.",
    "You get extra with these packs."
   ],
   "answer": "You get extra with these packs."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "Frozen pizza. 5 min in a microwave and it's ready to eat.",
   "image": "images/a2-reading-p1/t04-q2.jpg",
   "options": [
    "This pizza cooks very quickly.",
    "You can eat this pizza straight from the packet.",
    "You will take 5 min to eat this pizza."
   ],
   "answer": "This pizza cooks very quickly."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "Do not re-freeze this product once it has been cooked.",
   "image": "images/a2-reading-p1/t04-q3.jpg",
   "options": [
    "You don’t need to put this in the freezer.",
    "You can eat this frozen.",
    "You can’t freeze this twice."
   ],
   "answer": "You can’t freeze this twice."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "Do not enter this area without safety glasses.",
   "image": "images/a2-reading-p1/t04-q4.jpg",
   "options": [
    "People who wear glasses can’t work here.",
    "You have to wear special equipment here.",
    "You are not allowed to enter this area."
   ],
   "answer": "You have to wear special equipment here."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "Lisa, I have to work late tonight, so I've left some food for you in the fridge. Just heat it up when you get in. No TV till you've done your homework. Love you. Mum.",
   "image": "images/a2-reading-p1/t04-q5.jpg",
   "options": [
    "Lisa is not allowed to watch TV.",
    "Lisa has to work late tonight.",
    "Mum has cooked something for Lisa."
   ],
   "answer": "Mum has cooked something for Lisa."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "Add to boiling water and stir. Perfect mashed potatoes every time.",
   "image": "images/a2-reading-p1/t04-q6.jpg",
   "options": [
    "You need to peel some potatoes here.",
    "You cook this with cold water.",
    "This always comes out the same."
   ],
   "answer": "This always comes out the same."
  }
 ],
 "0.5": [
  {
   "prompt": "What does the notice say?",
   "passage": "Pay what you can for your coffee, or nothing if you are homeless.",
   "image": "images/a2-reading-p1/t05-q1.jpg",
   "options": [
    "Some people get free coffee here.",
    "Nobody pays for coffee here.",
    "They don’t serve coffee here."
   ],
   "answer": "Some people get free coffee here."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "Chicken soup. Just add boiling water.",
   "image": "images/a2-reading-p1/t05-q2.jpg",
   "options": [
    "You have to boil this chicken soup before eating.",
    "This soup is ready to eat from the packet.",
    "You can’t eat this if you don’t have any hot water."
   ],
   "answer": "You can’t eat this if you don’t have any hot water."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "Warning Hot surface.",
   "image": "images/a2-reading-p1/t05-q3.jpg",
   "options": [
    "This surface is not dangerous.",
    "If you touch this it will hurt.",
    "Some people leave their groceries here."
   ],
   "answer": "If you touch this it will hurt."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "Do not put food down the drain.",
   "image": "images/a2-reading-p1/t05-q4.jpg",
   "options": [
    "Be careful what you put here.",
    "You have to put your leftovers here.",
    "This is not the place to throw dirty water away."
   ],
   "answer": "Be careful what you put here."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "Molly, Sam has lost his keys, so I have given him yours. He'll give them back to you tonight. I'll be here to let you in when you get back from work. Mum.",
   "image": "images/a2-reading-p1/t05-q5.jpg",
   "options": [
    "Mum has Molly’s keys.",
    "Sam has something that belongs to Molly.",
    "Molly will let mum in after work."
   ],
   "answer": "Sam has something that belongs to Molly."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "Wash your hands before cooking in this kitchen.",
   "image": "images/a2-reading-p1/t05-q6.jpg",
   "options": [
    "People who want to cook here must do something first.",
    "Nobody is allowed to cook here.",
    "Only some people can cook here."
   ],
   "answer": "People who want to cook here must do something first."
  }
 ],
 "0.6": [
  {
   "prompt": "What does the notice say?",
   "passage": "Take a free pie if you are hungry or homeless.",
   "image": "images/a2-reading-p1/t06-q1.jpg",
   "options": [
    "There are no pies on the menu today.",
    "Some people don’t pay for food here.",
    "You only get a pie if you order a drink."
   ],
   "answer": "Some people don’t pay for food here."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "No artificial colourings or flavours.",
   "image": "images/a2-reading-p1/t06-q2.jpg",
   "options": [
    "This food has no flavour.",
    "Nothing artificial is used to colour or flavour this food.",
    "Special products are used to colour this food."
   ],
   "answer": "Nothing artificial is used to colour or flavour this food."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "This product contains peanuts. Do not eat if you are allergic.",
   "image": "images/a2-reading-p1/t06-q3.jpg",
   "options": [
    "This food is dangerous for some people.",
    "This food is made of peanuts only.",
    "This food is good for people with allergies."
   ],
   "answer": "This food is dangerous for some people."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "People without a ticket are not allowed beyond this point.",
   "image": "images/a2-reading-p1/t06-q4.jpg",
   "options": [
    "They sell tickets here.",
    "Nobody is allowed beyond this point.",
    "Some people don’t have to stop here."
   ],
   "answer": "Some people don’t have to stop here."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "Mick, Sam, Rick, and I are playing tennis tomorrow, and we need you to make up the teams for doubles. We've booked the court for 3. Call me if you need to be picked up. Fred.",
   "image": "images/a2-reading-p1/t06-q5.jpg",
   "options": [
    "Fred is offering to take Mick somewhere.",
    "Mick wants Fred to play tennis.",
    "Fred wants Mick to book a tennis court."
   ],
   "answer": "Fred is offering to take Mick somewhere."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "Please do not overload this washing machine for best results.",
   "image": "images/a2-reading-p1/t06-q6.jpg",
   "options": [
    "There is a problem with the washing machine.",
    "This is the best machine you can buy.",
    "Don’t put too many clothes in this washing machine."
   ],
   "answer": "Don’t put too many clothes in this washing machine."
  }
 ],
 "0.7": [
  {
   "prompt": "What does the notice say?",
   "passage": "Special new packaging. Keeps food fresher for longer.",
   "image": "images/a2-reading-p1/t07-q1.jpg",
   "options": [
    "This product is cheaper in this packaging.",
    "You get more in these kinds of packs.",
    "The quality lasts longer in packs like this one."
   ],
   "answer": "The quality lasts longer in packs like this one."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "This store will be closed on Monday the 6th for maintenance. We apologise for any inconvenience caused.",
   "image": "images/a2-reading-p1/t07-q2.jpg",
   "options": [
    "You’ll have to shop somewhere else on Monday.",
    "You get special prices on Monday.",
    "The shop closes early on Monday."
   ],
   "answer": "You’ll have to shop somewhere else on Monday."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "Road unsafe. Take a different route if possible.",
   "image": "images/a2-reading-p1/t07-q3.jpg",
   "options": [
    "This road is only meant for bikes.",
    "This road is fine if you go slowly.",
    "This road is dangerous."
   ],
   "answer": "This road is dangerous."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "It is forbidden for pets to be walked on this path.",
   "image": "images/a2-reading-p1/t07-q4.jpg",
   "options": [
    "Lots of people bring their dogs here.",
    "Choose a different path to walk your dog.",
    "It is forbidden for people to walk here."
   ],
   "answer": "Choose a different path to walk your dog."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "Sam, Your dentist called to say your appointment for Friday has been cancelled. I'll call next week to make another one. Dad.",
   "image": "images/a2-reading-p1/t07-q5.jpg",
   "options": [
    "Sam missed his dental appointment.",
    "Sam’s dad had to cancel his dental appointment.",
    "Sam will not see the dentist on Friday."
   ],
   "answer": "Sam will not see the dentist on Friday."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "Medicine cabinet. Medicine must be kept away from children.",
   "image": "images/a2-reading-p1/t07-q6.jpg",
   "options": [
    "You should not keep medicines here.",
    "Children should not be allowed here.",
    "Only children’s medicine should be kept here."
   ],
   "answer": "Children should not be allowed here."
  }
 ],
 "0.8": [
  {
   "prompt": "What does the notice say?",
   "passage": "10% discount when you use your loyalty card to pay for your purchases.",
   "image": "images/a2-reading-p1/t08-q1.jpg",
   "options": [
    "You have to use a loyalty card here.",
    "Some people pay less here.",
    "Everybody gets 10% discount."
   ],
   "answer": "Some people pay less here."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "We have 12 different kinds of freshly baked bread every day.",
   "image": "images/a2-reading-p1/t08-q2.jpg",
   "options": [
    "There is fresh bread here sometimes.",
    "There are 12 loaves of fresh bread today.",
    "This is the right place if you like fresh bread."
   ],
   "answer": "This is the right place if you like fresh bread."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "Turn off machine before changing batteries.",
   "image": "images/a2-reading-p1/t08-q3.jpg",
   "options": [
    "This machine should not be turned off.",
    "You have to be careful when changing things here.",
    "This machine does not use batteries."
   ],
   "answer": "You have to be careful when changing things here."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "No swimming in the fountain.",
   "image": "images/a2-reading-p1/t08-q4.jpg",
   "options": [
    "This is a great place to swim.",
    "Anyone can jump into this fountain.",
    "You are not allowed to do an activity here."
   ],
   "answer": "You are not allowed to do an activity here."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "Sally, I have two tickets for the new Harry Potter film. If you want to come with me on Saturday, give me a call. Monica.",
   "image": "images/a2-reading-p1/t08-q5.jpg",
   "options": [
    "Monica is inviting Sally to the cinema.",
    "Monica wants to sell her Harry Potter tickets.",
    "Sally has two tickets for the new film."
   ],
   "answer": "Monica is inviting Sally to the cinema."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "Please separate your rubbish before putting it in the bin.",
   "image": "images/a2-reading-p1/t08-q6.jpg",
   "options": [
    "You have to be organised with your rubbish.",
    "There are separate bins for different people.",
    "Do not leave your rubbish here."
   ],
   "answer": "You have to be organised with your rubbish."
  }
 ],
 "0.9": [
  {
   "prompt": "What does the notice say?",
   "passage": "Free windscreen cleaning every time you fill up.",
   "image": "images/a2-reading-p1/t09-q1.jpg",
   "options": [
    "Somebody could clean something for you here.",
    "You have to fill up here.",
    "You have to clean your windscreen here."
   ],
   "answer": "Somebody could clean something for you here."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "Purchases cannot be returned without a valid till receipt.",
   "image": "images/a2-reading-p1/t09-q2.jpg",
   "options": [
    "You can always return what you buy.",
    "You should look after your till receipt.",
    "You cannot return your purchases."
   ],
   "answer": "You should look after your till receipt."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "Children over 12 must not use this climbing structure.",
   "image": "images/a2-reading-p1/t09-q3.jpg",
   "options": [
    "Only some kids can play here.",
    "This activity has been designed for the over 12’s.",
    "This climbing structure is dangerous."
   ],
   "answer": "Only some kids can play here."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "Slippery floor. Walk with caution.",
   "image": "images/a2-reading-p1/t09-q4.jpg",
   "options": [
    "This area is dangerous.",
    "Children like to skate here.",
    "This is the best place to walk."
   ],
   "answer": "This area is dangerous."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "This bus will stop at the train station. It will not go on to the sports centre as it normally does.",
   "image": "images/a2-reading-p1/t09-q5.jpg",
   "options": [
    "This is the best bus for the sports centre.",
    "This bus does not go to the station.",
    "Changes have been made to this bus’s route."
   ],
   "answer": "Changes have been made to this bus’s route."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "Lillian, Could you come shopping with me on Saturday? I need to do the weekly shop and I can't do it alone. I'd like to go at about 10 in the morning. Mum.",
   "image": "images/a2-reading-p1/t09-q6.jpg",
   "options": [
    "Mum is not free in the morning.",
    "Mum wants Lillian to help her.",
    "Lillian wants mum to go shopping with her."
   ],
   "answer": "Mum wants Lillian to help her."
  }
 ],
 "0.10": [
  {
   "prompt": "What does the notice say?",
   "passage": "Free pillow case with every duvet until the end of March.",
   "image": "images/a2-reading-p1/t10-q1.jpg",
   "options": [
    "You have to buy a pillow for a free gift.",
    "You always get a free pillow case if you buy a duvet.",
    "If you want a free pillow case, hurry up."
   ],
   "answer": "If you want a free pillow case, hurry up."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "Please do not leave hand prints on the windows.",
   "image": "images/a2-reading-p1/t10-q2.jpg",
   "options": [
    "Somebody has to spend time cleaning the windows.",
    "Kids make hand-print pictures here.",
    "These windows never get dirty."
   ],
   "answer": "Somebody has to spend time cleaning the windows."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "This water is extremely hot. Use with care.",
   "image": "images/a2-reading-p1/t10-q3.jpg",
   "options": [
    "You have to wait for this water to get warm.",
    "You could get burnt here.",
    "This hot water finishes very quickly."
   ],
   "answer": "You could get burnt here."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "Please give up your seat for the disabled and the elderly.",
   "image": "images/a2-reading-p1/t10-q4.jpg",
   "options": [
    "You are not allowed to sit here.",
    "This bus is only for the disabled and the elderly.",
    "You should stand if your seat is needed."
   ],
   "answer": "You should stand if your seat is needed."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "Sandy, Could you please call Rob because he needs the maths book he lent you for his homework this evening? Don't forget. Mum.",
   "image": "images/a2-reading-p1/t10-q5.jpg",
   "options": [
    "Rob needs something from Sandy.",
    "Sandy wants to speak to Rob.",
    "Mum doesn’t want to forget to call Rob."
   ],
   "answer": "Rob needs something from Sandy."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "This food must be kept in the fridge once opened. Use within 3 days of being opened.",
   "image": "images/a2-reading-p1/t10-q6.jpg",
   "options": [
    "Once open, keep this in the fridge and eat it within 3 days.",
    "You must wait 3 days before eating this food.",
    "This packet must always be kept in the fridge."
   ],
   "answer": "Once open, keep this in the fridge and eat it within 3 days."
  }
 ],
 "0.11": [
  {
   "prompt": "What does the notice say?",
   "passage": "Do not open gate and enter. Dangerous dog.",
   "image": "images/a2-reading-p1/t11-q1.jpg",
   "options": [
    "Open the gate and enter, if you see a dangerous dog.",
    "Going in here may give you a problem.",
    "You cannot enter with a dangerous dog."
   ],
   "answer": "Going in here may give you a problem."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "Sally, Could you give me the phone number of your dentist? My tooth hurts. Please call me. Ray.",
   "image": "images/a2-reading-p1/t11-q2.jpg",
   "options": [
    "Sally’s tooth hurts.",
    "Sally is a dentist.",
    "Ray wants something from Sally."
   ],
   "answer": "Ray wants something from Sally."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "Buy 3 get 1 free for the next 2 months",
   "image": "images/a2-reading-p1/t11-q3.jpg",
   "options": [
    "Sometimes you don’t have to pay for something.",
    "You always get 1 free, when you buy 3 things.",
    "This shop will only sell packs of 3 for the next 2 months."
   ],
   "answer": "Sometimes you don’t have to pay for something."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "Mum, I need a new computer because mine is very slow. Maybe little Sammy could have it. Jack.",
   "image": "images/a2-reading-p1/t11-q4.jpg",
   "options": [
    "Little Sammy has Jack’s computer.",
    "Jack wants Mum to buy something.",
    "Mum wants Jack to give his computer to Sammy."
   ],
   "answer": "Jack wants Mum to buy something."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "Customer parking only. Other cars parked here will be taken away.",
   "image": "images/a2-reading-p1/t11-q5.jpg",
   "options": [
    "Some people can park here.",
    "Customers can’t park here.",
    "All cars parked here will be taken away."
   ],
   "answer": "Some people can park here."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "Monica, My boss is looking for someone to work in the shop. Shall I tell him you are interested? Call me. Jim",
   "image": "images/a2-reading-p1/t11-q6.jpg",
   "options": [
    "Jim is the boss.",
    "Jim wants to work in a shop.",
    "Jim wants to speak to Monica."
   ],
   "answer": "Jim wants to speak to Monica."
  }
 ],
 "0.12": [
  {
   "prompt": "What does the notice say?",
   "passage": "Jim, Do you want to play tennis tomorrow? I was going to play with Sam, but he has to work. Call me. Megan",
   "image": "images/a2-reading-p1/t12-q1.jpg",
   "options": [
    "Megan is going to call Jim.",
    "Jim wants Megan to play tennis.",
    "Sam can’t come."
   ],
   "answer": "Sam can’t come."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "Traffic lights in 1 km. Drive slowly",
   "image": "images/a2-reading-p1/t12-q2.jpg",
   "options": [
    "You have to drive slowly after 1 km.",
    "You should slow down for a while.",
    "The traffic lights are slow for 1 km."
   ],
   "answer": "You should slow down for a while."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "Eric, I'm cooking dinner tonight. Do you prefer pizza or burgers. Call me. I'll get what we need on my way home. Sarah.",
   "image": "images/a2-reading-p1/t12-q3.jpg",
   "options": [
    "Sarah is going to buy some food.",
    "Sarah wants Eric to cook dinner.",
    "Eric prefers pizza."
   ],
   "answer": "Sarah is going to buy some food."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "PLEASE DON'T TAKE MORE THAN 3 THINGS TO THE CHANGING ROOMS.",
   "image": "images/a2-reading-p1/t12-q4.jpg",
   "options": [
    "You have to take 3 things to the changing room.",
    "There are more than 3 changing rooms.",
    "Some people take too many clothes to try on."
   ],
   "answer": "Some people take too many clothes to try on."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "Miss Jones, The doctor can't see you on Thursday because he is ill. Please call and make another appointment.",
   "image": "images/a2-reading-p1/t12-q5.jpg",
   "options": [
    "Miss Jones is calling to make another appointment.",
    "The doctor doesn’t feel very well.",
    "Miss Jones missed her appointment on Thursday."
   ],
   "answer": "The doctor doesn’t feel very well."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "You cannot return what you buy after 7 days.",
   "image": "images/a2-reading-p1/t12-q6.jpg",
   "options": [
    "The shop sometimes takes back what you bought.",
    "You can only return what you buy after 7 days.",
    "You can never return what you buy."
   ],
   "answer": "The shop sometimes takes back what you bought."
  }
 ],
 "0.13": [
  {
   "prompt": "What does the notice say?",
   "passage": "Please don't give food to the birds.",
   "image": "images/a2-reading-p1/t13-q1.jpg",
   "options": [
    "People giving birds what they eat is a problem.",
    "Birds don’t want people to feed them.",
    "People should feed birds here."
   ],
   "answer": "People giving birds what they eat is a problem."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "Sara, Do you want to come to my party on Friday? Dad can pick you up, if you want. Call me. Rachel",
   "image": "images/a2-reading-p1/t13-q2.jpg",
   "options": [
    "Rachel’s dad is having a party on Friday.",
    "Sara wants Rachel to come to her party.",
    "Rachel wants Sara to do something."
   ],
   "answer": "Rachel wants Sara to do something."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "Please wait here for taxis.",
   "image": "images/a2-reading-p1/t13-q3.jpg",
   "options": [
    "There are always taxis here.",
    "Wait in this place if you want a taxi.",
    "Taxis can’t wait here for you."
   ],
   "answer": "Wait in this place if you want a taxi."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "Mum, I got chocolate on my jeans. Can you clean them for me? Thanks. You're the best. Anne.",
   "image": "images/a2-reading-p1/t13-q4.jpg",
   "options": [
    "Anne made something dirty.",
    "Mum got chocolate on Anne’s jeans.",
    "Mum wants Anne to clean her jeans."
   ],
   "answer": "Anne made something dirty."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "WINDOW CLEANERS AT WORK",
   "image": "images/a2-reading-p1/t13-q5.jpg",
   "options": [
    "The company needs more window cleaners to work.",
    "The window cleaners need more work.",
    "The windows were dirty."
   ],
   "answer": "The windows were dirty."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "Rob, I want you to get your hair cut. There's money on the kitchen table. Dad.",
   "image": "images/a2-reading-p1/t13-q6.jpg",
   "options": [
    "Rob wants to cut Dad’s hair.",
    "Dad wants Rob to do something.",
    "Dad is going to cut Rob’s hair in the kitchen."
   ],
   "answer": "Dad wants Rob to do something."
  }
 ],
 "0.14": [
  {
   "prompt": "What does the notice say?",
   "passage": "PEOPLE WALKING DOGS. NO MORE THAN 3 DOGS PER PERSON.",
   "image": "images/a2-reading-p1/t14-q1.jpg",
   "options": [
    "Dogs are not allowed because there are people walking.",
    "You cannot walk with 4 dogs.",
    "Every person must have 3 dogs."
   ],
   "answer": "You cannot walk with 4 dogs."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "Dave, I have tickets for the game tomorrow. Do you want to come with me? Sam.",
   "image": "images/a2-reading-p1/t14-q2.jpg",
   "options": [
    "Sam wants to do something with a friend.",
    "Sam wants Dave to give him some tickets.",
    "Dave wants to play a game with Sam."
   ],
   "answer": "Sam wants to do something with a friend."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "All swimmers must wear a hat in the pool.",
   "image": "images/a2-reading-p1/t14-q3.jpg",
   "options": [
    "You can wear a hat in the pool if you want.",
    "Swimmers are given hats for the pool.",
    "You cannot swim without covering your head."
   ],
   "answer": "You cannot swim without covering your head."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "Don, I found the sunglasses you were looking for. I left them on your bed. Mum.",
   "image": "images/a2-reading-p1/t14-q4.jpg",
   "options": [
    "Don had lost something.",
    "Mum has found her sunglasses.",
    "Don left his sunglasses on the bed."
   ],
   "answer": "Don had lost something."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "FRESH FISH ON TUESDAYS AND FRIDAYS.",
   "image": "images/a2-reading-p1/t14-q5.jpg",
   "options": [
    "You can get fresh fish here once a week.",
    "Fresh fish is always available here.",
    "They have good food here on two days."
   ],
   "answer": "They have good food here on two days."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "Phil, Could you help me with my homework? I have to finish it tonight. Charlie",
   "image": "images/a2-reading-p1/t14-q6.jpg",
   "options": [
    "Phil wants help with his homework.",
    "Charlie is finding his work difficult.",
    "Charlie has finished his homework."
   ],
   "answer": "Charlie is finding his work difficult."
  }
 ],
 "0.15": [
  {
   "prompt": "What does the notice say?",
   "passage": "Please show your passport when asked.",
   "image": "images/a2-reading-p1/t15-q1.jpg",
   "options": [
    "Show your passport here.",
    "Ask here if you lose your passport.",
    "You need to carry your passport with you."
   ],
   "answer": "You need to carry your passport with you."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "Sally, I can't find my new shoes. Have you seen them? Monica.",
   "image": "images/a2-reading-p1/t15-q2.jpg",
   "options": [
    "Monica has Sally’s new shoes.",
    "Monica wants Sally to tell her something.",
    "Sally hasn’t seen Monica’s new shoes."
   ],
   "answer": "Monica wants Sally to tell her something."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "Park closed for cleaning until Thursday.",
   "image": "images/a2-reading-p1/t15-q3.jpg",
   "options": [
    "People are working in the park.",
    "The park will be closed after Thursday.",
    "They will be cleaning the park on Thursday."
   ],
   "answer": "People are working in the park."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "John, Go into town and get your sister a nice present for her birthday. Don't forget. Mum.",
   "image": "images/a2-reading-p1/t15-q4.jpg",
   "options": [
    "Mum is in town to buy John a nice present.",
    "John has to remember to do something.",
    "John’s sister is getting him a nice present."
   ],
   "answer": "John has to remember to do something."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "Please leave dirty towels on the floor for changing.",
   "image": "images/a2-reading-p1/t15-q5.jpg",
   "options": [
    "Guests will get something clean.",
    "All towels should be left on the floor for changing.",
    "The towels on the floor are clean."
   ],
   "answer": "Guests will get something clean."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "Ray, I'll be home late. Order pizza for your dinner. There's money on the table. Mum.",
   "image": "images/a2-reading-p1/t15-q6.jpg",
   "options": [
    "Ray will be home late.",
    "Ray’s mum wants money for the pizza.",
    "Ray’s mum will not cook his food"
   ],
   "answer": "Ray’s mum will not cook his food"
  }
 ],
 "0.16": [
  {
   "prompt": "What does the notice say?",
   "passage": "Notice. No ball games or dogs allowed on the grass.",
   "image": "images/a2-reading-p1/t16-q1.jpg",
   "options": [
    "This is a good place to play ball with your dog.",
    "This is a good place to walk the dog, but without the ball.",
    "You can’t go here with your dog."
   ],
   "answer": "You can’t go here with your dog."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "Monday swimming session. Training will start at 7 p.m. Latecomers will not be allowed to train.",
   "image": "images/a2-reading-p1/t16-q2.jpg",
   "options": [
    "You should try to be on time, but a little late is not a problem.",
    "Training has been delayed.",
    "You must be on time if you want to train."
   ],
   "answer": "You must be on time if you want to train."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "Fire risk. All campers are respectfully reminded that fires are prohibited in all areas of the campsite.",
   "image": "images/a2-reading-p1/t16-q3.jpg",
   "options": [
    "A little fire is acceptable if you take precautions.",
    "You cannot have any kind of fire here.",
    "Be careful, there is a risk of fires."
   ],
   "answer": "You cannot have any kind of fire here."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "Johnny, I've gone to see your sister's teacher, so you'll have to make your own dinner. Sorry! Mum.",
   "image": "images/a2-reading-p1/t16-q4.jpg",
   "options": [
    "Mum has gone to see a teacher.",
    "Mum wants to see Johnny’s teacher.",
    "Mum spoke to Johnny’s teacher today."
   ],
   "answer": "Mum has gone to see a teacher."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "For sale. Skateboard as new. 6 months old. Price negotiable. If interested call Maggy on 842351 after 6 p.m.",
   "image": "images/a2-reading-p1/t16-q5.jpg",
   "options": [
    "Maggy wants to sell a new skateboard.",
    "Maggy wants to borrow a skateboard.",
    "Maggy wants to sell a skateboard which isn’t new."
   ],
   "answer": "Maggy wants to sell a skateboard which isn’t new."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "Caution. Drivers must slow down. Road works 100m ahead.",
   "image": "images/a2-reading-p1/t16-q6.jpg",
   "options": [
    "Drivers must drive slowly for 100m.",
    "Drivers will have to stop in 100m.",
    "Drivers will need to reduce their speed in 100m."
   ],
   "answer": "Drivers will need to reduce their speed in 100m."
  }
 ],
 "0.17": [
  {
   "prompt": "What does the notice say?",
   "passage": "Notice CHILDREN UNDER THE AGE OF 10 MUST NOT USE THIS LIFT UNLESS ACCOMPANIED BY AN ADULT.",
   "image": "images/a2-reading-p1/t17-q1.jpg",
   "options": [
    "Adults can only use the lift if they have children with them.",
    "Children can only use the lift if they have an adult with them.",
    "Children are not allowed to use this lift."
   ],
   "answer": "Children can only use the lift if they have an adult with them."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "No smoking. Clients are reminded that smoking is prohibited inside the restaurant.",
   "image": "images/a2-reading-p1/t17-q2.jpg",
   "options": [
    "Smokers can smoke inside if it’s raining.",
    "Smokers have to smoke outside even if it’s raining.",
    "Smokers are not allowed to smoke anywhere."
   ],
   "answer": "Smokers have to smoke outside even if it’s raining."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "Notice. This is private property. Trespassers will be prosecuted.",
   "image": "images/a2-reading-p1/t17-q3.jpg",
   "options": [
    "Anyone can come onto this land.",
    "You have to pay to come in.",
    "People who come here without permission will be punished."
   ],
   "answer": "People who come here without permission will be punished."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "Lilly, I've gone to the shops to get some eggs. I won't be long. Make yourself a cup of tea and put your feet up. Mum.",
   "image": "images/a2-reading-p1/t17-q4.jpg",
   "options": [
    "Mum has gone to buy some eggs.",
    "Mum wants Lilly to go and buy some eggs.",
    "Mum bought some eggs earlier and now needs a cup of tea."
   ],
   "answer": "Mum has gone to buy some eggs."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "Charity request. Please donate all unwanted clothes by putting them in the plastic bag provided.",
   "image": "images/a2-reading-p1/t17-q5.jpg",
   "options": [
    "You are supposed to put old clothes in a bag and leave it for collection.",
    "You are supposed to give new clothes not old clothes.",
    "You are supposed to give money not clothes."
   ],
   "answer": "You are supposed to put old clothes in a bag and leave it for collection."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "From Jane. To Bill. Have you forgotten mum's birthday again? I got a present from you for her and you owe me money. Looking forward to collecting soon. Love.",
   "image": "images/a2-reading-p1/t17-q6.jpg",
   "options": [
    "Jane needs some money to buy a present.",
    "Jane needs some money for a present she has already bought.",
    "Jane doesn’t want any money."
   ],
   "answer": "Jane needs some money for a present she has already bought."
  }
 ],
 "0.18": [
  {
   "prompt": "What does the notice say?",
   "passage": "Information This week's film is The Bourne Ultimatum Show starts at 7.30 p.m. Admission free.",
   "image": "images/a2-reading-p1/t18-q1.jpg",
   "options": [
    "You have to be a student to see the film.",
    "You can’t see the film if you are late.",
    "You don’t have to pay to see the film."
   ],
   "answer": "You don’t have to pay to see the film."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "NOTICE THE USE OF MOBILE PHONES IS PROHIBITED DURING LECTURES. ANY USE WILL RESULT IN THE CONFISCATION OF THE PHONE.",
   "image": "images/a2-reading-p1/t18-q2.jpg",
   "options": [
    "You can only use your phone if it is an emergency.",
    "You can only receive calls.",
    "You cannot use your phone for any reason."
   ],
   "answer": "You cannot use your phone for any reason."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "Please remember running in the corridors is not allowed.",
   "image": "images/a2-reading-p1/t18-q3.jpg",
   "options": [
    "You can only walk in the corridors.",
    "You can only run if you are late for class.",
    "You can run if there is no teacher there."
   ],
   "answer": "You can only walk in the corridors."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "NOTICE This path is for pedestrians only. Cyclists must use the designated cycle lane.",
   "image": "images/a2-reading-p1/t18-q4.jpg",
   "options": [
    "You can only cycle here if there are no pedestrians.",
    "Only children can cycle here.",
    "You can walk but not cycle here."
   ],
   "answer": "You can walk but not cycle here."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "Sam, I can't come to the match with you on Saturday. How about next week? Sorry mate. Chris.",
   "image": "images/a2-reading-p1/t18-q5.jpg",
   "options": [
    "Chris is busy next week but free this week.",
    "Chris is busy this week but free the next week.",
    "Chris is busy this week and next week."
   ],
   "answer": "Chris is busy this week but free the next week."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "British Rail We apologise for delays caused by maintenance work, and would like to thank all passengers for their patience.",
   "image": "images/a2-reading-p1/t18-q6.jpg",
   "options": [
    "The company is sorry for recent delays.",
    "The company denies there were any delays.",
    "The company denies responsibility for any delays."
   ],
   "answer": "The company is sorry for recent delays."
  }
 ],
 "0.19": [
  {
   "prompt": "What does the notice say?",
   "passage": "Warning The food in this container must be eaten within 6 hours of opening. Do not re-freeze.",
   "image": "images/a2-reading-p1/t19-q1.jpg",
   "options": [
    "You cannot eat this food after 6 hours of opening this container.",
    "You must freeze the food in this container quickly if you don’t finish it.",
    "You cannot keep this container for more than 6 hours unless you open it."
   ],
   "answer": "You cannot eat this food after 6 hours of opening this container."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "Tickets wanted Top prices paid for tickets for Saturday's home match. Contact Joe on 872917.",
   "image": "images/a2-reading-p1/t19-q2.jpg",
   "options": [
    "Joe wants to sell his tickets.",
    "Joe wants to buy some tickets.",
    "Joe wants to exchange his tickets."
   ],
   "answer": "Joe wants to buy some tickets."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "Reward. Silver bracelet lost in the school canteen on Monday. A lot of sentimental value. There is a reward of 50 pounds for its return. Please call 614217 with any information.",
   "image": "images/a2-reading-p1/t19-q3.jpg",
   "options": [
    "Someone will give you a bracelet if you give them 50 pounds.",
    "Someone will give you 50 pounds if you give them a bracelet.",
    "Someone bought a bracelet for 50 pounds."
   ],
   "answer": "Someone will give you 50 pounds if you give them a bracelet."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "Notice Please return your dirty dishes and your tray to the trolley after completing your meal. Thank you.",
   "image": "images/a2-reading-p1/t19-q4.jpg",
   "options": [
    "You must put your dirty dishes on the trolley.",
    "You must not put your dirty dishes on the trolley.",
    "You must not put your tray on the trolley."
   ],
   "answer": "You must put your dirty dishes on the trolley."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "Sue, Amy called. Wanted to know if you Wanted to go to Sam's party on Saturday. Call her on 651978.",
   "image": "images/a2-reading-p1/t19-q5.jpg",
   "options": [
    "Amy doesn’t want to go to the party.",
    "Amy wants to know if Sue wants to go to the party.",
    "Amy wants Sam to come to her party."
   ],
   "answer": "Amy wants to know if Sue wants to go to the party."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "Mum, I'm having a great time in Italy. We went sightseeing yesterday and saw some really beautiful buildings. Going shopping tomorrow. Can't wait! I'll get you something nice. Lots of love Dianne.",
   "image": "images/a2-reading-p1/t19-q6.jpg",
   "options": [
    "Dianne is not very keen on shopping.",
    "Dianne is taking her mum shopping.",
    "Dianne will buy something for her mother."
   ],
   "answer": "Dianne will buy something for her mother."
  }
 ],
 "0.20": [
  {
   "prompt": "What does the notice say?",
   "passage": "Dogs are not allowed on this beach. Owners allowing their dogs to soil this beach will be liable to a fine of 100 pounds",
   "image": "images/a2-reading-p1/t20-q1.jpg",
   "options": [
    "Dogs can only use this beach sometimes.",
    "Dogs may not use this beach at any time.",
    "Dogs can use the beach if their owners pay 100 pounds."
   ],
   "answer": "Dogs may not use this beach at any time."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "No pizza home delivery. We regret to inform our customers that for the next few months we are unable to offer a home delivery service for our pizzas.",
   "image": "images/a2-reading-p1/t20-q2.jpg",
   "options": [
    "There will be no charge for pizza home delivery.",
    "You get one free pizza with every order.",
    "Pizzas cannot be delivered."
   ],
   "answer": "Pizzas cannot be delivered."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "All students must show their student discount cards when paying for their bus tickets. No discount will be possible if a card cannot be shown.",
   "image": "images/a2-reading-p1/t20-q3.jpg",
   "options": [
    "Students get a discount if they show their cards.",
    "Students always get a discount.",
    "Students only get a discount if they buy a return ticket."
   ],
   "answer": "Students get a discount if they show their cards."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "To English teacher. I'm sorry I missed my class yesterday. My bus didn't arrive. I hope you are not angry with me. I will definitely come on time next week. Juan.",
   "image": "images/a2-reading-p1/t20-q4.jpg",
   "options": [
    "Juan will come next week.",
    "Juan doesn’t want to come anymore.",
    "Juan came, but the teacher wasn’t available."
   ],
   "answer": "Juan will come next week."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "These doors must only be used in an emergency.",
   "image": "images/a2-reading-p1/t20-q5.jpg",
   "options": [
    "You can use these doors anytime.",
    "You can never use these doors.",
    "You can use these doors sometimes."
   ],
   "answer": "You can use these doors sometimes."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "City Kitchens. We work hard to make our food perfect. If there is a problem, please contact us.",
   "image": "images/a2-reading-p1/t20-q6.jpg",
   "options": [
    "The company is apologising for a problem.",
    "The company denies responsibility for the problem.",
    "The company wants to know if there is a problem."
   ],
   "answer": "The company wants to know if there is a problem."
  }
 ],
 "0.21": [
  {
   "prompt": "What does the notice say?",
   "passage": "Hi Dave, I hope you can still play football today. The time of the game has changed to 5.00 p.m. See you there. Mike",
   "image": "images/a2-reading-p1/t21-q1.jpg",
   "options": [
    "Dave and Mike will go to the game together.",
    "Mike thinks Dave wants to change the time of the game.",
    "Mike wants Dave to know the time of the game."
   ],
   "answer": "Mike wants Dave to know the time of the game."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "WANTED: Cleaner No experience needed Must be hard worker Phone: 07654 321111",
   "image": "images/a2-reading-p1/t21-q2.jpg",
   "options": [
    "Somebody wants a cleaner with no experience.",
    "Somebody wants a cleaner and experience is not important.",
    "Somebody wants a hard-working cleaner with no experience."
   ],
   "answer": "Somebody wants a cleaner and experience is not important."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "To: Diana From: Ruth Diana, Sorry, I will be late for our meeting today. Please start the meeting without me and I will join you when I can. Ruth",
   "image": "images/a2-reading-p1/t21-q3.jpg",
   "options": [
    "Ruth will come to the meeting after it starts.",
    "Ruth wants Diana to wait for her before the meeting.",
    "Ruth will start the meeting later than she planned to start it."
   ],
   "answer": "Ruth will come to the meeting after it starts."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "Special Supermarket Offer! Today only! 5 bananas for £2 Offer ends at 5 p.m.",
   "image": "images/a2-reading-p1/t21-q4.jpg",
   "options": [
    "After 5 p.m. bananas will be more expensive.",
    "You can only buy bananas today.",
    "Before 5 p.m. there is no special offer."
   ],
   "answer": "After 5 p.m. bananas will be more expensive."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "Henry, I forgot eggs. We don't need many, but I want you to bake a cake. Can you get some on your way home? Monika",
   "image": "images/a2-reading-p1/t21-q5.jpg",
   "options": [
    "Monika wants to bake a cake.",
    "Monika wants Henry to buy eggs.",
    "Monika doesn’t need eggs."
   ],
   "answer": "Monika wants Henry to buy eggs."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "LATE NIGHT SHOPPING! Until 8 p.m. in the week and until 10 p.m. at the weekend",
   "image": "images/a2-reading-p1/t21-q6.jpg",
   "options": [
    "On Mondays you can shop at 9 p.m.",
    "On Fridays you can only shop after 8 p.m.",
    "On Saturdays and Sundays you can shop at 9 p.m."
   ],
   "answer": "On Saturdays and Sundays you can shop at 9 p.m."
  }
 ],
 "0.22": [
  {
   "prompt": "work tonight?",
   "passage": "Joe, I phoned the ticket office and booked tickets for the play on Saturday. Could you get them on your way home from",
   "image": "images/a2-reading-p1/t22-q1.jpg",
   "options": [
    "Joe will get the tickets at the ticket office on Saturday.",
    "Joe can book tickets for the play on Saturday.",
    "Joe can get the tickets before the play on Saturday."
   ],
   "answer": "Joe can get the tickets before the play on Saturday."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "Staff must have their identity cards with them at all times in the building.",
   "image": "images/a2-reading-p1/t22-q2.jpg",
   "options": [
    "Staff mustn’t go into the building without their cards.",
    "Staff don’t need their cards when they are in the building.",
    "Staff need to have their cards in some places in the building."
   ],
   "answer": "Staff mustn’t go into the building without their cards."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "Wednesday's dance class will take place in Studio 5 this week, not 2.",
   "image": "images/a2-reading-p1/t22-q3.jpg",
   "options": [
    "The time of the dance class has changed.",
    "The place of the dance class has changed.",
    "The day of the dance class has changed."
   ],
   "answer": "The place of the dance class has changed."
  },
  {
   "prompt": "What does the person need to do?",
   "passage": "I'll be late home today. Please prepare dinner. The chicken and potatoes are in the fridge. They must go in the oven for 40 minutes.",
   "image": "images/a2-reading-p1/t22-q4.jpg",
   "options": [
    "put the food in the oven after 40 minutes",
    "choose what food from the fridge to eat for dinner",
    "cook the evening meal in the oven"
   ],
   "answer": "cook the evening meal in the oven"
  },
  {
   "prompt": "What does the notice say?",
   "passage": "Subject: Office kitchen Please label all food boxes in the fridge with your name. Don't leave anything in the fridge for more than a week.",
   "image": "images/a2-reading-p1/t22-q5.jpg",
   "options": [
    "People can’t leave their food in the fridge for a long time.",
    "People can keep food in the fridge for more than a week.",
    "People must write what is in their food boxes."
   ],
   "answer": "People can’t leave their food in the fridge for a long time."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "Is your appointment more than 15 minutes late? Please inform staff at the desk",
   "image": "images/a2-reading-p1/t22-q6.jpg",
   "options": [
    "You must wait for 15 minutes to get an appointment.",
    "You shouldn’t wait for more than 15 minutes.",
    "You should ask the staff for a 15-minute appointment."
   ],
   "answer": "You shouldn’t wait for more than 15 minutes."
  }
 ],
 "0.23": [
  {
   "prompt": "What does the notice say?",
   "passage": "Hi Jane, I'll be home late tonight. Can you cook? Or I can get something on the way home. Fish and chips? Michael",
   "image": "images/a2-reading-p1/t23-q1.jpg",
   "options": [
    "Michael wants Jane to cook fish and chips.",
    "Michael wants to eat fish and chips on the way home.",
    "Michael offers to buy fish and chips for dinner."
   ],
   "answer": "Michael offers to buy fish and chips for dinner."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "High-speed internet offer: Buy for 12 months and pay half-price! Offer ends soon.",
   "image": "images/a2-reading-p1/t23-q2.jpg",
   "options": [
    "You get a special price on six months of internet.",
    "You get a better price if you buy internet for a year.",
    "You don’t have to decide quickly."
   ],
   "answer": "You get a better price if you buy internet for a year."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "Mark, Sorry I missed you. I had to go out to my mother's house. Can we do it tomorrow? Same time and place? Hannah",
   "image": "images/a2-reading-p1/t23-q3.jpg",
   "options": [
    "Hannah wants to meet Mark at her mother’s house tomorrow.",
    "Hannah misses Mark and wants to go to his house.",
    "Mark went to Hannah’s house but she was not at home."
   ],
   "answer": "Mark went to Hannah’s house but she was not at home."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "STAFF PARKING ONLY For extra spaces and student parking, turn left ←",
   "image": "images/a2-reading-p1/t23-q4.jpg",
   "options": [
    "This is the only place where staff can park.",
    "Extra space is only for students.",
    "Turn left if you are staff and the car park is full."
   ],
   "answer": "Turn left if you are staff and the car park is full."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "Hello, Is your bike still for sale? I'm interested in it if it doesn't need any work and I can test ride it. Regards, Ben",
   "image": "images/a2-reading-p1/t23-q5.jpg",
   "options": [
    "Ben wants to see if he likes the bike.",
    "Ben doesn’t need the bike for work.",
    "Ben can test the bike."
   ],
   "answer": "Ben wants to see if he likes the bike."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "To: Joseph From: Briony Dear Joseph, I'm unhappy that you were late a second time this week. Please make an appointment with Jenny to speak to me. Regards, Briony",
   "image": "images/a2-reading-p1/t23-q6.jpg",
   "options": [
    "Briony will be unhappy if Joseph is late for a second time this week.",
    "Briony wants Joseph to explain to her why he was late.",
    "Joseph must explain why he was late to Jenny."
   ],
   "answer": "Briony wants Joseph to explain to her why he was late."
  }
 ],
 "0.24": [
  {
   "prompt": "What does the notice say?",
   "passage": "From: Sofia To: David Hi from Oslo! I'm having such fun skiing in the mountains. Here are some photos I took. See you on Saturday!",
   "image": "images/a2-reading-p1/t24-q1.jpg",
   "options": [
    "Sofia is writing to tell David when she will see him.",
    "Sofia is writing to send David some pictures.",
    "Sofia is writing to tell David where she is going on holiday."
   ],
   "answer": "Sofia is writing to send David some pictures."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "To: Paula From: Ian Call me this evening after your biology class. My mobile phone isn't working, so here's my landline: 067123456",
   "image": "images/a2-reading-p1/t24-q2.jpg",
   "options": [
    "Ian wants Paula to call him at home.",
    "Ian wants Paula to call him on his mobile.",
    "Ian wants Paula to call him after his biology class."
   ],
   "answer": "Ian wants Paula to call him at home."
  },
  {
   "prompt": "What does the notice say?",
   "passage": "Customers can apply to become gym members online. Please collect ID cards from the gym.",
   "image": "images/a2-reading-p1/t24-q3.jpg",
   "options": [
    "People can get their gym ID cards online.",
    "People can apply to become members only on the internet.",
    "People can only apply for membership at the gym."
   ],
   "answer": "People can apply to become members only on the internet."
  },
  {
   "prompt": "What does George need to do?",
   "passage": "Hi George, The new technology centre is opening this weekend. I wonder if it will have cool things. Let me know before Friday. Kelly",
   "image": "images/a2-reading-p1/t24-q4.jpg",
   "options": [
    "visit the technology centre at the weekend",
    "tell Kelly if the technology centre is open this weekend",
    "tell Kelly if he can go to the technology centre this weekend"
   ],
   "answer": "tell Kelly if he can go to the technology centre this weekend"
  },
  {
   "prompt": "What does the notice say?",
   "passage": "Sports store All trainers half price! New season football kit in! New sports equipment!",
   "image": "images/a2-reading-p1/t24-q5.jpg",
   "options": [
    "You pay less for all clothes at the store.",
    "You can only buy trainers at the store.",
    "You can find clothes for different seasons at the store"
   ],
   "answer": "You can find clothes for different seasons at the store"
  },
  {
   "prompt": "What does the notice say?",
   "passage": "Weekly meeting Change of day and time: Tuesday, not Monday. Be there at 9.30 a.m.!",
   "image": "images/a2-reading-p1/t24-q6.jpg",
   "options": [
    "The meeting is on Monday at 9.30 a.m.",
    "The meeting doesn’t usually start at 9.30 a.m.",
    "There is a meeting every Tuesday morning. o 2Questão 3Questão 4Questão 5Questão 6 CBAC BACB ACBA CBCC BABA ACAC CBCB BCAA AACB BCAA ABAC ACBA BACB CACB ABAC BACC CAAB ACBA BABC AACC AABC BCAB CCAB BCCB to es) 4.4 5.3 5.4 5.6 6.4 7.2 7.3 7.4 7.6 8.4 8.6 9.2 9.3 9.4 12.4 12.6 13.1 13.3 13.5 14.1 14.3 15.1 15.3 15.5 16.1 18.1 18.2 18.3 18.4 18.6 19.4 20.1 20.2 20.3 20.5 20.6 24.6 es) 10.5 11.2 11.4 11.6 12.1 12.3 12.5 13.2 13.4 13.6 14.2 17.6 18.5 19.5 19.6 20.4 21.1 21.3 21.5 22.1 22.4 23.1 estões) 10.1 11.3 14.5 16.5 19.2 19.3 21.2 21.4 23.2 24.5 de uso (14 questões) 6.6 7.1 8.3 10.6 19.1"
   ],
   "answer": "The meeting doesn’t usually start at 9.30 a.m."
  }
 ],
 "1.1": [
  {
    "prompt": "Who has some work to do?",
    "passage": "A – Ralph\nChristmas is a month away and I have a major problem. I have not bought any presents for anybody and I have no idea what to get for my family. I’ve been thinking for a while, but they all have all the things I thought of. I could ask them, but then it wouldn’t be a surprise. I’m not sure what to do. I might ask my big sister to help, because she never seems to have this problem. She also doesn’t leave things for the last moment as I do.\n\nB – Bill\nI love Christmas because everything I enjoy happens at the same time. I have loads of cousins, and we never see each other, except at Christmas, when they all come to visit us. I don’t have to worry about school for a few weeks, which is great, and everybody gives me gifts which is also something I really enjoy. It’s my favourite time of the year.\n\nC – Benny\nChristmas for me is special because I like to sing Christmas carols. I have a good voice and I sing in the choir, but the atmosphere at Christmas is very special. All my friends meet up and we all have our warm clothes on and we go from house to house singing these beautiful songs. It’s great. Very often the people in the houses come out and join in the singing with us. We also get money as tips which we give to charity. I love this time of the year.",
    "options": [
      "Ralph",
      "Bill",
      "Benny"
    ],
    "answer": "Ralph"
  },
  {
    "prompt": "Who helps collect money for good causes?",
    "options": [
      "Ralph",
      "Bill",
      "Benny"
    ],
    "answer": "Benny"
  },
  {
    "prompt": "Who enjoys big family gatherings?",
    "options": [
      "Ralph",
      "Bill",
      "Benny"
    ],
    "answer": "Bill"
  },
  {
    "prompt": "Who is thinking of asking a family member for assistance?",
    "options": [
      "Ralph",
      "Bill",
      "Benny"
    ],
    "answer": "Ralph"
  },
  {
    "prompt": "Who enjoys a break from the normal routine?",
    "options": [
      "Ralph",
      "Bill",
      "Benny"
    ],
    "answer": "Bill"
  },
  {
    "prompt": "Who likes singing in a group?",
    "options": [
      "Ralph",
      "Bill",
      "Benny"
    ],
    "answer": "Benny"
  },
  {
    "prompt": "Who is not as organized as a family member?",
    "options": [
      "Ralph",
      "Bill",
      "Benny"
    ],
    "answer": "Ralph"
  }
 ],
 "1.2": [
  {
    "prompt": "Who is very keen to do something?",
    "passage": "A – Bob\nWe have an end-of-term trip every year and our teacher likes to take us to a museum. The first time was quite interesting because everything was new and strange. We have now been to the same museum four times and it is so boring. I wish he would think of somewhere else to take us. I wouldn’t mind another museum, but not the same one. Some of us are thinking of telling him how we feel.\n\nB – Angela\nNot long ago, a new museum opened in our town and it’s quite special because it has things from ancient Egypt. I have visited it three times and some of the things there are really interesting. My friends don’t think so. They can’t understand why I’m interested in some old books or some stone statues, but I don’t see them like that. I think of the people who wrote those books, and the kinds of things they did with their lives. It’s all very real for me.\n\nC – Annie\nIt’s my birthday next week, and Dad said he would take us all to the science museum in our city. There are working models of some of the most important scientific inventions, and I can’t wait to have a go. They also have meetings where you can do interesting scientific experiments and I’ve put my name down for those. Science is my favourite subject at school, and I love visiting this museum",
    "options": [
      "Bob",
      "Angela",
      "Annie"
    ],
    "answer": "Annie"
  },
  {
    "prompt": "Who wants their teacher to have another idea?",
    "options": [
      "Bob",
      "Angela",
      "Annie"
    ],
    "answer": "Bob"
  },
  {
    "prompt": "Who likes doing experiments?",
    "options": [
      "Bob",
      "Angela",
      "Annie"
    ],
    "answer": "Annie"
  },
  {
    "prompt": "Who has different opinions from their friends?",
    "options": [
      "Bob",
      "Angela",
      "Annie"
    ],
    "answer": "Angela"
  },
  {
    "prompt": "Who has been promised an interesting trip?",
    "options": [
      "Bob",
      "Angela",
      "Annie"
    ],
    "answer": "Annie"
  },
  {
    "prompt": "Who liked an activity the first time they did it?",
    "options": [
      "Bob",
      "Angela",
      "Annie"
    ],
    "answer": "Bob"
  },
  {
    "prompt": "Who has a very good imagination?",
    "options": [
      "Bob",
      "Angela",
      "Annie"
    ],
    "answer": "Angela"
  }
 ],
 "1.3": [
  {
    "prompt": "Whose parents were worried about them when they were young?",
    "passage": "A – Marga\nMy mother and father were afraid I might be bullied at school, so when I was young, they put me in the local karate club. It was quite hard at first, as I had to learn lots of difficult moves, but I slowly got better and I started to enjoy the classes. I also made some new friends, and was always excited to go to class. Now, I enter competitions and I often win, which feels great.\n\nB – Charlie\nI used to do taekwondo, but I didn’t really enjoy it, and I thought that karate might be better. So, I decided to try karate, but I wanted to continue with taekwondo as well. My taekwondo instructor discovered this and was very unhappy because he didn’t want me to do both activities. Finally he was so angry with me that I had to leave his group. I think his attitude was silly, because people should be able to do any activities they want to.\n\nC – Tim\nI’ve been doing karate for a long time, but when people find out what I do, they think that I really enjoy fighting. But the opposite is true, and I’ve never been in a fight. I love the movements and I really enjoy doing this sport! The good thing about karate is that you learn how to defend yourself in a fight, but really, nobody wants to fight with you because they know they will lose.",
    "options": [
      "Marga",
      "Charlie",
      "Tim"
    ],
    "answer": "Marga"
  },
  {
    "prompt": "Whose teacher wasn't pleased with their decision to try something new?",
    "options": [
      "Marga",
      "Charlie",
      "Tim"
    ],
    "answer": "Charlie"
  },
  {
    "prompt": "Who wanted to do more than one activity?",
    "options": [
      "Marga",
      "Charlie",
      "Tim"
    ],
    "answer": "Charlie"
  },
  {
    "prompt": "Who doesn't have trouble with people because of the activity they do?",
    "options": [
      "Marga",
      "Charlie",
      "Tim"
    ],
    "answer": "Marga"
  },
  {
    "prompt": "Who enjoys the feeling they get when they win?",
    "options": [
      "Marga",
      "Charlie",
      "Tim"
    ],
    "answer": "Marga"
  },
  {
    "prompt": "Who stopped doing an activity?",
    "options": [
      "Marga",
      "Charlie",
      "Tim"
    ],
    "answer": "Charlie"
  },
  {
    "prompt": "Who thinks people don't understand their reasons for doing the activity?",
    "options": [
      "Marga",
      "Charlie",
      "Tim"
    ],
    "answer": "Tim"
  }
 ],
 "1.4": [
  {
    "prompt": "Who started skiing recently?",
    "passage": "A – Helen\nI live in a cold country which has lots of big mountains, so all the kids belong to ski clubs and spend every weekend in winter skiing. I have been skiing since I was little, and now I’m very good. We have started competing and I usually win, which feels fantastic. My friends try to beat me, and we are all very competitive, but I’m just too good.\n\nB – Jim\nLast winter my family decided to go on holiday to a place in the mountains, and I was given the chance of learning how to ski. I had never done it before, but it looked quite easy. I was put into a group of kids like me, and we had a friendly teacher. I spent the first day falling over all the time, but I didn’t mind. Finally, after about three days, I was skiing quite well, and I could go from the top of the mountain to the bottom. My family was really proud of me.\n\nC – Ronny\nEverybody in my family knows how to ski, because we go to the same ski station every winter. I decided I wanted to be different, so I bought a surf board and decided to teach myself. It was more difficult than I thought it would be, but I soon got the hang of it. Now I can surf like a professional, and I can go faster than my family, which they are not very happy about.",
    "options": [
      "Helen",
      "Jim",
      "Ronny"
    ],
    "answer": "Jim"
  },
  {
    "prompt": "Who is proud of their abilities?",
    "options": [
      "Helen",
      "Jim",
      "Ronny"
    ],
    "answer": "Helen"
  },
  {
    "prompt": "Who didn't do what their family did?",
    "options": [
      "Helen",
      "Jim",
      "Ronny"
    ],
    "answer": "Ronny"
  },
  {
    "prompt": "Whose home is in a good place for skiing?",
    "options": [
      "Helen",
      "Jim",
      "Ronny"
    ],
    "answer": "Helen"
  },
  {
    "prompt": "Whose achievements made their family happy?",
    "options": [
      "Helen",
      "Jim",
      "Ronny"
    ],
    "answer": "Jim"
  },
  {
    "prompt": "Who has upset their family?",
    "options": [
      "Helen",
      "Jim",
      "Ronny"
    ],
    "answer": "Ronny"
  },
  {
    "prompt": "Who learnt an activity without a teacher?",
    "options": [
      "Helen",
      "Jim",
      "Ronny"
    ],
    "answer": "Ronny"
  }
 ],
 "1.5": [
  {
    "prompt": "Who is encouraged by people to do an activity?",
    "passage": "A – Paul\nI have always wanted to learn to dance, but I never told anyone about it because I thought my friends would laugh at me. They don’t think dancing is for real boys, not like rugby or football. The other day we had a visit at school from a salsa dancer who needed a volunteer and she chose me. She showed me some of the footwork, and I enjoyed it so much I decided to join her club.\n\nB – Alexia\nI go to a really strict school, and we have loads of homework every day. When I finish studying, I’m usually exhausted, and there’s only one way for me to relax, I go dancing. I belong to a special dance club and we do modern dance where we create our own movements depending on how we feel. Within a few minutes of starting, all my stress disappears and I feel great.\n\nC – Sandra\nMy older sister has been dancing for a few years and belongs to a line dancing club. This is where loads of people dance together as a group to some really exciting country music. I sometimes go along to watch, but I’ve never had the courage to join in. People ask me to get involved, but I can’t do it, even though I really want to. Then when I go home, I do all the steps in my bedroom, because I feel better when I’m alone.",
    "options": [
      "Paul",
      "Alexia",
      "Sandra"
    ],
    "answer": "Sandra"
  },
  {
    "prompt": "Who prefers to dance with nobody around?",
    "options": [
      "Paul",
      "Alexia",
      "Sandra"
    ],
    "answer": "Sandra"
  },
  {
    "prompt": "Who kept something secret from their friends?",
    "options": [
      "Paul",
      "Alexia",
      "Sandra"
    ],
    "answer": "Paul"
  },
  {
    "prompt": "Who uses dance to relieve stress?",
    "options": [
      "Paul",
      "Alexia",
      "Sandra"
    ],
    "answer": "Alexia"
  },
  {
    "prompt": "Whose family member dances in a group?",
    "options": [
      "Paul",
      "Alexia",
      "Sandra"
    ],
    "answer": "Sandra"
  },
  {
    "prompt": "Who invents their own dance moves?",
    "options": [
      "Paul",
      "Alexia",
      "Sandra"
    ],
    "answer": "Alexia"
  },
  {
    "prompt": "Who was asked to help in an activity?",
    "options": [
      "Paul",
      "Alexia",
      "Sandra"
    ],
    "answer": "Paul"
  }
 ],
 "1.6": [
  {
    "prompt": "Who is part of a group which plays music?",
    "passage": "A – Danny\nI go running every morning, but I never leave without my music. I love running with my favourite sounds because music is very important in my life. I use music for everything, and when I study, I put the music on full blast. My parents think I’m crazy, but I don’t understand people who can do things without music. Life without music must be so boring.\n\nB – Lisa\nI started playing the flute when I was eight and then I learned the piano. Now I play the guitar and playing music is a vital part of my life. I play in the school orchestra and I hope to go to university to study music. All my friends are also musical and we have a lot of fun together with our instruments. I had a band for a while and we used to give concerts. I had to give it up because I needed the time for my studies, but I miss it.\n\nC – Raul\nI was asked to sing in my music class, and as soon as I opened my mouth, the whole class started laughing. I thought I had a good voice, and I love to hear myself sing in the shower. I know all the words to the best songs, but the people in my class think my voice is terrible. I will never sing in public again. It was so upsetting.",
    "options": [
      "Danny",
      "Lisa",
      "Raul"
    ],
    "answer": "Lisa"
  },
  {
    "prompt": "Who does exercise with music?",
    "options": [
      "Danny",
      "Lisa",
      "Raul"
    ],
    "answer": "Danny"
  },
  {
    "prompt": "Who enjoys singing when cleaning themselves?",
    "options": [
      "Danny",
      "Lisa",
      "Raul"
    ],
    "answer": "Raul"
  },
  {
    "prompt": "Whose behaviour confuses their parents?",
    "options": [
      "Danny",
      "Lisa",
      "Raul"
    ],
    "answer": "Danny"
  },
  {
    "prompt": "Who plays several instruments?",
    "options": [
      "Danny",
      "Lisa",
      "Raul"
    ],
    "answer": "Lisa"
  },
  {
    "prompt": "Who had a humiliating experience?",
    "options": [
      "Danny",
      "Lisa",
      "Raul"
    ],
    "answer": "Raul"
  },
  {
    "prompt": "Who is sad they don't do a particular activity anymore?",
    "options": [
      "Danny",
      "Lisa",
      "Raul"
    ],
    "answer": "Lisa"
  }
 ],
 "1.7": [
  {
    "prompt": "Who is not impressed when out with friends?",
    "passage": "A – Phil\nMy favourite meal is pizza and I have tried all the different kinds of pizzas my local restaurant makes and my favourite is the one that has seafood on top. I have been to Italy with my family a few times, and tried their pizzas, but I actually prefer the pizzas my local restaurant makes. I usually have pizza at least once a week.\n\nB – Ellie\nEvery Sunday my family has take-away pizza and they all get excited while they wait for the man to arrive with their pizzas. I just don’t get it. I have a salad and I’m satisfied. I can’t understand how they can eat all that cheese and bread. I mean it’s so fattening and it’s bad for your health. I don’t even think pizza is that tasty. A good salad is much more enjoyable.\n\nC – Marta\nI’ve tried different pizzas over the years, but I have never tasted a pizza as good as the one my mother makes. As a treat, she makes me a pizza every Sunday, and they are so good. Sometimes I go out with my friends and they all order pizza, and I have one with them, but it’s so disappointing. I always end up comparing them to my mother’s pizzas, and there’s no comparison.",
    "options": [
      "Phil",
      "Ellie",
      "Marta"
    ],
    "answer": "Marta"
  },
  {
    "prompt": "Who doesn't think pizza is very healthy?",
    "options": [
      "Phil",
      "Ellie",
      "Marta"
    ],
    "answer": "Ellie"
  },
  {
    "prompt": "Who prefers local pizzas to Italian pizzas?",
    "options": [
      "Phil",
      "Ellie",
      "Marta"
    ],
    "answer": "Phil"
  },
  {
    "prompt": "Who doesn't understand their family's behaviour?",
    "options": [
      "Phil",
      "Ellie",
      "Marta"
    ],
    "answer": "Ellie"
  },
  {
    "prompt": "Who feels homemade pizza is the best?",
    "options": [
      "Phil",
      "Ellie",
      "Marta"
    ],
    "answer": "Marta"
  },
  {
    "prompt": "Who is keen on salads?",
    "options": [
      "Phil",
      "Ellie",
      "Marta"
    ],
    "answer": "Ellie"
  },
  {
    "prompt": "Who is very keen on pizzas with fish?",
    "options": [
      "Phil",
      "Ellie",
      "Marta"
    ],
    "answer": "Phil"
  }
 ],
 "1.8": [
  {
    "prompt": "Who has different interests from their brother?",
    "passage": "A – Chris\nI got this new video game for my birthday and it’s fantastic. I can’t wait to get home after school to play it. I usually play it for about 4 hours a day. My mum and dad are not very happy about that because they want me to spend time with my friends, but I prefer playing my video game. Sometimes I feel sleepy in class because I played my game till quite late, and didn’t get much sleep.\n\nB – Andy\nI have a few friends and we play football whenever we can. My brother never comes out to play with us because he prefers his video game. I can’t understand that. I got a video game for Christmas, and it’s in my bedroom somewhere, unopened. I can’t understand people who waste their lives playing video games.\n\nC – Ken\nI love maths at school, and Dad got me this video game which teaches you maths by playing games. It’s really exciting and you learn a lot. I’m top of my class in maths, and it’s only because of the video game. I spend hours with it, but it’s not like studying. It’s a lot of fun, and sometimes my friends come and play it with me, but I always win.",
    "options": [
      "Chris",
      "Andy",
      "Ken"
    ],
    "answer": "Andy"
  },
  {
    "prompt": "Whose parents are unhappy about something?",
    "options": [
      "Chris",
      "Andy",
      "Ken"
    ],
    "answer": "Chris"
  },
  {
    "prompt": "Who never loses when playing with friends?",
    "options": [
      "Chris",
      "Andy",
      "Ken"
    ],
    "answer": "Ken"
  },
  {
    "prompt": "Who doesn't socialise enough?",
    "options": [
      "Chris",
      "Andy",
      "Ken"
    ],
    "answer": "Chris"
  },
  {
    "prompt": "Who hasn't opened a present yet?",
    "options": [
      "Chris",
      "Andy",
      "Ken"
    ],
    "answer": "Andy"
  },
  {
    "prompt": "Who dozes off when they shouldn't?",
    "options": [
      "Chris",
      "Andy",
      "Ken"
    ],
    "answer": "Chris"
  },
  {
    "prompt": "Who has benefited at school because of an activity?",
    "options": [
      "Chris",
      "Andy",
      "Ken"
    ],
    "answer": "Ken"
  }
 ],
 "1.9": [
  {
    "prompt": "Who has a family member who wins competitions?",
    "passage": "A – Steve\nMy big brother is the local swimming champion, and he started teaching me how to swim when I was really small, so swimming is something I find easy. I enjoy it a lot, and now I’ve begun to do competitions, and I win, which feels very exciting. My friends aren’t keen on swimming, which is very strange. They complain the water is too cold, and they can’t get the hang of what to do with their legs.\n\nB – Tania\nI have been doing synchronised swimming for a few years now, and it’s my favourite activity. I like swimming as part of a team with my fellow swimmers, and we travel to competitions. I admit having to be in the pool every morning at 6 for our daily training sessions is horrible, but I’m used to it now. If I didn’t have this activity in my life I’m sure I’d be really bored.\n\nC – Naomi\nWe do a lot of activities in school, but the absolute worst one is swimming. Our school has its own pool, so we turn up and get into our swimming costume and it’s always freezing. Then the teacher tells us to jump in and do 10 lengths of the pool. I can hardly do two, so the shouting starts and then I get nervous, and this carries on for an hour. I often get detention because of swimming. I hate it.",
    "options": [
      "Steve",
      "Tania",
      "Naomi"
    ],
    "answer": "Steve"
  },
  {
    "prompt": "Who doesn't have to travel to swim?",
    "options": [
      "Steve",
      "Tania",
      "Naomi"
    ],
    "answer": "Naomi"
  },
  {
    "prompt": "Who enjoys doing the sport with other people?",
    "options": [
      "Steve",
      "Tania",
      "Naomi"
    ],
    "answer": "Tania"
  },
  {
    "prompt": "Who dislikes getting up early?",
    "options": [
      "Steve",
      "Tania",
      "Naomi"
    ],
    "answer": "Tania"
  },
  {
    "prompt": "Who has recently started winning races?",
    "options": [
      "Steve",
      "Tania",
      "Naomi"
    ],
    "answer": "Steve"
  },
  {
    "prompt": "Who gets punished because of this sport?",
    "options": [
      "Steve",
      "Tania",
      "Naomi"
    ],
    "answer": "Naomi"
  },
  {
    "prompt": "Who doesn't understand why other people don't like the sport?",
    "options": [
      "Steve",
      "Tania",
      "Naomi"
    ],
    "answer": "Steve"
  }
 ],
 "1.10": [
  {
    "prompt": "Who regularly gets into trouble?",
    "passage": "A – Ray\nI don’t study a lot, but it doesn’t seem to matter because I get great marks in all my tests, and I always have. My friends ask me how I do it, and I don’t really know. I pay attention in class when the teacher explains things, and if I don’t understand something, I ask. I also have a very good memory, so maybe that helps. Anyway, I don’t mind studying because I find the stuff we learn at school quite interesting.\n\nB – Tamara\nI’m always getting told off for not studying, but it’s just so boring. First we have to spend hours in school, listening to the teachers go on and on, and then they give us hours of homework to do. I hate studying. I can’t wait to leave school and get a job and start having some fun with my life. My friend is studying to be a hairdresser. That’s what I fancy doing, not algebra or the French revolution.\n\nC – Chloe\nI used to have problems at school. I studied a lot, but when the exams came, I used to get terrible marks. Then my sister spent some time with me and explained how to study correctly. Now I really enjoy revising and I get great marks. Her help made all the difference and I’m so grateful. Studying isn’t actually that difficult. You just have to be organized and concentrate.",
    "options": [
      "Ray",
      "Tamara",
      "Chloe"
    ],
    "answer": "Tamara"
  },
  {
    "prompt": "Who doesn't forget things?",
    "options": [
      "Ray",
      "Tamara",
      "Chloe"
    ],
    "answer": "Ray"
  },
  {
    "prompt": "Who was helped by a family member?",
    "options": [
      "Ray",
      "Tamara",
      "Chloe"
    ],
    "answer": "Chloe"
  },
  {
    "prompt": "Who continually does well in tests?",
    "options": [
      "Ray",
      "Tamara",
      "Chloe"
    ],
    "answer": "Ray"
  },
  {
    "prompt": "Who finds teachers boring?",
    "options": [
      "Ray",
      "Tamara",
      "Chloe"
    ],
    "answer": "Tamara"
  },
  {
    "prompt": "Who wants to work in the beauty industry?",
    "options": [
      "Ray",
      "Tamara",
      "Chloe"
    ],
    "answer": "Tamara"
  },
  {
    "prompt": "Who thinks studying is easy?",
    "options": [
      "Ray",
      "Tamara",
      "Chloe"
    ],
    "answer": "Chloe"
  }
 ],
 "1.11": [
  {
    "prompt": "Who does another activity besides painting?",
    "passage": "A – Ralph\nI’ve been painting since I was eleven. I started because my sister used to paint, and I wanted to be like her. My teacher soon realised that I was quite good, and encouraged me by showing my paintings to the rest of the class. I won a prize for the best painting in the school competition when I was twelve. That’s when I started to have more confidence, more belief in myself, which I didn’t have when I started.\n\nB – Steve\nMy friend used to have a hobby where he carved things in soap. It looked quite easy, so I decided to have a go. I still carve sometimes, but then my interests moved on to painting. What I like best is being able to make something flat look realistic. Carving is different, because what you carve has to look right from all sides. I can disconnect and relax while focusing on my work.\n\nC – Josh\nI have been going to art school for about four years now, and I seem to be at the same stage I was at a couple of years ago. Things were different in the beginning. I applied the ideas my teacher explained, and I noticed an almost immediate improvement. But then I seemed to hit a brick wall. My teacher has noticed this, and we’ve talked about it, but I can’t seem to find a solution",
    "options": [
      "Ralph",
      "Steve",
      "Josh"
    ],
    "answer": "Steve"
  },
  {
    "prompt": "Who lacked confidence in the beginning?",
    "options": [
      "Ralph",
      "Steve",
      "Josh"
    ],
    "answer": "Ralph"
  },
  {
    "prompt": "Who doesn't feel things are going well?",
    "options": [
      "Ralph",
      "Steve",
      "Josh"
    ],
    "answer": "Josh"
  },
  {
    "prompt": "Who followed the footsteps of a family member?",
    "options": [
      "Ralph",
      "Steve",
      "Josh"
    ],
    "answer": "Ralph"
  },
  {
    "prompt": "Whose skill earned an award?",
    "options": [
      "Ralph",
      "Steve",
      "Josh"
    ],
    "answer": "Ralph"
  },
  {
    "prompt": "Who uses this activity to relieve stress?",
    "options": [
      "Ralph",
      "Steve",
      "Josh"
    ],
    "answer": "Steve"
  },
  {
    "prompt": "Who has discussed a problem with another person?",
    "options": [
      "Ralph",
      "Steve",
      "Josh"
    ],
    "answer": "Josh"
  }
 ],
 "1.12": [
  {
    "prompt": "Who relied on books to get better?",
    "passage": "A – Sally\nWhen I was about 8, I spent a lot of time with my grandfather, who was quite ill. He taught me how to play chess, and we spent some lovely hours engaged in battle. When he finally died, my love for the game got stronger, and I started spending time in the park on Sundays playing speed chess. Some may think it’s the same game as normal chess, but the thinking process is not the same.\n\nB – Oscar\nOne of the most popular clubs at school was chess club, and all my friends used to disappear, and go and play. I didn’t know how to, so I went to the library and took out all the reading material I could find to teach myself the game, because I didn’t want to make a fool of myself with my friends. It didn’t take long before I became quite good, and started beating my friends in chess club. I feel quite proud of myself for my achievements.\n\nC – Janet\nI have been playing chess for many years and realize that there is so much for me to learn. I get a lot of pleasure from teaching my daughter how to plan her moves and try to see what the other player is thinking. It’s a very powerful educational tool. She is only thirteen, but has already started winning competitions, which makes me feel very proud.",
    "options": [
      "Sally",
      "Oscar",
      "Janet"
    ],
    "answer": "Oscar"
  },
  {
    "prompt": "Who helped another person improve?",
    "options": [
      "Sally",
      "Oscar",
      "Janet"
    ],
    "answer": "Janet"
  },
  {
    "prompt": "Who likes playing the game outdoors?",
    "options": [
      "Sally",
      "Oscar",
      "Janet"
    ],
    "answer": "Sally"
  },
  {
    "prompt": "Who learnt the game from a family member?",
    "options": [
      "Sally",
      "Oscar",
      "Janet"
    ],
    "answer": "Sally"
  },
  {
    "prompt": "Who had social problems because of the game?",
    "options": [
      "Sally",
      "Oscar",
      "Janet"
    ],
    "answer": "Oscar"
  },
  {
    "prompt": "Who enjoys different forms of the game?",
    "options": [
      "Sally",
      "Oscar",
      "Janet"
    ],
    "answer": "Sally"
  },
  {
    "prompt": "Whose self-confidence has improved by playing the game?",
    "options": [
      "Sally",
      "Oscar",
      "Janet"
    ],
    "answer": "Oscar"
  }
 ],
 "1.13": [
  {
    "prompt": "Who eats a lot of fast food?",
    "passage": "A – Gio\nSome people spend as little time in the kitchen as possible, mainly using the microwave. Being Italian, I find this hard to understand. My kitchen is the centre of my social life, as all my friends drop in regularly, and we cook together, then eat together, and enjoy each other’s company. I learnt how to cook from my grandmother, who looked after me when my mother died, when I was quite young.\n\nB – Ronny\nI don’t mind cooking. In fact, I quite like it, but I just don’t have the time. I’m forced to live on takeaway sandwiches and only on rare weekends do I actually get a few hours to myself, and then I cook something I enjoy. The other problem is that you need to do a lot of work cooking for a few moments of pleasure eating. It’s not justifiable, if you live alone.\n\nC – Molly\nI spend a large part of my life in the kitchen, because I have five mouths to feed. My husband and my four children rely on me to put tasty and healthy food on the table, three times a day. I don’t have the luxury of wondering whether I enjoy cooking or not. Having said that, I don’t dislike it. I learnt from my father, who was an excellent cook, and ran his own restaurant. My daughter is now showing interest in learning, and that’s fun",
    "options": [
      "Gio",
      "Ronny",
      "Molly"
    ],
    "answer": "Ronny"
  },
  {
    "prompt": "Who is passing on knowledge to future generations?",
    "options": [
      "Gio",
      "Ronny",
      "Molly"
    ],
    "answer": "Molly"
  },
  {
    "prompt": "Who sees this activity as a cultural thing?",
    "options": [
      "Gio",
      "Ronny",
      "Molly"
    ],
    "answer": "Gio"
  },
  {
    "prompt": "Whose family made money from cooking?",
    "options": [
      "Gio",
      "Ronny",
      "Molly"
    ],
    "answer": "Molly"
  },
  {
    "prompt": "Who experienced grief at an early age?",
    "options": [
      "Gio",
      "Ronny",
      "Molly"
    ],
    "answer": "Gio"
  },
  {
    "prompt": "Who thinks cooking is a waste of time?",
    "options": [
      "Gio",
      "Ronny",
      "Molly"
    ],
    "answer": "Ronny"
  },
  {
    "prompt": "Who cooks because they don't have a choice?",
    "options": [
      "Gio",
      "Ronny",
      "Molly"
    ],
    "answer": "Molly"
  }
 ],
 "1.14": [
  {
    "prompt": "Who has an unusual partner?",
    "passage": "A – Lynda\nI used to wake up every morning with a stiff back and it was driving me crazy. Then my friend suggested yoga and I gave it a try. My pains and stiffness went away within a few days and now I feel great all the time. I have a lot more energy than I used to have. I only wish I had discovered it years ago. I’m moving on to more advanced routines now and I feel very proud of myself.\n\nB – Jackie\nMy mother, who is quite elderly, became very depressed after a certain age. It was impossible to get her out of the house to go shopping or to see people, and this affected me. The local nurse told us about a water yoga group for elderly people, where people of her age do yoga routines in the local swimming pool. I got her to go along, and now she’s hooked. She’s made new friends and you wouldn’t believe she’s the same person.\n\nC – Phylis\nMy normal routine is to get the kids off to school, do the beds and then I have two hours free to myself. I put on my yoga tape and roll out my yoga mat and start. I used to be alone until my dog decided one day to join in. You will not believe he stretches and copies the moves I do.",
    "options": [
      "Lynda",
      "Jackie",
      "Phylis"
    ],
    "answer": "Phylis"
  },
  {
    "prompt": "Who took up the activity to relieve discomfort?",
    "options": [
      "Lynda",
      "Jackie",
      "Phylis"
    ],
    "answer": "Lynda"
  },
  {
    "prompt": "Whose family member benefited from the activity?",
    "options": [
      "Lynda",
      "Jackie",
      "Phylis"
    ],
    "answer": "Jackie"
  },
  {
    "prompt": "Who regrets not doing the activity earlier?",
    "options": [
      "Lynda",
      "Jackie",
      "Phylis"
    ],
    "answer": "Lynda"
  },
  {
    "prompt": "Who manages to fit the activity into a very busy lifestyle?",
    "options": [
      "Lynda",
      "Jackie",
      "Phylis"
    ],
    "answer": "Phylis"
  },
  {
    "prompt": "Whose family member had emotional problems until help came along?",
    "options": [
      "Lynda",
      "Jackie",
      "Phylis"
    ],
    "answer": "Jackie"
  },
  {
    "prompt": "Who is excited about the progress being made?",
    "options": [
      "Lynda",
      "Jackie",
      "Phylis"
    ],
    "answer": "Jackie"
  }
 ],
 "1.15": [
  {
    "prompt": "Whose family member surprised them?",
    "passage": "A – Oscar\nI live in a big city, so the range of activities I can do is quite limited. Last year, I did rock climbing for the first time. At first, I was terrified, but when I fell and saw that my harness protected me completely, I felt a lot more confident. Now that I’m back at home, I got dad to find a climbing wall close to where we live.\n\nB – Raymond\nMy big brother used to go off climbing every weekend. I felt really lonely when he was gone, so I asked him if I could come along. He looked at me and decided to give me a chance. Once we got to the wall, it became obvious that I was a natural. I love being part of the group, and what’s great is that nobody treats me like a kid.\n\nC – Jane\nOne day, Dad decided to take me to a climbing wall near my house. When we got there, the rope from the hook at the top of the wall was missing. Dad could see I was disappointed, so he climbed the wall without a harness, attached the rope to the hook at the top and came down. I couldn’t believe what I had seen. Anyway, I got my harness on, and I was off. I had a great day climbing thanks to my crazy dad.",
    "options": [
      "Oscar",
      "Raymond",
      "Jane"
    ],
    "answer": "Jane"
  },
  {
    "prompt": "Who overcame a fright to enjoy the activity?",
    "options": [
      "Oscar",
      "Raymond",
      "Jane"
    ],
    "answer": "Oscar"
  },
  {
    "prompt": "Who felt sad as a result of the activity?",
    "options": [
      "Oscar",
      "Raymond",
      "Jane"
    ],
    "answer": "Raymond"
  },
  {
    "prompt": "Whose parent made it possible for them to have an enjoyable time?",
    "options": [
      "Oscar",
      "Raymond",
      "Jane"
    ],
    "answer": "Jane"
  },
  {
    "prompt": "Who enjoys being treated as an adult?",
    "options": [
      "Oscar",
      "Raymond",
      "Jane"
    ],
    "answer": "Raymond"
  },
  {
    "prompt": "Who doesn't have access to a lot of activities?",
    "options": [
      "Oscar",
      "Raymond",
      "Jane"
    ],
    "answer": "Oscar"
  },
  {
    "prompt": "Who realised they were born with a talent for the activity?",
    "options": [
      "Oscar",
      "Raymond",
      "Jane"
    ],
    "answer": "Raymond"
  }
 ],
 "1.16": [
  {
    "prompt": "Who had no choice about doing the activity?",
    "passage": "A – Jake\nI go to football training after school, and it’s the best part of my day. Mum decided I needed to go to Spanish classes, and when I made it quite clear I wasn’t interested, she told me football was cancelled. No Spanish, no football. So I had to go to Spanish classes, which are a bore because the teacher is dull and all he talks about is grammar. I do, however, understand more of the shows in Spanish that come on television.\n\nB – Nina\nI worked quite hard at school and some subjects were relatively easy, but there were others that I was really bad at. French was a disaster. Mum decided the only solution was for me to have extra classes with a French person from her work. He was a young guy, very switched on, and we had a lot of fun together. My marks at school improved dramatically and I actually quite like the language now. I might start learning Spanish soon.\n\nC – Lola\nWe’ve been to Italy a few times for our holidays, and I love the country, but I hate not being able to speak to the locals in Italian. Nearly everybody speaks a bit of English, so we get by, but it’s not the same. So, last year I went to a language school and joined an Italian class. I started picking up the language very quickly and now I can say quite a few things. It’s great fun, and I can’t wait to go and try out what I’ve learnt on the locals.",
    "options": [
      "Jake",
      "Nina",
      "Lola"
    ],
    "answer": "Jake"
  },
  {
    "prompt": "Whose parent used a colleague from work to solve a problem?",
    "options": [
      "Jake",
      "Nina",
      "Lola"
    ],
    "answer": "Nina"
  },
  {
    "prompt": "Who wants to do the activity with waiters?",
    "options": [
      "Jake",
      "Nina",
      "Lola"
    ],
    "answer": "Lola"
  },
  {
    "prompt": "Who was determined not to do the activity?",
    "options": [
      "Jake",
      "Nina",
      "Lola"
    ],
    "answer": "Jake"
  },
  {
    "prompt": "Who feels the situation was not ideal?",
    "options": [
      "Jake",
      "Nina",
      "Lola"
    ],
    "answer": "Lola"
  },
  {
    "prompt": "Who is considering an additional related activity?",
    "options": [
      "Jake",
      "Nina",
      "Lola"
    ],
    "answer": "Nina"
  },
  {
    "prompt": "Who had an academic problem the activity solved?",
    "options": [
      "Jake",
      "Nina",
      "Lola"
    ],
    "answer": "Nina"
  }
 ],
 "1.17": [
  {
    "prompt": "Who did the activity for a few days only?",
    "passage": "A – Miriam\nMum and dad love hiking, so as kids we never had a choice about going along, but I must admit I never really liked it. What’s worse, they never cared about the weather. It wasn’t a problem for them if it started raining mid hike. They just put their waterproof jackets on and kept going. I hate getting wet, and walking in the rain makes no sense to me. Now I’m older, I only walk in glorious sunshine, and I keep the distances short.\n\nB – Joan\nOur normal holiday routine was to get to the beach as quickly as possible and to sit and bake for as long as we could. This year we decided to have a change and went to the mountains for a month to hike. We followed a group with an expert guide who took us along all the best trails and explained stuff about the local area. Coming from a big city, we enjoyed breathing fresh air and the views were spectacular. I don’t think we’ll be going back to the beach anytime soon.\n\nC – Mabel\nI went to a summer camp in the mountains last year for three weeks, and on Fridays we went hiking. The monitors prepared a picnic, and we’d all set off, singing songs and joking with each other. Then for lunch we’d find a nice clearing and settle down to enjoy our picnic with our friends. This was followed by games like treasure hunts and silly races. I loved Fridays. It was the best part of the summer camp.",
    "options": [
      "Miriam",
      "Joan",
      "Mabel"
    ],
    "answer": "Mabel"
  },
  {
    "prompt": "Who noticed the contrast with city life?",
    "options": [
      "Miriam",
      "Joan",
      "Mabel"
    ],
    "answer": "Joan"
  },
  {
    "prompt": "Who has completely changed the way they do the activity?",
    "options": [
      "Miriam",
      "Joan",
      "Mabel"
    ],
    "answer": "Miriam"
  },
  {
    "prompt": "Who needed a lot of sunscreen?",
    "options": [
      "Miriam",
      "Joan",
      "Mabel"
    ],
    "answer": "Joan"
  },
  {
    "prompt": "Who had professional help doing the activity?",
    "options": [
      "Miriam",
      "Joan",
      "Mabel"
    ],
    "answer": "Joan"
  },
  {
    "prompt": "Who combined the activity with other fun things to do?",
    "options": [
      "Miriam",
      "Joan",
      "Mabel"
    ],
    "answer": "Mabel"
  },
  {
    "prompt": "Who disliked the activity from the beginning?",
    "options": [
      "Miriam",
      "Joan",
      "Mabel"
    ],
    "answer": "Miriam"
  }
 ],
 "1.18": [
  {
    "prompt": "Who travelled because their mind couldn't take anymore?",
    "passage": "A – Juan\nMy family and I live in one country and my grandparents and my cousins live in another. The only practical way for us all to get together during the holidays is for us to drive for about eighteen hours. I usually don’t mind travelling, but a long trip like that is a killer. I try to sleep as much as I can, but the vibrations of the car make it very difficult. Then we have to do the same journey again after the holiday. I wish we could afford to fly, but that is out of the question for my family.\n\nB – Stan\nWhen my exams finished, and I expected to start university after a few months, I was completely exhausted mentally. Chatting on the phone to my friend we got the idea of just getting away from everything for a while. Money was tight, so we got a student rail card and went all over Europe. The formula was quite simple. Sleep on the train; visit whichever city came next during the day, and buy stuff for lunch and dinner in the cheapest supermarkets we could find. We had a fantastic time.\n\nC – Francis\nWhen I had to choose my university, I decided to go for the one that was as far away from my home as possible. I thought that was a great idea because I would not know anyone. Then, when I had to go home for the holidays I realised my mistake and wished I had chosen differently. I had to spend hours travelling, which was both expensive and tiring. I tried to find cheaper ways, but there weren’t any. I had done too good a job of losing myself.",
    "options": [
      "Juan",
      "Stan",
      "Francis"
    ],
    "answer": "Stan"
  },
  {
    "prompt": "Who closes their eyes to relieve boredom?",
    "options": [
      "Juan",
      "Stan",
      "Francis"
    ],
    "answer": "Juan"
  },
  {
    "prompt": "Who limited their spending on food?",
    "options": [
      "Juan",
      "Stan",
      "Francis"
    ],
    "answer": "Stan"
  },
  {
    "prompt": "Who regretted their decision?",
    "options": [
      "Juan",
      "Stan",
      "Francis"
    ],
    "answer": "Francis"
  },
  {
    "prompt": "Who would have liked an alternative form of transport?",
    "options": [
      "Juan",
      "Stan",
      "Francis"
    ],
    "answer": "Juan"
  },
  {
    "prompt": "Who spent a lot of money on their trips?",
    "options": [
      "Juan",
      "Stan",
      "Francis"
    ],
    "answer": "Francis"
  },
  {
    "prompt": "Who covered a lot of countries on their travels?",
    "options": [
      "Juan",
      "Stan",
      "Francis"
    ],
    "answer": "Stan"
  }
 ],
 "1.19": [
  {
    "prompt": "Who helped another person through this activity?",
    "passage": "A – Peter\nI used to spend a lot of time with my grandfather, so when he retired and took up gardening, I automatically joined in. We dig, and plant stuff, and he explains all sorts of interesting things to me. We look at the insects that are good for the garden, and those that are bad. The time I spend with him is much more interesting than the work I do at school, and I learn much more.\n\nB – Mark\nI get three long months off in the summer, so I had to get a job or I’d go crazy. I tried everywhere without any luck, until I saw an ad for someone to do some gardening. I knew nothing about gardening, but I needed the money, so I applied. I got the job helping this old guy who knew everything about gardens. He just needed a young pair of legs to do the hard stuff. In exchange, he taught me an enormous amount. I’m starting a university course in agriculture, based on what he taught me.\n\nC – Linda\nI live in the centre of a big city at the top of a big block of flats. I had always wanted a garden, but there wasn’t enough space, until I decided to make a roof garden. I used boxes with soil in them and laid out everything beautifully. Within a year I had the most gorgeous garden you could imagine, and what’s more, it was my private garden. I was very happy with what I had achieved. I could sit and enjoy it without being disturbed, which is a luxury. It also keeps my flat cool in the summer, and the perfume from the flowers I have planted drifts into my room. I feel so lucky to have this all to myself.",
    "options": [
      "Peter",
      "Mark",
      "Linda"
    ],
    "answer": "Mark"
  },
  {
    "prompt": "Who feels proud of their work?",
    "options": [
      "Peter",
      "Mark",
      "Linda"
    ],
    "answer": "Linda"
  },
  {
    "prompt": "Who took up the activity to continue a relationship?",
    "options": [
      "Peter",
      "Mark",
      "Linda"
    ],
    "answer": "Peter"
  },
  {
    "prompt": "Whose academic future was influenced by this activity?",
    "options": [
      "Peter",
      "Mark",
      "Linda"
    ],
    "answer": "Mark"
  },
  {
    "prompt": "Who is protected from the weather by the results of the activity?",
    "options": [
      "Peter",
      "Mark",
      "Linda"
    ],
    "answer": "Linda"
  },
  {
    "prompt": "Who took up the activity for financial reasons?",
    "options": [
      "Peter",
      "Mark",
      "Linda"
    ],
    "answer": "Mark"
  },
  {
    "prompt": "Who prefers the activity to formal education?",
    "options": [
      "Peter",
      "Mark",
      "Linda"
    ],
    "answer": "Peter"
  }
 ],
 "1.20": [
  {
    "prompt": "Which person is proud of being organized?",
    "passage": "A – Andy\nI hate shopping. Every weekend I get dragged off to the local supermarket by my mother for the weekly shop. We have to spend hours walking around, filling up our trolley, and then carry thousands of heavy bags from the car to our house. This is valuable time that I could be spending with my friends. I complain to her of course, but she just ignores me. If it were up to me, we’d live on pizza delivery. You call the guy, wait ten minutes, and bingo, dinner is served.\n\nB – Samantha\nI am generally very happy with my life but sometimes things happen which get me down. I have the ideal solution for such days. I go shopping. I walk around town, looking at this window, trying on those jeans, and after a few hours I feel great. Shopping helps me disconnect from all the problems I have in my life and I feel like new afterwards. I don’t need to spend a lot of money, and I usually don’t, because what I enjoy is the fantasy of trying something on which I may one day buy, or not.\n\nC – Jack\nI understand that shopping is necessary, but I have my own way of doing it. I make a list of everything I need, and group the items by which shop I need to go to for them. Then I set off and whizz around each shop picking up the items on my list. I run a mental race against myself. The object is to get in and out of each shop as quickly as possible. When I go shopping with mum, she floats around, looking at this, touching that, and drives me crazy. She doesn’t even make a list",
    "options": [
      "Andy",
      "Samantha",
      "Jack"
    ],
    "answer": "Jack"
  },
  {
    "prompt": "Which person doesn't need money to enjoy this activity?",
    "options": [
      "Andy",
      "Samantha",
      "Jack"
    ],
    "answer": "Samantha"
  },
  {
    "prompt": "Which person feels this activity is a waste of time?",
    "options": [
      "Andy",
      "Samantha",
      "Jack"
    ],
    "answer": "Andy"
  },
  {
    "prompt": "Which person uses this activity to relieve stress?",
    "options": [
      "Andy",
      "Samantha",
      "Jack"
    ],
    "answer": "Samantha"
  },
  {
    "prompt": "Which person would prefer to eat fast food on a daily basis?",
    "options": [
      "Andy",
      "Samantha",
      "Jack"
    ],
    "answer": "Andy"
  },
  {
    "prompt": "Which person treats this activity as a competition?",
    "options": [
      "Andy",
      "Samantha",
      "Jack"
    ],
    "answer": "Jack"
  },
  {
    "prompt": "Which person spends a lot of time doing this activity?",
    "options": [
      "Andy",
      "Samantha",
      "Jack"
    ],
    "answer": "Andy"
  }
 ],
 "1.21": [
  {
    "prompt": "Who didn't enjoy tennis as much as other activities at the tennis centre?",
    "passage": "A – Petra\nI grew up in Germany, but when I was 17, I moved to Spain so I could go to a tennis centre there. It was hard to be without my family and friends, especially when I hurt myself or got ill. However, my tennis improved a lot. After three years, I left the centre and began my career. I started playing in big competitions around the world. I did OK, but wasn’t earning enough money, so I quickly decided to become a tennis coach instead. I now teach children who are just starting the game, which is fun.\n\nB – Bea\nWhen I was 14, my dad sent me to a tennis centre near my home in Italy. He thought I might become a top player like him, but I saw how much time he spent going from one country to another during his career, and I’ve never wanted that for myself. My favourite things at the tennis centre were spending time at the pool or having barbecues with friends in the evenings. I’m now a coach, and teach young tennis stars at summer camps in Italy.\n\nC – Sara\nWhen I went to live in Spain so I could go to a famous tennis centre there, my dad came with me, and my mum stayed at home in Scotland. My tennis really improved during my two years there, but when I broke my foot it became clear that a career as a tennis player wasn’t going to be possible. I went home for a year and then returned to the centre to do a coaching course. I now teach the best young players in Scotland.",
    "options": [
      "Petra",
      "Bea",
      "Sara"
    ],
    "answer": "Bea"
  },
  {
    "prompt": "Who had to change her plans for the future after an accident?",
    "options": [
      "Petra",
      "Bea",
      "Sara"
    ],
    "answer": "Sara"
  },
  {
    "prompt": "Who says she missed people from home while she was at the tennis centre?",
    "options": [
      "Petra",
      "Bea",
      "Sara"
    ],
    "answer": "Petra"
  },
  {
    "prompt": "Who went back to the tennis centre to learn to become a coach?",
    "options": [
      "Petra",
      "Bea",
      "Sara"
    ],
    "answer": "Sara"
  },
  {
    "prompt": "Who doesn't like the idea of travelling a lot for her job?",
    "options": [
      "Petra",
      "Bea",
      "Sara"
    ],
    "answer": "Bea"
  },
  {
    "prompt": "Who moved to a different country with a member of her family?",
    "options": [
      "Petra",
      "Bea",
      "Sara"
    ],
    "answer": "Sara"
  },
  {
    "prompt": "Who teaches tennis to young people who haven't played before?",
    "options": [
      "Petra",
      "Bea",
      "Sara"
    ],
    "answer": "Petra"
  }
 ],
 "1.22": [
  {
    "prompt": "Who does her hobby with people in her family?",
    "passage": "A – Paula\nI work full time as a nurse, and don’t have much time for hobbies, but I’ve been interested in photography since I was a child. On my last holiday to India, I took lots of pictures, and everyone I showed them to said they were great. So I decided to do a course. At first, I was afraid I might not be good enough. After all, it was my first time as a student for ten years! But I loved it from the very first lesson.\n\nB – Sally\nWhen I was still at school, I started learning the violin. It was fun and I was quite good at it, but I didn’t do it for long, because I had so many other hobbies. Then last year, I was having a hard time in my job, and my husband bought me a violin as a present. I started learning with a teacher again. All three of my children are learning to play instruments too, so now we can practise with each other!\n\nC – Kim\nLast year I moved to a new city because of my job. I didn’t have anything to do in the evenings, so one of my colleagues said I should try a class at the local college. I immediately thought of cooking. My mum was a fantastic cook, and when I was a child I loved watching her in the kitchen, but I never learned how to cook myself. The other students on the course are around my age, and sometimes we go to restaurants together, or even the cinema.",
    "options": [
      "Paula",
      "Sally",
      "Kim"
    ],
    "answer": "Sally"
  },
  {
    "prompt": "Who started classes after getting some good advice?",
    "options": [
      "Paula",
      "Sally",
      "Kim"
    ],
    "answer": "Kim"
  },
  {
    "prompt": "Who began her hobby after feeling unhappy at work?",
    "options": [
      "Paula",
      "Sally",
      "Kim"
    ],
    "answer": "Sally"
  },
  {
    "prompt": "Who did her hobby for a long time before starting classes?",
    "options": [
      "Paula",
      "Sally",
      "Kim"
    ],
    "answer": "Paula"
  },
  {
    "prompt": "Who has made new friends at her classes?",
    "options": [
      "Paula",
      "Sally",
      "Kim"
    ],
    "answer": "Kim"
  },
  {
    "prompt": "Who felt worried before starting her classes?",
    "options": [
      "Paula",
      "Sally",
      "Kim"
    ],
    "answer": "Paula"
  },
  {
    "prompt": "Who first had classes in her hobby as a child?",
    "options": [
      "Paula",
      "Sally",
      "Kim"
    ],
    "answer": "Sally"
  }
 ],
 "1.23": [
  {
    "prompt": "Who practises her dancing seven days a week?",
    "passage": "A – Priya\nI work as a dancer, and I’m also studying part-time. I practise most days and have to do my college work, so I can’t always go out with my friends at weekends, but that’s fine. We text each other every day. I mostly dance in musicals, but in the future I’m hoping to start jazz dance. My mum always comes to watch me on stage. She’s my biggest fan! Being a dancer isn’t easy, but I want to do it as long as I can.\n\nB – Zoe\nThere are dancers of all ages in my dance company and every year we go on international tours together. My cousin also dances with me. She’s been a dancer for seven years and people everywhere know her now. She was a jazz dancer in the past, but loves what we do now. I don’t usually feel worried before I dance in front of others – I know I’m good! But that’s only because I try so hard. I spend about three hours dancing every day.\n\nC – Heike\nI come from a family of dancers so maybe it’s not surprising I’m one too. I’m in a hip-hop group at the moment, but actually I can dance to any music – even jazz! I’m the youngest member of my dance group. Before each show, I think of everything that might go wrong, but I try hard to tell myself it’ll all be OK. We dance all over the country, so I’m away from home almost every day and I miss my friends a lot.",
    "options": [
      "Priya",
      "Zoe",
      "Heike"
    ],
    "answer": "Zoe"
  },
  {
    "prompt": "Who feels scared before she goes on stage?",
    "options": [
      "Priya",
      "Zoe",
      "Heike"
    ],
    "answer": "Heike"
  },
  {
    "prompt": "Who would like to try a different type of dance?",
    "options": [
      "Priya",
      "Zoe",
      "Heike"
    ],
    "answer": "Priya"
  },
  {
    "prompt": "Who feels sad that she can't spend much time with her friends?",
    "options": [
      "Priya",
      "Zoe",
      "Heike"
    ],
    "answer": "Heike"
  },
  {
    "prompt": "Who says she has no plans to change her job?",
    "options": [
      "Priya",
      "Zoe",
      "Heike"
    ],
    "answer": "Priya"
  },
  {
    "prompt": "Who has a family member who is famous?",
    "options": [
      "Priya",
      "Zoe",
      "Heike"
    ],
    "answer": "Zoe"
  },
  {
    "prompt": "Who says the people she dances with are older than her?",
    "options": [
      "Priya",
      "Zoe",
      "Heike"
    ],
    "answer": "Heike"
  }
 ],
 "1.24": [
  {
    "prompt": "Who writes both a magazine and a blog?",
    "passage": "A – Tasha\nLast year I wrote for my college magazine, which I found really difficult, but I don’t think it’s hard to write a good blog. Mine is about things from daily life that make me laugh. My older brother also has a blog, but we’re writing about different subjects. We don’t discuss what we’re planning, but we read each other’s blogs sometimes. I like giving advice to people who write in asking for it – it’s good to know I’ve helped.\n\nB – Danni\nI started writing my popular film blog because I love movies. I like it when readers send me articles by email about a film they’ve seen, and I put these on my blog for everyone to read. I’m still at college, so I’m careful about spending too long on my blog, which is difficult as writing well takes time. I don’t think I’ll write it for much longer. I’m busy, and it’s time to do something new.\n\nC – Chrissie\nI began writing on a school magazine. I stopped after a few years, but I missed it, so I started my own – I’m still writing it now! The blog’s new for me, and I write about daily life. I get ideas from friends or my sister when I can’t decide what to write about – we always think of something interesting, sad or serious. At first, almost nobody visited my site, but now more do, I’ve had some lovely comments.",
    "options": [
      "Tasha",
      "Danni",
      "Chrissie"
    ],
    "answer": "Tasha"
  },
  {
    "prompt": "Who says that studying and writing a blog at the same time can be hard?",
    "options": [
      "Tasha",
      "Danni",
      "Chrissie"
    ],
    "answer": "Danni"
  },
  {
    "prompt": "Who answers questions from other people who read her blog?",
    "options": [
      "Tasha",
      "Danni",
      "Chrissie"
    ],
    "answer": "Tasha"
  },
  {
    "prompt": "Who plans to stop writing her blog soon?",
    "options": [
      "Tasha",
      "Danni",
      "Chrissie"
    ],
    "answer": "Danni"
  },
  {
    "prompt": "Who didn't have many people reading her blog in the beginning?",
    "options": [
      "Tasha",
      "Danni",
      "Chrissie"
    ],
    "answer": "Chrissie"
  },
  {
    "prompt": "Who asks a member of her family to help her write her blog?",
    "options": [
      "Tasha",
      "Danni",
      "Chrissie"
    ],
    "answer": "Chrissie"
  },
  {
    "prompt": "Who says writing a blog is easier than some other types of writing?",
    "options": [
      "Tasha",
      "Danni",
      "Chrissie"
    ],
    "answer": "Tasha"
  }
 ],
 "1.25": [
  {
    "prompt": "Which campsite has an indoor swimming pool?",
    "passage": "A – Sandy Bay\nThis campsite is on an excellent beach, and has its own surfing school with special prices for campers. You can also learn to windsurf and sail there. The sea is safe for swimming, so it’s a great place for families. The large swimming pool is great in summer, and has a wide area of grass around it. Its small supermarket has long opening hours. It doesn’t matter what size tent you bring, as the campsite is large and you won’t be too near your neighbours!\n\nB – High Wood\nThere are lots of activities you can do at High Wood campsite, from fishing to cycling, and they’ll lend you any of the equipment you need. It’s not as large as some campsites, but it’s clean and modern. It has a fantastic pool with a roof window which can open and close. There’s also a special area where you can watch films or dance under the stars to local bands. For food shopping, try the shop in the nearby village.\n\nC – Black Lake\nThe wonderful thing about Black Lake campsite is waking up in the morning and seeing the beautiful mountains all around you. You don’t have to bring your own tent – there are some already there you can pay to use. There’s lots to do – you can swim in the lake or walk in the forest. And don’t forget to bring your mountain bike with you! If you want to cook for yourself, the shop in the next village has a good variety of food.",
    "options": [
      "Sandy Bay",
      "High Wood",
      "Black Lake"
    ],
    "answer": "High Wood"
  },
  {
    "prompt": "Which campsite offers water sports classes?",
    "options": [
      "Sandy Bay",
      "High Wood",
      "Black Lake"
    ],
    "answer": "Sandy Bay"
  },
  {
    "prompt": "Which campsite has great views?",
    "options": [
      "Sandy Bay",
      "High Wood",
      "Black Lake"
    ],
    "answer": "Black Lake"
  },
  {
    "prompt": "Which campsite has a shop where people can buy food?",
    "options": [
      "Sandy Bay",
      "High Wood",
      "Black Lake"
    ],
    "answer": "Sandy Bay"
  },
  {
    "prompt": "Which campsite offers evening activities?",
    "options": [
      "Sandy Bay",
      "High Wood",
      "Black Lake"
    ],
    "answer": "High Wood"
  },
  {
    "prompt": "Which campsite has lots of space for your tent?",
    "options": [
      "Sandy Bay",
      "High Wood",
      "Black Lake"
    ],
    "answer": "Sandy Bay"
  },
  {
    "prompt": "Which campsite has bikes you can borrow?",
    "options": [
      "Sandy Bay",
      "High Wood",
      "Black Lake"
    ],
    "answer": "High Wood"
  }
 ],
 "1.26": [
  {
    "prompt": "Who regularly gets into trouble?",
    "passage": "A – Morgan\nI don’t plan my trips a lot, but they always go well, and I have fun everywhere I go. My friends ask me how I manage it, and I don’t really know. I listen when people share tips about places, and if I don’t understand directions, I ask. I also have a very good memory for maps, so maybe that helps. Anyway, I don’t mind travelling because I find new places quite interesting.\n\nB – Casey\nI’m always getting told off for not wanting to travel, but it’s just so boring. First we have to spend hours packing and waiting at airports, and then deal with crowds everywhere. I hate long trips. I can’t wait to stay home and relax with friends instead. My friend likes going to local parks. That’s what I fancy doing, not flying or visiting old castles.\n\nC – Riley\nI used to have problems with travel. I planned a lot, but things went wrong, like missing buses. Then my cousin spent some time with me and explained how to travel smartly. Now I really enjoy trips and everything runs smoothly. Their help made all the difference and I’m so grateful. Travelling isn’t actually that difficult. You just have to be organized and pay attention.",
    "options": [
      "Morgan",
      "Casey",
      "Riley"
    ],
    "answer": "Casey"
  },
  {
    "prompt": "Who remembers routes well?",
    "options": [
      "Morgan",
      "Casey",
      "Riley"
    ],
    "answer": "Morgan"
  },
  {
    "prompt": "Who was helped by a family member?",
    "options": [
      "Morgan",
      "Casey",
      "Riley"
    ],
    "answer": "Riley"
  },
  {
    "prompt": "Who always has successful journeys?",
    "options": [
      "Morgan",
      "Casey",
      "Riley"
    ],
    "answer": "Morgan"
  },
  {
    "prompt": "Who finds waiting dull?",
    "options": [
      "Morgan",
      "Casey",
      "Riley"
    ],
    "answer": "Casey"
  },
  {
    "prompt": "Who prefers nearby activities?",
    "options": [
      "Morgan",
      "Casey",
      "Riley"
    ],
    "answer": "Casey"
  },
  {
    "prompt": "Who thinks travelling is easy?",
    "options": [
      "Morgan",
      "Casey",
      "Riley"
    ],
    "answer": "Riley"
  }
 ],
 "1.27": [
  {
    "prompt": "Who regularly gets into trouble?",
    "passage": "A – John\nI don’t watch movies a lot, but I always remember the stories well, and I enjoy them every time. My friends ask me how I recall all the details, and I don’t really know. I pay attention when the film is on, and if I miss something, I ask. I also have a very good memory, so maybe that helps. Anyway, I don’t mind movies because I find the plots quite interesting.\n\nB – Tom\nI’m always getting told off for not liking movies, but they’re just so boring. First we have to sit for hours in the cinema or at home, watching people talk endlessly, and then discuss them after. I hate long films. I can’t wait to go out with friends and do sports instead. My friend likes playing games. That’s what I fancy doing, not action scenes or old romances.\n\nC – Alan\nI used to have problems with movies. I watched a lot, but I didn’t understand them and got low scores in discussions. Then my sister spent some time with me and explained how to follow the story better. Now I really enjoy films and remember them easily. Her help made all the difference and I’m so grateful. Watching movies isn’t actually that difficult. You just have to be focused and notice details.",
    "options": [
      "John",
      "Tom",
      "Alan"
    ],
    "answer": "Tom"
  },
  {
    "prompt": "Who doesn't forget plot points?",
    "options": [
      "John",
      "Tom",
      "Alan"
    ],
    "answer": "John"
  },
  {
    "prompt": "Who was helped by a family member?",
    "options": [
      "John",
      "Tom",
      "Alan"
    ],
    "answer": "Alan"
  },
  {
    "prompt": "Who always remembers films well?",
    "options": [
      "John",
      "Tom",
      "Alan"
    ],
    "answer": "John"
  },
  {
    "prompt": "Who finds movies dull?",
    "options": [
      "John",
      "Tom",
      "Alan"
    ],
    "answer": "Tom"
  },
  {
    "prompt": "Who prefers other activities?",
    "options": [
      "John",
      "Tom",
      "Alan"
    ],
    "answer": "Tom"
  },
  {
    "prompt": "Who thinks movies are easy to understand?",
    "options": [
      "John",
      "Tom",
      "Alan"
    ],
    "answer": "Alan"
  }
 ],
 "1.28": [
  {
    "prompt": "Who regularly gets into trouble?",
    "passage": "A – Liam\nI don’t watch butterflies a lot, but it doesn’t seem to matter because I can identify them easily, and I always have. My friends ask me how I do it, and I don’t really know. I pay attention when someone points them out, and if I don’t recognize one, I ask. I also have a very good memory, so maybe that helps. Anyway, I don’t mind butterflies because I find them quite interesting.\n\nB – Sophia\nI’m always getting told off for not watching butterflies, but it’s just so boring. First we have to spend hours in the park looking for them, listening to guides go on and on, and then learn their names at home. I hate it. I can’t wait to ignore them and start having fun with other animals. My friend likes watching birds. That’s what I fancy doing, not spots on wings or life cycles.\n\nC – Ethan\nI used to have problems with butterflies. I looked a lot, but when I tried to spot them, I couldn’t tell them apart. Then my brother spent some time with me and explained how to observe correctly. Now I really enjoy watching them and I spot them easily. His help made all the difference and I’m so grateful. Watching butterflies isn’t actually that difficult. You just have to be patient and concentrate.",
    "options": [
      "Liam",
      "Sophia",
      "Ethan"
    ],
    "answer": "Sophia"
  },
  {
    "prompt": "Who doesn't forget details?",
    "options": [
      "Liam",
      "Sophia",
      "Ethan"
    ],
    "answer": "Liam"
  },
  {
    "prompt": "Who was helped by a family member?",
    "options": [
      "Liam",
      "Sophia",
      "Ethan"
    ],
    "answer": "Ethan"
  },
  {
    "prompt": "Who always identifies them well?",
    "options": [
      "Liam",
      "Sophia",
      "Ethan"
    ],
    "answer": "Liam"
  },
  {
    "prompt": "Who finds guides boring?",
    "options": [
      "Liam",
      "Sophia",
      "Ethan"
    ],
    "answer": "Sophia"
  },
  {
    "prompt": "Who prefers other creatures?",
    "options": [
      "Liam",
      "Sophia",
      "Ethan"
    ],
    "answer": "Sophia"
  },
  {
    "prompt": "Who thinks observing is easy?",
    "options": [
      "Liam",
      "Sophia",
      "Ethan"
    ],
    "answer": "Ethan"
  }
 ],
 "1.29": [
  {
    "prompt": "Who regularly gets into trouble?",
    "passage": "A – Noah\nI don’t watch bees a lot, but it doesn’t seem to matter because I can spot them easily, and I always have. My friends ask me how I do it, and I don’t really know. I pay attention when someone explains about them, and if I don’t understand something, I ask. I also have a very good memory, so maybe that helps. Anyway, I don’t mind bees because I find them quite interesting.\n\nB – Isabella\nI’m always getting told off for not watching bees, but it’s just so boring. First we have to spend hours in the garden looking for them, listening to experts go on and on, and then learn their habits at home. I hate it. I can’t wait to ignore them and start having fun with other insects. My friend likes watching ants. That’s what I fancy doing, not hives or pollen.\n\nC – Oliver\nI used to have problems with bees. I looked a lot, but when I tried to observe them, I got scared easily. Then my sister spent some time with me and explained how to watch safely. Now I really enjoy seeing them and I know a lot. Her help made all the difference and I’m so grateful. Watching bees isn’t actually that difficult. You just have to be calm and concentrate.",
    "options": [
      "Noah",
      "Isabella",
      "Oliver"
    ],
    "answer": "Isabella"
  },
  {
    "prompt": "Who doesn't forget details?",
    "options": [
      "Noah",
      "Isabella",
      "Oliver"
    ],
    "answer": "Noah"
  },
  {
    "prompt": "Who was helped by a family member?",
    "options": [
      "Noah",
      "Isabella",
      "Oliver"
    ],
    "answer": "Oliver"
  },
  {
    "prompt": "Who always spots them well?",
    "options": [
      "Noah",
      "Isabella",
      "Oliver"
    ],
    "answer": "Noah"
  },
  {
    "prompt": "Who finds experts boring?",
    "options": [
      "Noah",
      "Isabella",
      "Oliver"
    ],
    "answer": "Isabella"
  },
  {
    "prompt": "Who prefers other insects?",
    "options": [
      "Noah",
      "Isabella",
      "Oliver"
    ],
    "answer": "Isabella"
  },
  {
    "prompt": "Who thinks observing is easy?",
    "options": [
      "Noah",
      "Isabella",
      "Oliver"
    ],
    "answer": "Oliver"
  }
 ],
 "1.30": [
  {
    "prompt": "Who regularly gets into trouble?",
    "passage": "A – Emma\nI don’t drink milk a lot, but it doesn’t seem to matter because I stay healthy, and I always have. My friends ask me how I do it, and I don’t really know. I pay attention when people explain about drinks, and if I don’t understand something, I ask. I also have a very good memory, so maybe that helps. Anyway, I don’t mind milk because I find it quite interesting.\n\nB – Lucas\nI’m always getting told off for not drinking milk, but it’s just so boring. First we have to spend time buying it and storing it in the fridge, and then they make us drink it every day. I hate milk. I can’t wait to choose my own drinks and have fun with soda or juice. My friend likes fizzy drinks. That’s what I fancy doing, not plain white liquid or calcium talks.\n\nC – Ava\nI used to have problems with milk. I drank a lot, but I felt bad sometimes, like stomach aches. Then my mother spent some time with me and explained how to choose the right kind. Now I really enjoy milk and I feel much better. Her help made all the difference and I’m so grateful. Drinking milk isn’t actually that difficult. You just have to be careful and try different types.",
    "options": [
      "Emma",
      "Lucas",
      "Ava"
    ],
    "answer": "Lucas"
  },
  {
    "prompt": "Who doesn't forget facts?",
    "options": [
      "Emma",
      "Lucas",
      "Ava"
    ],
    "answer": "Emma"
  },
  {
    "prompt": "Who was helped by a family member?",
    "options": [
      "Emma",
      "Lucas",
      "Ava"
    ],
    "answer": "Ava"
  },
  {
    "prompt": "Who always stays well?",
    "options": [
      "Emma",
      "Lucas",
      "Ava"
    ],
    "answer": "Emma"
  },
  {
    "prompt": "Who finds milk boring?",
    "options": [
      "Emma",
      "Lucas",
      "Ava"
    ],
    "answer": "Lucas"
  },
  {
    "prompt": "Who prefers other beverages?",
    "options": [
      "Emma",
      "Lucas",
      "Ava"
    ],
    "answer": "Lucas"
  },
  {
    "prompt": "Who thinks milk is easy?",
    "options": [
      "Emma",
      "Lucas",
      "Ava"
    ],
    "answer": "Ava"
  }
 ],
 "1.31": [
  {
    "prompt": "Who doesn't have a favourite sport?",
    "passage": "A – Alan\nI started playing tennis when I was five years old, but I was never very good at it. My parents really wanted me to do well and paid for me to have lessons outside school, but I always preferred football. I’m good enough to be in a top local team. With tennis, I could never hit the ball where I wanted it to go – it was always too high or too far. Finally, my parents let me stop going to tennis lessons and I’ve spent my time playing football since then.\n\nB – Rod\nMy favourite sport has always been rugby. I’ve tried other sports and I was good at tennis. I won a tennis competition at school and my sports teacher told me that I was an excellent tennis player. But I didn’t enjoy it as much as rugby because I like being part of a team. So I stopped playing tennis when I was about thirteen. My teacher and parents thought I should continue with it, but I preferred rugby.\n\nC – Ben\nI’ve always played a lot of sport. It’s an important part of my life, and since I left school I do a wide variety of different types of sports – golf, rugby, tennis and football. I’m quite good at all of them, but I can’t really say that I enjoy one of them more than the others. I’m probably best at rugby because I’m a big person, and it is hard to stop me when I’m running fast.",
    "options": [
      "Alan",
      "Rod",
      "Ben"
    ],
    "answer": "Ben"
  },
  {
    "prompt": "Who was very good at a sport that was not their favourite?",
    "options": [
      "Alan",
      "Rod",
      "Ben"
    ],
    "answer": "Rod"
  },
  {
    "prompt": "Who had extra lessons in a sport?",
    "options": [
      "Alan",
      "Rod",
      "Ben"
    ],
    "answer": "Alan"
  },
  {
    "prompt": "Who says their body size helps them do a sport?",
    "options": [
      "Alan",
      "Rod",
      "Ben"
    ],
    "answer": "Ben"
  },
  {
    "prompt": "Who has enjoyed football all their life?",
    "options": [
      "Alan",
      "Rod",
      "Ben"
    ],
    "answer": "Alan"
  },
  {
    "prompt": "Who likes to play with a group of other people?",
    "options": [
      "Alan",
      "Rod",
      "Ben"
    ],
    "answer": "Rod"
  },
  {
    "prompt": "Who says they are good at only one sport?",
    "options": [
      "Alan",
      "Rod",
      "Ben"
    ],
    "answer": "Alan"
  }
 ],
 "1.32": [
  {
    "prompt": "Who says a place is good if you like outdoor sports?",
    "passage": "A – Nikos\nHomestay holidays are becoming very popular, and people everywhere are offering their homes as hotels. My home is in a village in northwest Greece, but it is not for people who enjoy beach holidays. The village is in the mountains and there are 45 other villages in the area. If you are fit, you can walk from one village to the other. The mountain views are fantastic, and you cross old bridges and go past forests where bears live.\n\nB – Rami\nOur home is near the centre of Sydney, Australia’s largest city. It is perfect for a homestay holiday. Sydney is a friendly place, with lots of cafés, restaurants and clubs, which are open until long after midnight and where people can enjoy themselves. However, it is noisy at night and there is a lot of traffic during the day. The best thing about Sydney is the weather. It is good all year; it rains in the winter, but it is too warm to snow.\n\nC – Marcus\nOur house is by the sea in the southwest of England, a 15-minute drive from the village of Porthcurno. It is a great place for a relaxing homestay holiday. There are lots of beaches and rivers, and it is very quiet. You can spend a lot of time reading and going for walks. There is a special open-air theatre nearby, on the side of the cliffs. As you watch a show, you can look out to sea. Our area is also great if you enjoy surfing, kayaking and mountain biking.",
    "options": [
      "Nikos",
      "Rami",
      "Marcus"
    ],
    "answer": "Marcus"
  },
  {
    "prompt": "Who says there are things to do at night time?",
    "options": [
      "Nikos",
      "Rami",
      "Marcus"
    ],
    "answer": "Rami"
  },
  {
    "prompt": "Who says a place is not for people who like swimming?",
    "options": [
      "Nikos",
      "Rami",
      "Marcus"
    ],
    "answer": "Nikos"
  },
  {
    "prompt": "Who likes a place because it is rarely cold there?",
    "options": [
      "Nikos",
      "Rami",
      "Marcus"
    ],
    "answer": "Rami"
  },
  {
    "prompt": "Who doesn't have a home in the countryside?",
    "options": [
      "Nikos",
      "Rami",
      "Marcus"
    ],
    "answer": "Rami"
  },
  {
    "prompt": "Who says a place isn't noisy?",
    "options": [
      "Nikos",
      "Rami",
      "Marcus"
    ],
    "answer": "Marcus"
  },
  {
    "prompt": "Who lives near a number of other villages?",
    "options": [
      "Nikos",
      "Rami",
      "Marcus"
    ],
    "answer": "Nikos"
  }
 ],
 "1.33": [
  {
    "prompt": "Who enjoys being alone?",
    "passage": "A – Gerald\nWhen I was a boy, my parents worked in Africa for two years. We visited lots of exciting places there and I have loved travelling and exploring since then. I usually choose to travel alone because it is easier to meet people that way. I often stay with the new friends I make on my journeys, and finding out about new cultures is my favourite part of exploring.\n\nB – Simone\nMy favourite places are in the cold parts of the world. There are some areas, covered in snow and ice, where almost no one has ever been before. I usually go on foot because there are no roads. I plan my trips very carefully – I like to be well prepared and I take lots of special equipment with me. I sometimes go for days and weeks without seeing other people – I like the opportunity that gives me to think about my life and to make plans.\n\nC – Frank\nI do most of my exploring by boat. It can take me weeks to get somewhere I could drive to in a day, but it is all about the journey. I always take someone else because my boat needs two people and I don’t think I would like to go alone. There usually aren’t many people at all in the places that I explore, so I don’t often meet new people. My boat is quite small so I can get to places that other, bigger boats can’t get to. That makes travelling even more interesting.",
    "options": [
      "Gerald",
      "Simone",
      "Frank"
    ],
    "answer": "Simone"
  },
  {
    "prompt": "Who likes learning about the different ways that people live?",
    "options": [
      "Gerald",
      "Simone",
      "Frank"
    ],
    "answer": "Gerald"
  },
  {
    "prompt": "Who explores places that you cannot get to by car?",
    "options": [
      "Gerald",
      "Simone",
      "Frank"
    ],
    "answer": "Simone"
  },
  {
    "prompt": "Who has to travel with another person?",
    "options": [
      "Gerald",
      "Simone",
      "Frank"
    ],
    "answer": "Frank"
  },
  {
    "prompt": "Who thinks a lot about what to take with them?",
    "options": [
      "Gerald",
      "Simone",
      "Frank"
    ],
    "answer": "Simone"
  },
  {
    "prompt": "Who spent time away from home when they were young?",
    "options": [
      "Gerald",
      "Simone",
      "Frank"
    ],
    "answer": "Gerald"
  },
  {
    "prompt": "Who explains why their transport is better than others?",
    "options": [
      "Gerald",
      "Simone",
      "Frank"
    ],
    "answer": "Frank"
  }
 ],
 "1.34": [
  {
    "prompt": "Who started dancing before he had lessons?",
    "passage": "A – Paul\nMy mum was a professional dancer, and I had my first ballet lesson when I was six. I hated it and never went again. Mum was disappointed, but then she suggested that I should try modern dance. It was a brilliant idea. I loved it. When I left school, I joined a modern dance company. Unfortunately, a few years later I had a bad accident. Now my right leg isn’t strong enough for me to dance, but I’m training to be a dance teacher.\n\nB – Mark\nMy love for dance began when I was four. My big sister took ballet lessons, and when she practised at home, I watched and copied her. I asked my mum and dad if I could have ballet lessons too. They were surprised, but they agreed. Soon I was better than my sister. I studied ballet and modern dance, and when I left school I was offered a place in a modern dance company. One day I want to be a star and dance in musicals.\n\nC – Samuel\nI became interested in dance when one of my friends started going to modern dance lessons. As a joke, I went to a class with him one day. To my surprise, I enjoyed it and the teacher said I was good. I started going to class three times a week, so I didn’t have time for football anymore. Some people at school laughed at me. They aren’t laughing now. I am a dancer with a famous dance company. Dance is my life.",
    "options": [
      "Paul",
      "Mark",
      "Samuel"
    ],
    "answer": "Mark"
  },
  {
    "prompt": "Who didn't start dancing because of a family member?",
    "options": [
      "Paul",
      "Mark",
      "Samuel"
    ],
    "answer": "Samuel"
  },
  {
    "prompt": "Who didn't enjoy dancing at first?",
    "options": [
      "Paul",
      "Mark",
      "Samuel"
    ],
    "answer": "Paul"
  },
  {
    "prompt": "Who already has a successful career as a dancer?",
    "options": [
      "Paul",
      "Mark",
      "Samuel"
    ],
    "answer": "Samuel"
  },
  {
    "prompt": "Who couldn't continue dancing because he had a problem?",
    "options": [
      "Paul",
      "Mark",
      "Samuel"
    ],
    "answer": "Paul"
  },
  {
    "prompt": "Who studied two kinds of dance?",
    "options": [
      "Paul",
      "Mark",
      "Samuel"
    ],
    "answer": "Mark"
  },
  {
    "prompt": "Who stopped doing a sport when he started dancing?",
    "options": [
      "Paul",
      "Mark",
      "Samuel"
    ],
    "answer": "Samuel"
  }
 ],
 "1.35": [
  {
    "prompt": "Who likes to eat food cooked outside?",
    "passage": "A – Amy\nI live in New York and I love it! It has over eight million people who speak 800 different languages. 60 million visitors come here every year. My favourite way to get around is on foot, especially to places such as Times Square, one of the most famous and popular tourist sights. You get the feel of New York here. From there it’s only a ten-minute walk to Hell’s Kitchen, where you can get delicious food from all over the world.\n\nB – Bao\nI’m from Shanghai, the biggest city in China. 24 million people live here. It’s the second most popular city for tourists in China. The Bund is a great place to visit: you can see historical buildings and modern futuristic buildings, and you can enjoy the view if you take a boat tour along the river. I love going to Chenghuanmiao Old Street, where you can eat food prepared on the street. Both local people and visitors love it!\n\nC – Nigel\nI was born in London and I don’t think I’ll ever leave! It’s the economic, shopping, cultural and financial centre of the UK, and millions of tourists come here every year. London is famous for its red buses and tourists love using them to get around. Many companies offer bus tours around the most interesting places to visit. You can also see the city if you take a boat tour through the centre of the city. My favourite place is Soho because there are lots of restaurants and exciting things to do and see there.",
    "options": [
      "Amy",
      "Bao",
      "Nigel"
    ],
    "answer": "Bao"
  },
  {
    "prompt": "Whose city is famous for its transport?",
    "options": [
      "Amy",
      "Bao",
      "Nigel"
    ],
    "answer": "Nigel"
  },
  {
    "prompt": "Who describes a part of their city where you can see old and new things?",
    "options": [
      "Amy",
      "Bao",
      "Nigel"
    ],
    "answer": "Bao"
  },
  {
    "prompt": "Whose city is not the most popular in the country for tourists?",
    "options": [
      "Amy",
      "Bao",
      "Nigel"
    ],
    "answer": "Bao"
  },
  {
    "prompt": "Who likes to eat dishes from different countries?",
    "options": [
      "Amy",
      "Bao",
      "Nigel"
    ],
    "answer": "Amy"
  },
  {
    "prompt": "Who describes more than one way to see the sights in their city?",
    "options": [
      "Amy",
      "Bao",
      "Nigel"
    ],
    "answer": "Nigel"
  },
  {
    "prompt": "Who likes walking around their city?",
    "options": [
      "Amy",
      "Bao",
      "Nigel"
    ],
    "answer": "Amy"
  }
 ]
} } };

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
      `<strong>${escapeHtml(me.name)}</strong><span class="me-plan"></span>` +
      `<a class="link-small" href="profile.html">Edit profile</a></div></div>` +
      `<button class="link-btn" id="logout" type="button">Log out</button>`;
    foot.querySelector("#logout").onclick = logOut;
    fetchPlan().then(plan => {
      const el = foot.querySelector(".me-plan");
      if (el) el.textContent = "Plan: " + PLAN_LABELS[plan];
      // Standard accounts always see the upgrade button in the sidebar
      if (plan !== "plus" && !foot.querySelector(".side-plus")) {
        const up = document.createElement("a");
        up.className = "btn plus-btn side-plus";
        up.textContent = "Upgrade to Plus";
        up.href = "assinar.html";
        foot.insertBefore(up, foot.querySelector("#logout"));
      }
    });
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
