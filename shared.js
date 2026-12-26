/* ------------------------------------------------------------------
   EXAM STRUCTURE (names, parts and counts), based on the official
   Cambridge English format pages
------------------------------------------------------------------- */
const SETS_1_TO_20 = Array.from({ length: 20 }, (_, i) => i + 1);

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
          { name: "Part 1", count: "6 questions · 1 mark each", sets: 25, command: "For each question, choose the correct answer.", description: "Read six short real-world texts and choose the answer that gives the main message." },
          { name: "Part 2", count: "7 questions · 1 mark each", sets: 35, command: "For each question, choose the correct answer.", description: "Match seven questions to three short texts on the same topic." },
          { name: "Part 3", count: "5 questions · 1 mark each", sets: 35, command: "For each question, choose the correct answer.", description: "Read one long text and answer questions about detail and main ideas." },
          { name: "Part 4", count: "6 questions · 1 mark each", sets: 35, command: "For each question, choose the correct answer.", description: "Choose the correct vocabulary to fill gaps in a factual text." },
          { name: "Part 5", count: "6 questions · 1 mark each", sets: 38, command: "For each question, write the correct answer. Write one word for each gap.", description: "Fill gaps in an email, and sometimes the reply, with one word." },
          { name: "Part 6", count: "1 task · maximum 15 marks", sets: 30, command: "Write 25 words or more.", description: "Write an email or note of 25 words or more." },
          { name: "Part 7", count: "1 task · maximum 15 marks", sets: 30, command: "Look at the three pictures. Write the story shown in the pictures. Write 35 words or more.", description: "Write a story of 35 words or more based on three pictures." }
        ]
      },
      {
        name: "Listening",
        time: "30 minutes, including 6 minutes to transfer answers",
        share: "25% of total marks",
        total: "25 questions",
        parts: [
          { name: "Part 1", count: "5 questions · 1 mark each", sets: 20, recordings: SETS_1_TO_20, command: "For each question, choose the correct answer.", description: "Listen to five short dialogues and choose the correct picture." },
          { name: "Part 2", count: "5 questions · 1 mark each", sets: 20, recordings: SETS_1_TO_20, command: "For each question, write the correct answer in the gap. Write one word or a number or a date or a time.", description: "Listen to a talk and complete gaps in notes." },
          { name: "Part 3", count: "5 questions · 1 mark each", sets: 20, recordings: SETS_1_TO_20, command: "For each question, choose the correct answer.", description: "Listen to a dialogue and answer five questions with three options each." },
          { name: "Part 4", count: "5 questions · 1 mark each", sets: 20, recordings: SETS_1_TO_20, command: "For each question, choose the correct answer.", description: "Listen to short monologues and dialogues and identify the main idea." },
          { name: "Part 5", count: "5 questions · 1 mark each", sets: 20, recordings: SETS_1_TO_20, command: "For each question, choose the correct answer.", description: "Listen to a dialogue and match five items." }
        ]
      },
      {
        name: "Speaking",
        time: "8–10 minutes per pair; 13–15 minutes per trio",
        share: "25% of total marks",
        total: "Assessed in pairs or trios",
        parts: [
          { name: "Part 1", count: "3–4 minutes", sets: 21, command: "Respond to the examiner’s questions.", description: "Answer questions that ask for factual or personal information." },
          { name: "Part 2", count: "5–6 minutes", sets: 20, command: "In this part of the test, you are going to talk together about pictures.", description: "Talk about likes and dislikes and give reasons." }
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
  dropRemoved();
  seedBank();
}

/* Two questions are the same one when passage, prompt and options match.
   The answer is not part of the key, so a corrected answer replaces the old one instead of adding a second question */
function questionKey(item) {
  return [item.passage, item.prompt, (item.options || []).join("/")].join("|");
}

/* The browser keeps its own copy of every set. Questions that are no longer in BANK leave that copy too.
   The first time answers would be lost with them, the old copy is kept under another key */
function dropRemoved() {
  let dropped = false, answered = false;
  const old = JSON.stringify(store);
  Object.entries(store).forEach(([level, papers]) => {
    Object.entries(papers || {}).forEach(([p, slots]) => {
      Object.keys(slots || {}).filter(q => q.includes(".")).forEach(q => {
        const bank = new Set((((BANK[level] || {})[p] || {})[q] || []).map(questionKey));
        const keep = (slots[q] || []).filter(item => bank.has(questionKey(item)));
        if (bank.size && keep.length === slots[q].length) return;
        dropped = true;
        answered = answered || slots[q].some(item => item.given !== undefined || item.done);
        if (keep.length) slots[q] = keep;
        else delete slots[q];
      });
    });
  });
  if (!dropped) return;
  try {
    const backup = storeKey() + ":before-new-questions";
    if (answered && !localStorage.getItem(backup)) localStorage.setItem(backup, old);
    localStorage.setItem(storeKey(), JSON.stringify(store));
  } catch (e) { /* storage unavailable */ }
}

/* Puts back built-in questions that are missing from a saved set, keeping the answers already given */
function restoreMissing(current, bankItems) {
  const saved = new Map(current.map(item => [questionKey(item), item]));
  bankItems.forEach((item, k) => {
    const found = saved.get(questionKey(item));
    if (found) {
      if (item.image && !found.image) found.image = item.image;
      if (item.alt) found.alt = item.alt;
      found.answer = item.answer;
      if (item.alternatives) found.alternatives = item.alternatives;
      else delete found.alternatives;
      delete found.explanation;
      if (item.explanation) found.explanation = item.explanation;
      // A concluded question is counted by the current key: not at all without one, and marked once the key arrives
      if (found.done && hasKey(found)) found.stats = { correct: isRightAnswer(found) ? 1 : 0, total: 1 };
      else if (!hasKey(found)) delete found.stats;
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

/* False while the answer key of a question has not been added yet */
function hasKey(item) {
  return item.answer !== undefined;
}

function isRightAnswer(item) {
  if (item.given === undefined || !hasKey(item)) return false;
  const given = String(item.given).trim().toLowerCase();
  return [item.answer, ...(item.alternatives || [])]
    .some(a => String(a).trim().toLowerCase() === given);
}

/* Writing and Speaking tasks have no single right answer: they count as sets done, never as right or wrong */
function isOpenTask(item) {
  return item.kind === "writing" || item.kind === "speaking";
}

function wordCount(text) {
  return (String(text || "").match(/[\p{L}\p{N}]+(?:['’.:\-][\p{L}\p{N}]+)*/gu) || []).length;
}

/* Ready to conclude: a writing task needs its minimum of words, a speaking task only needs to be practised */
function isAnswered(item) {
  if (item.kind === "speaking") return true;
  if (item.kind === "writing") return wordCount(item.given) >= item.min;
  return item.given !== undefined;
}

/* Result of one set. Accuracy is shown only once every question in the set is answered */
function setResult(items) {
  const done = items.length > 0 && items.every(item => item.done === true);
  const correct = items.filter(isRightAnswer).length;
  return {
    done,
    open: items.length > 0 && items.every(isOpenTask),
    marked: items.length > 0 && items.every(hasKey),   // the score is shown only with a complete answer key
    answered: items.filter(item => item.given !== undefined).length,
    correct,
    total: items.length,
    pct: items.length ? Math.round((correct / items.length) * 100) : 0
  };
}

/* Concludes a set once every question has a choice. Stats are counted here, once per question */
function concludeSet(level, p, q, setNo) {
  const items = getItems(level, p, slotKey(q, setNo));
  if (!items.length || !items.every(isAnswered)) return false;
  items.forEach(item => {
    if (item.done) return;
    item.done = true;
    if (!hasKey(item)) return;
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
    if (!result.done) continue;
    doneSets += 1;
    if (result.marked) { correct += result.correct; total += result.total; }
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

/* Built-in questions (A2 Key), added to every account on load. Source: teacher's questions.
   Papers: 0 = Reading and Writing, 1 = Listening, 2 = Speaking. Keys are "part.set".
   A question without "answer" has no answer key yet: its set can be concluded but is not marked.
   Add "answer" (and "alternatives" for other accepted words) to switch the marking on. */
const BANK = {
  A2: {
    0: {},
    1: {},
    2: {}
  }
};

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
