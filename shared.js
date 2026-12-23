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
          { name: "Part 2", count: "7 questions · 1 mark each", description: "Match seven questions to three short texts on the same topic." },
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
        up.textContent = "Para obter MAIS obtenha o PLUS";
        up.href = (typeof PLUS_CHECKOUT_URL !== "undefined" && PLUS_CHECKOUT_URL) ? PLUS_CHECKOUT_URL : "profile.html";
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
