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
    0: {
      "0.1": [
        {"prompt": "What does the notice say?", "passage": "Cafe. A service charge of 10% is added to all bills.", "image": "images/a2-reading-p1/t01-q1.jpg", "options": ["Some people get 10% off.", "The service here is very good.", "Everybody has to pay a little bit extra."], "answer": "Everybody has to pay a little bit extra."},
        {"prompt": "What does the notice say?", "passage": "On board. Free headphones will be given to all passengers.", "image": "images/a2-reading-p1/t01-q2.jpg", "options": ["You don’t need to take your own headphones.", "You will be charged for using these headphones.", "There aren’t enough headphones for everybody."], "answer": "You don’t need to take your own headphones."},
        {"prompt": "What does the notice say?", "passage": "BICYCLES CHAINED TO THIS GATE WILL BE REMOVED AND DESTROYED.", "image": "images/a2-reading-p1/t01-q3.jpg", "options": ["Free bike chains are given here.", "You should take your bike through this gate to leave it.", "You will lose your bike if you leave it here."], "answer": "You will lose your bike if you leave it here."},
        {"prompt": "What does the notice say?", "passage": "Do not put advertising posters on this wall.", "image": "images/a2-reading-p1/t01-q4.jpg", "options": ["This place creates advertising posters.", "The owners don’t want anything on this wall.", "Advertising on this wall is not expensive."], "answer": "The owners don’t want anything on this wall."},
        {"prompt": "What does the notice say?", "passage": "Megan, Your friend Sally called to invite you to her birthday party on Saturday. She said she'd call back later. Dad.", "image": "images/a2-reading-p1/t01-q5.jpg", "options": ["Sally is having a party soon.", "Megan wants Dad to call her later.", "Dad has invited Sally to Megan’s birthday."], "answer": "Sally is having a party soon."},
        {"prompt": "What does the notice say?", "passage": "Laundry. Separate your clothes into whites and coloured ones before loading the machine.", "image": "images/a2-reading-p1/t01-q6.jpg", "options": ["There are separate machines for white clothes.", "You cannot put coloured clothes in this machine.", "You have to sort your clothes out before washing them."], "answer": "You have to sort your clothes out before washing them."}
      ],
      "0.2": [
        {"prompt": "What does the notice say?", "passage": "Free cake with every birthday party booked here.", "image": "images/a2-reading-p1/t02-q1.jpg", "options": ["Some people get free cake here.", "This place only serves birthday parties.", "Everybody gets free cake in this restaurant."], "answer": "Some people get free cake here."},
        {"prompt": "What does the notice say?", "passage": "This drink is made from over 70% cow's milk.", "image": "images/a2-reading-p1/t02-q2.jpg", "options": ["This drink is all milk.", "There is a lot of milk in this drink.", "This drink has over 70% milk which doesn’t come from a cow."], "answer": "There is a lot of milk in this drink."},
        {"prompt": "What does the notice say?", "passage": "You must carry identification at all times.", "image": "images/a2-reading-p1/t02-q3.jpg", "options": ["Everybody needs to carry identification some of the time.", "You will have a problem if you can’t show who you are.", "Some people don’t need to carry their identification."], "answer": "You will have a problem if you can’t show who you are."},
        {"prompt": "What does the notice say?", "passage": "Do not use your phone when buying petrol.", "image": "images/a2-reading-p1/t02-q4.jpg", "options": ["Put your phone away when you put petrol in your car.", "Phones don’t work very well here.", "You have to call if you want to buy petrol here."], "answer": "Put your phone away when you put petrol in your car."},
        {"prompt": "What does the notice say?", "passage": "Helen, I'm going shopping on Saturday to get mum a present for her birthday. If you want to come with me, give me a call and we can go together. That'll be fun. Phil", "image": "images/a2-reading-p1/t02-q5.jpg", "options": ["Helen wants to return a present she bought on Saturday.", "Phil wants to get Helen a birthday present.", "Mum has a birthday soon."], "answer": "Mum has a birthday soon."},
        {"prompt": "What does the notice say?", "passage": "Please leave your dog in the special place outside the shop.", "image": "images/a2-reading-p1/t02-q6.jpg", "options": ["People who own dogs cannot shop here.", "There is an area only for dogs.", "This shop lets people enter with their dogs."], "answer": "There is an area only for dogs."}
      ],
      "0.3": [
        {"prompt": "What does the notice say?", "passage": "Free dog blanket with every big bag of dog food.", "image": "images/a2-reading-p1/t03-q1.jpg", "options": ["You get extra dog food here.", "The dog food comes with an extra present.", "You must pay for your dog’s present."], "answer": "The dog food comes with an extra present."},
        {"prompt": "What does the notice say?", "passage": "High Street will be closed for two hours for the cycle race to pass through.", "image": "images/a2-reading-p1/t03-q2.jpg", "options": ["You need a pass to enter.", "The road is closed all day.", "The street will close for two hours for a bike race."], "answer": "The street will close for two hours for a bike race."},
        {"prompt": "What does the notice say?", "passage": "People not wearing a seat belt will receive a fine.", "image": "images/a2-reading-p1/t03-q3.jpg", "options": ["If you don’t do this, you will have to pay.", "It will be difficult to find the seat belt.", "Only wear a seat belt if you want to."], "answer": "If you don’t do this, you will have to pay."},
        {"prompt": "What does the notice say?", "passage": "Passengers should only open the windows when the train is in the station.", "image": "images/a2-reading-p1/t03-q4.jpg", "options": ["You must always open the windows of the train in the station.", "Only passengers are allowed to open the windows.", "You can open the windows when the train is in the station."], "answer": "You can open the windows when the train is in the station."},
        {"prompt": "What does the notice say?", "passage": "Mark, I borrowed your bike because I was late for school. I hope you don't mind. I'll make you lunch to say thank you. Do you prefer hamburgers or pizza? Roger.", "image": "images/a2-reading-p1/t03-q5.jpg", "options": ["Roger is going to buy lunch for Mark.", "Roger didn’t ask Mark if he could borrow his bike.", "Roger wants to invite Mark to lunch in a fast food restaurant."], "answer": "Roger didn’t ask Mark if he could borrow his bike."},
        {"prompt": "What does the notice say?", "passage": "This plant may be dangerous for your pets.", "image": "images/a2-reading-p1/t03-q6.jpg", "options": ["Pets should not go near this plant.", "This plant is popular with people who have cats and dogs.", "People use this plant to make pet food."], "answer": "Pets should not go near this plant."}
      ],
      "0.4": [
        {"prompt": "What does the notice say?", "passage": "Special pack. 3 for the price of 2.", "image": "images/a2-reading-p1/t04-q1.jpg", "options": ["You have to buy 2 special packs.", "You pay for more than you get.", "You get extra with these packs."], "answer": "You get extra with these packs."},
        {"prompt": "What does the notice say?", "passage": "Frozen pizza. 5 min in a microwave and it's ready to eat.", "image": "images/a2-reading-p1/t04-q2.jpg", "options": ["This pizza cooks very quickly.", "You can eat this pizza straight from the packet.", "You will take 5 min to eat this pizza."], "answer": "This pizza cooks very quickly."},
        {"prompt": "What does the notice say?", "passage": "Do not re-freeze this product once it has been cooked.", "image": "images/a2-reading-p1/t04-q3.jpg", "options": ["You don’t need to put this in the freezer.", "You can eat this frozen.", "You can’t freeze this twice."], "answer": "You can’t freeze this twice."},
        {"prompt": "What does the notice say?", "passage": "Do not enter this area without safety glasses.", "image": "images/a2-reading-p1/t04-q4.jpg", "options": ["People who wear glasses can’t work here.", "You have to wear special equipment here.", "You are not allowed to enter this area."], "answer": "You have to wear special equipment here."},
        {"prompt": "What does the notice say?", "passage": "Lisa, I have to work late tonight, so I've left some food for you in the fridge. Just heat it up when you get in. No TV till you've done your homework. Love you. Mum.", "image": "images/a2-reading-p1/t04-q5.jpg", "options": ["Lisa is not allowed to watch TV.", "Lisa has to work late tonight.", "Mum has cooked something for Lisa."], "answer": "Mum has cooked something for Lisa."},
        {"prompt": "What does the notice say?", "passage": "Add to boiling water and stir. Perfect mashed potatoes every time.", "image": "images/a2-reading-p1/t04-q6.jpg", "options": ["You need to peel some potatoes here.", "You cook this with cold water.", "This always comes out the same."], "answer": "This always comes out the same."}
      ],
      "0.5": [
        {"prompt": "What does the notice say?", "passage": "Pay what you can for your coffee, or nothing if you are homeless.", "image": "images/a2-reading-p1/t05-q1.jpg", "options": ["Some people get free coffee here.", "Nobody pays for coffee here.", "They don’t serve coffee here."], "answer": "Some people get free coffee here."},
        {"prompt": "What does the notice say?", "passage": "Chicken soup. Just add boiling water.", "image": "images/a2-reading-p1/t05-q2.jpg", "options": ["You have to boil this chicken soup before eating.", "This soup is ready to eat from the packet.", "You can’t eat this if you don’t have any hot water."], "answer": "You can’t eat this if you don’t have any hot water."},
        {"prompt": "What does the notice say?", "passage": "Warning. Hot surface.", "image": "images/a2-reading-p1/t05-q3.jpg", "options": ["This surface is not dangerous.", "If you touch this it will hurt.", "Some people leave their groceries here."], "answer": "If you touch this it will hurt."},
        {"prompt": "What does the notice say?", "passage": "Do not put food down the drain.", "image": "images/a2-reading-p1/t05-q4.jpg", "options": ["Be careful what you put here.", "You have to put your leftovers here.", "This is not the place to throw dirty water away."], "answer": "Be careful what you put here."},
        {"prompt": "What does the notice say?", "passage": "Molly, Sam has lost his keys, so I have given him yours. He'll give them back to you tonight. I'll be here to let you in when you get back from work. Mum.", "image": "images/a2-reading-p1/t05-q5.jpg", "options": ["Mum has Molly’s keys.", "Sam has something that belongs to Molly.", "Molly will let mum in after work."], "answer": "Sam has something that belongs to Molly."},
        {"prompt": "What does the notice say?", "passage": "Wash your hands before cooking in this kitchen.", "image": "images/a2-reading-p1/t05-q6.jpg", "options": ["People who want to cook here must do something first.", "Nobody is allowed to cook here.", "Only some people can cook here."], "answer": "People who want to cook here must do something first."}
      ],
      "0.6": [
        {"prompt": "What does the notice say?", "passage": "Take a free pie if you are hungry or homeless.", "image": "images/a2-reading-p1/t06-q1.jpg", "options": ["There are no pies on the menu today.", "Some people don’t pay for food here.", "You only get a pie if you order a drink."], "answer": "Some people don’t pay for food here."},
        {"prompt": "What does the notice say?", "passage": "No artificial colourings or flavours.", "image": "images/a2-reading-p1/t06-q2.jpg", "options": ["This food has no flavour.", "Nothing artificial is used to colour or flavour this food.", "Special products are used to colour this food."], "answer": "Nothing artificial is used to colour or flavour this food."},
        {"prompt": "What does the notice say?", "passage": "This product contains peanuts. Do not eat if you are allergic.", "image": "images/a2-reading-p1/t06-q3.jpg", "options": ["This food is dangerous for some people.", "This food is made of peanuts only.", "This food is good for people with allergies."], "answer": "This food is dangerous for some people."},
        {"prompt": "What does the notice say?", "passage": "People without a ticket are not allowed beyond this point.", "image": "images/a2-reading-p1/t06-q4.jpg", "options": ["They sell tickets here.", "Nobody is allowed beyond this point.", "Some people don’t have to stop here."], "answer": "Some people don’t have to stop here."},
        {"prompt": "What does the notice say?", "passage": "Mick, Sam, Rick, and I are playing tennis tomorrow, and we need you to make up the teams for doubles. We've booked the court for 3. Call me if you need to be picked up. Fred.", "image": "images/a2-reading-p1/t06-q5.jpg", "options": ["Fred is offering to take Mick somewhere.", "Mick wants Fred to play tennis.", "Fred wants Mick to book a tennis court."], "answer": "Fred is offering to take Mick somewhere."},
        {"prompt": "What does the notice say?", "passage": "Please do not overload this washing machine for best results.", "image": "images/a2-reading-p1/t06-q6.jpg", "options": ["There is a problem with the washing machine.", "This is the best machine you can buy.", "Don’t put too many clothes in this washing machine."], "answer": "Don’t put too many clothes in this washing machine."}
      ],
      "0.7": [
        {"prompt": "What does the notice say?", "passage": "Special new packaging. Keeps food fresher for longer.", "image": "images/a2-reading-p1/t07-q1.jpg", "options": ["This product is cheaper in this packaging.", "You get more in these kinds of packs.", "The quality lasts longer in packs like this one."], "answer": "The quality lasts longer in packs like this one."},
        {"prompt": "What does the notice say?", "passage": "This store will be closed on Monday the 6th for maintenance. We apologise for any inconvenience caused.", "image": "images/a2-reading-p1/t07-q2.jpg", "options": ["You’ll have to shop somewhere else on Monday.", "You get special prices on Monday.", "The shop closes early on Monday."], "answer": "You’ll have to shop somewhere else on Monday."},
        {"prompt": "What does the notice say?", "passage": "Road unsafe. Take a different route if possible.", "image": "images/a2-reading-p1/t07-q3.jpg", "options": ["This road is only meant for bikes.", "This road is fine if you go slowly.", "This road is dangerous."], "answer": "This road is dangerous."},
        {"prompt": "What does the notice say?", "passage": "It is forbidden for pets to be walked on this path.", "image": "images/a2-reading-p1/t07-q4.jpg", "options": ["Lots of people bring their dogs here.", "Choose a different path to walk your dog.", "It is forbidden for people to walk here."], "answer": "Choose a different path to walk your dog."},
        {"prompt": "What does the notice say?", "passage": "Sam, Your dentist called to say your appointment for Friday has been cancelled. I'll call next week to make another one. Dad.", "image": "images/a2-reading-p1/t07-q5.jpg", "options": ["Sam missed his dental appointment.", "Sam’s dad had to cancel his dental appointment.", "Sam will not see the dentist on Friday."], "answer": "Sam will not see the dentist on Friday."},
        {"prompt": "What does the notice say?", "passage": "Medicine cabinet. Medicine must be kept away from children.", "image": "images/a2-reading-p1/t07-q6.jpg", "options": ["You should not keep medicines here.", "Children should not be allowed here.", "Only children’s medicine should be kept here."], "answer": "Children should not be allowed here."}
      ],
      "0.8": [
        {"prompt": "What does the notice say?", "passage": "10% discount when you use your loyalty card to pay for your purchases.", "image": "images/a2-reading-p1/t08-q1.jpg", "options": ["You have to use a loyalty card here.", "Some people pay less here.", "Everybody gets 10% discount."], "answer": "Some people pay less here."},
        {"prompt": "What does the notice say?", "passage": "We have 12 different kinds of freshly baked bread every day.", "image": "images/a2-reading-p1/t08-q2.jpg", "options": ["There is fresh bread here sometimes.", "There are 12 loaves of fresh bread today.", "This is the right place if you like fresh bread."], "answer": "This is the right place if you like fresh bread."},
        {"prompt": "What does the notice say?", "passage": "Turn off machine before changing batteries.", "image": "images/a2-reading-p1/t08-q3.jpg", "options": ["This machine should not be turned off.", "You have to be careful when changing things here.", "This machine does not use batteries."], "answer": "You have to be careful when changing things here."},
        {"prompt": "What does the notice say?", "passage": "No swimming in the fountain.", "image": "images/a2-reading-p1/t08-q4.jpg", "options": ["This is a great place to swim.", "Anyone can jump into this fountain.", "You are not allowed to do an activity here."], "answer": "You are not allowed to do an activity here."},
        {"prompt": "What does the notice say?", "passage": "Sally, I have two tickets for the new Harry Potter film. If you want to come with me on Saturday, give me a call. Monica.", "image": "images/a2-reading-p1/t08-q5.jpg", "options": ["Monica is inviting Sally to the cinema.", "Monica wants to sell her Harry Potter tickets.", "Sally has two tickets for the new film."], "answer": "Monica is inviting Sally to the cinema."},
        {"prompt": "What does the notice say?", "passage": "Please separate your rubbish before putting it in the bin.", "image": "images/a2-reading-p1/t08-q6.jpg", "options": ["You have to be organised with your rubbish.", "There are separate bins for different people.", "Do not leave your rubbish here."], "answer": "You have to be organised with your rubbish."}
      ],
      "0.9": [
        {"prompt": "What does the notice say?", "passage": "Free windscreen cleaning every time you fill up.", "image": "images/a2-reading-p1/t09-q1.jpg", "options": ["Somebody could clean something for you here.", "You have to fill up here.", "You have to clean your windscreen here."], "answer": "Somebody could clean something for you here."},
        {"prompt": "What does the notice say?", "passage": "Purchases cannot be returned without a valid till receipt.", "image": "images/a2-reading-p1/t09-q2.jpg", "options": ["You can always return what you buy.", "You should look after your till receipt.", "You cannot return your purchases."], "answer": "You should look after your till receipt."},
        {"prompt": "What does the notice say?", "passage": "Children over 12 must not use this climbing structure.", "image": "images/a2-reading-p1/t09-q3.jpg", "options": ["Only some kids can play here.", "This activity has been designed for the over 12’s.", "This climbing structure is dangerous."], "answer": "Only some kids can play here."},
        {"prompt": "What does the notice say?", "passage": "Slippery floor. Walk with caution.", "image": "images/a2-reading-p1/t09-q4.jpg", "options": ["This area is dangerous.", "Children like to skate here.", "This is the best place to walk."], "answer": "This area is dangerous."},
        {"prompt": "What does the notice say?", "passage": "This bus will stop at the train station. It will not go on to the sports centre as it normally does.", "image": "images/a2-reading-p1/t09-q5.jpg", "options": ["This is the best bus for the sports centre.", "This bus does not go to the station.", "Changes have been made to this bus’s route."], "answer": "Changes have been made to this bus’s route."},
        {"prompt": "What does the notice say?", "passage": "Lillian, Could you come shopping with me on Saturday? I need to do the weekly shop and I can't do it alone. I'd like to go at about 10 in the morning. Mum.", "image": "images/a2-reading-p1/t09-q6.jpg", "options": ["Mum is not free in the morning.", "Mum wants Lillian to help her.", "Lillian wants mum to go shopping with her."], "answer": "Mum wants Lillian to help her."}
      ],
      "0.10": [
        {"prompt": "What does the notice say?", "passage": "Free pillow case with every duvet until the end of March.", "image": "images/a2-reading-p1/t10-q1.jpg", "options": ["You have to buy a pillow for a free gift.", "You always get a free pillow case if you buy a duvet.", "If you want a free pillow case, hurry up."], "answer": "If you want a free pillow case, hurry up."},
        {"prompt": "What does the notice say?", "passage": "Please do not leave hand prints on the windows.", "image": "images/a2-reading-p1/t10-q2.jpg", "options": ["Somebody has to spend time cleaning the windows.", "Kids make hand-print pictures here.", "These windows never get dirty."], "answer": "Somebody has to spend time cleaning the windows."},
        {"prompt": "What does the notice say?", "passage": "This water is extremely hot. Use with care.", "image": "images/a2-reading-p1/t10-q3.jpg", "options": ["You have to wait for this water to get warm.", "You could get burnt here.", "This hot water finishes very quickly."], "answer": "You could get burnt here."},
        {"prompt": "What does the notice say?", "passage": "Please give up your seat for the disabled and the elderly.", "image": "images/a2-reading-p1/t10-q4.jpg", "options": ["You are not allowed to sit here.", "This bus is only for the disabled and the elderly.", "You should stand if your seat is needed."], "answer": "You should stand if your seat is needed."},
        {"prompt": "What does the notice say?", "passage": "Sandy, Could you please call Rob because he needs the maths book he lent you for his homework this evening? Don't forget. Mum.", "image": "images/a2-reading-p1/t10-q5.jpg", "options": ["Rob needs something from Sandy.", "Sandy wants to speak to Rob.", "Mum doesn’t want to forget to call Rob."], "answer": "Rob needs something from Sandy."},
        {"prompt": "What does the notice say?", "passage": "This food must be kept in the fridge once opened. Use within 3 days of being opened.", "image": "images/a2-reading-p1/t10-q6.jpg", "options": ["Once open, keep this in the fridge and eat it within 3 days.", "You must wait 3 days before eating this food.", "This packet must always be kept in the fridge."], "answer": "Once open, keep this in the fridge and eat it within 3 days."}
      ],
      "0.11": [
        {"prompt": "What does the notice say?", "passage": "Do not open gate and enter. Dangerous dog.", "image": "images/a2-reading-p1/t11-q1.jpg", "options": ["Open the gate and enter, if you see a dangerous dog.", "Going in here may give you a problem.", "You cannot enter with a dangerous dog."], "answer": "Going in here may give you a problem."},
        {"prompt": "What does the notice say?", "passage": "Sally, Could you give me the phone number of your dentist? My tooth hurts. Please call me. Ray.", "image": "images/a2-reading-p1/t11-q2.jpg", "options": ["Sally’s tooth hurts.", "Sally is a dentist.", "Ray wants something from Sally."], "answer": "Ray wants something from Sally."},
        {"prompt": "What does the notice say?", "passage": "Buy 3 get 1 free for the next 2 months.", "image": "images/a2-reading-p1/t11-q3.jpg", "options": ["Sometimes you don’t have to pay for something.", "You always get 1 free, when you buy 3 things.", "This shop will only sell packs of 3 for the next 2 months."], "answer": "Sometimes you don’t have to pay for something."},
        {"prompt": "What does the notice say?", "passage": "Mum, I need a new computer because mine is very slow. Maybe little Sammy could have it. Jack.", "image": "images/a2-reading-p1/t11-q4.jpg", "options": ["Little Sammy has Jack’s computer.", "Jack wants Mum to buy something.", "Mum wants Jack to give his computer to Sammy."], "answer": "Jack wants Mum to buy something."},
        {"prompt": "What does the notice say?", "passage": "Customer parking only. Other cars parked here will be taken away.", "image": "images/a2-reading-p1/t11-q5.jpg", "options": ["Some people can park here.", "Customers can’t park here.", "All cars parked here will be taken away."], "answer": "Some people can park here."},
        {"prompt": "What does the notice say?", "passage": "Monica, My boss is looking for someone to work in the shop. Shall I tell him you are interested? Call me. Jim", "image": "images/a2-reading-p1/t11-q6.jpg", "options": ["Jim is the boss.", "Jim wants to work in a shop.", "Jim wants to speak to Monica."], "answer": "Jim wants to speak to Monica."}
      ],
      "0.12": [
        {"prompt": "What does the notice say?", "passage": "Jim, Do you want to play tennis tomorrow? I was going to play with Sam, but he has to work. Call me. Megan", "image": "images/a2-reading-p1/t12-q1.jpg", "options": ["Megan is going to call Jim.", "Jim wants Megan to play tennis.", "Sam can’t come."], "answer": "Sam can’t come."},
        {"prompt": "What does the notice say?", "passage": "Traffic lights in 1 km. Drive slowly.", "image": "images/a2-reading-p1/t12-q2.jpg", "options": ["You have to drive slowly after 1 km.", "You should slow down for a while.", "The traffic lights are slow for 1 km."], "answer": "You should slow down for a while."},
        {"prompt": "What does the notice say?", "passage": "Eric, I'm cooking dinner tonight. Do you prefer pizza or burgers? Call me. I'll get what we need on my way home. Sarah.", "image": "images/a2-reading-p1/t12-q3.jpg", "options": ["Sarah is going to buy some food.", "Sarah wants Eric to cook dinner.", "Eric prefers pizza."], "answer": "Sarah is going to buy some food."},
        {"prompt": "What does the notice say?", "passage": "PLEASE DON'T TAKE MORE THAN 3 THINGS TO THE CHANGING ROOMS.", "image": "images/a2-reading-p1/t12-q4.jpg", "options": ["You have to take 3 things to the changing room.", "There are more than 3 changing rooms.", "Some people take too many clothes to try on."], "answer": "Some people take too many clothes to try on."},
        {"prompt": "What does the notice say?", "passage": "Miss Jones, The doctor can't see you on Thursday because he is ill. Please call and make another appointment.", "image": "images/a2-reading-p1/t12-q5.jpg", "options": ["Miss Jones is calling to make another appointment.", "The doctor doesn’t feel very well.", "Miss Jones missed her appointment on Thursday."], "answer": "The doctor doesn’t feel very well."},
        {"prompt": "What does the notice say?", "passage": "You cannot return what you buy after 7 days.", "image": "images/a2-reading-p1/t12-q6.jpg", "options": ["The shop sometimes takes back what you bought.", "You can only return what you buy after 7 days.", "You can never return what you buy."], "answer": "The shop sometimes takes back what you bought."}
      ],
      "0.13": [
        {"prompt": "What does the notice say?", "passage": "Please don't give food to the birds.", "image": "images/a2-reading-p1/t13-q1.jpg", "options": ["People giving birds what they eat is a problem.", "Birds don’t want people to feed them.", "People should feed birds here."], "answer": "People giving birds what they eat is a problem."},
        {"prompt": "What does the notice say?", "passage": "Sara, Do you want to come to my party on Friday? Dad can pick you up, if you want. Call me. Rachel", "image": "images/a2-reading-p1/t13-q2.jpg", "options": ["Rachel’s dad is having a party on Friday.", "Sara wants Rachel to come to her party.", "Rachel wants Sara to do something."], "answer": "Rachel wants Sara to do something."},
        {"prompt": "What does the notice say?", "passage": "Please wait here for taxis.", "image": "images/a2-reading-p1/t13-q3.jpg", "options": ["There are always taxis here.", "Wait in this place if you want a taxi.", "Taxis can’t wait here for you."], "answer": "Wait in this place if you want a taxi."},
        {"prompt": "What does the notice say?", "passage": "Mum, I got chocolate on my jeans. Can you clean them for me? Thanks. You're the best. Anne.", "image": "images/a2-reading-p1/t13-q4.jpg", "options": ["Anne made something dirty.", "Mum got chocolate on Anne’s jeans.", "Mum wants Anne to clean her jeans."], "answer": "Anne made something dirty."},
        {"prompt": "What does the notice say?", "passage": "WINDOW CLEANERS AT WORK", "image": "images/a2-reading-p1/t13-q5.jpg", "options": ["The company needs more window cleaners to work.", "The window cleaners need more work.", "The windows were dirty."], "answer": "The windows were dirty."},
        {"prompt": "What does the notice say?", "passage": "Rob, I want you to get your hair cut. There's money on the kitchen table. Dad.", "image": "images/a2-reading-p1/t13-q6.jpg", "options": ["Rob wants to cut Dad’s hair.", "Dad wants Rob to do something.", "Dad is going to cut Rob’s hair in the kitchen."], "answer": "Dad wants Rob to do something."}
      ],
      "0.14": [
        {"prompt": "What does the notice say?", "passage": "PEOPLE WALKING DOGS. NO MORE THAN 3 DOGS PER PERSON.", "image": "images/a2-reading-p1/t14-q1.jpg", "options": ["Dogs are not allowed because there are people walking.", "You cannot walk with 4 dogs.", "Every person must have 3 dogs."], "answer": "You cannot walk with 4 dogs."},
        {"prompt": "What does the notice say?", "passage": "Dave, I have tickets for the game tomorrow. Do you want to come with me? Sam.", "image": "images/a2-reading-p1/t14-q2.jpg", "options": ["Sam wants to do something with a friend.", "Sam wants Dave to give him some tickets.", "Dave wants to play a game with Sam."], "answer": "Sam wants to do something with a friend."},
        {"prompt": "What does the notice say?", "passage": "All swimmers must wear a hat in the pool.", "image": "images/a2-reading-p1/t14-q3.jpg", "options": ["You can wear a hat in the pool if you want.", "Swimmers are given hats for the pool.", "You cannot swim without covering your head."], "answer": "You cannot swim without covering your head."},
        {"prompt": "What does the notice say?", "passage": "Don, I found the sunglasses you were looking for. I left them on your bed. Mum.", "image": "images/a2-reading-p1/t14-q4.jpg", "options": ["Don had lost something.", "Mum has found her sunglasses.", "Don left his sunglasses on the bed."], "answer": "Don had lost something."},
        {"prompt": "What does the notice say?", "passage": "FRESH FISH ON TUESDAYS AND FRIDAYS.", "image": "images/a2-reading-p1/t14-q5.jpg", "options": ["You can get fresh fish here once a week.", "Fresh fish is always available here.", "They have good food here on two days."], "answer": "They have good food here on two days."},
        {"prompt": "What does the notice say?", "passage": "Phil, Could you help me with my homework? I have to finish it tonight. Charlie", "image": "images/a2-reading-p1/t14-q6.jpg", "options": ["Phil wants help with his homework.", "Charlie is finding his work difficult.", "Charlie has finished his homework."], "answer": "Charlie is finding his work difficult."}
      ],
      "0.15": [
        {"prompt": "What does the notice say?", "passage": "Please show your passport when asked.", "image": "images/a2-reading-p1/t15-q1.jpg", "options": ["Show your passport here.", "Ask here if you lose your passport.", "You need to carry your passport with you."], "answer": "You need to carry your passport with you."},
        {"prompt": "What does the notice say?", "passage": "Sally, I can't find my new shoes. Have you seen them? Monica.", "image": "images/a2-reading-p1/t15-q2.jpg", "options": ["Monica has Sally’s new shoes.", "Monica wants Sally to tell her something.", "Sally hasn’t seen Monica’s new shoes."], "answer": "Monica wants Sally to tell her something."},
        {"prompt": "What does the notice say?", "passage": "Park closed for cleaning until Thursday.", "image": "images/a2-reading-p1/t15-q3.jpg", "options": ["People are working in the park.", "The park will be closed after Thursday.", "They will be cleaning the park on Thursday."], "answer": "People are working in the park."},
        {"prompt": "What does the notice say?", "passage": "John, Go into town and get your sister a nice present for her birthday. Don't forget. Mum.", "image": "images/a2-reading-p1/t15-q4.jpg", "options": ["Mum is in town to buy John a nice present.", "John has to remember to do something.", "John’s sister is getting him a nice present."], "answer": "John has to remember to do something."},
        {"prompt": "What does the notice say?", "passage": "Please leave dirty towels on the floor for changing.", "image": "images/a2-reading-p1/t15-q5.jpg", "options": ["Guests will get something clean.", "All towels should be left on the floor for changing.", "The towels on the floor are clean."], "answer": "Guests will get something clean."},
        {"prompt": "What does the notice say?", "passage": "Ray, I'll be home late. Order pizza for your dinner. There's money on the table. Mum.", "image": "images/a2-reading-p1/t15-q6.jpg", "options": ["Ray will be home late.", "Ray’s mum wants money for the pizza.", "Ray’s mum will not cook his food."], "answer": "Ray’s mum will not cook his food."}
      ],
      "0.16": [
        {"prompt": "What does the notice say?", "passage": "Notice. No ball games or dogs allowed on the grass.", "image": "images/a2-reading-p1/t16-q1.jpg", "options": ["This is a good place to play ball with your dog.", "This is a good place to walk the dog, but without the ball.", "You can’t go here with your dog."], "answer": "You can’t go here with your dog."},
        {"prompt": "What does the notice say?", "passage": "Monday swimming session. Training will start at 7 p.m. Latecomers will not be allowed to train.", "image": "images/a2-reading-p1/t16-q2.jpg", "options": ["You should try to be on time, but a little late is not a problem.", "Training has been delayed.", "You must be on time if you want to train."], "answer": "You must be on time if you want to train."},
        {"prompt": "What does the notice say?", "passage": "Fire risk. All campers are respectfully reminded that fires are prohibited in all areas of the campsite.", "image": "images/a2-reading-p1/t16-q3.jpg", "options": ["A little fire is acceptable if you take precautions.", "You cannot have any kind of fire here.", "You can only make a fire in some areas."], "answer": "You cannot have any kind of fire here."},
        {"prompt": "What does the notice say?", "passage": "Johnny, I've gone to see your sister's teacher, so you'll have to make your own dinner. Sorry! Mum.", "image": "images/a2-reading-p1/t16-q4.jpg", "options": ["Mum has gone to see a teacher.", "Mum wants to see Johnny’s teacher.", "Mum spoke to Johnny’s teacher today."], "answer": "Mum has gone to see a teacher."},
        {"prompt": "What does the notice say?", "passage": "For sale. Skateboard as new. 6 months old. Price negotiable. If interested call Maggy on 842351 after 6 p.m.", "image": "images/a2-reading-p1/t16-q5.jpg", "options": ["Maggy wants to sell a new skateboard.", "Maggy wants to borrow a skateboard.", "Maggy wants to sell a skateboard which isn’t new."], "answer": "Maggy wants to sell a skateboard which isn’t new."},
        {"prompt": "What does the notice say?", "passage": "Caution. Drivers must slow down. Road works 100m ahead.", "image": "images/a2-reading-p1/t16-q6.jpg", "options": ["Drivers must drive slowly for 100m.", "Drivers will have to stop in 100m.", "Drivers will need to reduce their speed in 100m."], "answer": "Drivers will need to reduce their speed in 100m."}
      ],
      "0.17": [
        {"prompt": "What does the notice say?", "passage": "NOTICE. CHILDREN UNDER THE AGE OF 10 MUST NOT USE THIS LIFT UNLESS ACCOMPANIED BY AN ADULT.", "image": "images/a2-reading-p1/t17-q1.jpg", "options": ["Adults can only use the lift if they have children with them.", "Children can only use the lift if they have an adult with them.", "Children are not allowed to use this lift."], "answer": "Children can only use the lift if they have an adult with them."},
        {"prompt": "What does the notice say?", "passage": "No smoking. Clients are reminded that smoking is prohibited inside the restaurant.", "image": "images/a2-reading-p1/t17-q2.jpg", "options": ["Smokers can smoke inside if it’s raining.", "Smokers have to smoke outside even if it’s raining.", "Smokers are not allowed to smoke anywhere."], "answer": "Smokers have to smoke outside even if it’s raining."},
        {"prompt": "What does the notice say?", "passage": "Notice. This is private property. Trespassers will be prosecuted.", "image": "images/a2-reading-p1/t17-q3.jpg", "options": ["Anyone can come onto this land.", "You have to pay to come in.", "People who come here without permission will be punished."], "answer": "People who come here without permission will be punished."},
        {"prompt": "What does the notice say?", "passage": "Lilly, I've gone to the shops to get some eggs. I won't be long. Make yourself a cup of tea and put your feet up. Mum.", "image": "images/a2-reading-p1/t17-q4.jpg", "options": ["Mum has gone to buy some eggs.", "Mum wants Lilly to go and buy some eggs.", "Mum bought some eggs earlier and now needs a cup of tea."], "answer": "Mum has gone to buy some eggs."},
        {"prompt": "What does the notice say?", "passage": "Charity request. Please donate all unwanted clothes by putting them in the plastic bag provided.", "image": "images/a2-reading-p1/t17-q5.jpg", "options": ["You are supposed to put old clothes in a bag and leave it for collection.", "You are supposed to give new clothes not old clothes.", "You are supposed to give money not clothes."], "answer": "You are supposed to put old clothes in a bag and leave it for collection."},
        {"prompt": "What does the notice say?", "passage": "From Jane. To Bill. Have you forgotten mum's birthday again? I got a present from you for her and you owe me money. Looking forward to collecting soon. Love.", "image": "images/a2-reading-p1/t17-q6.jpg", "options": ["Jane needs some money to buy a present.", "Jane needs some money for a present she has already bought.", "Jane doesn’t want any money."], "answer": "Jane needs some money for a present she has already bought."}
      ],
      "0.18": [
        {"prompt": "What does the notice say?", "passage": "Information. This week's film is The Bourne Ultimatum. Show starts at 7.30 p.m. Admission free.", "image": "images/a2-reading-p1/t18-q1.jpg", "options": ["You have to be a student to see the film.", "You can’t see the film if you are late.", "You don’t have to pay to see the film."], "answer": "You don’t have to pay to see the film."},
        {"prompt": "What does the notice say?", "passage": "NOTICE. THE USE OF MOBILE PHONES IS PROHIBITED DURING LECTURES. ANY USE WILL RESULT IN THE CONFISCATION OF THE PHONE.", "image": "images/a2-reading-p1/t18-q2.jpg", "options": ["You can only use your phone if it is an emergency.", "You can only receive calls.", "You cannot use your phone for any reason."], "answer": "You cannot use your phone for any reason."},
        {"prompt": "What does the notice say?", "passage": "Please remember running in the corridors is not allowed.", "image": "images/a2-reading-p1/t18-q3.jpg", "options": ["You can only walk in the corridors.", "You can only run if you are late for class.", "You can run if there is no teacher there."], "answer": "You can only walk in the corridors."},
        {"prompt": "What does the notice say?", "passage": "NOTICE. This path is for pedestrians only. Cyclists must use the designated cycle lane.", "image": "images/a2-reading-p1/t18-q4.jpg", "options": ["You can only cycle here if there are no pedestrians.", "Only children can cycle here.", "You can walk but not cycle here."], "answer": "You can walk but not cycle here."},
        {"prompt": "What does the notice say?", "passage": "Sam, I can't come to the match with you on Saturday. How about next week? Sorry mate. Chris.", "image": "images/a2-reading-p1/t18-q5.jpg", "options": ["Chris is busy next week but free this week.", "Chris is busy this week but free the next week.", "Chris is busy this week and next week."], "answer": "Chris is busy this week but free the next week."},
        {"prompt": "What does the notice say?", "passage": "British Rail. We apologise for delays caused by maintenance work, and would like to thank all passengers for their patience.", "image": "images/a2-reading-p1/t18-q6.jpg", "options": ["The company is sorry for recent delays.", "The company denies there were any delays.", "The company denies responsibility for any delays."], "answer": "The company is sorry for recent delays."}
      ],
      "0.19": [
        {"prompt": "What does the notice say?", "passage": "Warning. The food in this container must be eaten within 6 hours of opening. Do not re-freeze.", "image": "images/a2-reading-p1/t19-q1.jpg", "options": ["You cannot eat this food after 6 hours of opening this container.", "You must freeze the food in this container quickly if you don’t finish it.", "You cannot keep this container for more than 6 hours unless you open it."], "answer": "You cannot eat this food after 6 hours of opening this container."},
        {"prompt": "What does the notice say?", "passage": "Tickets wanted. Top prices paid for tickets for Saturday's home match. Contact Joe on 872917.", "image": "images/a2-reading-p1/t19-q2.jpg", "options": ["Joe wants to sell his tickets.", "Joe wants to buy some tickets.", "Joe wants to exchange his tickets."], "answer": "Joe wants to buy some tickets."},
        {"prompt": "What does the notice say?", "passage": "Reward. Silver bracelet lost in the school canteen on Monday. A lot of sentimental value. There is a reward of 50 pounds for its return. Please call 614217 with any information.", "image": "images/a2-reading-p1/t19-q3.jpg", "options": ["Someone will give you a bracelet if you give them 50 pounds.", "Someone will give you 50 pounds if you give them a bracelet.", "Someone bought a bracelet for 50 pounds."], "answer": "Someone will give you 50 pounds if you give them a bracelet."},
        {"prompt": "What does the notice say?", "passage": "Notice. Please return your dirty dishes and your tray to the trolley after completing your meal. Thank you.", "image": "images/a2-reading-p1/t19-q4.jpg", "options": ["You must put your dirty dishes on the trolley.", "You must not put your dirty dishes on the trolley.", "You must not put your tray on the trolley."], "answer": "You must put your dirty dishes on the trolley."},
        {"prompt": "What does the notice say?", "passage": "Sue, Amy called. Wanted to know if you wanted to go to Sam's party on Saturday. Call her on 651978.", "image": "images/a2-reading-p1/t19-q5.jpg", "options": ["Amy doesn’t want to go to the party.", "Amy wants to know if Sue wants to go to the party.", "Amy wants Sam to come to her party."], "answer": "Amy wants to know if Sue wants to go to the party."},
        {"prompt": "What does the notice say?", "passage": "Mum, I'm having a great time in Italy. We went sightseeing yesterday and saw some really beautiful buildings. Going shopping tomorrow. Can't wait! I'll get you something nice. Lots of love Dianne.", "image": "images/a2-reading-p1/t19-q6.jpg", "options": ["Dianne is not very keen on shopping.", "Dianne is taking her mum shopping.", "Dianne will buy something for her mother."], "answer": "Dianne will buy something for her mother."}
      ],
      "0.20": [
        {"prompt": "What does the notice say?", "passage": "Dogs are not allowed on this beach. Owners allowing their dogs to soil this beach will be liable to a fine of 100 pounds.", "image": "images/a2-reading-p1/t20-q1.jpg", "options": ["Dogs can only use this beach sometimes.", "Dogs may not use this beach at any time.", "Dogs can use the beach if their owners pay 100 pounds."], "answer": "Dogs may not use this beach at any time."},
        {"prompt": "What does the notice say?", "passage": "No pizza home delivery. We regret to inform our customers that for the next few months we are unable to offer a home delivery service for our pizzas.", "image": "images/a2-reading-p1/t20-q2.jpg", "options": ["There will be no charge for pizza home delivery.", "You get one free pizza with every order.", "Pizzas cannot be delivered."], "answer": "Pizzas cannot be delivered."},
        {"prompt": "What does the notice say?", "passage": "All students must show their student discount cards when paying for their bus tickets. No discount will be possible if a card cannot be shown.", "image": "images/a2-reading-p1/t20-q3.jpg", "options": ["Students get a discount if they show their cards.", "Students always get a discount.", "Students only get a discount if they buy a return ticket."], "answer": "Students get a discount if they show their cards."},
        {"prompt": "What does the notice say?", "passage": "To English teacher. I'm sorry I missed my class yesterday. My bus didn't arrive. I hope you are not angry with me. I will definitely come on time next week. Juan.", "image": "images/a2-reading-p1/t20-q4.jpg", "options": ["Juan will come next week.", "Juan doesn’t want to come anymore.", "Juan came, but the teacher wasn’t available."], "answer": "Juan will come next week."},
        {"prompt": "What does the notice say?", "passage": "These doors must only be used in an emergency.", "image": "images/a2-reading-p1/t20-q5.jpg", "options": ["You can use these doors anytime.", "You can never use these doors.", "You can use these doors sometimes."], "answer": "You can use these doors sometimes."},
        {"prompt": "What does the notice say?", "passage": "City Kitchens. We work hard to make our food perfect. If there is a problem, please contact us.", "image": "images/a2-reading-p1/t20-q6.jpg", "options": ["The company is apologising for a problem.", "The company denies responsibility for the problem.", "The company wants to know if there is a problem."], "answer": "The company wants to know if there is a problem."}
      ],
      "0.21": [
        {"prompt": "What does the notice say?", "passage": "Hi Dave, I hope you can still play football today. The time of the game has changed to 5.00 p.m. See you there. Mike", "image": "images/a2-reading-p1/t21-q1.jpg", "options": ["Dave and Mike will go to the game together.", "Mike thinks Dave wants to change the time of the game.", "Mike wants Dave to know the time of the game."], "answer": "Mike wants Dave to know the time of the game."},
        {"prompt": "What does the notice say?", "passage": "WANTED: Cleaner. No experience needed. Must be hard worker. Phone: 07654 321111.", "image": "images/a2-reading-p1/t21-q2.jpg", "options": ["Somebody wants a cleaner with no experience.", "Somebody wants a cleaner and experience is not important.", "Somebody wants a hard-working cleaner with no experience."], "answer": "Somebody wants a cleaner and experience is not important."},
        {"prompt": "What does the notice say?", "passage": "To: Diana. From: Ruth. Diana, Sorry, I will be late for our meeting today. Please start the meeting without me and I will join you when I can. Ruth", "image": "images/a2-reading-p1/t21-q3.jpg", "options": ["Ruth will come to the meeting after it starts.", "Ruth wants Diana to wait for her before the meeting.", "Ruth will start the meeting later than she planned to start it."], "answer": "Ruth will come to the meeting after it starts."},
        {"prompt": "What does the notice say?", "passage": "Special Supermarket Offer! Today only! 5 bananas for £2. Offer ends at 5 p.m.", "image": "images/a2-reading-p1/t21-q4.jpg", "options": ["After 5 p.m. bananas will be more expensive.", "You can only buy bananas today.", "Before 5 p.m. there is no special offer."], "answer": "After 5 p.m. bananas will be more expensive."},
        {"prompt": "What does the notice say?", "passage": "Henry, I forgot eggs. We don't need many, but I want you to bake a cake. Can you get some on your way home? Monika", "image": "images/a2-reading-p1/t21-q5.jpg", "options": ["Monika wants to bake a cake.", "Monika wants Henry to buy eggs.", "Monika doesn’t need eggs."], "answer": "Monika wants Henry to buy eggs."},
        {"prompt": "What does the notice say?", "passage": "LATE NIGHT SHOPPING! Until 8 p.m. in the week and until 10 p.m. at the weekend.", "image": "images/a2-reading-p1/t21-q6.jpg", "options": ["On Mondays you can shop at 9 p.m.", "On Fridays you can only shop after 8 p.m.", "On Saturdays and Sundays you can shop at 9 p.m."], "answer": "On Saturdays and Sundays you can shop at 9 p.m."}
      ],
      "0.22": [
        {"prompt": "What does the notice say?", "passage": "Joe, I phoned the ticket office and booked tickets for the play on Saturday. Could you get them on your way home from work tonight?", "image": "images/a2-reading-p1/t22-q1.jpg", "options": ["Joe will get the tickets at the ticket office on Saturday.", "Joe can book tickets for the play on Saturday.", "Joe can get the tickets before the play on Saturday."], "answer": "Joe can get the tickets before the play on Saturday."},
        {"prompt": "What does the notice say?", "passage": "Staff must have their identity cards with them at all times in the building.", "image": "images/a2-reading-p1/t22-q2.jpg", "options": ["Staff mustn’t go into the building without their cards.", "Staff don’t need their cards when they are in the building.", "Staff need to have their cards in some places in the building."], "answer": "Staff mustn’t go into the building without their cards."},
        {"prompt": "What does the notice say?", "passage": "Wednesday's dance class will take place in Studio 5 this week, not 2.", "image": "images/a2-reading-p1/t22-q3.jpg", "options": ["The time of the dance class has changed.", "The place of the dance class has changed.", "The day of the dance class has changed."], "answer": "The place of the dance class has changed."},
        {"prompt": "The person who reads this should …", "passage": "I'll be late home today. Please prepare dinner. The chicken and potatoes are in the fridge. They must go in the oven for 40 minutes.", "image": "images/a2-reading-p1/t22-q4.jpg", "options": ["put the food in the oven after 40 minutes", "choose what food from the fridge to eat for dinner", "cook the evening meal in the oven"], "answer": "cook the evening meal in the oven"},
        {"prompt": "What does the notice say?", "passage": "Subject: Office kitchen. Please label all food boxes in the fridge with your name. Don't leave anything in the fridge for more than a week.", "image": "images/a2-reading-p1/t22-q5.jpg", "options": ["People can’t leave their food in the fridge for a long time.", "People can keep food in the fridge for more than a week.", "People must write what is in their food boxes."], "answer": "People can’t leave their food in the fridge for a long time."},
        {"prompt": "What does the notice say?", "passage": "Is your appointment more than 15 minutes late? Please inform staff at the desk.", "image": "images/a2-reading-p1/t22-q6.jpg", "options": ["You must wait for 15 minutes to get an appointment.", "You shouldn’t wait for more than 15 minutes.", "You should ask the staff for a 15-minute appointment."], "answer": "You shouldn’t wait for more than 15 minutes."}
      ],
      "0.23": [
        {"prompt": "What does the notice say?", "passage": "Hi Jane, I'll be home late tonight. Can you cook? Or I can get something on the way home. Fish and chips? Michael", "image": "images/a2-reading-p1/t23-q1.jpg", "options": ["Michael wants Jane to cook fish and chips.", "Michael wants to eat fish and chips on the way home.", "Michael offers to buy fish and chips for dinner."], "answer": "Michael offers to buy fish and chips for dinner."},
        {"prompt": "What does the notice say?", "passage": "High-speed internet offer: Buy for 12 months and pay half-price! Offer ends soon.", "image": "images/a2-reading-p1/t23-q2.jpg", "options": ["You get a special price on six months of internet.", "You get a better price if you buy internet for a year.", "You don’t have to decide quickly."], "answer": "You get a better price if you buy internet for a year."},
        {"prompt": "What does the notice say?", "passage": "Mark, Sorry I missed you. I had to go out to my mother's house. Can we do it tomorrow? Same time and place? Hannah", "image": "images/a2-reading-p1/t23-q3.jpg", "options": ["Hannah wants to meet Mark at her mother’s house tomorrow.", "Hannah misses Mark and wants to go to his house.", "Mark went to Hannah’s house but she was not at home."], "answer": "Mark went to Hannah’s house but she was not at home."},
        {"prompt": "What does the notice say?", "passage": "STAFF PARKING ONLY. For extra spaces and student parking, turn left.", "image": "images/a2-reading-p1/t23-q4.jpg", "options": ["This is the only place where staff can park.", "Extra space is only for students.", "Turn left if you are staff and the car park is full."], "answer": "Turn left if you are staff and the car park is full."},
        {"prompt": "What does the notice say?", "passage": "Hello, Is your bike still for sale? I'm interested in it if it doesn't need any work and I can test ride it. Regards, Ben", "image": "images/a2-reading-p1/t23-q5.jpg", "options": ["Ben wants to see if he likes the bike.", "Ben doesn’t need the bike for work.", "Ben can test the bike."], "answer": "Ben wants to see if he likes the bike."},
        {"prompt": "What does the notice say?", "passage": "To: Joseph. From: Briony. Dear Joseph, I'm unhappy that you were late a second time this week. Please make an appointment with Jenny to speak to me. Regards, Briony", "image": "images/a2-reading-p1/t23-q6.jpg", "options": ["Briony will be unhappy if Joseph is late for a second time this week.", "Briony wants Joseph to explain to her why he was late.", "Joseph must explain why he was late to Jenny."], "answer": "Briony wants Joseph to explain to her why he was late."}
      ],
      "0.24": [
        {"prompt": "What does the notice say?", "passage": "From: Sofia. To: David. Hi from Oslo! I'm having such fun skiing in the mountains. Here are some photos I took. See you on Saturday!", "image": "images/a2-reading-p1/t24-q1.jpg", "options": ["Sofia is writing to ask David when he is free.", "Sofia is writing to send David some pictures.", "Sofia is writing to tell David where she is going on holiday."], "answer": "Sofia is writing to send David some pictures."},
        {"prompt": "What does the notice say?", "passage": "To: Paula. From: Ian. Call me this evening after your biology class. My mobile phone isn't working, so here's my landline: 067123456.", "image": "images/a2-reading-p1/t24-q2.jpg", "options": ["Ian wants Paula to call him at home.", "Ian wants Paula to call him on his mobile.", "Ian wants Paula to call him after his biology class."], "answer": "Ian wants Paula to call him at home."},
        {"prompt": "What does the notice say?", "passage": "Customers can apply to become gym members online. Please collect ID cards from the gym.", "image": "images/a2-reading-p1/t24-q3.jpg", "options": ["People can get their gym ID cards online.", "People can apply to become members on the internet.", "People can only apply for membership at the gym."], "answer": "People can apply to become members on the internet."},
        {"prompt": "George should …", "passage": "Hi George, The new technology centre is opening this weekend. I wonder if it will have cool things. Let me know before Friday. Kelly", "image": "images/a2-reading-p1/t24-q4.jpg", "options": ["visit the technology centre at the weekend", "tell Kelly if the technology centre is open this weekend", "write back to Kelly before Friday"], "answer": "write back to Kelly before Friday"},
        {"prompt": "What does the notice say?", "passage": "Sports store. All trainers half price! New season football kit in! New sports equipment!", "image": "images/a2-reading-p1/t24-q5.jpg", "options": ["You pay less for all clothes at the store.", "You can only buy trainers at the store.", "You can find new football clothes at the store."], "answer": "You can find new football clothes at the store."},
        {"prompt": "What does the notice say?", "passage": "Weekly meeting. Change of day and time: Tuesday, not Monday. Be there at 9.30 a.m.!", "image": "images/a2-reading-p1/t24-q6.jpg", "options": ["The meeting is on Monday at 9.30 a.m.", "The meeting doesn’t usually start at 9.30 a.m.", "There is a meeting every Tuesday morning."], "answer": "The meeting doesn’t usually start at 9.30 a.m."}
      ],
      "0.25": [
        {"prompt": "What does the notice say?", "passage": "Hi Jon, Sorry to hear you can't make today's meeting. Shall we try for tomorrow? What about after the business lunch at 3.00 p.m.? Hank", "image": "images/a2-reading-p1/t25-q1.jpg", "options": ["Hank is inviting Jon to a business lunch.", "Hank is busy today and wants to change the meeting time.", "Hank is suggesting a new time for the meeting."], "answer": "Hank is suggesting a new time for the meeting."},
        {"prompt": "What does the notice say?", "passage": "DO NOT ENTER! Staff and business visitors only. No customers past this sign.", "image": "images/a2-reading-p1/t25-q2.jpg", "options": ["Nobody can enter here.", "Some people can enter here.", "Customers can go past this sign."], "answer": "Some people can enter here."},
        {"prompt": "What does the notice say?", "passage": "To: Janet. From: Tina. Dear Janet, Michael's sick. Could you take notes at the meeting? I know you're busy, so it's OK to say no. Regards, Tina", "image": "images/a2-reading-p1/t25-q3.jpg", "options": ["Janet is busy and cannot take notes at the meeting.", "Michael is sick and cannot take notes at the meeting.", "Tina thinks Janet can take notes at the meeting."], "answer": "Michael is sick and cannot take notes at the meeting."},
        {"prompt": "What does the notice say?", "passage": "FOR SALE: PIANO. Perfect working order. Beautiful sound. Some small marks. Call: 0777654321.", "image": "images/a2-reading-p1/t25-q4.jpg", "options": ["The piano is nearly as good as new.", "The piano is as beautiful as a new one.", "Someone will deliver the piano if you call this number."], "answer": "The piano is nearly as good as new."},
        {"prompt": "What does the notice say?", "passage": "Hi Sissie, Guess what! Cindy's coming back to town! She's arriving at 5 and then we're getting something to eat. Want to join us? Tracy", "image": "images/a2-reading-p1/t25-q5.jpg", "options": ["Cindy is coming to town for the first time.", "Tracy and Sissie are getting something to eat at five.", "Tracy is inviting Sissie for a meal."], "answer": "Tracy is inviting Sissie for a meal."},
        {"prompt": "What does the notice say?", "passage": "ZOO. Under 14s have to be with an adult. School groups must take guided tour.", "image": "images/a2-reading-p1/t25-q6.jpg", "options": ["A fourteen-year-old cannot go to the zoo without an adult.", "A school group cannot visit the zoo with a guide.", "A school group can only visit the zoo if they have a tour."], "answer": "A school group can only visit the zoo if they have a tour."}
      ],
      "1.1": [
        {"prompt": "Who has some work to do?", "passage": "A – Ralph\nChristmas is a month away and I have a major problem. I have not bought any presents for anybody and I have no idea what to get for my family. I’ve been thinking for a while, but they all have all the things I thought of. I could ask them, but then it wouldn’t be a surprise. I’m not sure what to do. I might ask my big sister to help, because she never seems to have this problem. She also doesn’t leave things for the last moment as I do.\n\nB – Bill\nI love Christmas because everything I enjoy happens at the same time. I have loads of cousins, and we never see each other, except at Christmas, when they all come to visit us. I don’t have to worry about school for a few weeks, which is great, and everybody gives me gifts which is also something I really enjoy. It’s my favourite time of the year.\n\nC – Benny\nChristmas for me is special because I like to sing Christmas carols. I have a good voice and I sing in the choir, but the atmosphere at Christmas is very special. All my friends meet up and we all have our warm clothes on and we go from house to house singing these beautiful songs. It’s great. Very often the people in the houses come out and join in the singing with us. We also get money as tips which we give to charity. I love this time of the year.", "options": ["Ralph", "Bill", "Benny"], "answer": "Ralph"},
        {"prompt": "Who helps collect money for good causes?", "options": ["Ralph", "Bill", "Benny"], "answer": "Benny"},
        {"prompt": "Who enjoys big family gatherings?", "options": ["Ralph", "Bill", "Benny"], "answer": "Bill"},
        {"prompt": "Who is thinking of asking a family member for assistance?", "options": ["Ralph", "Bill", "Benny"], "answer": "Ralph"},
        {"prompt": "Who enjoys a break from the normal routine?", "options": ["Ralph", "Bill", "Benny"], "answer": "Bill"},
        {"prompt": "Who likes singing in a group?", "options": ["Ralph", "Bill", "Benny"], "answer": "Benny"},
        {"prompt": "Who is not as organized as a family member?", "options": ["Ralph", "Bill", "Benny"], "answer": "Ralph"}
      ],
      "1.2": [
        {"prompt": "Who is very keen to do something?", "passage": "A – Bob\nWe have an end-of-term trip every year and our teacher likes to take us to a museum. The first time was quite interesting because everything was new and strange. We have now been to the same museum four times and it is so boring. I wish he would think of somewhere else to take us. I wouldn’t mind another museum, but not the same one. Some of us are thinking of telling him how we feel.\n\nB – Angela\nNot long ago, a new museum opened in our town and it’s quite special because it has things from ancient Egypt. I have visited it three times and some of the things there are really interesting. My friends don’t think so. They can’t understand why I’m interested in some old books or some stone statues, but I don’t see them like that. I think of the people who wrote those books, and the kinds of things they did with their lives. It’s all very real for me.\n\nC – Annie\nIt’s my birthday next week, and Dad said he would take us all to the science museum in our city. There are working models of some of the most important scientific inventions, and I can’t wait to have a go. They also have meetings where you can do interesting scientific experiments and I’ve put my name down for those. Science is my favourite subject at school, and I love visiting this museum.", "options": ["Bob", "Angela", "Annie"], "answer": "Annie"},
        {"prompt": "Who wants their teacher to have another idea?", "options": ["Bob", "Angela", "Annie"], "answer": "Bob"},
        {"prompt": "Who likes doing experiments?", "options": ["Bob", "Angela", "Annie"], "answer": "Annie"},
        {"prompt": "Who has different opinions from their friends?", "options": ["Bob", "Angela", "Annie"], "answer": "Angela"},
        {"prompt": "Who has been promised an interesting trip?", "options": ["Bob", "Angela", "Annie"], "answer": "Annie"},
        {"prompt": "Who liked an activity the first time they did it?", "options": ["Bob", "Angela", "Annie"], "answer": "Bob"},
        {"prompt": "Who has a very good imagination?", "options": ["Bob", "Angela", "Annie"], "answer": "Angela"}
      ],
      "1.3": [
        {"prompt": "Whose parents were worried about them when they were young?", "passage": "A – Marga\nMy mother and father were afraid I might be bullied at school, so when I was young, they put me in the local karate club. It was quite hard at first, as I had to learn lots of difficult moves, but I slowly got better and I started to enjoy the classes. I also made some new friends, and was always excited to go to class. Now, I enter competitions and I often win, which feels great.\n\nB – Charlie\nI used to do taekwondo, but I didn’t really enjoy it, and I thought that karate might be better. So, I decided to try karate, but I wanted to continue with taekwondo as well. My taekwondo instructor discovered this and was very unhappy because he didn’t want me to do both activities. Finally he was so angry with me that I had to leave his group. I think his attitude was silly, because people should be able to do any activities they want to.\n\nC – Tim\nI’ve been doing karate for a long time, but when people find out what I do, they think that I really enjoy fighting. But the opposite is true, and I’ve never been in a fight. I love the movements and I really enjoy doing this sport! The good thing about karate is that you learn how to defend yourself in a fight, but really, nobody wants to fight with you because they know they will lose.", "options": ["Marga", "Charlie", "Tim"], "answer": "Marga"},
        {"prompt": "Whose teacher wasn't pleased with their decision to try something new?", "options": ["Marga", "Charlie", "Tim"], "answer": "Charlie"},
        {"prompt": "Who wanted to do more than one activity?", "options": ["Marga", "Charlie", "Tim"], "answer": "Charlie"},
        {"prompt": "Who doesn't have trouble with people because of the activity they do?", "options": ["Marga", "Charlie", "Tim"], "answer": "Tim"},
        {"prompt": "Who enjoys the feeling they get when they win?", "options": ["Marga", "Charlie", "Tim"], "answer": "Marga"},
        {"prompt": "Who stopped doing an activity?", "options": ["Marga", "Charlie", "Tim"], "answer": "Charlie"},
        {"prompt": "Who thinks people don't understand their reasons for doing the activity?", "options": ["Marga", "Charlie", "Tim"], "answer": "Tim"}
      ],
      "1.4": [
        {"prompt": "Who started skiing recently?", "passage": "A – Helen\nI live in a cold country which has lots of big mountains, so all the kids belong to ski clubs and spend every weekend in winter skiing. I have been skiing since I was little, and now I’m very good. We have started competing and I usually win, which feels fantastic. My friends try to beat me, and we are all very competitive, but I’m just too good.\n\nB – Jim\nLast winter my family decided to go on holiday to a place in the mountains, and I was given the chance of learning how to ski. I had never done it before, but it looked quite easy. I was put into a group of kids like me, and we had a friendly teacher. I spent the first day falling over all the time, but I didn’t mind. Finally, after about three days, I was skiing quite well, and I could go from the top of the mountain to the bottom. My family was really proud of me.\n\nC – Ronny\nEverybody in my family knows how to ski, because we go to the same ski station every winter. I decided I wanted to be different, so I bought a snowboard and decided to teach myself. It was more difficult than I thought it would be, but I soon got the hang of it. Now I can snowboard like a professional, and I can go faster than my family, which they are not very happy about.", "options": ["Helen", "Jim", "Ronny"], "answer": "Jim"},
        {"prompt": "Who is proud of their abilities?", "options": ["Helen", "Jim", "Ronny"], "answer": "Helen"},
        {"prompt": "Who didn't do what their family did?", "options": ["Helen", "Jim", "Ronny"], "answer": "Ronny"},
        {"prompt": "Whose home is in a good place for skiing?", "options": ["Helen", "Jim", "Ronny"], "answer": "Helen"},
        {"prompt": "Whose achievements made their family happy?", "options": ["Helen", "Jim", "Ronny"], "answer": "Jim"},
        {"prompt": "Who has upset their family?", "options": ["Helen", "Jim", "Ronny"], "answer": "Ronny"},
        {"prompt": "Who learnt an activity without a teacher?", "options": ["Helen", "Jim", "Ronny"], "answer": "Ronny"}
      ],
      "1.5": [
        {"prompt": "Who is encouraged by people to do an activity?", "passage": "A – Paul\nI have always wanted to learn to dance, but I never told anyone about it because I thought my friends would laugh at me. They don’t think dancing is for real boys, not like rugby or football. The other day we had a visit at school from a salsa dancer who needed a volunteer and she chose me. She showed me some of the footwork, and I enjoyed it so much I decided to join her club.\n\nB – Alexia\nI go to a really strict school, and we have loads of homework every day. When I finish studying, I’m usually exhausted, and there’s only one way for me to relax, I go dancing. I belong to a special dance club and we do modern dance where we create our own movements depending on how we feel. Within a few minutes of starting, all my stress disappears and I feel great.\n\nC – Sandra\nMy older sister has been dancing for a few years and belongs to a line dancing club. This is where loads of people dance together as a group to some really exciting country music. I sometimes go along to watch, but I’ve never had the courage to join in. People ask me to get involved, but I can’t do it, even though I really want to. Then when I go home, I do all the steps in my bedroom, because I feel better when I’m alone.", "options": ["Paul", "Alexia", "Sandra"], "answer": "Sandra"},
        {"prompt": "Who prefers to dance with nobody around?", "options": ["Paul", "Alexia", "Sandra"], "answer": "Sandra"},
        {"prompt": "Who kept something secret from their friends?", "options": ["Paul", "Alexia", "Sandra"], "answer": "Paul"},
        {"prompt": "Who uses dance to relieve stress?", "options": ["Paul", "Alexia", "Sandra"], "answer": "Alexia"},
        {"prompt": "Whose family member dances in a group?", "options": ["Paul", "Alexia", "Sandra"], "answer": "Sandra"},
        {"prompt": "Who invents their own dance moves?", "options": ["Paul", "Alexia", "Sandra"], "answer": "Alexia"},
        {"prompt": "Who was asked to help in an activity?", "options": ["Paul", "Alexia", "Sandra"], "answer": "Paul"}
      ],
      "1.6": [
        {"prompt": "Who is part of a group which plays music?", "passage": "A – Danny\nI go running every morning, but I never leave without my music. I love running with my favourite sounds because music is very important in my life. I use music for everything, and when I study, I put the music on full blast. My parents think I’m crazy, but I don’t understand people who can do things without music. Life without music must be so boring.\n\nB – Lisa\nI started playing the flute when I was eight and then I learned the piano. Now I play the guitar and playing music is a vital part of my life. I play in the school orchestra and I hope to go to university to study music. All my friends are also musical and we have a lot of fun together with our instruments. I had a band for a while and we used to give concerts. I had to give it up because I needed the time for my studies, but I miss it.\n\nC – Raul\nI was asked to sing in my music class, and as soon as I opened my mouth, the whole class started laughing. I thought I had a good voice, and I love to hear myself sing in the shower. I know all the words to the best songs, but the people in my class think my voice is terrible. I will never sing in public again. It was so upsetting.", "options": ["Danny", "Lisa", "Raul"], "answer": "Lisa"},
        {"prompt": "Who does exercise with music?", "options": ["Danny", "Lisa", "Raul"], "answer": "Danny"},
        {"prompt": "Who enjoys singing when cleaning themselves?", "options": ["Danny", "Lisa", "Raul"], "answer": "Raul"},
        {"prompt": "Whose behaviour confuses their parents?", "options": ["Danny", "Lisa", "Raul"], "answer": "Danny"},
        {"prompt": "Who plays several instruments?", "options": ["Danny", "Lisa", "Raul"], "answer": "Lisa"},
        {"prompt": "Who had a humiliating experience?", "options": ["Danny", "Lisa", "Raul"], "answer": "Raul"},
        {"prompt": "Who is sad they don't do a particular activity anymore?", "options": ["Danny", "Lisa", "Raul"], "answer": "Lisa"}
      ],
      "1.7": [
        {"prompt": "Who is not impressed when out with friends?", "passage": "A – Phil\nMy favourite meal is pizza and I have tried all the different kinds of pizzas my local restaurant makes and my favourite is the one that has seafood on top. I have been to Italy with my family a few times, and tried their pizzas, but I actually prefer the pizzas my local restaurant makes. I usually have pizza at least once a week.\n\nB – Ellie\nEvery Sunday my family has take-away pizza and they all get excited while they wait for the man to arrive with their pizzas. I just don’t get it. I have a salad and I’m satisfied. I can’t understand how they can eat all that cheese and bread. I mean it’s so fattening and it’s bad for your health. I don’t even think pizza is that tasty. A good salad is much more enjoyable.\n\nC – Marta\nI’ve tried different pizzas over the years, but I have never tasted a pizza as good as the one my mother makes. As a treat, she makes me a pizza every Sunday, and they are so good. Sometimes I go out with my friends and they all order pizza, and I have one with them, but it’s so disappointing. I always end up comparing them to my mother’s pizzas, and there’s no comparison.", "options": ["Phil", "Ellie", "Marta"], "answer": "Marta"},
        {"prompt": "Who doesn't think pizza is very healthy?", "options": ["Phil", "Ellie", "Marta"], "answer": "Ellie"},
        {"prompt": "Who prefers local pizzas to Italian pizzas?", "options": ["Phil", "Ellie", "Marta"], "answer": "Phil"},
        {"prompt": "Who doesn't understand their family's behaviour?", "options": ["Phil", "Ellie", "Marta"], "answer": "Ellie"},
        {"prompt": "Who feels homemade pizza is the best?", "options": ["Phil", "Ellie", "Marta"], "answer": "Marta"},
        {"prompt": "Who is keen on salads?", "options": ["Phil", "Ellie", "Marta"], "answer": "Ellie"},
        {"prompt": "Who is very keen on pizzas with fish?", "options": ["Phil", "Ellie", "Marta"], "answer": "Phil"}
      ],
      "1.8": [
        {"prompt": "Who has different interests from their brother?", "passage": "A – Chris\nI got this new video game for my birthday and it’s fantastic. I can’t wait to get home after school to play it. I usually play it for about 4 hours a day. My mum and dad are not very happy about that because they want me to spend time with my friends, but I prefer playing my video game. Sometimes I feel sleepy in class because I played my game till quite late, and didn’t get much sleep.\n\nB – Andy\nI have a few friends and we play football whenever we can. My brother never comes out to play with us because he prefers his video game. I can’t understand that. I got a video game for Christmas, and it’s in my bedroom somewhere, unopened. I can’t understand people who waste their lives playing video games.\n\nC – Ken\nI love maths at school, and Dad got me this video game which teaches you maths by playing games. It’s really exciting and you learn a lot. I’m top of my class in maths, and it’s only because of the video game. I spend hours with it, but it’s not like studying. It’s a lot of fun, and sometimes my friends come and play it with me, but I always win.", "options": ["Chris", "Andy", "Ken"], "answer": "Andy"},
        {"prompt": "Whose parents are unhappy about something?", "options": ["Chris", "Andy", "Ken"], "answer": "Chris"},
        {"prompt": "Who never loses when playing with friends?", "options": ["Chris", "Andy", "Ken"], "answer": "Ken"},
        {"prompt": "Who doesn't socialise enough?", "options": ["Chris", "Andy", "Ken"], "answer": "Chris"},
        {"prompt": "Who hasn't opened a present yet?", "options": ["Chris", "Andy", "Ken"], "answer": "Andy"},
        {"prompt": "Who gets tired when they shouldn’t?", "options": ["Chris", "Andy", "Ken"], "answer": "Chris"},
        {"prompt": "Who has benefited at school because of an activity?", "options": ["Chris", "Andy", "Ken"], "answer": "Ken"}
      ],
      "1.9": [
        {"prompt": "Who has a family member who wins competitions?", "passage": "A – Steve\nMy big brother is the local swimming champion, and he started teaching me how to swim when I was really small, so swimming is something I find easy. I enjoy it a lot, and now I’ve begun to do competitions, and I win, which feels very exciting. My friends aren’t keen on swimming, which is very strange. They complain the water is too cold, and they can’t get the hang of what to do with their legs.\n\nB – Tania\nI have been doing synchronised swimming for a few years now, and it’s my favourite activity. I like swimming as part of a team with my fellow swimmers, and we travel to competitions. I admit having to be in the pool every morning at 6 for our daily training sessions is horrible, but I’m used to it now. If I didn’t have this activity in my life I’m sure I’d be really bored.\n\nC – Naomi\nWe do a lot of activities in school, but the absolute worst one is swimming. Our school has its own pool, so we turn up and get into our swimming costume and it’s always freezing. Then the teacher tells us to jump in and do 10 lengths of the pool. I can hardly do two, so the shouting starts and then I get nervous, and this carries on for an hour. I often get detention because of swimming. I hate it.", "options": ["Steve", "Tania", "Naomi"], "answer": "Steve"},
        {"prompt": "Who doesn't have to travel to swim?", "options": ["Steve", "Tania", "Naomi"], "answer": "Naomi"},
        {"prompt": "Who enjoys doing the sport with other people?", "options": ["Steve", "Tania", "Naomi"], "answer": "Tania"},
        {"prompt": "Who dislikes getting up early?", "options": ["Steve", "Tania", "Naomi"], "answer": "Tania"},
        {"prompt": "Who has recently started winning races?", "options": ["Steve", "Tania", "Naomi"], "answer": "Steve"},
        {"prompt": "Who gets punished because of this sport?", "options": ["Steve", "Tania", "Naomi"], "answer": "Naomi"},
        {"prompt": "Who doesn't understand why other people don't like the sport?", "options": ["Steve", "Tania", "Naomi"], "answer": "Steve"}
      ],
      "1.10": [
        {"prompt": "Who regularly gets into trouble?", "passage": "A – Ray\nI don’t study a lot, but it doesn’t seem to matter because I get great marks in all my tests, and I always have. My friends ask me how I do it, and I don’t really know. I pay attention in class when the teacher explains things, and if I don’t understand something, I ask. I also have a very good memory, so maybe that helps. Anyway, I don’t mind studying because I find the stuff we learn at school quite interesting.\n\nB – Tamara\nI’m always getting told off for not studying, but it’s just so boring. First we have to spend hours in school, listening to the teachers go on and on, and then they give us hours of homework to do. I hate studying. I can’t wait to leave school and get a job and start having some fun with my life. My friend is studying to be a hairdresser. That’s what I fancy doing, not algebra or the French revolution.\n\nC – Chloe\nI used to have problems at school. I studied a lot, but when the exams came, I used to get terrible marks. Then my sister spent some time with me and explained how to study correctly. Now I really enjoy revising and I get great marks. Her help made all the difference and I’m so grateful. Studying isn’t actually that difficult. You just have to be organized and concentrate.", "options": ["Ray", "Tamara", "Chloe"], "answer": "Tamara"},
        {"prompt": "Who doesn't forget things?", "options": ["Ray", "Tamara", "Chloe"], "answer": "Ray"},
        {"prompt": "Who was helped by a family member?", "options": ["Ray", "Tamara", "Chloe"], "answer": "Chloe"},
        {"prompt": "Who continually does well in tests?", "options": ["Ray", "Tamara", "Chloe"], "answer": "Ray"},
        {"prompt": "Who finds teachers boring?", "options": ["Ray", "Tamara", "Chloe"], "answer": "Tamara"},
        {"prompt": "Who wants to work in the beauty industry?", "options": ["Ray", "Tamara", "Chloe"], "answer": "Tamara"},
        {"prompt": "Who thinks studying is easy?", "options": ["Ray", "Tamara", "Chloe"], "answer": "Chloe"}
      ],
      "1.11": [
        {"prompt": "Who does another activity besides painting?", "passage": "A – Ralph\nI’ve been painting since I was eleven. I started because my sister used to paint, and I wanted to be like her. My teacher soon realised that I was quite good, and encouraged me by showing my paintings to the rest of the class. I won a prize for the best painting in the school competition when I was twelve. That’s when I started to have more confidence, more belief in myself, which I didn’t have when I started.\n\nB – Steve\nMy friend used to have a hobby where he carved things in soap. It looked quite easy, so I decided to have a go. I still carve sometimes, but then my interests moved on to painting. What I like best is being able to make something flat look realistic. Carving is different, because what you carve has to look right from all sides. I can disconnect and relax while focusing on my work.\n\nC – Josh\nI have been going to art school for about four years now, and I seem to be at the same stage I was at a couple of years ago. Things were different in the beginning. I applied the ideas my teacher explained, and I noticed an almost immediate improvement. But then I seemed to hit a brick wall. My teacher has noticed this, and we’ve talked about it, but I can’t seem to find a solution.", "options": ["Ralph", "Steve", "Josh"], "answer": "Steve"},
        {"prompt": "Who lacked confidence in the beginning?", "options": ["Ralph", "Steve", "Josh"], "answer": "Ralph"},
        {"prompt": "Who doesn't feel things are going well?", "options": ["Ralph", "Steve", "Josh"], "answer": "Josh"},
        {"prompt": "Who followed the footsteps of a family member?", "options": ["Ralph", "Steve", "Josh"], "answer": "Ralph"},
        {"prompt": "Whose skill earned an award?", "options": ["Ralph", "Steve", "Josh"], "answer": "Ralph"},
        {"prompt": "Who uses this activity to relieve stress?", "options": ["Ralph", "Steve", "Josh"], "answer": "Steve"},
        {"prompt": "Who has discussed a problem with another person?", "options": ["Ralph", "Steve", "Josh"], "answer": "Josh"}
      ],
      "1.12": [
        {"prompt": "Who relied on books to get better?", "passage": "A – Sally\nWhen I was about 8, I spent a lot of time with my grandfather, who was quite ill. He taught me how to play chess, and we spent some lovely hours engaged in battle. When he finally died, my love for the game got stronger, and I started spending time in the park on Sundays playing speed chess. Some may think it’s the same game as normal chess, but the thinking process is not the same.\n\nB – Oscar\nOne of the most popular clubs at school was chess club, and all my friends used to disappear, and go and play. I didn’t know how to, so I went to the library and took out all the reading material I could find to teach myself the game, because I didn’t want to make a fool of myself with my friends. It didn’t take long before I became quite good, and started beating my friends in chess club. I feel quite proud of myself for my achievements.\n\nC – Janet\nI have been playing chess for many years and realize that there is so much for me to learn. I get a lot of pleasure from teaching my daughter how to plan her moves and try to see what the other player is thinking. It’s a very powerful educational tool. She is only thirteen, but has already started winning competitions, which makes me feel very proud.", "options": ["Sally", "Oscar", "Janet"], "answer": "Oscar"},
        {"prompt": "Who helped another person improve?", "options": ["Sally", "Oscar", "Janet"], "answer": "Janet"},
        {"prompt": "Who likes playing the game outdoors?", "options": ["Sally", "Oscar", "Janet"], "answer": "Sally"},
        {"prompt": "Who learnt the game from a family member?", "options": ["Sally", "Oscar", "Janet"], "answer": "Sally"},
        {"prompt": "Who had social problems because of the game?", "options": ["Sally", "Oscar", "Janet"], "answer": "Oscar"},
        {"prompt": "Who enjoys different forms of the game?", "options": ["Sally", "Oscar", "Janet"], "answer": "Sally"},
        {"prompt": "Whose self-confidence has improved by playing the game?", "options": ["Sally", "Oscar", "Janet"], "answer": "Oscar"}
      ],
      "1.13": [
        {"prompt": "Who eats a lot of fast food?", "passage": "A – Gio\nSome people spend as little time in the kitchen as possible, mainly using the microwave. Being Italian, I find this hard to understand. My kitchen is the centre of my social life, as all my friends drop in regularly, and we cook together, then eat together, and enjoy each other’s company. I learnt how to cook from my grandmother, who looked after me when my mother died, when I was quite young.\n\nB – Ronny\nI don’t mind cooking. In fact, I quite like it, but I just don’t have the time. I’m forced to live on takeaway sandwiches and only on rare weekends do I actually get a few hours to myself, and then I cook something I enjoy. The other problem is that you need to do a lot of work cooking for a few moments of pleasure eating. It’s not justifiable, if you live alone.\n\nC – Molly\nI spend a large part of my life in the kitchen, because I have five mouths to feed. My husband and my four children rely on me to put tasty and healthy food on the table, three times a day. I don’t have the luxury of wondering whether I enjoy cooking or not. Having said that, I don’t dislike it. I learnt from my father, who was an excellent cook, and ran his own restaurant. My daughter is now showing interest in learning, and that’s fun.", "options": ["Gio", "Ronny", "Molly"], "answer": "Ronny"},
        {"prompt": "Who is passing on knowledge to future generations?", "options": ["Gio", "Ronny", "Molly"], "answer": "Molly"},
        {"prompt": "Who sees this activity as a cultural thing?", "options": ["Gio", "Ronny", "Molly"], "answer": "Gio"},
        {"prompt": "Whose family made money from cooking?", "options": ["Gio", "Ronny", "Molly"], "answer": "Molly"},
        {"prompt": "Who experienced grief at an early age?", "options": ["Gio", "Ronny", "Molly"], "answer": "Gio"},
        {"prompt": "Who thinks cooking is a waste of time?", "options": ["Gio", "Ronny", "Molly"], "answer": "Ronny"},
        {"prompt": "Who cooks because they don't have a choice?", "options": ["Gio", "Ronny", "Molly"], "answer": "Molly"}
      ],
      "1.14": [
        {"prompt": "Who has an unusual partner?", "passage": "A – Lynda\nI used to wake up every morning with a stiff back and it was driving me crazy. Then my friend suggested yoga and I gave it a try. My pains and stiffness went away within a few days and now I feel great all the time. I have a lot more energy than I used to have. I only wish I had discovered it years ago. I’m moving on to more advanced routines now and I feel very proud of myself.\n\nB – Jackie\nMy mother, who is quite elderly, became very depressed after a certain age. It was impossible to get her out of the house to go shopping or to see people, and this affected me. The local nurse told us about a water yoga group for elderly people, where people of her age do yoga routines in the local swimming pool. I got her to go along, and now she’s hooked. She’s made new friends and you wouldn’t believe she’s the same person.\n\nC – Phylis\nMy normal routine is to get the kids off to school, do the beds and then I have two hours free to myself. I put on my yoga tape and roll out my yoga mat and start. I used to be alone until my dog decided one day to join in. You will not believe he stretches and copies the moves I do.", "options": ["Lynda", "Jackie", "Phylis"], "answer": "Phylis"},
        {"prompt": "Who took up the activity to relieve discomfort?", "options": ["Lynda", "Jackie", "Phylis"], "answer": "Lynda"},
        {"prompt": "Whose family member benefited from the activity?", "options": ["Lynda", "Jackie", "Phylis"], "answer": "Jackie"},
        {"prompt": "Who regrets not doing the activity earlier?", "options": ["Lynda", "Jackie", "Phylis"], "answer": "Lynda"},
        {"prompt": "Who manages to fit the activity into a very busy lifestyle?", "options": ["Lynda", "Jackie", "Phylis"], "answer": "Phylis"},
        {"prompt": "Whose family member had emotional problems until help came along?", "options": ["Lynda", "Jackie", "Phylis"], "answer": "Jackie"},
        {"prompt": "Who is excited about the progress being made?", "options": ["Lynda", "Jackie", "Phylis"], "answer": "Lynda"}
      ],
      "1.15": [
        {"prompt": "Whose family member surprised them?", "passage": "A – Oscar\nI live in a big city, so the range of activities I can do is quite limited. Last year, I did rock climbing for the first time. At first, I was terrified, but when I fell and saw that my harness protected me completely, I felt a lot more confident. Now that I’m back at home, I got dad to find a climbing wall close to where we live.\n\nB – Raymond\nMy big brother used to go off climbing every weekend. I felt really lonely when he was gone, so I asked him if I could come along. He looked at me and decided to give me a chance. Once we got to the wall, it became obvious that I was a natural. I love being part of the group, and what’s great is that nobody treats me like a kid.\n\nC – Jane\nOne day, Dad decided to take me to a climbing wall near my house. When we got there, the rope from the hook at the top of the wall was missing. Dad could see I was disappointed, so he climbed the wall without a harness, attached the rope to the hook at the top and came down. I couldn’t believe what I had seen. Anyway, I got my harness on, and I was off. I had a great day climbing thanks to my crazy dad.", "options": ["Oscar", "Raymond", "Jane"], "answer": "Jane"},
        {"prompt": "Who overcame a fright to enjoy the activity?", "options": ["Oscar", "Raymond", "Jane"], "answer": "Oscar"},
        {"prompt": "Who felt sad as a result of the activity?", "options": ["Oscar", "Raymond", "Jane"], "answer": "Raymond"},
        {"prompt": "Whose parent made it possible for them to have an enjoyable time?", "options": ["Oscar", "Raymond", "Jane"], "answer": "Jane"},
        {"prompt": "Who enjoys being treated as an adult?", "options": ["Oscar", "Raymond", "Jane"], "answer": "Raymond"},
        {"prompt": "Who doesn't have access to a lot of activities?", "options": ["Oscar", "Raymond", "Jane"], "answer": "Oscar"},
        {"prompt": "Who realised they were born with a talent for the activity?", "options": ["Oscar", "Raymond", "Jane"], "answer": "Raymond"}
      ],
      "1.16": [
        {"prompt": "Who had no choice about doing the activity?", "passage": "A – Jake\nI go to football training after school, and it’s the best part of my day. Mum decided I needed to go to Spanish classes, and when I made it quite clear I wasn’t interested, she told me football was cancelled. No Spanish, no football. So I had to go to Spanish classes, which are a bore because the teacher is dull and all he talks about is grammar. I do, however, understand more of the shows in Spanish that come on television.\n\nB – Nina\nI worked quite hard at school and some subjects were relatively easy, but there were others that I was really bad at. French was a disaster. Mum decided the only solution was for me to have extra classes with a French person from her work. He was a young guy, very switched on, and we had a lot of fun together. My marks at school improved dramatically and I actually quite like the language now. I might start learning Spanish soon.\n\nC – Lola\nWe’ve been to Italy a few times for our holidays, and I love the country, but I hate not being able to speak to the locals in Italian. Nearly everybody speaks a bit of English, so we get by, but it’s not the same. So, last year I went to a language school and joined an Italian class. I started picking up the language very quickly and now I can say quite a few things. It’s great fun, and I can’t wait to go and try out what I’ve learnt on the locals.", "options": ["Jake", "Nina", "Lola"], "answer": "Jake"},
        {"prompt": "Whose parent used a colleague from work to solve a problem?", "options": ["Jake", "Nina", "Lola"], "answer": "Nina"},
        {"prompt": "Who wants to do the activity with local people?", "options": ["Jake", "Nina", "Lola"], "answer": "Lola"},
        {"prompt": "Who was determined not to do the activity?", "options": ["Jake", "Nina", "Lola"], "answer": "Jake"},
        {"prompt": "Who feels the situation was not ideal?", "options": ["Jake", "Nina", "Lola"], "answer": "Lola"},
        {"prompt": "Who is considering an additional related activity?", "options": ["Jake", "Nina", "Lola"], "answer": "Nina"},
        {"prompt": "Who had an academic problem the activity solved?", "options": ["Jake", "Nina", "Lola"], "answer": "Nina"}
      ],
      "1.17": [
        {"prompt": "Who did the activity for a few days only?", "passage": "A – Miriam\nMum and dad love hiking, so as kids we never had a choice about going along, but I must admit I never really liked it. What’s worse, they never cared about the weather. It wasn’t a problem for them if it started raining mid hike. They just put their waterproof jackets on and kept going. I hate getting wet, and walking in the rain makes no sense to me. Now I’m older, I only walk in glorious sunshine, and I keep the distances short.\n\nB – Joan\nOur normal holiday routine was to get to the beach as quickly as possible and to sit and bake for as long as we could. This year we decided to have a change and went to the mountains for a month to hike. We followed a group with an expert guide who took us along all the best trails and explained stuff about the local area. Coming from a big city, we enjoyed breathing fresh air and the views were spectacular. I don’t think we’ll be going back to the beach anytime soon.\n\nC – Mabel\nI went to a summer camp in the mountains last year for three weeks, and on Fridays we went hiking. The monitors prepared a picnic, and we’d all set off, singing songs and joking with each other. Then for lunch we’d find a nice clearing and settle down to enjoy our picnic with our friends. This was followed by games like treasure hunts and silly races. I loved Fridays. It was the best part of the summer camp.", "options": ["Miriam", "Joan", "Mabel"], "answer": "Mabel"},
        {"prompt": "Who noticed the contrast with city life?", "options": ["Miriam", "Joan", "Mabel"], "answer": "Joan"},
        {"prompt": "Who has completely changed the way they do the activity?", "options": ["Miriam", "Joan", "Mabel"], "answer": "Miriam"},
        {"prompt": "Who needed a lot of sunscreen?", "options": ["Miriam", "Joan", "Mabel"], "answer": "Joan"},
        {"prompt": "Who had professional help doing the activity?", "options": ["Miriam", "Joan", "Mabel"], "answer": "Joan"},
        {"prompt": "Who combined the activity with other fun things to do?", "options": ["Miriam", "Joan", "Mabel"], "answer": "Mabel"},
        {"prompt": "Who disliked the activity from the beginning?", "options": ["Miriam", "Joan", "Mabel"], "answer": "Miriam"}
      ],
      "1.18": [
        {"prompt": "Who travelled because their mind couldn’t take any more?", "passage": "A – Juan\nMy family and I live in one country and my grandparents and my cousins live in another. The only practical way for us all to get together during the holidays is for us to drive for about eighteen hours. I usually don’t mind travelling, but a long trip like that is a killer. I try to sleep as much as I can, but the vibrations of the car make it very difficult. Then we have to do the same journey again after the holiday. I wish we could afford to fly, but that is out of the question for my family.\n\nB – Stan\nWhen my exams finished, and I expected to start university after a few months, I was completely exhausted mentally. Chatting on the phone to my friend we got the idea of just getting away from everything for a while. Money was tight, so we got a student rail card and went all over Europe. The formula was quite simple. Sleep on the train; visit whichever city came next during the day, and buy stuff for lunch and dinner in the cheapest supermarkets we could find. We had a fantastic time.\n\nC – Francis\nWhen I had to choose my university, I decided to go for the one that was as far away from my home as possible. I thought that was a great idea because I would not know anyone. Then, when I had to go home for the holidays I realised my mistake and wished I had chosen differently. I had to spend hours travelling, which was both expensive and tiring. I tried to find cheaper ways, but there weren’t any. I had done too good a job of losing myself.", "options": ["Juan", "Stan", "Francis"], "answer": "Stan"},
        {"prompt": "Who tries to sleep because the journey is so tiring?", "options": ["Juan", "Stan", "Francis"], "answer": "Juan"},
        {"prompt": "Who limited their spending on food?", "options": ["Juan", "Stan", "Francis"], "answer": "Stan"},
        {"prompt": "Who regretted their decision?", "options": ["Juan", "Stan", "Francis"], "answer": "Francis"},
        {"prompt": "Who would have liked an alternative form of transport?", "options": ["Juan", "Stan", "Francis"], "answer": "Juan"},
        {"prompt": "Who spent a lot of money on their trips?", "options": ["Juan", "Stan", "Francis"], "answer": "Francis"},
        {"prompt": "Who covered a lot of countries on their travels?", "options": ["Juan", "Stan", "Francis"], "answer": "Stan"}
      ],
      "1.19": [
        {"prompt": "Who helped another person through this activity?", "passage": "A – Peter\nI used to spend a lot of time with my grandfather, so when he retired and took up gardening, I automatically joined in. We dig, and plant stuff, and he explains all sorts of interesting things to me. We look at the insects that are good for the garden, and those that are bad. The time I spend with him is much more interesting than the work I do at school, and I learn much more.\n\nB – Mark\nI get three long months off in the summer, so I had to get a job or I’d go crazy. I tried everywhere without any luck, until I saw an ad for someone to do some gardening. I knew nothing about gardening, but I needed the money, so I applied. I got the job helping this old guy who knew everything about gardens. He just needed a young pair of legs to do the hard stuff. In exchange, he taught me an enormous amount. I’m starting a university course in agriculture, based on what he taught me.\n\nC – Linda\nI live in the centre of a big city at the top of a big block of flats. I had always wanted a garden, but there wasn’t enough space, until I decided to make a roof garden. I used boxes with soil in them and laid out everything beautifully. Within a year I had the most gorgeous garden you could imagine, and what’s more, it was my private garden. I was very happy with what I had achieved. I could sit and enjoy it without being disturbed, which is a luxury. It also keeps my flat cool in the summer, and the perfume from the flowers I have planted drifts into my room. I feel so lucky to have this all to myself.", "options": ["Peter", "Mark", "Linda"], "answer": "Mark"},
        {"prompt": "Who feels proud of their work?", "options": ["Peter", "Mark", "Linda"], "answer": "Linda"},
        {"prompt": "Who took up the activity to continue a relationship?", "options": ["Peter", "Mark", "Linda"], "answer": "Peter"},
        {"prompt": "Whose academic future was influenced by this activity?", "options": ["Peter", "Mark", "Linda"], "answer": "Mark"},
        {"prompt": "Who is protected from the weather by the results of the activity?", "options": ["Peter", "Mark", "Linda"], "answer": "Linda"},
        {"prompt": "Who took up the activity for financial reasons?", "options": ["Peter", "Mark", "Linda"], "answer": "Mark"},
        {"prompt": "Who prefers the activity to formal education?", "options": ["Peter", "Mark", "Linda"], "answer": "Peter"}
      ],
      "1.20": [
        {"prompt": "Which person is proud of being organized?", "passage": "A – Andy\nI hate shopping. Every weekend I get dragged off to the local supermarket by my mother for the weekly shop. We have to spend hours walking around, filling up our trolley, and then carry thousands of heavy bags from the car to our house. This is valuable time that I could be spending with my friends. I complain to her of course, but she just ignores me. If it were up to me, we’d live on pizza delivery. You call the guy, wait ten minutes, and bingo, dinner is served.\n\nB – Samantha\nI am generally very happy with my life but sometimes things happen which get me down. I have the ideal solution for such days. I go shopping. I walk around town, looking at this window, trying on those jeans, and after a few hours I feel great. Shopping helps me disconnect from all the problems I have in my life and I feel like new afterwards. I don’t need to spend a lot of money, and I usually don’t, because what I enjoy is the fantasy of trying something on which I may one day buy, or not.\n\nC – Jack\nI understand that shopping is necessary, but I have my own way of doing it. I make a list of everything I need, and group the items by which shop I need to go to for them. Then I set off and whizz around each shop picking up the items on my list. I run a mental race against myself. The object is to get in and out of each shop as quickly as possible. When I go shopping with mum, she floats around, looking at this, touching that, and drives me crazy. She doesn’t even make a list.", "options": ["Andy", "Samantha", "Jack"], "answer": "Jack"},
        {"prompt": "Which person doesn't need money to enjoy this activity?", "options": ["Andy", "Samantha", "Jack"], "answer": "Samantha"},
        {"prompt": "Which person feels this activity is a waste of time?", "options": ["Andy", "Samantha", "Jack"], "answer": "Andy"},
        {"prompt": "Which person uses this activity to relieve stress?", "options": ["Andy", "Samantha", "Jack"], "answer": "Samantha"},
        {"prompt": "Which person would prefer to eat fast food on a daily basis?", "options": ["Andy", "Samantha", "Jack"], "answer": "Andy"},
        {"prompt": "Which person treats this activity as a competition?", "options": ["Andy", "Samantha", "Jack"], "answer": "Jack"},
        {"prompt": "Which person enjoys spending a lot of time doing this activity?", "options": ["Andy", "Samantha", "Jack"], "answer": "Samantha"}
      ],
      "1.21": [
        {"prompt": "Who didn’t enjoy tennis as much as other activities at the tennis centre?", "passage": "A – Petra\nI grew up in Germany, but when I was 17, I moved to Spain so I could go to a tennis centre there. It was hard to be without my family and friends, especially when I hurt myself or got ill. However, my tennis improved a lot. After three years, I left the centre and began my career. I started playing in big competitions around the world. I did OK, but wasn’t earning enough money, so I quickly decided to become a tennis coach instead. I now teach children who are just starting the game, which is fun.\n\nB – Bea\nWhen I was 14, my dad sent me to a tennis centre near my home in Italy. He thought I might become a top player like him, but I saw how much time he spent going from one country to another during his career, and I’ve never wanted that for myself. My favourite things at the tennis centre were spending time at the pool or having barbecues with friends in the evenings. I’m now a coach, and teach young tennis stars at summer camps in Italy.\n\nC – Sara\nWhen I went to live in Spain so I could go to a famous tennis centre there, my dad came with me, and my mum stayed at home in Scotland. My tennis really improved during my two years there, but when I broke my foot it became clear that a career as a tennis player wasn’t going to be possible. I went home for a year and then returned to the centre to do a coaching course. I now teach the best young players in Scotland.", "options": ["Petra", "Bea", "Sara"], "answer": "Bea"},
        {"prompt": "Who had to change her plans for the future after an accident?", "options": ["Petra", "Bea", "Sara"], "answer": "Sara"},
        {"prompt": "Who says she missed people from home while she was at the tennis centre?", "options": ["Petra", "Bea", "Sara"], "answer": "Petra"},
        {"prompt": "Who went back to the tennis centre to learn to become a coach?", "options": ["Petra", "Bea", "Sara"], "answer": "Sara"},
        {"prompt": "Who doesn’t like the idea of travelling a lot for her job?", "options": ["Petra", "Bea", "Sara"], "answer": "Bea"},
        {"prompt": "Who moved to a different country with a member of her family?", "options": ["Petra", "Bea", "Sara"], "answer": "Sara"},
        {"prompt": "Who teaches tennis to young people who haven’t played before?", "options": ["Petra", "Bea", "Sara"], "answer": "Petra"}
      ],
      "1.22": [
        {"prompt": "Who does her hobby with people in her family?", "passage": "A – Paula\nI work full time as a nurse, and don’t have much time for hobbies, but I’ve been interested in photography since I was a child. On my last holiday to India, I took lots of pictures, and everyone I showed them to said they were great. So I decided to do a course. At first, I was afraid I might not be good enough. After all, it was my first time as a student for ten years! But I loved it from the very first lesson.\n\nB – Sally\nWhen I was still at school, I started learning the violin. It was fun and I was quite good at it, but I didn’t do it for long, because I had so many other hobbies. Then last year, I was having a hard time in my job, and my husband bought me a violin as a present. I started learning with a teacher again. All three of my children are learning to play instruments too, so now we can practise with each other!\n\nC – Kim\nLast year I moved to a new city because of my job. I didn’t have anything to do in the evenings, so one of my colleagues said I should try a class at the local college. I immediately thought of cooking. My mum was a fantastic cook, and when I was a child I loved watching her in the kitchen, but I never learned how to cook myself. The other students on the course are around my age, and sometimes we go to restaurants together, or even the cinema.", "options": ["Paula", "Sally", "Kim"], "answer": "Sally"},
        {"prompt": "Who started classes after getting some good advice?", "options": ["Paula", "Sally", "Kim"], "answer": "Kim"},
        {"prompt": "Who began her hobby after feeling unhappy at work?", "options": ["Paula", "Sally", "Kim"], "answer": "Sally"},
        {"prompt": "Who did her hobby for a long time before starting classes?", "options": ["Paula", "Sally", "Kim"], "answer": "Paula"},
        {"prompt": "Who has made new friends at her classes?", "options": ["Paula", "Sally", "Kim"], "answer": "Kim"},
        {"prompt": "Who felt worried before starting her classes?", "options": ["Paula", "Sally", "Kim"], "answer": "Paula"},
        {"prompt": "Who first had classes in her hobby as a child?", "options": ["Paula", "Sally", "Kim"], "answer": "Sally"}
      ],
      "1.23": [
        {"prompt": "Who practises her dancing seven days a week?", "passage": "A – Priya\nI work as a dancer, and I’m also studying part-time. I practise most days and have to do my college work, so I can’t always go out with my friends at weekends, but that’s fine. We text each other every day. I mostly dance in musicals, but in the future I’m hoping to start jazz dance. My mum always comes to watch me on stage. She’s my biggest fan! Being a dancer isn’t easy, but I want to do it as long as I can.\n\nB – Zoe\nThere are dancers of all ages in my dance company and every year we go on international tours together. My cousin also dances with me. She’s been a dancer for seven years and people everywhere know her now. She was a jazz dancer in the past, but loves what we do now. I don’t usually feel worried before I dance in front of others – I know I’m good! But that’s only because I try so hard. I spend about three hours dancing every day.\n\nC – Heike\nI come from a family of dancers so maybe it’s not surprising I’m one too. I’m in a hip-hop group at the moment, but actually I can dance to any music – even jazz! I’m the youngest member of my dance group. Before each show, I think of everything that might go wrong, but I try hard to tell myself it’ll all be OK. We dance all over the country, so I’m away from home almost every day and I miss my friends a lot.", "options": ["Priya", "Zoe", "Heike"], "answer": "Zoe"},
        {"prompt": "Who feels scared before she goes on stage?", "options": ["Priya", "Zoe", "Heike"], "answer": "Heike"},
        {"prompt": "Who would like to try a different type of dance?", "options": ["Priya", "Zoe", "Heike"], "answer": "Priya"},
        {"prompt": "Who feels sad that she can’t spend much time with her friends?", "options": ["Priya", "Zoe", "Heike"], "answer": "Heike"},
        {"prompt": "Who says she has no plans to change her job?", "options": ["Priya", "Zoe", "Heike"], "answer": "Priya"},
        {"prompt": "Who has a family member who is famous?", "options": ["Priya", "Zoe", "Heike"], "answer": "Zoe"},
        {"prompt": "Who says the people she dances with are older than her?", "options": ["Priya", "Zoe", "Heike"], "answer": "Heike"}
      ],
      "1.24": [
        {"prompt": "Who writes both a magazine and a blog?", "passage": "A – Tasha\nLast year I wrote for my college magazine, which I found really difficult, but I don’t think it’s hard to write a good blog. Mine is about things from daily life that make me laugh. My older brother also has a blog, but we’re writing about different subjects. We don’t discuss what we’re planning, but we read each other’s blogs sometimes. I like giving advice to people who write in asking for it – it’s good to know I’ve helped.\n\nB – Danni\nI started writing my popular film blog because I love movies. I like it when readers send me articles by email about a film they’ve seen, and I put these on my blog for everyone to read. I’m still at college, so I’m careful about spending too long on my blog, which is difficult as writing well takes time. I don’t think I’ll write it for much longer. I’m busy, and it’s time to do something new.\n\nC – Chrissie\nI began writing on a school magazine. I stopped after a few years, but I missed it, so I started my own – I’m still writing it now! The blog’s new for me, and I write about daily life. I get ideas from friends or my sister when I can’t decide what to write about – we always think of something interesting, sad or serious. At first, almost nobody visited my site, but now more do, I’ve had some lovely comments.", "options": ["Tasha", "Danni", "Chrissie"], "answer": "Chrissie"},
        {"prompt": "Who says that studying and writing a blog at the same time can be hard?", "options": ["Tasha", "Danni", "Chrissie"], "answer": "Danni"},
        {"prompt": "Who answers questions from other people who read her blog?", "options": ["Tasha", "Danni", "Chrissie"], "answer": "Tasha"},
        {"prompt": "Who plans to stop writing her blog soon?", "options": ["Tasha", "Danni", "Chrissie"], "answer": "Danni"},
        {"prompt": "Who didn’t have many people reading her blog in the beginning?", "options": ["Tasha", "Danni", "Chrissie"], "answer": "Chrissie"},
        {"prompt": "Who asks a member of her family to help her write her blog?", "options": ["Tasha", "Danni", "Chrissie"], "answer": "Chrissie"},
        {"prompt": "Who says writing a blog is easier than some other types of writing?", "options": ["Tasha", "Danni", "Chrissie"], "answer": "Tasha"}
      ],
      "1.25": [
        {"prompt": "Which campsite has an indoor swimming pool?", "passage": "A – Sandy Bay\nThis campsite is on an excellent beach, and has its own surfing school with special prices for campers. You can also learn to windsurf and sail there. The sea is safe for swimming, so it’s a great place for families. The large swimming pool is great in summer, and has a wide area of grass around it. Its small supermarket has long opening hours. It doesn’t matter what size tent you bring, as the campsite is large and you won’t be too near your neighbours!\n\nB – High Wood\nThere are lots of activities you can do at High Wood campsite, from fishing to cycling, and they’ll lend you any of the equipment you need. It’s not as large as some campsites, but it’s clean and modern. It has a fantastic pool with a roof window which can open and close. There’s also a special area where you can watch films or dance under the stars to local bands. For food shopping, try the shop in the nearby village.\n\nC – Black Lake\nThe wonderful thing about Black Lake campsite is waking up in the morning and seeing the beautiful mountains all around you. You don’t have to bring your own tent – there are some already there you can pay to use. There’s lots to do – you can swim in the lake or walk in the forest. And don’t forget to bring your mountain bike with you! If you want to cook for yourself, the shop in the next village has a good variety of food.", "options": ["Sandy Bay", "High Wood", "Black Lake"], "answer": "High Wood"},
        {"prompt": "Which campsite offers water sports classes?", "options": ["Sandy Bay", "High Wood", "Black Lake"], "answer": "Sandy Bay"},
        {"prompt": "Which campsite has great views?", "options": ["Sandy Bay", "High Wood", "Black Lake"], "answer": "Black Lake"},
        {"prompt": "Which campsite has a shop where people can buy food?", "options": ["Sandy Bay", "High Wood", "Black Lake"], "answer": "Sandy Bay"},
        {"prompt": "Which campsite offers evening activities?", "options": ["Sandy Bay", "High Wood", "Black Lake"], "answer": "High Wood"},
        {"prompt": "Which campsite has lots of space for your tent?", "options": ["Sandy Bay", "High Wood", "Black Lake"], "answer": "Sandy Bay"},
        {"prompt": "Which campsite has bikes you can borrow?", "options": ["Sandy Bay", "High Wood", "Black Lake"], "answer": "High Wood"}
      ],
      "1.26": [
        {"prompt": "Who regularly gets into trouble?", "passage": "A – Morgan\nI don’t plan my trips a lot, but they always go well, and I have fun everywhere I go. My friends ask me how I manage it, and I don’t really know. I listen when people share tips about places, and if I don’t understand directions, I ask. I also have a very good memory for maps, so maybe that helps. Anyway, I don’t mind travelling because I find new places quite interesting.\n\nB – Casey\nI’m always getting told off for not wanting to travel, but it’s just so boring. First we have to spend hours packing and waiting at airports, and then deal with crowds everywhere. I hate long trips. I can’t wait to stay home and relax with friends instead. My friend likes going to local parks. That’s what I fancy doing, not flying or visiting old castles.\n\nC – Riley\nI used to have problems with travel. I planned a lot, but things went wrong, like missing buses. Then my cousin spent some time with me and explained how to travel smartly. Now I really enjoy trips and everything runs smoothly. Their help made all the difference and I’m so grateful. Travelling isn’t actually that difficult. You just have to be organized and pay attention.", "options": ["Morgan", "Casey", "Riley"], "answer": "Casey"},
        {"prompt": "Who remembers routes well?", "options": ["Morgan", "Casey", "Riley"], "answer": "Morgan"},
        {"prompt": "Who was helped by a family member?", "options": ["Morgan", "Casey", "Riley"], "answer": "Riley"},
        {"prompt": "Who always has successful journeys?", "options": ["Morgan", "Casey", "Riley"], "answer": "Morgan"},
        {"prompt": "Who finds waiting dull?", "options": ["Morgan", "Casey", "Riley"], "answer": "Casey"},
        {"prompt": "Who prefers nearby activities?", "options": ["Morgan", "Casey", "Riley"], "answer": "Casey"},
        {"prompt": "Who thinks travelling is easy?", "options": ["Morgan", "Casey", "Riley"], "answer": "Riley"}
      ],
      "1.27": [
        {"prompt": "Who regularly gets into trouble?", "passage": "A – John\nI don’t watch movies a lot, but I always remember the stories well, and I enjoy them every time. My friends ask me how I recall all the details, and I don’t really know. I pay attention when the film is on, and if I miss something, I ask. I also have a very good memory, so maybe that helps. Anyway, I don’t mind movies because I find the plots quite interesting.\n\nB – Tom\nI’m always getting told off for not liking movies, but they’re just so boring. First we have to sit for hours in the cinema or at home, watching people talk endlessly, and then discuss them after. I hate long films. I can’t wait to go out with friends and do sports instead. My friend likes playing games. That’s what I fancy doing, not action scenes or old romances.\n\nC – Alan\nI used to have problems with movies. I watched a lot, but I didn’t understand them and got low scores in discussions. Then my sister spent some time with me and explained how to follow the story better. Now I really enjoy films and remember them easily. Her help made all the difference and I’m so grateful. Watching movies isn’t actually that difficult. You just have to be focused and notice details.", "options": ["John", "Tom", "Alan"], "answer": "Tom"},
        {"prompt": "Who doesn't forget plot points?", "options": ["John", "Tom", "Alan"], "answer": "John"},
        {"prompt": "Who was helped by a family member?", "options": ["John", "Tom", "Alan"], "answer": "Alan"},
        {"prompt": "Who always remembers films well?", "options": ["John", "Tom", "Alan"], "answer": "John"},
        {"prompt": "Who finds movies dull?", "options": ["John", "Tom", "Alan"], "answer": "Tom"},
        {"prompt": "Who prefers other activities?", "options": ["John", "Tom", "Alan"], "answer": "Tom"},
        {"prompt": "Who thinks movies are easy to understand?", "options": ["John", "Tom", "Alan"], "answer": "Alan"}
      ],
      "1.28": [
        {"prompt": "Who regularly gets into trouble?", "passage": "A – Liam\nI don’t watch butterflies a lot, but it doesn’t seem to matter because I can identify them easily, and I always have. My friends ask me how I do it, and I don’t really know. I pay attention when someone points them out, and if I don’t recognize one, I ask. I also have a very good memory, so maybe that helps. Anyway, I don’t mind butterflies because I find them quite interesting.\n\nB – Sophia\nI’m always getting told off for not watching butterflies, but it’s just so boring. First we have to spend hours in the park looking for them, listening to guides go on and on, and then learn their names at home. I hate it. I can’t wait to ignore them and start having fun with other animals. My friend likes watching birds. That’s what I fancy doing, not spots on wings or life cycles.\n\nC – Ethan\nI used to have problems with butterflies. I looked a lot, but when I tried to spot them, I couldn’t tell them apart. Then my brother spent some time with me and explained how to observe correctly. Now I really enjoy watching them and I spot them easily. His help made all the difference and I’m so grateful. Watching butterflies isn’t actually that difficult. You just have to be patient and concentrate.", "options": ["Liam", "Sophia", "Ethan"], "answer": "Sophia"},
        {"prompt": "Who doesn't forget details?", "options": ["Liam", "Sophia", "Ethan"], "answer": "Liam"},
        {"prompt": "Who was helped by a family member?", "options": ["Liam", "Sophia", "Ethan"], "answer": "Ethan"},
        {"prompt": "Who always identifies them well?", "options": ["Liam", "Sophia", "Ethan"], "answer": "Liam"},
        {"prompt": "Who finds guides boring?", "options": ["Liam", "Sophia", "Ethan"], "answer": "Sophia"},
        {"prompt": "Who prefers other creatures?", "options": ["Liam", "Sophia", "Ethan"], "answer": "Sophia"},
        {"prompt": "Who thinks observing is easy?", "options": ["Liam", "Sophia", "Ethan"], "answer": "Ethan"}
      ],
      "1.29": [
        {"prompt": "Who regularly gets into trouble?", "passage": "A – Noah\nI don’t watch bees a lot, but it doesn’t seem to matter because I can spot them easily, and I always have. My friends ask me how I do it, and I don’t really know. I pay attention when someone explains about them, and if I don’t understand something, I ask. I also have a very good memory, so maybe that helps. Anyway, I don’t mind bees because I find them quite interesting.\n\nB – Isabella\nI’m always getting told off for not watching bees, but it’s just so boring. First we have to spend hours in the garden looking for them, listening to experts go on and on, and then learn their habits at home. I hate it. I can’t wait to ignore them and start having fun with other insects. My friend likes watching ants. That’s what I fancy doing, not hives or pollen.\n\nC – Oliver\nI used to have problems with bees. I looked a lot, but when I tried to observe them, I got scared easily. Then my sister spent some time with me and explained how to watch safely. Now I really enjoy seeing them and I know a lot. Her help made all the difference and I’m so grateful. Watching bees isn’t actually that difficult. You just have to be calm and concentrate.", "options": ["Noah", "Isabella", "Oliver"], "answer": "Isabella"},
        {"prompt": "Who doesn't forget details?", "options": ["Noah", "Isabella", "Oliver"], "answer": "Noah"},
        {"prompt": "Who was helped by a family member?", "options": ["Noah", "Isabella", "Oliver"], "answer": "Oliver"},
        {"prompt": "Who always spots them well?", "options": ["Noah", "Isabella", "Oliver"], "answer": "Noah"},
        {"prompt": "Who finds experts boring?", "options": ["Noah", "Isabella", "Oliver"], "answer": "Isabella"},
        {"prompt": "Who prefers other insects?", "options": ["Noah", "Isabella", "Oliver"], "answer": "Isabella"},
        {"prompt": "Who thinks observing is easy?", "options": ["Noah", "Isabella", "Oliver"], "answer": "Oliver"}
      ],
      "1.30": [
        {"prompt": "Who regularly gets into trouble?", "passage": "A – Emma\nI don’t drink milk a lot, but it doesn’t seem to matter because I stay healthy, and I always have. My friends ask me how I do it, and I don’t really know. I pay attention when people explain about drinks, and if I don’t understand something, I ask. I also have a very good memory, so maybe that helps. Anyway, I don’t mind milk because I find it quite interesting.\n\nB – Lucas\nI’m always getting told off for not drinking milk, but it’s just so boring. First we have to spend time buying it and storing it in the fridge, and then they make us drink it every day. I hate milk. I can’t wait to choose my own drinks and have fun with soda or juice. My friend likes fizzy drinks. That’s what I fancy drinking, not plain white liquid or calcium talks.\n\nC – Ava\nI used to have problems with milk. I drank a lot, but I felt bad sometimes, like stomach aches. Then my mother spent some time with me and explained how to choose the right kind. Now I really enjoy milk and I feel much better. Her help made all the difference and I’m so grateful. Drinking milk isn’t actually that difficult. You just have to be careful and try different types.", "options": ["Emma", "Lucas", "Ava"], "answer": "Lucas"},
        {"prompt": "Who doesn't forget facts?", "options": ["Emma", "Lucas", "Ava"], "answer": "Emma"},
        {"prompt": "Who was helped by a family member?", "options": ["Emma", "Lucas", "Ava"], "answer": "Ava"},
        {"prompt": "Who always stays well?", "options": ["Emma", "Lucas", "Ava"], "answer": "Emma"},
        {"prompt": "Who finds milk boring?", "options": ["Emma", "Lucas", "Ava"], "answer": "Lucas"},
        {"prompt": "Who prefers other beverages?", "options": ["Emma", "Lucas", "Ava"], "answer": "Lucas"},
        {"prompt": "Who thinks drinking milk is easy?", "options": ["Emma", "Lucas", "Ava"], "answer": "Ava"}
      ],
      "1.31": [
        {"prompt": "Who doesn't have a favourite sport?", "passage": "A – Alan\nI started playing tennis when I was five years old, but I was never very good at it. My parents really wanted me to do well and paid for me to have lessons outside school, but I always preferred football. I’m good enough to be in a top local team. With tennis, I could never hit the ball where I wanted it to go – it was always too high or too far. Finally, my parents let me stop going to tennis lessons and I’ve spent my time playing football since then.\n\nB – Rod\nMy favourite sport has always been rugby. I’ve tried other sports and I was good at tennis. I won a tennis competition at school and my sports teacher told me that I was an excellent tennis player. But I didn’t enjoy it as much as rugby because I like being part of a team. So I stopped playing tennis when I was about thirteen. My teacher and parents thought I should continue with it, but I preferred rugby.\n\nC – Ben\nI’ve always played a lot of sport. It’s an important part of my life, and since I left school I do a wide variety of different types of sports – golf, rugby, tennis and football. I’m quite good at all of them, but I can’t really say that I enjoy one of them more than the others. I’m probably best at rugby because I’m a big person, and it is hard to stop me when I’m running fast.", "options": ["Alan", "Rod", "Ben"], "answer": "Ben"},
        {"prompt": "Who was very good at a sport that was not their favourite?", "options": ["Alan", "Rod", "Ben"], "answer": "Rod"},
        {"prompt": "Who had extra lessons in a sport?", "options": ["Alan", "Rod", "Ben"], "answer": "Alan"},
        {"prompt": "Who says their body size helps them do a sport?", "options": ["Alan", "Rod", "Ben"], "answer": "Ben"},
        {"prompt": "Who has enjoyed football all their life?", "options": ["Alan", "Rod", "Ben"], "answer": "Alan"},
        {"prompt": "Who likes to play with a group of other people?", "options": ["Alan", "Rod", "Ben"], "answer": "Rod"},
        {"prompt": "Who says they are good at only one sport?", "options": ["Alan", "Rod", "Ben"], "answer": "Alan"}
      ],
      "1.32": [
        {"prompt": "Who says a place is good if you like outdoor sports?", "passage": "A – Nikos\nHomestay holidays are becoming very popular, and people everywhere are offering their homes as hotels. My home is in a village in northwest Greece, but it is not for people who enjoy beach holidays. The village is in the mountains and there are 45 other villages in the area. If you are fit, you can walk from one village to the other. The mountain views are fantastic, and you cross old bridges and go past forests where bears live.\n\nB – Rami\nOur home is near the centre of Sydney, Australia’s largest city. It is perfect for a homestay holiday. Sydney is a friendly place, with lots of cafés, restaurants and clubs, which are open until long after midnight and where people can enjoy themselves. However, it is noisy at night and there is a lot of traffic during the day. The best thing about Sydney is the weather. It is good all year; it rains in the winter, but it is too warm to snow.\n\nC – Marcus\nOur house is by the sea in the southwest of England, a 15-minute drive from the village of Porthcurno. It is a great place for a relaxing homestay holiday. There are lots of beaches and rivers, and it is very quiet. You can spend a lot of time reading and going for walks. There is a special open-air theatre nearby, on the side of the cliffs. As you watch a show, you can look out to sea. Our area is also great if you enjoy surfing, kayaking and mountain biking.", "options": ["Nikos", "Rami", "Marcus"], "answer": "Marcus"},
        {"prompt": "Who says there are things to do at night time?", "options": ["Nikos", "Rami", "Marcus"], "answer": "Rami"},
        {"prompt": "Who says a place is not for people who like swimming?", "options": ["Nikos", "Rami", "Marcus"], "answer": "Nikos"},
        {"prompt": "Who likes a place because it is rarely cold there?", "options": ["Nikos", "Rami", "Marcus"], "answer": "Rami"},
        {"prompt": "Who doesn't have a home in the countryside?", "options": ["Nikos", "Rami", "Marcus"], "answer": "Rami"},
        {"prompt": "Who says a place isn't noisy?", "options": ["Nikos", "Rami", "Marcus"], "answer": "Marcus"},
        {"prompt": "Who lives near a number of other villages?", "options": ["Nikos", "Rami", "Marcus"], "answer": "Nikos"}
      ],
      "1.33": [
        {"prompt": "Who enjoys being alone?", "passage": "A – Gerald\nWhen I was a boy, my parents worked in Africa for two years. We visited lots of exciting places there and I have loved travelling and exploring since then. I usually choose to travel alone because it is easier to meet people that way. I often stay with the new friends I make on my journeys, and finding out about new cultures is my favourite part of exploring.\n\nB – Simone\nMy favourite places are in the cold parts of the world. There are some areas, covered in snow and ice, where almost no one has ever been before. I usually go on foot because there are no roads. I plan my trips very carefully – I like to be well prepared and I take lots of special equipment with me. I sometimes go for days and weeks without seeing other people – I like the opportunity that gives me to think about my life and to make plans.\n\nC – Frank\nI do most of my exploring by boat. It can take me weeks to get somewhere I could drive to in a day, but it is all about the journey. I always take someone else because my boat needs two people and I don’t think I would like to go alone. There usually aren’t many people at all in the places that I explore, so I don’t often meet new people. My boat is quite small so I can get to places that other, bigger boats can’t get to. That makes travelling even more interesting.", "options": ["Gerald", "Simone", "Frank"], "answer": "Simone"},
        {"prompt": "Who likes learning about the different ways that people live?", "options": ["Gerald", "Simone", "Frank"], "answer": "Gerald"},
        {"prompt": "Who explores places that you cannot get to by car?", "options": ["Gerald", "Simone", "Frank"], "answer": "Simone"},
        {"prompt": "Who has to travel with another person?", "options": ["Gerald", "Simone", "Frank"], "answer": "Frank"},
        {"prompt": "Who thinks a lot about what to take with them?", "options": ["Gerald", "Simone", "Frank"], "answer": "Simone"},
        {"prompt": "Who spent time away from home when they were young?", "options": ["Gerald", "Simone", "Frank"], "answer": "Gerald"},
        {"prompt": "Who explains why their transport is better than others?", "options": ["Gerald", "Simone", "Frank"], "answer": "Frank"}
      ],
      "1.34": [
        {"prompt": "Who started dancing before he had lessons?", "passage": "A – Paul\nMy mum was a professional dancer, and I had my first ballet lesson when I was six. I hated it and never went again. Mum was disappointed, but then she suggested that I should try modern dance. It was a brilliant idea. I loved it. When I left school, I joined a modern dance company. Unfortunately, a few years later I had a bad accident. Now my right leg isn’t strong enough for me to dance, but I’m training to be a dance teacher.\n\nB – Mark\nMy love for dance began when I was four. My big sister took ballet lessons, and when she practised at home, I watched and copied her. I asked my mum and dad if I could have ballet lessons too. They were surprised, but they agreed. Soon I was better than my sister. I studied ballet and modern dance, and when I left school I was offered a place in a modern dance company. One day I want to be a star and dance in musicals.\n\nC – Samuel\nI became interested in dance when one of my friends started going to modern dance lessons. As a joke, I went to a class with him one day. To my surprise, I enjoyed it and the teacher said I was good. I started going to class three times a week, so I didn’t have time for football anymore. Some people at school laughed at me. They aren’t laughing now. I am a dancer with a famous dance company. Dance is my life.", "options": ["Paul", "Mark", "Samuel"], "answer": "Mark"},
        {"prompt": "Who didn't start dancing because of a family member?", "options": ["Paul", "Mark", "Samuel"], "answer": "Samuel"},
        {"prompt": "Who didn't enjoy dancing at first?", "options": ["Paul", "Mark", "Samuel"], "answer": "Paul"},
        {"prompt": "Who already has a successful career as a dancer?", "options": ["Paul", "Mark", "Samuel"], "answer": "Samuel"},
        {"prompt": "Who couldn't continue dancing because he had a problem?", "options": ["Paul", "Mark", "Samuel"], "answer": "Paul"},
        {"prompt": "Who studied two kinds of dance?", "options": ["Paul", "Mark", "Samuel"], "answer": "Mark"},
        {"prompt": "Who stopped doing a sport when he started dancing?", "options": ["Paul", "Mark", "Samuel"], "answer": "Samuel"}
      ],
      "1.35": [
        {"prompt": "Who likes to eat food cooked outside?", "passage": "A – Amy\nI live in New York and I love it! It has over eight million people who speak 800 different languages. 60 million visitors come here every year. My favourite way to get around is on foot, especially to places such as Times Square, one of the most famous and popular tourist sights. You get the feel of New York here. From there it’s only a ten-minute walk to Hell’s Kitchen, where you can get delicious food from all over the world.\n\nB – Bao\nI’m from Shanghai, the biggest city in China. 24 million people live here. It’s the second most popular city for tourists in China. The Bund is a great place to visit: you can see historical buildings and modern futuristic buildings, and you can enjoy the view if you take a boat tour along the river. I love going to Chenghuanmiao Old Street, where you can eat food prepared on the street. Both local people and visitors love it!\n\nC – Nigel\nI was born in London and I don’t think I’ll ever leave! It’s the economic, shopping, cultural and financial centre of the UK, and millions of tourists come here every year. London is famous for its red buses and tourists love using them to get around. Many companies offer bus tours around the most interesting places to visit. You can also see the city if you take a boat tour through the centre of the city. My favourite place is Soho because there are lots of restaurants and exciting things to do and see there.", "options": ["Amy", "Bao", "Nigel"], "answer": "Bao"},
        {"prompt": "Whose city is famous for its transport?", "options": ["Amy", "Bao", "Nigel"], "answer": "Nigel"},
        {"prompt": "Who describes a part of their city where you can see old and new things?", "options": ["Amy", "Bao", "Nigel"], "answer": "Bao"},
        {"prompt": "Whose city is not the most popular in the country for tourists?", "options": ["Amy", "Bao", "Nigel"], "answer": "Bao"},
        {"prompt": "Who likes to eat dishes from different countries?", "options": ["Amy", "Bao", "Nigel"], "answer": "Amy"},
        {"prompt": "Who describes more than one way to see the sights in their city?", "options": ["Amy", "Bao", "Nigel"], "answer": "Nigel"},
        {"prompt": "Who likes walking around their city?", "options": ["Amy", "Bao", "Nigel"], "answer": "Amy"}
      ],
      "2.1": [
        {"prompt": "The tiger in Philadelphia Zoo", "passage": "On a trip to the Philadelphia Zoo, in Pennsylvania, kids got a surprise. Directly in front of them was a tiger. But the kids were not scared. They laughed because the tiger was in a special enclosed trail.\n\nThe trail is part of Zoo360. This group of trails gives animals plenty of room to move around, and is meant to feel like a natural environment. There are trees, plants, and lots of light, and the trail has changed the way humans and animals experience the Philadelphia Zoo.\n\nStill, some people are wondering if we should still have zoos at all. Studies show that many animals are smarter than we once thought, so they might suffer when they are removed from the wild.\n\nOthers say zoos are important places for people to learn about animals and conservation. Many experts say zoos need to change if they’re going to last, and the Philadelphia Zoo is a good model for that.", "options": ["scared the kids.", "ignored the kids.", "amused the kids."], "answer": "amused the kids."},
        {"prompt": "Zoo360 is different because", "options": ["it has 360 different animals.", "it gives the animals a lot of space.", "people walk on trails above the animals."], "answer": "it gives the animals a lot of space."},
        {"prompt": "The Philadelphia Zoo has", "options": ["changed how humans and animals behave with each other.", "animals many people have never seen before.", "animals which are happier than humans."], "answer": "changed how humans and animals behave with each other."},
        {"prompt": "Some people", "options": ["want to work in this zoo.", "are not sure if having zoos is a good idea.", "are scared to go to this zoo."], "answer": "are not sure if having zoos is a good idea."},
        {"prompt": "Some people", "options": ["know that animals like zoos.", "can prove that animals suffer in zoos.", "think animals may not be happy in zoos."], "answer": "think animals may not be happy in zoos."}
      ],
      "2.2": [
        {"prompt": "Virtual reality allows you to", "passage": "Imagine what it would be like to fly through space in a rocket, and when you land, you walk onto the moon. With virtual reality, students don’t need to imagine it, because they can actually feel what it’s like. They don’t even have to leave their classrooms.\n\nMany teachers are starting to use these virtual reality machines in their classrooms. Monica Crudele is a third-grade teacher at a school in New York. She decided to try it in one of her science classes.\n\nThat week they were all studying how men went to the moon. Her students watched the 1969 moon landing with a virtual reality machine. Some of the students were a bit nervous, and they thought they were going to feel strange, but when they did it, they loved it.\n\nKatelyn Flanagan was 10 when she tried it. She liked the feeling of going to the moon better than just looking at pictures of it, and she thought it was very interesting, and it felt real. She would love to try it again.\n\nVirtual reality is not new. The technology was invented more than 50 years ago, but it is getting better all the time. For that reason, it is becoming more popular.\n\nVirtual reality allows users to feel what a place is like, without having to go there, just by using a computer. They put a headset over their eyes, and they sometimes wear headphones for sound. Users say it feels like jumping into a video game, and being part of everything that happens.", "options": ["feel what space travel is like.", "travel in space.", "imagine what space travel might be like."], "answer": "feel what space travel is like."},
        {"prompt": "Monica", "options": ["works in New York.", "wants to teach at a school in New York.", "used to be a teacher in New York."], "answer": "works in New York."},
        {"prompt": "Before watching the 1969 moon landings in virtual reality,", "options": ["many students were extremely excited.", "some students were anxious.", "all the students were nervous."], "answer": "some students were anxious."},
        {"prompt": "Katelyn", "options": ["has tried the system 10 times.", "tried the system before she was 12 years old.", "needed 10 attempts to get it to work."], "answer": "tried the system before she was 12 years old."},
        {"prompt": "Virtual reality", "options": ["cannot work if you use a computer.", "needs special technology.", "was invented by a computer in a video game."], "answer": "needs special technology."}
      ],
      "2.3": [
        {"prompt": "Jenny saw that Ijabo had a problem", "passage": "Jenny Cranfield is a vet, or animal doctor, and she looks after gorillas. One gorilla, Ijabo, was special. When Ijabo was three days old, an examination showed he had hurt his leg very badly, so Jenny had to cut off the animal’s leg below the knee.\n\nThis gorilla family lives in Volcanoes National Park, in Rwanda. Five years later, Ijabo is doing well, and Jenny still visits him sometimes. Jenny works for ‘Gorilla Doctors’, and the group looks after gorillas that are ill or hurt.\n\nJenny is not the only vet who works for the group. There are 16 other vets in the team who work in three countries, and they are looking for other places where gorillas may need their help. They also need more people to join them, so they can help more of these amazing animals, because there are a lot of gorillas with problems.\n\nThe vets make sure the gorillas in the forest are healthy. Sometimes, a gorilla needs help, so the vets have to decide what to do. First, they shoot a dart at the animal to start the treatment. One dart can contain medicine, if the gorilla is ill. If they need to touch the gorilla to give it more help, the other dart has a special medicine to make the gorilla feel sleepy, and it doesn’t feel any pain.\n\nThe gorillas Jenny works with are in danger. They have been hurt by hunters or are not healthy, but there is hope. The mountain gorillas are the only kind of gorillas whose numbers are growing. A recent study shows that this is because ‘Gorilla Doctors’ have helped things to be better for the gorillas.", "options": ["when she saw him walk.", "when she checked his leg.", "when she cut his leg."], "answer": "when she checked his leg."},
        {"prompt": "Ijabo is now 5 and", "options": ["Jenny sees him every day.", "Jenny still needs to look after him.", "Jenny goes to the park to see him."], "answer": "Jenny goes to the park to see him."},
        {"prompt": "The vets in the organisation 'Gorilla Doctors'", "options": ["want Jenny to work more with them.", "travel to more than three countries.", "need help from other vets."], "answer": "need help from other vets."},
        {"prompt": "When a vet helps an animal, they", "options": ["use one of two different darts.", "never touch the gorillas.", "always do the same thing."], "answer": "use one of two different darts."},
        {"prompt": "The group 'Gorilla Doctors'", "options": ["doesn’t allow hunters to hurt gorillas.", "isn’t positive about the future.", "is the reason why there are more gorillas."], "answer": "is the reason why there are more gorillas."}
      ],
      "2.4": [
        {"prompt": "Studies show that foods with too much salt", "passage": "Pizza and French fries taste good. The trouble is that many people are eating way too many salty foods like these.\n\nThe salt we add to food is called sodium, and although we need some sodium, too much is not healthy. The Centre for Disease Control works to protect people’s health, and studied the eating habits of more than 2,000 people. It found that we eat about 2 teaspoons of sodium each day, which is almost double the amount we need.\n\nMore than half the sodium people eat comes from packaged foods, and much of the sodium is in unlikely places. Eating too much salt can raise blood pressure, which can lead to heart problems. One in nine children has raised blood pressure.\n\nSo, how can you cut back on salt? The answer is to start small. Read food labels, and only pick items that have less sodium. People should try adding spices to food instead of salt, and eating more fruit and vegetables also helps.", "options": ["are eaten by everybody.", "are eaten by a few people.", "are consumed by a large number of people."], "answer": "are consumed by a large number of people."},
        {"prompt": "Sodium and salt", "options": ["are different names for the same thing.", "are very similar.", "can often be very different."], "answer": "are different names for the same thing."},
        {"prompt": "Studies show that people should eat", "options": ["2 teaspoons of sodium each day.", "not more than 1 teaspoon of sodium each day.", "no salt at all."], "answer": "not more than 1 teaspoon of sodium each day."},
        {"prompt": "The consumption of too much salt", "options": ["doesn’t raise the blood pressure in most cases.", "can lead to serious health problems.", "always raises the blood pressure."], "answer": "can lead to serious health problems."},
        {"prompt": "Salt can be avoided", "options": ["by making food taste better using spices instead.", "by only eating fruit and vegetables.", "by using sodium as a substitute."], "answer": "by making food taste better using spices instead."}
      ],
      "2.5": [
        {"prompt": "In the US, there are", "passage": "Houston, Texas, is the fourth-largest city in the United States, and recently, it was hit by a hurricane.\n\nHurricane Harvey made landfall on August 25. It began as a Category 4 storm, with wind speeds reaching 130 miles per hour. Then Harvey lost steam and became a tropical storm. But it stayed over Houston.\n\nIn August, rising waters forced many Texas residents to leave their homes when nearly 52 inches of rain fell in the city. That set a record, and the rain led to major flooding. Roads and bridges were washed out, and highways turned into rivers.\n\nCleanup couldn’t begin until the water went away. Meanwhile, many people were without homes, and about 30,000 people waited in shelters after Harvey hit.", "options": ["3 bigger cities than Houston.", "4 bigger cities than Houston.", "no bigger cities than Houston."], "answer": "3 bigger cities than Houston."},
        {"prompt": "Hurricane Harvey hit Texas", "options": ["after the summer.", "in the summer.", "before the summer."], "answer": "in the summer."},
        {"prompt": "Once the hurricane made landfall", "options": ["it became stronger.", "it stayed as strong as before.", "it lost strength."], "answer": "it lost strength."},
        {"prompt": "As time went on, the hurricane", "options": ["went out to sea.", "stayed where it was.", "moved to another part of the US."], "answer": "stayed where it was."},
        {"prompt": "The amount of rain that fell in Texas", "options": ["was more than 52 inches.", "was 52 inches.", "had never fallen before."], "answer": "had never fallen before."}
      ],
      "2.6": [
        {"prompt": "Ella Rose is planning to go to LA", "passage": "Ella Rose Bednorz, who is 8, knows where she will be in November. She will be at the Autry Museum of the American West, in Los Angeles, California, because every year the museum holds the American Indian Arts Marketplace.\n\nIt’s an arts fair, and is the largest of its kind in Southern California. About 200 Native American artists go there to sell their work, and Ella Rose’s grandmother is one of them. Her name is Peggy Fontenot. She makes beaded jewellery, and is also a photographer. Other artists sell paintings and sculpture, while some sell baskets and other arts and crafts.\n\nThe Marketplace helps people learn about Indian heritage and tribes. It also helps people learn about Native Indian ceremonies and dances, and kids can take part in craft activities. There are also many dance and music performances.\n\nArtists at the fair belong to more than 40 tribes. Ella Rose’s family is from the Patawomeck, Potawatomi, and Cherokee tribes.", "options": ["a few days before Christmas.", "in the month before Christmas.", "just after Christmas."], "answer": "in the month before Christmas."},
        {"prompt": "The American Indian Arts Marketplace is held", "options": ["once every 2 years.", "two times every year.", "every year."], "answer": "every year."},
        {"prompt": "The American Indian Arts Marketplace is", "options": ["bigger than all the others in southern California.", "one of the largest in the US.", "one of the largest in southern California."], "answer": "bigger than all the others in southern California."},
        {"prompt": "Ella's grandmother", "options": ["sells paintings and sculptures.", "sells the baskets she makes.", "has two different jobs."], "answer": "has two different jobs."},
        {"prompt": "The organisers use this exhibition to", "options": ["teach the Indians how to be more American.", "teach visitors about Indian heritage.", "teach Indian children about Indian heritage."], "answer": "teach visitors about Indian heritage."}
      ],
      "2.7": [
        {"prompt": "Ricky", "passage": "In March, astronaut Ricky Arnold will blast into space. He will live and work on the International Space Station for six months, and he’s training for this mission now.\n\nLife in space can be challenging, which is why astronauts go through training. Things can change rapidly, so they need to be prepared.\n\nRicky wears a harness which helps him prepare for zero gravity in space. Without gravity, astronauts are weightless.\n\nThe International Space Station is a giant space lab. It is the size of a football field, where astronauts from around the world live and do experiments. They observe Earth and also fix the station when it needs repairing.\n\nRicky looks after the medical supplies. He is learning how to prepare for emergencies because there are no doctors on the International Space Station.", "options": ["has been on the International Space Station for six months.", "regularly spends time on the International Space Station.", "is planning to spend half a year on the International Space Station."], "answer": "is planning to spend half a year on the International Space Station."},
        {"prompt": "Ricky wears a harness", "options": ["to control his position.", "because he hurt his back.", "to carry his equipment."], "answer": "to control his position."},
        {"prompt": "The International Space Station is", "options": ["shaped like a football field.", "sometimes used by the astronauts to play football.", "very, very big."], "answer": "very, very big."},
        {"prompt": "The astronauts on the International Space Station", "options": ["are all American.", "are all from many different countries.", "are all from the same country."], "answer": "are all from many different countries."},
        {"prompt": "Ricky's job", "options": ["involves looking after the medical side of things.", "is to train the doctors on the Space Station.", "consists of taking medical supplies from Earth to the Space Station."], "answer": "involves looking after the medical side of things."}
      ],
      "2.8": [
        {"prompt": "Marley", "passage": "Marley Dias, 12, loves getting lost in a book. But she was frustrated by the books she was reading. The main character was hardly ever a black girl.\n\nSo in November 2015, Marley made a plan. She set out to gather 1,000 books featuring black girls. She started a campaign called #1000blackgirlbooks.\n\nMarley’s campaign was a big success. She collected more than 10,000 books because she wanted to give kids a stronger sense of identity.\n\nNow Marley is working on a book of her own, her first. Marley Dias Gets It Done and So Can You comes out this winter. The book is about trying to get what you want from life. That means making change happen. She believes you should always follow your passion.", "options": ["enjoys reading a lot.", "is frightened of getting lost.", "has read 12 books this year."], "answer": "enjoys reading a lot."},
        {"prompt": "Marley was unhappy because", "options": ["her bookshop didn’t keep books about black girls.", "she never came across books about black girls.", "she rarely found books about black girls."], "answer": "she rarely found books about black girls."},
        {"prompt": "This situation inspired Marley to", "options": ["write books about black girls.", "start a movement to collect books.", "campaign for equality."], "answer": "start a movement to collect books."},
        {"prompt": "Her activities were", "options": ["more successful than she expected.", "inspirational to other people.", "only followed by other kids."], "answer": "more successful than she expected."},
        {"prompt": "Marley", "options": ["is being helped by her sister to write a book.", "has written books before.", "had never written before this book."], "answer": "had never written before this book."}
      ],
      "2.9": [
        {"prompt": "Gregory Berns", "passage": "Gregory Berns is a scientist who studies how brains work. He thinks dogs experience things very much the way we do. His team has learned that dogs can count, because they can look at two boards with shapes on them and choose the board that has more shapes.\n\nDogs also seem to be aware of the passing of time. They prepare when it is time for a family member to come home. They wake up from a nap. They check the front door. They also seem to show emotion. They jump and yip when the human arrives.\n\nDogs don’t have language. But they communicate with their eyes, their barks, and their bodies. Dogs are like us in their joy and curiosity. We both benefit from our connection.", "options": ["is a vet.", "works in a laboratory.", "is a dog trainer."], "answer": "works in a laboratory."},
        {"prompt": "Gregory Berns has shown that dogs", "options": ["can’t tell the difference between some shapes.", "can count in the same way humans do.", "can tell if there are more things in one place than another."], "answer": "can tell if there are more things in one place than another."},
        {"prompt": "Gregory Berns has found that dogs", "options": ["find time confusing.", "hate to wait.", "know when something is supposed to happen."], "answer": "know when something is supposed to happen."},
        {"prompt": "Gregory Berns' team has shown that dogs", "options": ["hide their feelings.", "express their feelings.", "make their feelings seem stronger."], "answer": "express their feelings."},
        {"prompt": "Gregory Berns' research shows that dogs", "options": ["feel things in a similar way to humans.", "have stronger feelings than humans.", "have different kinds of feelings from humans."], "answer": "feel things in a similar way to humans."}
      ],
      "2.10": [
        {"prompt": "These flying cars will", "passage": "Companies are racing to make flying cars a real choice for people to get around. The machines will fly themselves, and experts say that will make them safer than regular cars.\n\nDubai is a city in the Middle East where people could soon be flying to work in air taxis. The Ehang 184 can fly for 30 minutes, hold one person, and runs on battery power.\n\nAir-taxi riders use an app on their phone to ask for a flight. The Ehang 184 is one of several new flying machines. Such machines are known as vertical takeoff and landing. They lift into the air with the help of electric fans, and are quieter and cleaner than helicopters.\n\nThe authorities in the US have approved the testing of a similar vehicle called the Transition. It runs on gas and travels on the ground and in the air. The wings fold up when the vehicle is on the ground, and they spread out for flight.\n\nUnfortunately it won’t be ready for at least 10 years, so, for now, the world is watching to see how soon Dubai’s flying taxis get off the ground.", "options": ["need special drivers.", "only need normal drivers.", "not need drivers."], "answer": "not need drivers."},
        {"prompt": "There will be just enough space for", "options": ["a passenger and the driver.", "a single passenger.", "an adult and a child."], "answer": "a single passenger."},
        {"prompt": "Passengers will", "options": ["need to call to be picked up.", "get picked up by using a special programme.", "have to wait in line to be picked up."], "answer": "get picked up by using a special programme."},
        {"prompt": "The Ehang 184 will", "options": ["make less noise than a helicopter.", "sound just like a helicopter.", "be completely silent."], "answer": "make less noise than a helicopter."},
        {"prompt": "A flying car called the Transition", "options": ["can be tested in the US.", "has been denied approval for testing in the US.", "doesn’t need approval for testing in the US."], "answer": "can be tested in the US."}
      ],
      "2.11": [
        {"prompt": "The writer says that if you wanted to visit all the islands of South Korea", "passage": "The country of South Korea is famous for being a country of nearly four thousand islands, and they say that if you visited one island every day, it would take you more than nine years to visit them all.\n\nThe biggest island of South Korea is called Jeju island. Now, Jeju island is not like the other islands because it’s special. It suddenly appeared one day after a volcano erupted and became very big very quickly. South Korea is divided into nine provinces, and Jeju island is one of these provinces, in fact, it is the smallest province in the country.\n\nThe capital of this province is called Jeju City. There is something else here which is very famous, and that is a mountain called Halla Mountain. It is famous because it is the tallest mountain in South Korea, and many people visit it for lots of reasons.\n\nThey come to see this big mountain, of course, and then they come because the weather here is usually very nice. It’s much warmer than other parts of South Korea, and it doesn’t rain as much. This has a special effect on all the birds, plants and insects that live here.\n\nThere are more kinds of insects living on Halla mountain than in any other part of the country, and that means there are many different kinds of birds, which need insects as their food. There are also a lot of different kinds of plants, making Jeju a great place if you want to enjoy nature.", "options": ["you could do it in less than nine years.", "you would need over nine years.", "you would have to visit one island every day."], "answer": "you would need over nine years."},
        {"prompt": "Jeju island was formed", "options": ["by nine provinces.", "by a natural disaster.", "before any of the other islands in South Korea."], "answer": "by a natural disaster."},
        {"prompt": "Halla Mountain", "options": ["is the most visited mountain in Korea.", "is not as high as other mountains in South Korea.", "is the highest point in that area."], "answer": "is the highest point in that area."},
        {"prompt": "How does the writer feel about the weather on this island?", "options": ["It is too wet.", "It is far too hot.", "It is pleasant."], "answer": "It is pleasant."},
        {"prompt": "What is the writer doing in the last paragraph?", "options": ["Recommending this island to those who enjoy the natural world.", "Describing plants and insects that live on the mountain.", "Giving information about how insects on the mountain get their food."], "answer": "Recommending this island to those who enjoy the natural world."}
      ],
      "2.12": [
        {"prompt": "The Parana River", "passage": "People build dams on rivers because this is a great way to get energy, and the biggest dam ever built was built in 1984. It is called the Itaipu dam, and is as big as a building with sixty-five floors. The dam gets its energy from The Parana River, which flows between Brazil and Paraguay.\n\nThe Parana River is in South America, which has quite a few very big rivers, but very few are as big as The Parana River. There used to be a very big waterfall on this river, but they had to blow it up to make it safer to travel along the river.\n\nThe name of this dam comes from a small island in the river, which was very close to where the dam was built, and it took five years to start building it, once Brazil and Paraguay agreed that it was a good idea to go ahead.\n\nIn 1994, this dam was so famous that it was chosen to be one of the seven wonders of the modern world, and it was so difficult to build that the river had to be moved from where it normally flowed, just to make space to work. Such work had never been tried before.\n\nThe Itaipu Dam is not one dam but actually four different dams, which were built to support the main dam. More than 40,000 men were needed to build the dam, and they nearly all came from Brazil. Sadly, about 150 of them were killed.", "options": ["has its source in Brazil and flows into the sea in Paraguay.", "is a man-made river, built in 1984.", "provides an energy source for the dam."], "answer": "provides an energy source for the dam."},
        {"prompt": "The waterfall was removed", "options": ["for safety reasons.", "as it was not big enough to provide energy.", "to stop people from travelling along the river."], "answer": "for safety reasons."},
        {"prompt": "Before the dam could be built,", "options": ["two countries had to agree on its name.", "they had to wait five years for permission.", "Brazil and Paraguay had to come to an agreement."], "answer": "Brazil and Paraguay had to come to an agreement."},
        {"prompt": "What is the writer doing in paragraph 4?", "options": ["Telling us about how the dam was built in 1994.", "Explaining how hard it was to build the dam.", "Describing the natural flow of the river."], "answer": "Explaining how hard it was to build the dam."},
        {"prompt": "The people that built the dam", "options": ["were mainly Brazilian men.", "were nearly all killed.", "were men and women from Paraguay."], "answer": "were mainly Brazilian men."}
      ],
      "2.13": [
        {"prompt": "Tsunamis are caused", "passage": "A lot of people who live near the sea are scared of Tsunamis, because these are very big waves that come from the sea and cause a lot of damage to houses on the coast. They happen when there is an earthquake or some other disturbance under the sea.\n\nWhen this happens, a lot of water moves from one place to another, and this wave travels under the sea very quickly. Sometimes they are caused by volcanoes under the sea erupting, because volcanoes don’t just erupt on land. Another reason Tsunamis happen is when part of an underwater mountain falls.\n\nSome people wonder where most Tsunamis happen. That is a difficult question to answer, but Tsunamis need a lot of water to happen, so the most common places for tsunamis are the oceans. There is one ocean which has a lot of mountains and volcanoes under it, The Pacific Ocean, so Tsunamis are very common there.\n\nTsunamis are very dangerous for a few reasons. This big wave of water travels very fast under the sea and when it gets to land, there is no space for all this water to go, so it goes up into the air. This makes a very high wave which covers everything on the beach and on the land. The main problem with tsunamis is that they happen without warning. So, people might be asleep at night and suddenly a tsunami could appear and cover everything in water. A lot of people get killed like that, especially those that live on little islands.", "options": ["by people who live near the sea.", "by problems that occur beneath the sea.", "when waves reach the land."], "answer": "by problems that occur beneath the sea."},
        {"prompt": "Mountains and volcanoes", "options": ["can be found under the sea.", "on the land can cause a tsunami.", "have a lot of water under them."], "answer": "can be found under the sea."},
        {"prompt": "Tsunamis happen", "options": ["in places with a large amount of water.", "on islands.", "where the water is warm."], "answer": "in places with a large amount of water."},
        {"prompt": "Why do tsunamis go up into the air?", "options": ["Because the waves cannot go on to the beach.", "Because it is dangerous for them to flow back into the sea.", "Because there isn’t enough space for the water on the land."], "answer": "Because there isn’t enough space for the water on the land."},
        {"prompt": "What is the best title for this article?", "options": ["How to survive a tsunami.", "Getting pleasure out of waves.", "The causes and dangers of a tsunami."], "answer": "The causes and dangers of a tsunami."}
      ],
      "2.14": [
        {"prompt": "Mercury is liquid", "passage": "Mercury, which usually appears as a thick silvery fluid, is the only metal that’s liquid at room temperature. It’s also called quicksilver.\n\nWe use mercury in a wide range of products, from thermometers and barometers to batteries and pesticides. But mercury is extremely poisonous, and we can absorb it by touch, inhalation, or consumption. It builds up in the body with each exposure and is very difficult to remove. If you get too much in you, you can suffer from mercury poisoning, which is both unpleasant and potentially fatal.\n\nThat’s why you have to be careful not to break a mercury thermometer or a compact fluorescent light bulb. It’s also why people are concerned about mercury in industrial waste and pesticides flowing into rivers and oceans and being absorbed by fish, which are then eaten by people.\n\nMost mercury is mined from a mineral called cinnabar, which can contain up to 86 per cent mercury. Cinnabar is crushed into small pieces and heated in a kiln, and the liquid mercury becomes a vapour. As that vapour cools, the mercury condenses into a pure liquid that can be collected.", "options": ["all the time.", "at normal household temperatures.", "when it is heated."], "answer": "at normal household temperatures."},
        {"prompt": "Mercury is", "options": ["very different from quicksilver.", "quite similar to quicksilver.", "exactly the same as quicksilver."], "answer": "exactly the same as quicksilver."},
        {"prompt": "Mercury is used", "options": ["in many products.", "only in special products.", "very rarely these days."], "answer": "in many products."},
        {"prompt": "Mercury can be dangerous", "options": ["only if you drink it.", "only if you have a cut on your skin.", "even if you touch it."], "answer": "even if you touch it."},
        {"prompt": "Cinnabar is", "options": ["a dangerous gas that can kill fish in rivers.", "mercury in a solid form.", "a mineral used to make mercury."], "answer": "a mineral used to make mercury."}
      ],
      "2.15": [
        {"prompt": "The Kazakh people get everything they need for their daily lives", "passage": "There is an area in the north of China where the Kazakh people live, and these people are famous for how they hunt. Because they are nomads, which means they are always moving, they keep goats and sheep to give them food and all basic things they need, like milk and animal skins.\n\nLiving in this way is very dangerous because wild animals like wolves try to attack their animals for food. This means they have to protect their animals from these wolves, which live in the mountains, and they use eagles, which are big hunting birds, to do that. This is a very difficult thing to do, but they have been doing it for centuries.\n\nTo train the eagles, an eagle trainer drags the skin of a dead wolf behind his horse. At the same time, another hunter, far away in the hills, releases the eagle he has been training since birth. The eagle sees the wolf skin behind the horse, and attacks it. They practise together so often that the eagle becomes a very good hunter and identifies his handler as his owner.\n\nThe golden eagles have become like members of the family to the Kazakh people. They fly high and look out for any wolves that may be attacking. The people know that without the eagle’s help they would most likely starve, and so the birds are treated with a lot of respect. They are seen as part of the family and they get the best food available.", "options": ["from their animals.", "by trading with other people.", "by selling milk and meat for money."], "answer": "from their animals."},
        {"prompt": "To keep their animals safe from danger they", "options": ["use guard dogs to protect them.", "let the young men protect them.", "use birds to protect them."], "answer": "use birds to protect them."},
        {"prompt": "They train the eagles by using", "options": ["a live wolf.", "a dead wolf.", "another animal."], "answer": "a dead wolf."},
        {"prompt": "The eagles are trained by", "options": ["two men working together.", "one man working alone.", "a team of men working together."], "answer": "two men working together."},
        {"prompt": "Eagles are treated very well because", "options": ["they are powerful birds.", "without them the Kazakh people wouldn’t have food.", "they are easy to train."], "answer": "without them the Kazakh people wouldn’t have food."}
      ],
      "2.16": [
        {"prompt": "People living in Alaska never see", "passage": "If you live in Alaska, you have to get used to seeing bears all over the place. There are brown bears, black bears, grizzly bears, and even polar bears have started turning up. These bears are not domesticated, but nearly never attack humans, being more interested in looking for scraps of food.\n\nThe bears are often drawn to the city because they are hungry, and they need to eat as much as they can to build up their fat reserves, which they need to survive the winter. Winters this far north can last up to eight months, and it gets very cold.\n\nAs with any place where humans live, rubbish collects, and up here, people leave this rubbish lying around on street corners, where it rots. The smell of discarded food is often too much for bears to resist, and this can often cause problems between bears and humans.\n\nRecently there has been another problem. There have been many forest fires which have caused bears to break into homes at the edge of the city. Many families wake up to loud noises in their kitchens, and come down to find bears attacking their refrigerators.\n\nThe only solution that works with this problem is to capture the bears and transport them to new habitats far away from humans. Unfortunately, as soon as you send one bear away, another turns up, so the whole process has to be repeated. Every effort is made not to harm the bears in any way.", "options": ["polar bears.", "koala bears.", "grizzly bears."], "answer": "koala bears."},
        {"prompt": "Bears in Alaska", "options": ["very rarely go after people.", "often attack people.", "never attack people."], "answer": "very rarely go after people."},
        {"prompt": "Bears need to eat a lot because", "options": ["they need a lot of energy to move.", "they sleep during the winter.", "they don’t eat very often."], "answer": "they sleep during the winter."},
        {"prompt": "Bears come to where people live because they", "options": ["need the space.", "like the smell of food in the rubbish bins.", "are naturally aggressive."], "answer": "like the smell of food in the rubbish bins."},
        {"prompt": "Bears often go into houses because", "options": ["there are many forest fires.", "they are hunted a lot.", "they feel cold."], "answer": "there are many forest fires."}
      ],
      "2.17": [
        {"prompt": "The first aqueducts were built", "passage": "The Romans needed to have baths, and drinking water, so they needed plumbing. They invented and built huge and extensive aqueducts, which are channels, typically made of stone, brick, and volcanic cement. These brought fresh water for drinking and bathing as much as 50 to 60 miles from springs or rivers. Many can still be seen today in many parts of southern Europe. Aqueducts helped keep Romans healthy by carrying away used water and waste, and they also took water to farms for irrigation.\n\nThe engineers who designed them used gravity to keep the water moving. If the channel was too steep, water would run too quickly and wear out the surface. Too shallow, and water would not move and become undrinkable. The Romans built tunnels to get water through hills and mountains, and bridges to cross valleys.\n\nOnce it reached a city, the water flowed into a main tank called a castellum. Smaller pipes took the water to the secondary castella, and from those the water flowed through lead pipes to public fountains and baths, and even to some private homes. It took 500 years to build Rome’s massive system, which was fed by 11 separate aqueducts. To this day, Rome’s public fountains run constantly, as do smaller taps that provide fresh water to anyone who stops for a drink.", "options": ["by the Greeks.", "before the Romans came.", "by the Romans."], "answer": "by the Romans."},
        {"prompt": "The aqueducts", "options": ["have disappeared completely.", "are still common in parts of Europe.", "can only be seen in special museums."], "answer": "are still common in parts of Europe."},
        {"prompt": "The aqueducts", "options": ["had to be designed very carefully.", "had to be quite steep.", "were nearly flat."], "answer": "had to be designed very carefully."},
        {"prompt": "When an aqueduct came to a mountain", "options": ["it had to go round.", "it went through using tunnels.", "it had to go over it."], "answer": "it went through using tunnels."},
        {"prompt": "The city of Rome", "options": ["had a water system which came from the 11 aqueducts built by the Romans.", "had 500 castella, which were small pipes used for transporting water.", "has many fountains which were all built 500 years ago."], "answer": "had a water system which came from the 11 aqueducts built by the Romans."}
      ],
      "2.18": [
        {"prompt": "Most flying snakes are found in", "passage": "Some countries, mainly in southeast Asia, have the majority of the world’s flying snakes, but how do snakes fly? Technically, they’re not really flying. They glide by stretching their bodies into a flattened strip using their ribs. They flatten out their bodies and parachute or glide from high spots to lower spots, and flying squirrels do the same thing. They can cover a horizontal distance of about 100 metres in a glide from the top of a tree.\n\nUnlike flying squirrels, which extend all four feet to create two stable wing-like structures, snakes use their ribs to become flat, and then they whip their bodies in a fast, rhythmic S-shape to stay airborne.\n\nWhy would snakes decide they needed to fly? Probably because jumping from one tree to another is faster than slithering between them, though these snakes do slither.\n\nThey’re not actually all that dangerous, because their fangs are very small and located in the back of their mouths. Sometimes they land on people, but even then their bites aren’t very damaging. They’re mildly venomous but not deadly to humans. In fact, they’re classified as harmless, unless you’re allergic to them.\n\nFlying snakes grow to be three to four feet long, but smaller snakes are better flyers.", "options": ["South Africa.", "Southeast Asia.", "South America."], "answer": "Southeast Asia."},
        {"prompt": "When flying, these snakes", "options": ["have to stay very still.", "have to spin.", "have to move very fast in a special shape."], "answer": "have to move very fast in a special shape."},
        {"prompt": "The snakes fly", "options": ["to escape from other animals that want to eat them.", "to move faster from tree to tree.", "because they prefer this to slithering."], "answer": "to move faster from tree to tree."},
        {"prompt": "Flying snakes", "options": ["can only harm humans who are allergic to them.", "are deadly for all humans.", "land on people and kill them with one bite."], "answer": "can only harm humans who are allergic to them."},
        {"prompt": "The smaller the snake,", "options": ["the bigger the bite.", "the longer the fangs.", "the better it flies."], "answer": "the better it flies."}
      ],
      "2.19": [
        {"prompt": "Fainting goats faint when", "passage": "There is a kind of goat that’s called a fainting goat because when something surprises or frightens them, their muscles go stiff for a short time, and they fall over. They’re also known as wooden-leg goats, stiff-leg goats, scare goats, and other funny nicknames.\n\nThe reaction doesn’t hurt, and it’s not really fainting. Usually the animal stays awake and just bounces back up once the stiffness goes away.\n\nFainting goats first appeared in the U.S. in the 1880’s, but no one is sure how the breed got started. Some people keep fainting goats for meat and milk, but some people keep them as pets. They’re less likely to escape than other goats, not necessarily because of the fainting, but because they aren’t good at jumping or climbing.\n\nThey are smaller and somewhat easier to care for and maintain than larger meat goat breeds, which makes the fainting goat desirable for smaller farms. They are also raised as pets or show animals as they can be friendly, intelligent, easy to keep, and amusing.", "options": ["they are frightened.", "they are hungry.", "they are thirsty."], "answer": "they are frightened."},
        {"prompt": "Fainting goats are", "options": ["similar to stiff-leg goats.", "exactly the same as stiff-leg goats.", "very different from stiff-leg goats."], "answer": "exactly the same as stiff-leg goats."},
        {"prompt": "This fainting", "options": ["can be quite painful.", "is a little painful.", "is not painful at all."], "answer": "is not painful at all."},
        {"prompt": "These goats", "options": ["can escape easily if they are not watched carefully.", "faint so often that they can never run away.", "can’t jump or climb very easily."], "answer": "can’t jump or climb very easily."},
        {"prompt": "They are", "options": ["easier to keep than other goats.", "harder to look after than other goats.", "not good goats to keep as pets."], "answer": "easier to keep than other goats."}
      ],
      "2.20": [
        {"prompt": "Tomatoes and potatoes", "passage": "Because tomatoes and potatoes are members of the same plant family, gardeners have long talked about combining them into one plant. Now it’s a reality because you can buy a TomTato, which is a plant that grows tomatoes above the ground and potatoes below the ground.\n\nA clever gardener managed to combine the plants by grafting, or physically attaching, two separate plants to one another. You buy the hybrid plant, put it in the ground or a pot in the spring, and start harvesting its cherry tomatoes starting in mid-summer. When the tomatoes stop growing, you can dig up the roots and harvest white potatoes.\n\nIf you save seeds from these hybrids and grow them the next year, you’ll just get regular cherry tomato plants. The hybrid effect only works on the grafted plant.\n\nYou couldn’t graft together a carrot-orange tree, or a pineapple-banana tree, because plants in different families cannot be grafted successfully.", "options": ["are not related.", "are very closely related.", "have a distant relationship."], "answer": "are very closely related."},
        {"prompt": "The potatoes grow", "options": ["above the ground.", "below and above the ground.", "under the ground."], "answer": "under the ground."},
        {"prompt": "The special potato and tomato plant", "options": ["is made by using three plants.", "is grown from a seed.", "is made by combining two separate plants."], "answer": "is made by combining two separate plants."},
        {"prompt": "You can begin to collect the fruits and vegetables from this plant", "options": ["in the spring.", "from the middle of summer onwards.", "in winter, when the potatoes have grown."], "answer": "from the middle of summer onwards."},
        {"prompt": "Hybrid plants", "options": ["can be grown from any combination of fruits.", "produce the same crops every year.", "can only grow when they are from the same family."], "answer": "can only grow when they are from the same family."}
      ],
      "2.21": [
        {"prompt": "What do we learn about Jack in the first paragraph?", "passage": "Violin player Jack Calder plays in the Australian band, Ocean Blue.\n\nJack Calder started playing the violin when he was ten. ‘My music teacher played and one day he asked if anyone wanted to learn. Some girls put up their hands and so did I. I didn’t have a violin, but my uncle said I could use his. The lessons were really hard at first, but playing the violin soon became important to me.’\n\nAfter leaving school, Jack moved to Melbourne. For a time, he preferred listening to music to playing it. The rock music he listened to sounded very different from violin music, so he bought an electric violin, and started putting the things he liked about rock music into the music he played on his violin.\n\nA year later, Jack met a small group of Melbourne musicians. ‘We all thought about music in the same way and started Ocean Blue together. A year later, we were playing lots of concerts, and our music was selling well. But we didn’t want this to make us different people. We didn’t want to stop being friends.’\n\nJack meets many people who think playing the violin is an unusual career, but he doesn’t agree with them. ‘I think it’s the best thing in the world. I guess I’m lucky that way. The internet has changed music, but when I walk into a violin shop it’s like entering another world – one where time has stopped. Someone has looked after these beautiful old instruments that are two or three hundred years old. I think that’s amazing.’", "options": ["He was the only person at school to play the violin.", "He learned to play on an instrument that he borrowed.", "He enjoyed playing the violin as soon as he started learning."], "answer": "He learned to play on an instrument that he borrowed."},
        {"prompt": "What is the writer doing in the second paragraph?", "options": ["explaining why Jack thought some music was easy to play", "saying why only a few people liked the music Jack played", "describing how Jack changed the kind of music he played"], "answer": "describing how Jack changed the kind of music he played"},
        {"prompt": "What does Jack say about Ocean Blue?", "options": ["Nobody in the band liked travelling far to play in a concert.", "The band members were interested in different kinds of music.", "Everyone wanted to stay friends when the band became successful."], "answer": "Everyone wanted to stay friends when the band became successful."},
        {"prompt": "Why does Jack think he is lucky?", "options": ["He meets lots of people.", "He loves what he does.", "He has an unusual career."], "answer": "He loves what he does."},
        {"prompt": "Jack thinks it is a good idea", "options": ["to keep some things that people used in the past.", "to make more music available on the internet.", "to teach more people to play an instrument."], "answer": "to keep some things that people used in the past."}
      ],
      "2.22": [
        {"prompt": "Why did Pippa join the dance club?", "passage": "By Pippa Cartwright\n\nWhen I started college, I wanted to find a club to join. One of the first ones I looked at was ballroom dancing – a type of dance you do with a partner. The people there seemed to be having a great time, and it didn’t cost much, so I decided to join.\n\nThe first week I went, I was really worried because the teacher told us that there were nineteen different dances we had to learn. But it’s been fine. When there’s a new thing to learn, he shows it to us lots of times and makes sure we’re all good at it before we do the next thing.\n\nWhen I joined, I didn’t know any of the other people in the club because we all study different subjects. But it’s been a great way to meet people, and I’ve made some of my best friends in the club.\n\nOne of the reasons we learn the dances is to enter competitions. I couldn’t wait to do my first one. Before we started, I was a bit worried. But during the competition, my partner and I remembered everything about our dances. We were great. We didn’t win any prizes, but it didn’t matter – we loved it!\n\nJoining the ballroom dancing club has been fantastic. In the past, I always did the same sports and activities, year after year, but ballroom dancing has taught me there’s nothing scary about doing something you’ve never tried before. I still do lots of sports, but now I can add ballroom dancing to my list of hobbies.", "options": ["She thought it looked fun.", "She didn’t have to pay for it.", "She didn’t like any of the other clubs."], "answer": "She thought it looked fun."},
        {"prompt": "What does Pippa say about the dance teacher?", "options": ["He teaches them a new dance every week.", "He often tells new members how good they are.", "He repeats new things until everyone can do them."], "answer": "He repeats new things until everyone can do them."},
        {"prompt": "What does Pippa say about the other club members?", "options": ["She has become close to some of them.", "She is on the same course as some of them.", "She was friends with some of them before joining."], "answer": "She has become close to some of them."},
        {"prompt": "How did Pippa feel about her first dance competition?", "options": ["happy to win first prize", "upset that she forgot the dances", "excited to take part"], "answer": "excited to take part"},
        {"prompt": "In the final paragraph, Pippa says", "options": ["ballroom dancing is her favourite hobby.", "she’s learned not to be afraid to do new things.", "she isn’t sure which activity to try next."], "answer": "she’s learned not to be afraid to do new things."}
      ],
      "2.23": [
        {"prompt": "What does Charlotte love about the centre of London?", "passage": "Pop singer Charlotte Bond talks about living in London.\n\nI live in the centre of London. I love it because there’s always something happening and there are people around whatever time it is. Famous people like it too – they often come here for the restaurants and shops.\n\nI’ve lived here all my life. When I was little, I had singing lessons at a place near where I live now. I was afraid of the teacher at first, and some of the songs we did together were quite hard to learn. But she was good at what she did and I learned a lot of things that have helped me in my career.\n\nWhen friends visit me now, I enjoy taking them sightseeing. You can get a bus around the city, but we prefer to walk. I’ve got a little car and I love driving, but there’s so much traffic here, and it’s hard to find parking spaces.\n\nOne building I love is the Natural History Museum. They sometimes hold parties there, and last December my band and I played at one. I’ll never forget it. When I go to exhibitions at the museum with my friends, I tell them all about that night and how amazing it was.\n\nSoon I’ll be leaving London to go on tour with my band. We’re playing in lots of new cities and I can’t wait to explore them. We’ve sold lots of tickets, which is great. I’ll be away from my family for six months, but they’re coming to see me sing, so it’s fine.", "options": ["It is always busy.", "Famous people often visit.", "The shops are very good."], "answer": "It is always busy."},
        {"prompt": "How does Charlotte feel about the singing lessons she had?", "options": ["She’s surprised she can remember them.", "She’s sorry she didn’t try harder.", "She’s glad she did them."], "answer": "She’s glad she did them."},
        {"prompt": "What does Charlotte think is the best way to see the city?", "options": ["by car", "on foot", "by bus"], "answer": "on foot"},
        {"prompt": "Why does Charlotte love the Natural History Museum?", "options": ["She had a special experience there.", "She thinks the building is beautiful.", "She enjoys visiting the exhibitions."], "answer": "She had a special experience there."},
        {"prompt": "What does Charlotte say about going on tour with her band?", "options": ["She hopes lots of people will buy tickets for her shows.", "She feels excited about seeing new places.", "She’s worried she’ll miss her family."], "answer": "She feels excited about seeing new places."}
      ],
      "2.24": [
        {"prompt": "As a teenager, Tim", "passage": "Tim Greenwood lives in Oakland, USA. He has written about Cambodia, Thailand and India. At the moment he is writing a book about Nepal.\n\nTim, how did you start travelling?\n\nWe never travelled as a family, but when I was a teenager I saw movies like Lawrence of Arabia and they made me want to travel. I left college at the age of 21 and went to Europe alone. That trip didn’t go well – I was too young and didn’t know how to look after myself.\n\nHow did you start writing?\n\nI’ve loved writing since I was ten – I’ve never wanted any other career. At 21, I wrote for my weekly college paper and then started writing travel articles. At first, none of the travel magazines I sent them to wanted to buy them, but that slowly changed. It took two or three years, I guess.\n\nWhat do you find difficult about writing?\n\nIt is easy to spend all my time travelling and then not have time to open up my laptop and work! Also, it’s hard to earn enough money. I’ll never stop writing, but one day I may have to do a few hours a week teaching just to pay the bills.\n\nWhat’s the best thing about being a travel writer?\n\nI get letters from young people who’ve read my books and articles and enjoy my work. I just love that!", "options": ["went on trips with his parents.", "became interested in seeing the world.", "spent too much time watching TV."], "answer": "became interested in seeing the world."},
        {"prompt": "What does Tim say about his trip to Europe?", "options": ["He didn’t have time to see everything.", "It was more fun than college.", "It was not a great success."], "answer": "It was not a great success."},
        {"prompt": "When Tim was 21, he couldn’t", "options": ["travel as much as he wanted to.", "decide what to write about.", "sell many of his articles."], "answer": "sell many of his articles."},
        {"prompt": "In the future, Tim thinks he might", "options": ["do some extra work.", "earn more from writing.", "change his job."], "answer": "do some extra work."},
        {"prompt": "What does Tim like about being a travel writer?", "options": ["hearing from his fans", "giving advice to people", "meeting other young writers"], "answer": "hearing from his fans"}
      ],
      "2.25": [
        {"prompt": "What is Alice Watson’s job now?", "passage": "The women in the Watson family are all crazy about ballet. These days, Alice Watson gives ballet lessons, but for many years, she was a dancer with the National Ballet Company. Her mother, Hannah, also had a full-time job there, making costumes for the dancers.\n\nAlice’s daughter Demi started learning ballet as soon as she could walk. ‘I never taught her,’ says Alice, ‘because she never let me.’ Now aged sixteen, Demi is a member of the ballet company where her mother was the star dancer for many years.\n\nAlice’s husband, Jack, is an electrician. They met while he was working at a theatre where she was dancing and got married soon after. ‘When Demi started dancing, the house was too small for her and Alice to practise in so I made the garage into a dance studio. Now the living room is nice and quiet when I’m watching television!’ he says.\n\nLast month, Demi was invited to dance in the ballet Swan Lake. Of course, Alice and Hannah were in the audience and even Jack was there, which made it very special for Demi. Jack says, ‘I’m not that interested in ballet myself but it’s fantastic seeing Demi taking her first steps with Alice’s old company!’ Demi was wearing a dress that Hannah made for Alice many years before.\n\n‘It was very exciting for all of us,’ says Hannah. ‘Demi’s way of dancing is very like Alice’s. I know I’m her grandmother, but I think she has a great future!’", "options": ["dancer", "teacher", "dress-maker"], "answer": "teacher"},
        {"prompt": "Demi had her first ballet lessons", "options": ["at a very young age.", "at the National Ballet Company.", "from her mother."], "answer": "at a very young age."},
        {"prompt": "Jack helped his wife and daughter by", "options": ["moving to a larger house.", "letting them use the living room for dancing.", "making a place for them to practise in."], "answer": "making a place for them to practise in."},
        {"prompt": "What was the best thing about the Swan Lake show for Demi?", "options": ["It was her first show with the company.", "All her family were there.", "She was wearing a new dress."], "answer": "All her family were there."},
        {"prompt": "Hannah says that Demi", "options": ["will be a star one day.", "is her favourite granddaughter.", "dances better than Alice did."], "answer": "will be a star one day."}
      ],
      "2.26": [
        {"prompt": "The mannequin in FashionSpot", "passage": "On a trip to FashionSpot in Milan, kids got a surprise. Directly in front of them was a mannequin. But the kids were not scared. They laughed because the mannequin was in a special runway setup.\n\nThe setup is part of FashionSpot. This group of areas gives designers plenty of room to showcase, and is meant to feel like a stylish world. There are fabrics, accessories, and lots of patterns, and the setup has changed the way humans and fashion experience FashionSpot.\n\nStill, some people are wondering if we should still have fashion spots at all. Studies show that many trends are more influential than we once thought, so they might overwhelm people when promoted heavily.\n\nOthers say fashion spots are important places for people to learn about style and culture. Many experts say spots need to change if they’re going to last, and FashionSpot is a good model for that.", "options": ["scared the kids.", "ignored the kids.", "amused the kids."], "answer": "amused the kids."},
        {"prompt": "FashionSpot is different because", "options": ["it has 360 different trends.", "it gives the designers a lot of space.", "people walk on runways above the fabrics."], "answer": "it gives the designers a lot of space."},
        {"prompt": "FashionSpot has", "options": ["changed how humans and fashion interact with each other.", "trends many people have never seen before.", "designs which are happier than humans."], "answer": "changed how humans and fashion interact with each other."},
        {"prompt": "Some people", "options": ["want to work in this spot.", "are not sure if having fashion spots is a good idea.", "are scared to go to this spot."], "answer": "are not sure if having fashion spots is a good idea."},
        {"prompt": "Some people", "options": ["know that trends like spots.", "can prove that trends overwhelm people in spots.", "think trends may not be balanced in spots."], "answer": "think trends may not be balanced in spots."}
      ],
      "2.27": [
        {"prompt": "The soccer ball in SportArena", "passage": "On a trip to SportArena in Madrid, kids got a surprise. Directly in front of them was a soccer ball. But the kids were not scared. They laughed because the soccer ball was in a special interactive field.\n\nThe field is part of SportArena. This group of zones gives athletes plenty of room to train, and is meant to feel like a real game. There are goals, equipment, and lots of energy, and the field has changed the way humans and sports experience SportArena.\n\nStill, some people are wondering if we should still have sport arenas at all. Studies show that many games are more competitive than we once thought, so they might cause stress when organized poorly.\n\nOthers say sport arenas are important places for people to learn about fitness and teamwork. Many experts say arenas need to change if they’re going to last, and SportArena is a good model for that.", "options": ["scared the kids.", "ignored the kids.", "amused the kids."], "answer": "amused the kids."},
        {"prompt": "SportArena is different because", "options": ["it has 360 different games.", "it gives the athletes a lot of space.", "people run on fields above the equipment."], "answer": "it gives the athletes a lot of space."},
        {"prompt": "SportArena has", "options": ["changed how humans and sports interact with each other.", "games many people have never played before.", "equipment which is happier than humans."], "answer": "changed how humans and sports interact with each other."},
        {"prompt": "Some people", "options": ["want to work in this arena.", "are not sure if having sport arenas is a good idea.", "are scared to go to this arena."], "answer": "are not sure if having sport arenas is a good idea."},
        {"prompt": "Some people", "options": ["know that games like arenas.", "can prove that games cause stress in arenas.", "think games may not be healthy in arenas."], "answer": "think games may not be healthy in arenas."}
      ],
      "2.28": [
        {"prompt": "The dance floor in Dance Plaza", "passage": "On a trip to Dance Plaza in Rio, kids got a surprise. Directly in front of them was a dance floor. But the kids were not scared. They laughed because the dance floor was in a special rhythmic zone.\n\nThe zone is part of Dance Plaza. This group of areas gives dancers plenty of room to move, and is meant to feel like a vibrant festival. There are beats, costumes, and lots of music, and the zone has changed the way humans and dance experience Dance Plaza.\n\nStill, some people are wondering if we should still have dance plazas at all. Studies show that many rhythms are more expressive than we once thought, so they might lose energy when structured rigidly.\n\nOthers say dance plazas are important places for people to learn about movement and culture. Many experts say plazas need to change if they’re going to last, and Dance Plaza is a good model for that.", "options": ["scared the kids.", "ignored the kids.", "amused the kids."], "answer": "amused the kids."},
        {"prompt": "Dance Plaza is different because", "options": ["it has 360 different dances.", "it gives the dancers a lot of space.", "people move on floors above the beats."], "answer": "it gives the dancers a lot of space."},
        {"prompt": "Dance Plaza has", "options": ["changed how humans and dance interact with each other.", "rhythms many people have never tried before.", "moves which are happier than humans."], "answer": "changed how humans and dance interact with each other."},
        {"prompt": "Some people", "options": ["want to work in this plaza.", "are not sure if having dance plazas is a good idea.", "are scared to go to this plaza."], "answer": "are not sure if having dance plazas is a good idea."},
        {"prompt": "Some people", "options": ["know that rhythms like plazas.", "can prove that rhythms lose energy in plazas.", "think rhythms may not stay vibrant in plazas."], "answer": "think rhythms may not stay vibrant in plazas."}
      ],
      "2.29": [
        {"prompt": "The puppy in Pet Paradise", "passage": "On a trip to Pet Paradise in Sydney, kids got a surprise. Directly in front of them was a puppy. But the kids were not scared. They laughed because the puppy was in a special play area.\n\nThe area is part of Pet Paradise. This group of zones gives pets plenty of room to roam, and is meant to feel like a happy home. There are toys, beds, and lots of treats, and the area has changed the way humans and pets experience Pet Paradise.\n\nStill, some people are wondering if we should still have pet paradises at all. Studies show that many animals are more emotional than we once thought, so they might feel lonely when away from families.\n\nOthers say pet paradises are important places for people to learn about care and companionship. Many experts say paradises need to change if they’re going to last, and Pet Paradise is a good model for that.", "options": ["scared the kids.", "ignored the kids.", "amused the kids."], "answer": "amused the kids."},
        {"prompt": "Pet Paradise is different because", "options": ["it has 360 different pets.", "it gives the pets a lot of space.", "people walk on areas above the toys."], "answer": "it gives the pets a lot of space."},
        {"prompt": "Pet Paradise has", "options": ["changed how humans and pets interact with each other.", "animals many people have never seen before.", "pets which are happier than humans."], "answer": "changed how humans and pets interact with each other."},
        {"prompt": "Some people", "options": ["want to work in this paradise.", "are not sure if having pet paradises is a good idea.", "are scared to go to this paradise."], "answer": "are not sure if having pet paradises is a good idea."},
        {"prompt": "Some people", "options": ["know that animals like paradises.", "can prove that animals feel lonely in paradises.", "think animals may not be content in paradises."], "answer": "think animals may not be content in paradises."}
      ],
      "2.30": [
        {"prompt": "The sculpture in Art Heritage Center", "passage": "On a trip to Art Heritage Center in Rome, kids got a surprise. Directly in front of them was a sculpture. But the kids were not scared. They laughed because the sculpture was in a special historical exhibit.\n\nThe exhibit is part of Art Heritage Center. This group of displays gives artifacts plenty of room to be viewed, and is meant to feel like a timeline of creativity. There are paintings, relics, and lots of stories, and the exhibit has changed the way humans and art history experience Art Heritage Center.\n\nStill, some people are wondering if we should still have art heritage centers at all. Studies show that many masterpieces are more symbolic than we once thought, so they might lose context when displayed out of era.\n\nOthers say art heritage centers are important places for people to learn about past cultures and inspiration. Many experts say centers need to change if they’re going to last, and Art Heritage Center is a good model for that.", "options": ["scared the kids.", "ignored the kids.", "amused the kids."], "answer": "amused the kids."},
        {"prompt": "Art Heritage Center is different because", "options": ["it has 360 different eras.", "it gives the artifacts a lot of space.", "people look at timelines above the relics."], "answer": "it gives the artifacts a lot of space."},
        {"prompt": "Art Heritage Center has", "options": ["changed how humans and art history interact with each other.", "masterpieces many people have never seen before.", "artifacts which are happier than humans."], "answer": "changed how humans and art history interact with each other."},
        {"prompt": "Some people", "options": ["want to work in this center.", "are not sure if having art heritage centers is a good idea.", "are scared to go to this center."], "answer": "are not sure if having art heritage centers is a good idea."},
        {"prompt": "Some people", "options": ["know that masterpieces like centers.", "can prove that masterpieces lose context in centers.", "think masterpieces may not retain meaning in centers."], "answer": "think masterpieces may not retain meaning in centers."}
      ],
      "2.31": [
        {"prompt": "Charlotte won the spelling competition", "passage": "The Smiths are possibly the cleverest family in the country, and now the youngest member, ten-year-old Charlotte, has won a national spelling competition to add to the family’s successes. Charlotte is the youngest ever winner of the National Young Spelling Bee Competition – the youngest winner before her was her older sister, Helen, who won it when she was eleven.\n\nCharlotte and Helen’s older brother, Mark, is also very clever. He finished school early and went to university at the age of fifteen, three years before most young people start their university studies. The children’s parents, Charles and Vivien, are both teachers and say their children’s success comes from working hard, playing hard and following strict rules about homework and bedtimes.\n\n‘Other people think that Charles and I don’t let the children have any time to relax and play, and that we’re always making them do their homework. But it’s not true!’ says Vivien. ‘We have lots of fun time in the family. But there’s a time for fun and there’s a time for work, and we make sure the children understand that work comes before play.’\n\nWhen Charlotte took part in the spelling competition the whole family, including her grandparents, went to watch her. Helen took off a day from school – the first day in her life that she missed going to school. ‘I felt bad about missing school,’ Helen said, ‘but I think it was important to Charlotte that I was there.’", "options": ["after her sister.", "when she was eleven.", "when she was older than Helen."], "answer": "after her sister."},
        {"prompt": "Most people", "options": ["go to university early.", "are like Mark when they go to university.", "start university at the age of eighteen."], "answer": "start university at the age of eighteen."},
        {"prompt": "Charles and Vivien help their children by", "options": ["letting them relax and play any time they want.", "making them do their homework before they relax.", "not letting them have any time to relax and play."], "answer": "making them do their homework before they relax."},
        {"prompt": "When Charlotte won the competition,", "options": ["Helen missed it because she was at school.", "all the family were there, but not her grandparents.", "her brother, sister, parents and grandparents were watching."], "answer": "her brother, sister, parents and grandparents were watching."},
        {"prompt": "Helen said that", "options": ["Charlotte wanted her to be at the competition.", "Charlotte missed school for the competition.", "Charlotte thought competitions were more important than school."], "answer": "Charlotte wanted her to be at the competition."}
      ],
      "2.32": [
        {"prompt": "The lights were switched off in Geneva on 26 September", "passage": "On the evening of 26 September 2019, the streets of Geneva in Switzerland went dark. This usually happens when there is a problem with the electricity, but this time the lights were turned off to allow people to go outside and look at the stars. This is often impossible in a city because of light pollution.\n\nLight pollution is when light from streetlamps or buildings makes the night less dark. There are many reasons why this is a problem. Animals sleep less because they think it is still daytime. Birds that fly to warmer countries in the autumn need to see the moon and stars to find their way, but light pollution makes this difficult. Insects and birds in cities often fly towards lights at night, crash into buildings and die.\n\nLight pollution is also bad for us. It can stop us sleeping and give us headaches. Also, we don’t see the same sky that people in the past did. This means we almost never see one of the greatest sights in the world: the millions of stars in our galaxy, the Milky Way. Hundreds of thousands of people have never seen it in their lives.\n\nHowever, it is not difficult to do a few things to reduce light pollution: we can all turn lights off when we don’t need them and we can cover our windows with curtains. If there is less light pollution, we will once again be able to enjoy the beauty of the night sky.", "options": ["because there was no electricity in the city.", "so that people could go out of their houses.", "to make it easier for people to see the stars."], "answer": "to make it easier for people to see the stars."},
        {"prompt": "Light pollution is a problem", "options": ["when the night is too dark.", "when it isn’t light enough at night.", "when there is too much light at night."], "answer": "when there is too much light at night."},
        {"prompt": "Light pollution is bad for some birds because", "options": ["they get lost more easily.", "they never sleep.", "they can’t see so they crash into buildings."], "answer": "they get lost more easily."},
        {"prompt": "The writer of the article thinks that", "options": ["people today should learn more about the past.", "it is a pity that people today can’t enjoy the night sky.", "a hundred thousand people have never seen the stars."], "answer": "it is a pity that people today can’t enjoy the night sky."},
        {"prompt": "The writer says that", "options": ["there aren’t many things we can do to stop light pollution.", "it is easy to do something to improve the situation.", "we can enjoy looking at the stars if we cover our windows."], "answer": "it is easy to do something to improve the situation."}
      ],
      "2.33": [
        {"prompt": "Henrietta", "passage": "Henrietta Dawson, a businessperson from Portsmouth, is the new Businessperson of the Year. Henrietta heard she had won the prize at a dinner in London last night.\n\n‘I can’t believe I won the title!’ Henrietta said when she found out. ‘There are hundreds of good, hard-working businesspeople out there, so when people tell you that you’re the best it’s just fantastic.’\n\nHenrietta runs three companies that make food and drink to sell to hotels and restaurants in and around her hometown. ‘I couldn’t have done it without my parents and husband. They’ve given me a lot of help,’ Henrietta said.\n\nHenrietta’s mother was also a successful businessperson and taught her daughter that anything is possible if you work hard. Henrietta is also lucky because her husband, Pete, put his own career on hold to look after their two young children.\n\nHenrietta is the first woman to win the title. Last year’s winner, Tom Lawson, who runs a successful tourism company, was at the dinner too. ‘The competition is an important way to get people interested in starting their own businesses,’ he told the audience. ‘Of course, not everyone wants to do it, but you don’t need to come from a rich family to be a successful businessperson.’\n\nHenrietta could one day be a rich woman. But she isn’t one yet; the money she makes goes back into her businesses, not into her pocket.", "options": ["has food and drink companies in Portsmouth.", "sells hotels and restaurants in her hometown.", "has companies which sell food and drink in London."], "answer": "has food and drink companies in Portsmouth."},
        {"prompt": "Henrietta", "options": ["wasn’t surprised when she won the title.", "was told by many businesspeople that she was the best.", "didn’t know she would win the competition."], "answer": "didn’t know she would win the competition."},
        {"prompt": "Henrietta's husband", "options": ["is a lucky man.", "has helped her become successful.", "also has a successful career."], "answer": "has helped her become successful."},
        {"prompt": "Tom thinks the competition is important", "options": ["because everyone is interested in starting a business.", "because it shows that business is not only for some people.", "because it helps people from rich families."], "answer": "because it shows that business is not only for some people."},
        {"prompt": "Henrietta", "options": ["might be rich in the future.", "has become a rich woman.", "uses her money to start new businesses."], "answer": "might be rich in the future."}
      ],
      "2.34": [
        {"prompt": "Which statement is true?", "passage": "Most tourists to Copenhagen want to see its famous sights: the statue of the Little Mermaid in the harbour, the Tivoli Gardens, old palaces and museums. The Danish capital is also famous for its beautiful modern buildings, and in 2019 another building was completed in the city: the Amager Resource Centre (ARC), also known as Copenhill. It has many visitors, but it is unusual because it is not a hotel, a bank, an office block, a museum or a shopping centre. It is a waste resource centre. This means that 400,000 tons of rubbish are brought inside the building every year. There, it is burned to heat 150,000 homes and make electricity for 550,000 people.\n\nHowever, Bjarke Ingels, the architect who designed Copenhill, wanted the 90-metre-high building to do more than burn rubbish. It is the only place in the country where people can go skiing. The roof is like a mountain with a 400-metre ski slope. It is not white, but green: bright green in the middle and dark green at the sides. Ingels chose green because white would get dirty too quickly. Visitors can also go snowboarding, running or walking on Copenhill, and after an enjoyable day of activity they can relax in the café. The outside of the building also has the world’s highest climbing wall: 85 metres!\n\nThe idea that a building can have many very different uses is exciting, and it will be interesting to see what Copenhagen will offer visitors in the future.", "options": ["Old buildings in Copenhagen are not as beautiful as modern ones.", "Tourists prefer Copenhagen’s old buildings to its modern ones.", "Visitors to Copenhagen can enjoy a variety of different sights."], "answer": "Visitors to Copenhagen can enjoy a variety of different sights."},
        {"prompt": "Copenhill", "options": ["is in the centre of the city.", "is near a shopping centre.", "is a popular place."], "answer": "is a popular place."},
        {"prompt": "The ski slope", "options": ["is inside the Copenhill building.", "is 90 metres in length.", "is on the roof of the building."], "answer": "is on the roof of the building."},
        {"prompt": "The ski slope isn't white because", "options": ["white is difficult to keep clean.", "green is Ingels’ favourite colour.", "bright green is used in the middle."], "answer": "white is difficult to keep clean."},
        {"prompt": "Visitors to Copenhill", "options": ["can enjoy different activities there in the future.", "can have something to drink there.", "can climb the highest building in the city."], "answer": "can have something to drink there."}
      ],
      "2.35": [
        {"prompt": "The Tiger", "passage": "One, two or even three Michelin stars are given to restaurants with exceptionally good food, and chef Simon Jones has just won one for his restaurant, The Tiger. It is the first time that a restaurant in Moreton has got a Michelin star and Simon is delighted. He is very proud of it, and he is having a party for friends, family and customers. ‘I’m so pleased with the star,’ Simon says. ‘It shows how much we have improved in the past ten years since we started the business.’\n\nMichelin stars are not easy to win and Simon hopes it will help his business. The Tiger is a fish and seafood restaurant, which makes the star even more special. The restaurant is over 80 kilometres from the sea, so the fish and seafood have to travel a long way by train every day.\n\nSimon’s wife, Angela, has been at the restaurant since its beginning. She and Simon met when she got a job doing the washing-up. Five years ago, she left the kitchen and now she takes bookings and shows customers to their tables.\n\n‘It’s great news, and not only for us!’ Angela says. ‘Hopefully, the Michelin star will bring a lot of new visitors into the area. If our business grows, there will be more jobs in the town for local people and they won’t have to leave to find work.’\n\nSimon and Angela play an active part in local life, visiting schools to share their business experience and offering work experience to school children.", "options": ["is a place where stars like to eat.", "was the first restaurant in Moreton.", "is not a new restaurant."], "answer": "is not a new restaurant."},
        {"prompt": "It was very difficult for Simon's fish restaurant to win a star", "options": ["because fish and seafood are not easy to cook.", "because he has to travel long distances.", "because it is so far from the sea."], "answer": "because it is so far from the sea."},
        {"prompt": "Angela", "options": ["worked in the kitchen when she started at the restaurant.", "got a job doing the washing-up five years ago.", "left the restaurant five years ago."], "answer": "worked in the kitchen when she started at the restaurant."},
        {"prompt": "The star for the restaurant is good because", "options": ["more local people will eat at the restaurant.", "a lot of visitors come to Moreton.", "it can help the business get bigger."], "answer": "it can help the business get bigger."},
        {"prompt": "Simon and Angela", "options": ["visit schools so that their business can grow.", "give opportunities to local children.", "play with local children."], "answer": "give opportunities to local children."}
      ],
      "3.1": [
        {"prompt": "Choose the word for gap 1.", "passage": "The dirt under your feet may not seem very important, but just because it’s (1) ____________ doesn’t mean it’s boring. Some people call the soil the (2) ____________ of the Earth. It’s the most important part of the planet, because it covers (3) ____________. Soil contains minerals, organic matter, water and air that form the Earth’s surface (4) ____________. It does important things such as growing our food, cleaning the air and (5) ____________ water. Soil (6) ____________ the remains of plants and animals which have died. And it’s alive with countless fascinating things, such as bacteria and fungi.", "options": ["usual", "simple", "common"], "answer": "common"},
        {"prompt": "Choose the word for gap 2.", "options": ["skin", "blister", "scar"], "answer": "skin"},
        {"prompt": "Choose the word for gap 3.", "options": ["all", "everything", "whole"], "answer": "everything"},
        {"prompt": "Choose the word for gap 4.", "options": ["plane", "layer", "flat"], "answer": "layer"},
        {"prompt": "Choose the word for gap 5.", "options": ["storing", "banking", "hiding"], "answer": "storing"},
        {"prompt": "Choose the word for gap 6.", "options": ["belongs", "accepts", "contains"], "answer": "contains"}
      ],
      "3.2": [
        {"prompt": "Choose the word for gap 1.", "passage": "The city of Lima is the capital of Peru, and the air there (1) ____________ very wet. This is quite strange because the city is also very near a desert, which is normally hot and dry, so it gets hardly any (2) ____________. Most of Lima’s drinking water comes from the mountains, and the (3) ____________ where this water comes from are slowly getting dry. In 2013, scientists invented something very clever to give the people (4) ____________ drinking water. It is a big wooden board, which takes water from the air and sends it to a special box on the ground. It also comes with a tap for people to use, and so they can take the water they (5) ____________. This invention (6) ____________ about 50 litres of water a day, which may not sound like much, but is quite a lot, if you have nothing else.", "options": ["feels", "sounds", "hears"], "answer": "feels"},
        {"prompt": "Choose the word for gap 2.", "options": ["storm", "rain", "cloud"], "answer": "rain"},
        {"prompt": "Choose the word for gap 3.", "options": ["farms", "shops", "places"], "answer": "places"},
        {"prompt": "Choose the word for gap 4.", "options": ["fresh", "new", "dirty"], "answer": "fresh"},
        {"prompt": "Choose the word for gap 5.", "options": ["find", "wants", "need"], "answer": "need"},
        {"prompt": "Choose the word for gap 6.", "options": ["puts", "collects", "throws"], "answer": "collects"}
      ],
      "3.3": [
        {"prompt": "Choose the word for gap 1.", "passage": "The Guinness Book of Records is a special book which gives interesting information about people. For example, it tells us about Robert Wadlow, who was the tallest man in (1) ____________! Robert had a strange health (2) ____________, which meant that he didn’t stop growing. People who have this health condition are very heavy, and they don’t live very long. Robert was much taller than (3) ____________ people. In fact, when he was 22 years old, he was 2.72 m tall! When he was born, Robert weighed 3.85 kg, but then he started growing (4) ____________, and he weighed 15 kg when he was only six months old. When he was eight, Robert was nearly 2 m tall, and he continued to grow until his (5) ____________ 20s. This caused problems at school because the other children laughed at him. Unfortunately, Robert didn’t live very long, and he died when he was only 22. At the end of his (6) ____________ life, Robert weighed 250 kg!", "options": ["records", "history", "story"], "answer": "history"},
        {"prompt": "Choose the word for gap 2.", "options": ["dream", "worry", "problem"], "answer": "problem"},
        {"prompt": "Choose the word for gap 3.", "options": ["other", "usual", "every"], "answer": "other"},
        {"prompt": "Choose the word for gap 4.", "options": ["slowly", "well", "quickly"], "answer": "quickly"},
        {"prompt": "Choose the word for gap 5.", "options": ["soon", "early", "first"], "answer": "early"},
        {"prompt": "Choose the word for gap 6.", "options": ["short", "little", "small"], "answer": "short"}
      ],
      "3.4": [
        {"prompt": "Choose the word for gap 1.", "passage": "Peggy Whitson is an astronaut who (1) ____________ for NASA. She loves science, and has (2) ____________ to space three times. Life in space is different from life on Earth, and Peggy lived on the space (3) ____________ when she was in space. She went around Earth while she did many science projects, which was her (4) ____________. One project was to (5) ____________ salad greens in space, where there is very little gravity, so everything there floats – even people. Peggy’s food floated too, and she had to catch it in the (6) ____________ and put it on her spoon.", "options": ["labours", "functions", "works"], "answer": "works"},
        {"prompt": "Choose the word for gap 2.", "options": ["travelled", "visited", "arrived"], "answer": "travelled"},
        {"prompt": "Choose the word for gap 3.", "options": ["junction", "connection", "station"], "answer": "station"},
        {"prompt": "Choose the word for gap 4.", "options": ["employment", "job", "hobby"], "answer": "job"},
        {"prompt": "Choose the word for gap 5.", "options": ["grow", "mature", "invent"], "answer": "grow"},
        {"prompt": "Choose the word for gap 6.", "options": ["atmosphere", "vapour", "air"], "answer": "air"}
      ],
      "3.5": [
        {"prompt": "Choose the word for gap 1.", "passage": "Many people (1) ____________ in the United States, and they came from all over the world. Native American tribes lived here (2) ____________, and then the Pilgrims sailed to America in 1620. They met a Native American tribe called the Wampanoags, who (3) ____________ the Pilgrims live. They taught the Pilgrims how to grow corn, and this helped them (4) ____________. The two groups did not, however, always get along, but they came (5) ____________ in 1621. They had a feast which (6) ____________ for three days, and that was the first Thanksgiving.", "options": ["live", "visit", "appear"], "answer": "live"},
        {"prompt": "Choose the word for gap 2.", "options": ["one", "first", "unique"], "answer": "first"},
        {"prompt": "Choose the word for gap 3.", "options": ["helped", "guided", "supported"], "answer": "helped"},
        {"prompt": "Choose the word for gap 4.", "options": ["mature", "grow", "survive"], "answer": "survive"},
        {"prompt": "Choose the word for gap 5.", "options": ["united", "together", "bonded"], "answer": "together"},
        {"prompt": "Choose the word for gap 6.", "options": ["lasted", "repeated", "ended"], "answer": "lasted"}
      ],
      "3.6": [
        {"prompt": "Choose the word for gap 1.", "passage": "People all over the world welcome in the New (1) ____________. It is a time for celebration and (2) ____________. Here are some traditions from other (3) ____________. In Brazil, people spend time at the beach, where they light candles, and throw white flowers into the sea for good (4) ____________. In Canada, some people take a polar bear swim on New Year’s Day, even though the water is icy (5) ____________. In Spain and Cuba, (6) ____________ eat 12 grapes at midnight.", "options": ["Decade", "Year", "Century"], "answer": "Year"},
        {"prompt": "Choose the word for gap 2.", "options": ["christenings", "birthdays", "parties"], "answer": "parties"},
        {"prompt": "Choose the word for gap 3.", "options": ["villages", "countries", "towns"], "answer": "countries"},
        {"prompt": "Choose the word for gap 4.", "options": ["luck", "chance", "favour"], "answer": "luck"},
        {"prompt": "Choose the word for gap 5.", "options": ["frozen", "freezing", "cold"], "answer": "cold"},
        {"prompt": "Choose the word for gap 6.", "options": ["human", "native", "people"], "answer": "people"}
      ],
      "3.7": [
        {"prompt": "Choose the word for gap 1.", "passage": "Money pays for the things we need, and when you have it, then you have (1) ____________ about what you can do with it. You can save money, you can spend it, or you can (2) ____________ it away. Even kids can find ways to (3) ____________ money. For example, you can walk a dog, you can sell lemonade, you can clean a yard or shovel (4) ____________. If you want to save your money, you can put it in a special spot, or you can (5) ____________ it in a bank. It can be used to help people who need (6) ____________ or other items.", "options": ["orders", "selections", "choices"], "answer": "choices"},
        {"prompt": "Choose the word for gap 2.", "options": ["give", "force", "deposit"], "answer": "give"},
        {"prompt": "Choose the word for gap 3.", "options": ["cook", "assemble", "make"], "answer": "make"},
        {"prompt": "Choose the word for gap 4.", "options": ["rain", "snow", "steam"], "answer": "snow"},
        {"prompt": "Choose the word for gap 5.", "options": ["block", "keep", "fix"], "answer": "keep"},
        {"prompt": "Choose the word for gap 6.", "options": ["food", "diet", "meal"], "answer": "food"}
      ],
      "3.8": [
        {"prompt": "Choose the word for gap 1.", "passage": "There are many volcanoes around the (1) ____________, and they can be dangerous. Researchers study volcanoes, which are (2) ____________ with magma underneath them. Magma is hot (3) ____________ rock, and when it bursts out of the mountain as lava, volcanoes are said to erupt. Lava shoots into the (4) ____________, as do bits of rock. The lava flows down the side of the volcano, and is very (5) ____________. Volcanoes can also be quiet because not all volcanoes are (6) ____________. A dormant volcano is one that has not erupted for a long time, whereas an extinct volcano will never erupt again.", "options": ["world", "universe", "galaxy"], "answer": "world"},
        {"prompt": "Choose the word for gap 2.", "options": ["hills", "mounds", "mountains"], "answer": "mountains"},
        {"prompt": "Choose the word for gap 3.", "options": ["soup", "liquid", "juice"], "answer": "liquid"},
        {"prompt": "Choose the word for gap 4.", "options": ["cloud", "space", "sky"], "answer": "sky"},
        {"prompt": "Choose the word for gap 5.", "options": ["hot", "warm", "cold"], "answer": "hot"},
        {"prompt": "Choose the word for gap 6.", "options": ["sporty", "active", "dynamic"], "answer": "active"}
      ],
      "3.9": [
        {"prompt": "Choose the word for gap 1.", "passage": "Scientists are building a (1) ____________ telescope which will help them see deep into space. More than 400 years ago, Galileo Galilei (2) ____________ a telescope. He was an Italian scientist who used the telescope to (3) ____________ space. Since then, scientists have used telescopes to (4) ____________ big discoveries. The Hubble Space Telescope was sent to space in 1990, and it has sent back more than a million (5) ____________. Soon, a new telescope will (6) ____________ over for Hubble.", "options": ["explosive", "strong", "powerful"], "answer": "powerful"},
        {"prompt": "Choose the word for gap 2.", "options": ["built", "manufactured", "assembled"], "answer": "built"},
        {"prompt": "Choose the word for gap 3.", "options": ["calculate", "read", "study"], "answer": "study"},
        {"prompt": "Choose the word for gap 4.", "options": ["invent", "make", "produce"], "answer": "make"},
        {"prompt": "Choose the word for gap 5.", "options": ["paintings", "pictures", "drawings"], "answer": "pictures"},
        {"prompt": "Choose the word for gap 6.", "options": ["take", "give", "receive"], "answer": "take"}
      ],
      "3.10": [
        {"prompt": "Choose the word for gap 1.", "passage": "Most snakes come from eggs, and female snakes (1) ____________ eggs on the ground. They coil around the eggs to (2) ____________ them safe. Birds (3) ____________ from eggs, and most birds lay eggs in a nest, where it takes about two weeks for the eggs to hatch. An echidna is a special animal because it is one of a very small (4) ____________ of mammals which lay eggs. A female echidna lays an egg in a pouch on her body because the egg is (5) ____________ there. Most frogs come from eggs, and although frogs (6) ____________ on land and in water, they lay eggs in the water.", "options": ["drop", "lay", "find"], "answer": "lay"},
        {"prompt": "Choose the word for gap 2.", "options": ["save", "keep", "hide"], "answer": "keep"},
        {"prompt": "Choose the word for gap 3.", "options": ["come", "arrive", "reach"], "answer": "come"},
        {"prompt": "Choose the word for gap 4.", "options": ["tribe", "team", "group"], "answer": "group"},
        {"prompt": "Choose the word for gap 5.", "options": ["warm", "steaming", "burning"], "answer": "warm"},
        {"prompt": "Choose the word for gap 6.", "options": ["socialise", "live", "visit"], "answer": "live"}
      ],
      "3.11": [
        {"prompt": "Choose the word for gap 1.", "passage": "Sloths are animals which (1) ____________ in the forests of South America. They have long arms and lots of fur, and they (2) ____________ like monkeys. They are (3) ____________ because they move very slowly. Some people think sloths developed their slow-motion lifestyle, so they would be (4) ____________ to see, especially for other animals such as hawks and cats, which depend on their eyesight when (5) ____________. They have some small green plants which grow on their bodies and help them to avoid (6) ____________ animals by making them difficult to see.", "options": ["live", "inhabit", "visit"], "answer": "live"},
        {"prompt": "Choose the word for gap 2.", "options": ["watch", "see", "look"], "answer": "look"},
        {"prompt": "Choose the word for gap 3.", "options": ["puzzled", "strange", "confused"], "answer": "strange"},
        {"prompt": "Choose the word for gap 4.", "options": ["challenged", "difficult", "painful"], "answer": "difficult"},
        {"prompt": "Choose the word for gap 5.", "options": ["tracking", "trapping", "hunting"], "answer": "hunting"},
        {"prompt": "Choose the word for gap 6.", "options": ["dangerous", "ugly", "heavy"], "answer": "dangerous"}
      ],
      "3.12": [
        {"prompt": "Choose the word for gap 1.", "passage": "Porcupines are medium-sized animals with needle-like spikes, (1) ____________ their back, sides and tail. A single porcupine can have more than 30,000 quills, which are actually (2) ____________ sticks of hair. When another animal attacks the porcupine, its quills come off and go into the other animal’s flesh which is very (3) ____________. It’s easy to (4) ____________ when porcupines are angry. They stomp their feet, hiss, and (5) ____________ their quills, which normally lie flat against the porcupine’s body. While porcupines don’t get angry very often, they (6) ____________ themselves by charging or shaking their spiked tail at animals which attack them.", "options": ["blocking", "covering", "hiding"], "answer": "covering"},
        {"prompt": "Choose the word for gap 2.", "options": ["sharp", "wet", "bouncy"], "answer": "sharp"},
        {"prompt": "Choose the word for gap 3.", "options": ["painful", "careful", "noticeable"], "answer": "painful"},
        {"prompt": "Choose the word for gap 4.", "options": ["tell", "ask", "say"], "answer": "tell"},
        {"prompt": "Choose the word for gap 5.", "options": ["spin", "shake", "twist"], "answer": "shake"},
        {"prompt": "Choose the word for gap 6.", "options": ["deny", "defend", "resist"], "answer": "defend"}
      ],
      "3.13": [
        {"prompt": "Choose the word for gap 1.", "passage": "There is an insect (1) ____________ the Madagascar hissing cockroach, which is all hiss and no sting. Its alarm hiss, which sounds like a loud snake hiss, is the cockroach’s attempt to (2) ____________ off anything that frightens it. The male cockroach also uses (3) ____________ hisses to attract a female cockroach. It does the (4) ____________ to frighten other male cockroaches. When defending their territory from other males, these cockroaches will hiss, push, and shove, and stand on their toes to (5) ____________ who’s boss. The male that is (6) ____________ than the others and hisses more, usually wins.", "options": ["called", "known", "addressed"], "answer": "called"},
        {"prompt": "Choose the word for gap 2.", "options": ["shock", "terrify", "scare"], "answer": "scare"},
        {"prompt": "Choose the word for gap 3.", "options": ["opposite", "different", "contrary"], "answer": "different"},
        {"prompt": "Choose the word for gap 4.", "options": ["identical", "same", "copy"], "answer": "same"},
        {"prompt": "Choose the word for gap 5.", "options": ["act", "present", "show"], "answer": "show"},
        {"prompt": "Choose the word for gap 6.", "options": ["larger", "newer", "deeper"], "answer": "larger"}
      ],
      "3.14": [
        {"prompt": "Choose the word for gap 1.", "passage": "Honeybees live in colonies with one queen (1) ____________ the whole hive. Worker honeybees are all females and are the only bees most people ever see (2) ____________ around the outside of the hive. They (3) ____________ for food, build and protect the hive. Many different kinds of honeybees still occur in the wild, but honeybees are (4) ____________. Honeybees are (5) ____________ for flowers, fruits, and vegetables. They live on stored honey and pollen all winter and get (6) ____________ together into a ball to stay warm. All honeybees are happy to work together.", "options": ["trotting", "jogging", "running"], "answer": "running"},
        {"prompt": "Choose the word for gap 2.", "options": ["gliding", "flying", "lifting"], "answer": "flying"},
        {"prompt": "Choose the word for gap 3.", "options": ["see", "watch", "look"], "answer": "look"},
        {"prompt": "Choose the word for gap 4.", "options": ["disappearing", "hiding", "escaping"], "answer": "disappearing"},
        {"prompt": "Choose the word for gap 5.", "options": ["priceless", "important", "treasured"], "answer": "important"},
        {"prompt": "Choose the word for gap 6.", "options": ["around", "close", "near"], "answer": "close"}
      ],
      "3.15": [
        {"prompt": "Choose the word for gap 1.", "passage": "Mosquitoes are famous all over the world for their (1) ____________ bites. But they’re also (2) ____________ for spreading some of the world’s worst diseases. Only female mosquitoes actually (3) ____________. They use their mouths, which look (4) ____________ an upside-down funnel with the narrow end pointing down, to bite their victim and sip liquid. This liquid could be either blood, (5) ____________ or animal, or plant juices, depending on the kind of mosquito. Male mosquitoes (6) ____________ only on plant juices.", "options": ["scratchy", "itchy", "sharp"], "answer": "itchy"},
        {"prompt": "Choose the word for gap 2.", "options": ["known", "recognise", "know"], "answer": "known"},
        {"prompt": "Choose the word for gap 3.", "options": ["bite", "chew", "swallow"], "answer": "bite"},
        {"prompt": "Choose the word for gap 4.", "options": ["similar", "like", "same"], "answer": "like"},
        {"prompt": "Choose the word for gap 5.", "options": ["man", "humanity", "human"], "answer": "human"},
        {"prompt": "Choose the word for gap 6.", "options": ["eat", "dine", "feed"], "answer": "feed"}
      ],
      "3.16": [
        {"prompt": "Choose the word for gap 1.", "passage": "Moths are like butterflies, except that their wings are thicker, and they have bigger bodies. They also like to fly around street lights at (1) ____________ in summer. The Luna moth begins life as a very (2) ____________ caterpillar, which is a kind of insect. When it’s born, this caterpillar (3) ____________ most of its time eating the leaves of many different kinds of trees. In fact, all it does for a (4) ____________ is eat. After about a month of eating these plants, the caterpillar (5) ____________ a small house around its body, which is called a cocoon. The insect lives inside this for about three weeks, and then it (6) ____________ out as a moth. The Luna moth is very special because it has beautiful green wings, which have an unusual shape, and little circles on them.", "options": ["night", "dark", "evening"], "answer": "night"},
        {"prompt": "Choose the word for gap 2.", "options": ["new", "friendly", "hungry"], "answer": "hungry"},
        {"prompt": "Choose the word for gap 3.", "options": ["makes", "spends", "does"], "answer": "spends"},
        {"prompt": "Choose the word for gap 4.", "options": ["minute", "second", "while"], "answer": "while"},
        {"prompt": "Choose the word for gap 5.", "options": ["pushes", "builds", "lifts"], "answer": "builds"},
        {"prompt": "Choose the word for gap 6.", "options": ["comes", "arrives", "meets"], "answer": "comes"}
      ],
      "3.17": [
        {"prompt": "Choose the word for gap 1.", "passage": "Everyone knows that apes like living in trees, but not all apes are the same. There is one (1) ____________ of ape which can do some very special things. Gibbons are small apes with a (2) ____________ of soft fur and no tails. They live in trees and like to (3) ____________ high up in the branches of trees. Their very long arms let them swing through the tree branches with no (4) ____________. They can also change the way they are going very quickly, and can (5) ____________ flying birds and eat them after landing. Gibbons are some of the fastest animals in the world. They are so fast that they don’t appear to touch a branch, before swinging off and catching the (6) ____________ branch. They fly very high through the air, and jump a long way, before landing.", "options": ["part", "kind", "family"], "answer": "kind"},
        {"prompt": "Choose the word for gap 2.", "options": ["lot", "lots", "many"], "answer": "lot"},
        {"prompt": "Choose the word for gap 3.", "options": ["come", "visit", "stay"], "answer": "stay"},
        {"prompt": "Choose the word for gap 4.", "options": ["problems", "breaks", "ideas"], "answer": "problems"},
        {"prompt": "Choose the word for gap 5.", "options": ["pick", "hold", "catch"], "answer": "catch"},
        {"prompt": "Choose the word for gap 6.", "options": ["after", "next", "other"], "answer": "next"}
      ],
      "3.18": [
        {"prompt": "Choose the word for gap 1.", "passage": "Some of the strangest insects that live on earth are stick insects, which are also known as walking sticks. They are called stick insects because they (1) ____________ just like a small piece of wood. They live in hot (2) ____________, usually in trees and plants in forests, all over the world. They are very much like grasshoppers, crickets, and mantises, and they are (3) ____________ brown, green, or black in colour. They’re also famous for being the world’s longest insects. The longest one ever found was as long as a (4) ____________. This insect spends much of its time in trees, (5) ____________ leaves, and trying to look like a piece of wood. When animals which eat insects, such as birds, come near, the insect (6) ____________ to be very still, so that it is not seen, and, of course, not eaten.", "options": ["look", "see", "watch"], "answer": "look"},
        {"prompt": "Choose the word for gap 2.", "options": ["places", "rooms", "gardens"], "answer": "places"},
        {"prompt": "Choose the word for gap 3.", "options": ["nearly", "maybe", "usually"], "answer": "usually"},
        {"prompt": "Choose the word for gap 4.", "options": ["boss", "king", "ruler"], "answer": "ruler"},
        {"prompt": "Choose the word for gap 5.", "options": ["drinking", "eating", "touching"], "answer": "eating"},
        {"prompt": "Choose the word for gap 6.", "options": ["tries", "wants", "gives"], "answer": "tries"}
      ],
      "3.19": [
        {"prompt": "Choose the word for gap 1.", "passage": "Some children keep turtles as pets, the kinds that swim in water, but there are other kinds of turtles which don’t live in water. Desert tortoises (1) ____________ in the deserts between the US and Mexico. During the summer, the (2) ____________ gets very hot where they live. To stay cool, these tortoises use their strong legs to (3) ____________ holes, where they can hide from the sun. Some of the holes they use are very long and (4) ____________, and they can get pretty crowded. As many as 25 desert tortoises might live (5) ____________ in one hole. The animals also make lines on the ground to (6) ____________ the water that falls as rain. After a storm, they come back to these holes to drink the water that’s collected inside, because they can get very thirsty.", "options": ["visit", "live", "stay"], "answer": "live"},
        {"prompt": "Choose the word for gap 2.", "options": ["ground", "floor", "roof"], "answer": "ground"},
        {"prompt": "Choose the word for gap 3.", "options": ["have", "do", "make"], "answer": "make"},
        {"prompt": "Choose the word for gap 4.", "options": ["deep", "high", "soft"], "answer": "deep"},
        {"prompt": "Choose the word for gap 5.", "options": ["another", "other", "together"], "answer": "together"},
        {"prompt": "Choose the word for gap 6.", "options": ["catch", "pick", "lift"], "answer": "catch"}
      ],
      "3.20": [
        {"prompt": "Choose the word for gap 1.", "passage": "Earthworms live in the ground and are very important because they make the ground healthy for plants to grow in. They are (1) ____________ all over the world, but they are more common in Europe. They do not live in deserts or (2) ____________ where there is a lot of snow and ice. This is because it is too (3) ____________ for them and the ground is hard. People have (4) ____________ some kinds of earthworms which were as long as a ruler, but they are usually only as long as your finger. Their bodies are (5) ____________ up of little rings, and they have small hairs on them. The worm uses these rings to (6) ____________ and make holes. People who like fishing go looking for earthworms because they use them to catch fish with. Fish love eating worms.", "options": ["found", "put", "discovered"], "answer": "found"},
        {"prompt": "Choose the word for gap 2.", "options": ["corners", "places", "rooms"], "answer": "places"},
        {"prompt": "Choose the word for gap 3.", "options": ["cold", "sad", "fresh"], "answer": "cold"},
        {"prompt": "Choose the word for gap 4.", "options": ["looked", "watched", "seen"], "answer": "seen"},
        {"prompt": "Choose the word for gap 5.", "options": ["made", "done", "left"], "answer": "made"},
        {"prompt": "Choose the word for gap 6.", "options": ["stay", "move", "carry"], "answer": "move"}
      ],
      "3.21": [
        {"prompt": "Choose the word for gap 1.", "passage": "Away from the problems (1) ____________ the city is the peace and quiet of the countryside. This is often a short drive where the air is clear and unpolluted. If you stop at a small village, you will find life is slower than in the city (2) ____________ more relaxed and friendly people.\n\n(3) ____________ of the land has crops growing, as well as animals on the farms. As you drive further, you might find some areas of natural beauty.\n\nThese areas (4) ____________ created as National Parks by the government, and here wildlife (5) ____________ live and move about safely. It is in these places (6) ____________ from the noisy cities, that you can experience the natural beauty of the countryside.", "options": ["at", "of", "on"], "answer": "of"},
        {"prompt": "Choose the word for gap 2.", "options": ["from", "to", "with"], "answer": "with"},
        {"prompt": "Choose the word for gap 3.", "options": ["Some", "Any", "Every"], "answer": "Some"},
        {"prompt": "Choose the word for gap 4.", "options": ["are", "is", "be"], "answer": "are"},
        {"prompt": "Choose the word for gap 5.", "options": ["must", "can", "have"], "answer": "can"},
        {"prompt": "Choose the word for gap 6.", "options": ["away", "out", "off"], "answer": "away"}
      ],
      "3.22": [
        {"prompt": "Choose the word for gap 1.", "passage": "Harry Webb, the young English go-kart driver, is becoming more and more famous. Each time people see him on the racetrack, they can’t believe he is (1) ____________ 12.\n\nHarry’s dad sells cars, but he is also his manager. He says, ‘Harry was just doing it for fun, and then we entered him for some races. He won his first race (2) ____________ he was ten, and he hasn’t lost one yet!’\n\nHarry is very popular, and his photos are (3) ____________ many sports magazines about motor racing. ‘When I’m at school,’ Harry says, ‘I just want to be (4) ____________ a normal schoolboy.’ But Harry doesn’t have a normal schoolboy’s life. He often has to travel around (5) ____________ world to different races, so he doesn’t have much free time at the weekend. He (6) ____________ angry sometimes because he wants to go out with friends. However, one day he hopes to be a World Champion F1 driver, so he has to work hard to get there.", "options": ["only", "more", "less"], "answer": "only"},
        {"prompt": "Choose the word for gap 2.", "options": ["where", "when", "what"], "answer": "when"},
        {"prompt": "Choose the word for gap 3.", "options": ["on", "at", "in"], "answer": "in"},
        {"prompt": "Choose the word for gap 4.", "options": ["like", "love", "same"], "answer": "like"},
        {"prompt": "Choose the word for gap 5.", "options": ["a", "the", "an"], "answer": "the"},
        {"prompt": "Choose the word for gap 6.", "options": ["gets", "has", "makes"], "answer": "gets"}
      ],
      "3.23": [
        {"prompt": "Choose the word for gap 1.", "passage": "In the early 1970s, hip hop music became popular in New York, USA. The people who were interested in this music started (1) ____________ certain kinds of clothes. DJs were the first people to wear hip hop fashion. They wore clothes that were like disco fashions (2) ____________ were popular then. By the 1980s, hip hop singers were an important part of the music world, and hip hop fashion began to change.\n\nIn the early 1980s, (3) ____________ hip hop singers dressed in comfortable clothes such as trousers that were (4) ____________ big for them and colourful T-shirts. During the 1990s, hats and sports clothes became popular. Hip Hop singers also began to wear a lot of heavy gold.\n\nMany people think that hip hop is (5) ____________ of the biggest fashions that has (6) ____________ come out of the USA.", "options": ["wear", "wears", "wearing"], "answer": "wearing"},
        {"prompt": "Choose the word for gap 2.", "options": ["what", "whose", "that"], "answer": "that"},
        {"prompt": "Choose the word for gap 3.", "options": ["lots", "much", "most"], "answer": "most"},
        {"prompt": "Choose the word for gap 4.", "options": ["only", "too", "enough"], "answer": "too"},
        {"prompt": "Choose the word for gap 5.", "options": ["any", "both", "one"], "answer": "one"},
        {"prompt": "Choose the word for gap 6.", "options": ["ever", "still", "after"], "answer": "ever"}
      ],
      "3.24": [
        {"prompt": "Choose the word for gap 1.", "passage": "Rosa Bonheur was a French painter who was possibly the most (1) ____________ female artist of the 19th Century. She was born in 1822 in Bordeaux, France and was the oldest child in a family of artists. Her father was a well-known painter and her mother, who died when Rosa was eleven, was a piano teacher. When she was 6 Rosa (2) ____________ to Paris with her brothers and mother.\n\nShe was very (3) ____________ at school and her father took her out of school and became her art tutor. Rosa (4) ____________ some of the great paintings in the Parisian art galleries and became a very popular painter of animals. People could (5) ____________ her work in French art galleries. One painting, ‘The Horse Fair’ which is a very large work that measures nearly three metres high by five metres (6) ____________, is in the Metropolitan Museum of Art in New York.", "options": ["high", "famous", "great"], "answer": "famous"},
        {"prompt": "Choose the word for gap 2.", "options": ["left", "lived", "moved"], "answer": "moved"},
        {"prompt": "Choose the word for gap 3.", "options": ["down", "sorry", "unhappy"], "answer": "unhappy"},
        {"prompt": "Choose the word for gap 4.", "options": ["copied", "made", "tried"], "answer": "copied"},
        {"prompt": "Choose the word for gap 5.", "options": ["learn", "see", "look"], "answer": "see"},
        {"prompt": "Choose the word for gap 6.", "options": ["straight", "full", "wide"], "answer": "wide"}
      ],
      "3.25": [
        {"prompt": "Choose the word for gap 1.", "passage": "How does a dog’s lifespan compare to a human’s? Simply multiply the dog’s age (1) ____________ seven and you can see (2) ____________ it equals in human years. During years one and two of a dog’s life, it is still a puppy. It acts like a baby, eats a lot, and has nonstop energy. It also (3) ____________ try things many times before it learns them, just like you.\n\nYears three to five are the young adult years. Dogs this age are usually confident, healthy, and strong. Age six to eight marks a dog’s middle-age years. They still like to play, be trained, and go for (4) ____________ but may like to relax a bit more, too. By (5) ____________ stage of life, a dog is happily part of your family.\n\nIf your dog is nine or ten years old, then your pal is really a senior citizen. Senior dogs are sweet and not demanding. They may (6) ____________ have more health problems. Most dogs this age just like to be by your side and to be petted a lot.", "options": ["by", "to", "in"], "answer": "by"},
        {"prompt": "Choose the word for gap 2.", "options": ["when", "what", "which"], "answer": "what"},
        {"prompt": "Choose the word for gap 3.", "options": ["goes", "has", "must"], "answer": "must"},
        {"prompt": "Choose the word for gap 4.", "options": ["walks", "steps", "roads"], "answer": "walks"},
        {"prompt": "Choose the word for gap 5.", "options": ["it", "this", "there"], "answer": "this"},
        {"prompt": "Choose the word for gap 6.", "options": ["be", "to", "also"], "answer": "also"}
      ],
      "3.26": [
        {"prompt": "Choose the word for gap 1.", "passage": "It is time to rethink the meaning of the word “literacy”. We used to think of literacy (1) ____________ the ability to read and write. Now we need to think beyond reading and writing. We all need to learn (2) ____________ to create and collaborate on videos, photos, blogs, wikis, online forums, and other kinds of digital media. This can be difficult (3) ____________ teachers and students do not have access to the Internet, but the core skills can be practised in classrooms without technology. One of the (4) ____________ important skills we must now learn is collaboration, and this can be practised on a chalkboard, whiteboard, or even a simple piece of paper. We can (5) ____________ to listen to one another, use each other’s strengths, and practise working together (6) ____________ any environment.", "options": ["as", "with", "for"], "answer": "as"},
        {"prompt": "Choose the word for gap 2.", "options": ["where", "how", "why"], "answer": "how"},
        {"prompt": "Choose the word for gap 3.", "options": ["when", "what", "why"], "answer": "when"},
        {"prompt": "Choose the word for gap 4.", "options": ["much", "more", "most"], "answer": "most"},
        {"prompt": "Choose the word for gap 5.", "options": ["learn", "know", "understand"], "answer": "learn"},
        {"prompt": "Choose the word for gap 6.", "options": ["on", "at", "in"], "answer": "in"}
      ],
      "3.27": [
        {"prompt": "Choose the word for gap 1.", "passage": "The bicycle is a cheap and clean way to travel. The first bicycle was made about one hundred and fifty years ago. At first, bicycles were (1) ____________. Only rich people could buy one. These early bicycles looked very different from the ones we have today. Later, (2) ____________ bicycles became cheaper, many people bought one. People started (3) ____________ bicycles to work and in their free time. Today, people use cars more than bicycles; cars are much (4) ____________ and you don’t get wet when it rains! But some people still prefer to cycle to work. They say that (5) ____________ are too many cars in town centres and you can’t find anywhere to (6) ____________.", "options": ["expensive", "cheap", "heavy"], "answer": "expensive"},
        {"prompt": "Choose the word for gap 2.", "options": ["where", "when", "what"], "answer": "when"},
        {"prompt": "Choose the word for gap 3.", "options": ["buying", "making", "riding"], "answer": "riding"},
        {"prompt": "Choose the word for gap 4.", "options": ["bigger", "faster", "cleaner"], "answer": "faster"},
        {"prompt": "Choose the word for gap 5.", "options": ["they", "it", "there"], "answer": "there"},
        {"prompt": "Choose the word for gap 6.", "options": ["stop", "leave", "park"], "answer": "park"}
      ],
      "3.28": [
        {"prompt": "Choose the word for gap 1.", "passage": "Nobody has ever seen a dinosaur. The last dinosaur died about 60 million years ago, a long time (1) ____________ there were any people on the earth. Nobody knows for sure why they all died. The nearest (2) ____________ relatives of dinosaurs are birds.\n\nDinosaurs didn’t all look the same. There were more (3) ____________ 5000 kinds. Some were very small, but others were giants. The largest ones were bigger than any other animals that ever lived (4) ____________ land.\n\nThe Brontosaurus, for example, was twenty metres long, and it (5) ____________ plants. The Tyrannosaurus Rex was not as big, but it was stronger. It had sharp teeth for eating meat, and it could also run fast (6) ____________ it had long back legs.", "options": ["when", "before", "that"], "answer": "before"},
        {"prompt": "Choose the word for gap 2.", "options": ["living", "live", "lives"], "answer": "living"},
        {"prompt": "Choose the word for gap 3.", "options": ["that", "as", "than"], "answer": "than"},
        {"prompt": "Choose the word for gap 4.", "options": ["in", "at", "on"], "answer": "on"},
        {"prompt": "Choose the word for gap 5.", "options": ["ate", "eat", "eats"], "answer": "ate"},
        {"prompt": "Choose the word for gap 6.", "options": ["where", "because", "that"], "answer": "because"}
      ],
      "3.29": [
        {"prompt": "Choose the word for gap 1.", "passage": "Otters are small brown animals that live (1) ____________ rivers and lakes. They are excellent swimmers and can spend (2) ____________ hour or more in the water when they are looking for food. Their fur is very thick, and this (3) ____________ them warm even in cold water. Otters can stay underwater (4) ____________ several minutes while they hunt. They eat fish and a (5) ____________ insects. Otters are popular with many people (6) ____________ they are very good swimmers and look cute when they play.", "options": ["at", "into", "near"], "answer": "near"},
        {"prompt": "Choose the word for gap 2.", "options": ["a", "an", "the"], "answer": "an"},
        {"prompt": "Choose the word for gap 3.", "options": ["keep", "keeps", "keeping"], "answer": "keeps"},
        {"prompt": "Choose the word for gap 4.", "options": ["in", "for", "during"], "answer": "for"},
        {"prompt": "Choose the word for gap 5.", "options": ["little", "some", "few"], "answer": "few"},
        {"prompt": "Choose the word for gap 6.", "options": ["so", "and", "because"], "answer": "because"}
      ],
      "3.30": [
        {"prompt": "Choose the word for gap 1.", "passage": "Glaciers are very large, slow-moving rivers of thick ice. Some glaciers are (1) ____________ small as a football field, but others are much bigger. Most of the world’s glaciers are (2) ____________ the Antarctic and in Greenland. Many (3) ____________ the glaciers are melting because the temperature of the earth is rising. Glaciers (4) ____________ made of thick ice that has formed over thousands of years. When the temperature (5) ____________ increased, the ice begins to melt and the oceans rise (6) ____________. This can cause flooding in many places around the world. Glaciers also contain about 75% of the world’s freshwater.", "options": ["than", "like", "as"], "answer": "as"},
        {"prompt": "Choose the word for gap 2.", "options": ["on", "at", "in"], "answer": "in"},
        {"prompt": "Choose the word for gap 3.", "options": ["from", "with", "of"], "answer": "of"},
        {"prompt": "Choose the word for gap 4.", "options": ["is", "are", "be"], "answer": "are"},
        {"prompt": "Choose the word for gap 5.", "options": ["have", "had", "has"], "answer": "has"},
        {"prompt": "Choose the word for gap 6.", "options": ["down", "away", "up"], "answer": "up"}
      ],
      "3.31": [
        {"prompt": "Choose the word for gap 1.", "passage": "Cars have a long and interesting history. It is difficult to (1) ____________ when the first car was made. Most people (2) ____________ that it was made by Karl Benz in 1885. Then in the early twentieth century, cars (3) ____________ widely available.\n\nOne of the first cars that it was (4) ____________ for ordinary working people to buy was the Model T Ford, made by Henry Ford in the USA. Henry Ford found a way of making a large number of cars quickly and cheaply, and this changed the way that people thought about how to manufacture things. By 1927, Ford had (5) ____________ 15 million cars.\n\nToday, car-making (6) ____________ jobs to millions of workers. But the world is changing, and the future of cars is far from clear.", "options": ["say", "talk", "believe"], "answer": "say"},
        {"prompt": "Choose the word for gap 2.", "options": ["allow", "agree", "arrive"], "answer": "agree"},
        {"prompt": "Choose the word for gap 3.", "options": ["turned", "started", "became"], "answer": "became"},
        {"prompt": "Choose the word for gap 4.", "options": ["possible", "general", "ready"], "answer": "possible"},
        {"prompt": "Choose the word for gap 5.", "options": ["sold", "spent", "shown"], "answer": "sold"},
        {"prompt": "Choose the word for gap 6.", "options": ["has", "wins", "gives"], "answer": "gives"}
      ],
      "3.32": [
        {"prompt": "Choose the word for gap 1.", "passage": "Today most people (1) ____________ Lewis Carroll as the author of two books: Alice’s Adventures in Wonderland and Through the Looking-Glass. In the second book, Alice falls asleep one evening. In her dream, she goes (2) ____________ a mirror to the world on the other side. She (3) ____________ out that the countryside there is a giant board in a game of chess, and she must move across it to become a queen. She (4) ____________ people and animals from the first book and some new ones. A few are frightening, but others are (5) ____________ to her. The story ends when Alice becomes a queen and finally (6) ____________ back home.", "options": ["return", "repeat", "remember"], "answer": "remember"},
        {"prompt": "Choose the word for gap 2.", "options": ["through", "along", "away"], "answer": "through"},
        {"prompt": "Choose the word for gap 3.", "options": ["looks", "finds", "learns"], "answer": "finds"},
        {"prompt": "Choose the word for gap 4.", "options": ["knows", "meets", "speaks"], "answer": "meets"},
        {"prompt": "Choose the word for gap 5.", "options": ["kind", "careful", "real"], "answer": "kind"},
        {"prompt": "Choose the word for gap 6.", "options": ["looks up", "gets up", "wakes up"], "answer": "wakes up"}
      ],
      "3.33": [
        {"prompt": "Choose the word for gap 1.", "passage": "Florence Nightingale was born in 1820. Her parents gave her an excellent education, but two hundred years ago the daughters of rich parents didn’t have careers. Their families expected them to (1) ____________ married and stay at home. But Florence wanted to be a nurse and (2) ____________ sick people. In 1854 she travelled to Turkey. At that time, Britain and some other countries were fighting a war against Russia. Florence worked very (3) ____________ to improve the care of injured soldiers in the hospital. She became (4) ____________ all over the world for her work there.\n\nFlorence started a school for nurses in 1864 and, for the first (5) ____________, being a nurse became a real job. She also understood that it was very important to (6) ____________ things clean in hospitals.\n\nFlorence died in 1910 at the age of ninety.", "options": ["get", "become", "have"], "answer": "get"},
        {"prompt": "Choose the word for gap 2.", "options": ["look at", "look for", "look after"], "answer": "look after"},
        {"prompt": "Choose the word for gap 3.", "options": ["certainly", "hard", "best"], "answer": "hard"},
        {"prompt": "Choose the word for gap 4.", "options": ["special", "favourite", "famous"], "answer": "famous"},
        {"prompt": "Choose the word for gap 5.", "options": ["time", "age", "year"], "answer": "time"},
        {"prompt": "Choose the word for gap 6.", "options": ["let", "be", "keep"], "answer": "keep"}
      ],
      "3.34": [
        {"prompt": "Choose the word for gap 1.", "passage": "Stonehenge is one of the world’s most famous monuments. It is a circle of huge stones in the south of England. People started making it 5,000 years ago, but they took over 1,000 years to (1) ____________ it. If you (2) ____________ Stonehenge today, you will see many stones still standing, but it is a mystery how people (3) ____________ them there. The stones are very (4) ____________: the smaller stones are about 3,600 kilograms each, and the bigger ones are about 22,000 kilograms! Archaeologists believe that people carried some stones 32 kilometres, but it is possible that the bigger ones came from 225 kilometres (5) ____________ in Wales. They (6) ____________ that people carried the stones to a river and put them on simple boats. They then took them to the stone circle.", "options": ["grow", "build", "have"], "answer": "build"},
        {"prompt": "Choose the word for gap 2.", "options": ["return", "miss", "visit"], "answer": "visit"},
        {"prompt": "Choose the word for gap 3.", "options": ["brought", "bought", "became"], "answer": "brought"},
        {"prompt": "Choose the word for gap 4.", "options": ["high", "hard", "heavy"], "answer": "heavy"},
        {"prompt": "Choose the word for gap 5.", "options": ["far", "away", "there"], "answer": "away"},
        {"prompt": "Choose the word for gap 6.", "options": ["think", "hope", "wish"], "answer": "think"}
      ],
      "3.35": [
        {"prompt": "Choose the word for gap 1.", "passage": "Helen Keller was born in the USA in 1880. When she was nineteen months old she was very sick and nearly (1) ____________. She got better, but she lost the use of her eyes and ears, so she could not see or (2) ____________. Her (3) ____________ life was very difficult. She couldn’t go to school with other children, but her parents (4) ____________ a teacher for her. When she was seven, she finally began learning to (5) ____________ sign language, and her life changed.\n\nHelen studied hard and went to university. This was an amazing achievement for a person like Helen. As an adult, she spent a lot of time talking to people about her life.\n\nHelen became (6) ____________ during her lifetime and there are many books and films about her.", "options": ["finished", "passed", "died"], "answer": "died"},
        {"prompt": "Choose the word for gap 2.", "options": ["hear", "listen", "watch"], "answer": "hear"},
        {"prompt": "Choose the word for gap 3.", "options": ["young", "child", "early"], "answer": "early"},
        {"prompt": "Choose the word for gap 4.", "options": ["found", "looked", "caught"], "answer": "found"},
        {"prompt": "Choose the word for gap 5.", "options": ["use", "have", "be"], "answer": "use"},
        {"prompt": "Choose the word for gap 6.", "options": ["favourite", "famous", "known"], "answer": "famous"}
      ],
      "4.1": [
        {"prompt": "Write the word for gap 1.", "passage": "Hi Sally,\n\nSam just phoned (1) ____________. He’s booked (2) ____________ tennis court for Saturday. He wanted (3) ____________ know if I wanted a game. He asked me to ask you so (4) ____________ we could play doubles. Mark will be there. Do (5) ____________ fancy coming? If you do, let me know as soon (6) ____________ possible.\n\nMary", "answer": "me"},
        {"prompt": "Write the word for gap 2.", "answer": "a"},
        {"prompt": "Write the word for gap 3.", "answer": "to"},
        {"prompt": "Write the word for gap 4.", "answer": "that"},
        {"prompt": "Write the word for gap 5.", "answer": "you"},
        {"prompt": "Write the word for gap 6.", "answer": "as"}
      ],
      "4.2": [
        {"prompt": "Write the word for gap 1.", "passage": "Dear Jade,\n\nMy parents wanted (1) ____________ know what I wanted for my birthday, and I asked if we could go to the beach to celebrate it next weekend. They said that was a good idea, and I could take some (2) ____________ my friends, so I thought how nice it would be if all the girls from school were there. Would you (3) ____________ to come? Mary, Linda (4) ____________ Sarah have said they will come and I’m waiting for Jackie to call me, but I’m sure she will say yes. I think it will (5) ____________ fantastic. We’ll have a (6) ____________ of fun.\n\nI really hope you can come.\n\nLove,\nHelen", "answer": "to"},
        {"prompt": "Write the word for gap 2.", "answer": "of"},
        {"prompt": "Write the word for gap 3.", "answer": "like"},
        {"prompt": "Write the word for gap 4.", "answer": "and"},
        {"prompt": "Write the word for gap 5.", "answer": "be"},
        {"prompt": "Write the word for gap 6.", "answer": "lot"}
      ],
      "4.3": [
        {"prompt": "Write the word for gap 1.", "passage": "Dear Kenny,\n\nI’m sorry I didn’t go (1) ____________ your party yesterday. I was excited about it and I wanted to wear my new shirt that I got (2) ____________ Christmas. Unfortunately, there was a problem with my dad’s car at (3) ____________ last moment. So, he couldn’t drive me to the party, and it (4) ____________ too late to take the bus.\n\nI feel really bad about it. I bought you (5) ____________ lovely present, which I know you will like very much. Can I come and give (6) ____________ to you tomorrow?\n\nAnyway, give me a call when you can.\n\nLots of love, and happy birthday,\nAlba", "answer": "to"},
        {"prompt": "Write the word for gap 2.", "answer": "for"},
        {"prompt": "Write the word for gap 3.", "answer": "the"},
        {"prompt": "Write the word for gap 4.", "answer": "was"},
        {"prompt": "Write the word for gap 5.", "answer": "a"},
        {"prompt": "Write the word for gap 6.", "answer": "it"}
      ],
      "4.4": [
        {"prompt": "Write the word for gap 1.", "passage": "Dear Sir,\n\nI am writing because I saw your advertisement (1) ____________ English courses. The advertisement was (2) ____________ the local newspaper.\n\nI would like to have (3) ____________ more information because I am quite interested. I have a (4) ____________ questions. How (5) ____________ does each course cost? How (6) ____________ do the courses last and when does the next course start?\n\nPlease write back soon,\nMonica Shephard", "answer": "about", "alternatives": ["for"]},
        {"prompt": "Write the word for gap 2.", "answer": "in"},
        {"prompt": "Write the word for gap 3.", "answer": "some"},
        {"prompt": "Write the word for gap 4.", "answer": "few"},
        {"prompt": "Write the word for gap 5.", "answer": "much"},
        {"prompt": "Write the word for gap 6.", "answer": "long"}
      ],
      "4.5": [
        {"prompt": "Write the word for gap 1.", "passage": "Dear Rob,\n\nI feel really bad because I couldn’t come (1) ____________ your birthday party last weekend. We had (2) ____________ bit of a family emergency. My little brother hurt himself while he (3) ____________ playing football. We had (4) ____________ take him to the hospital. Luckily nothing was broken and all (5) ____________ well now. I hope it was a great party and that everyone had a lot (6) ____________ fun.\n\nBest wishes,\nMaggy", "answer": "to"},
        {"prompt": "Write the word for gap 2.", "answer": "a"},
        {"prompt": "Write the word for gap 3.", "answer": "was"},
        {"prompt": "Write the word for gap 4.", "answer": "to"},
        {"prompt": "Write the word for gap 5.", "answer": "is"},
        {"prompt": "Write the word for gap 6.", "answer": "of"}
      ],
      "4.6": [
        {"prompt": "Write the word for gap 1.", "passage": "Dear Doug and Grace,\n\nI want to thank you (1) ____________ letting me stay in your lovely home. It (2) ____________ really great to see you both again. Here are all the photographs (3) ____________ your family that I took. I think (4) ____________ are really good. I hope you like (5) ____________.\n\nNext week I am going to visit my sister in New York, and I (6) ____________ take a lot of photos there, too.\n\nLove,\nNigella", "answer": "for"},
        {"prompt": "Write the word for gap 2.", "answer": "was"},
        {"prompt": "Write the word for gap 3.", "answer": "of"},
        {"prompt": "Write the word for gap 4.", "answer": "they", "alternatives": ["these", "those"]},
        {"prompt": "Write the word for gap 5.", "answer": "them"},
        {"prompt": "Write the word for gap 6.", "answer": "will"}
      ],
      "4.7": [
        {"prompt": "Write the word for gap 1.", "passage": "Dear Greg,\n\nI am writing because I am coming (1) ____________ your country next month. I will be travelling (2) ____________ some friends. We don’t have (3) ____________ idea where to stay. I was hoping you could give me (4) ____________ good ideas. We would like (5) ____________ stay somewhere near the centre. Do you think you will (6) ____________ able to help?\n\nBarry", "answer": "to"},
        {"prompt": "Write the word for gap 2.", "answer": "with"},
        {"prompt": "Write the word for gap 3.", "answer": "any"},
        {"prompt": "Write the word for gap 4.", "answer": "some"},
        {"prompt": "Write the word for gap 5.", "answer": "to"},
        {"prompt": "Write the word for gap 6.", "answer": "be"}
      ],
      "4.8": [
        {"prompt": "Write the word for gap 1.", "passage": "Dear Mrs. Lambert,\n\nI want to thank you (1) ____________ letting me stay with you this summer. It was very kind (2) ____________ you.\n\nSome friends and I (3) ____________ now travelling around Europe. After this holiday I will have (4) ____________ go back to university. I will always remember the experience of learning English by staying with (5) ____________ family.\n\nIf you ever need anything (6) ____________ me, please contact me.\n\nBest wishes,\nDavid", "answer": "for"},
        {"prompt": "Write the word for gap 2.", "answer": "of"},
        {"prompt": "Write the word for gap 3.", "answer": "are"},
        {"prompt": "Write the word for gap 4.", "answer": "to"},
        {"prompt": "Write the word for gap 5.", "answer": "a", "alternatives": ["your"]},
        {"prompt": "Write the word for gap 6.", "answer": "from"}
      ],
      "4.9": [
        {"prompt": "Write the word for gap 1.", "passage": "Hi Linda,\n\nI (1) ____________ writing from Cambridge. I have (2) ____________ here studying in a language school, and I am having a great time.\n\nI study with (3) ____________ group of students from all over the world, and they are really interesting. We have classes every morning (4) ____________ four hours. Then we are free (5) ____________ the afternoon to go sightseeing. My teachers are very friendly. If I make a mistake, they (6) ____________ very helpful.\n\nWrite and tell me what you are doing. I would love to know.\n\nBest wishes,\nLaly", "answer": "am"},
        {"prompt": "Write the word for gap 2.", "answer": "been"},
        {"prompt": "Write the word for gap 3.", "answer": "a"},
        {"prompt": "Write the word for gap 4.", "answer": "for"},
        {"prompt": "Write the word for gap 5.", "answer": "in", "alternatives": ["during"]},
        {"prompt": "Write the word for gap 6.", "answer": "are"}
      ],
      "4.10": [
        {"prompt": "Write the word for gap 1.", "passage": "Dear students,\n\nHow would you (1) ____________ to go camping this weekend?\n\nWe are hoping to (2) ____________ to the seaside, and we will stay at a campsite there. We will be staying (3) ____________ Friday to Sunday. It has great facilities and (4) ____________ small shop where you can rent bicycles.\n\nThe trip (5) ____________ £18.00 per person. It will also be very cold at night, so you should take warm clothes and you will need (6) ____________ wear strong shoes.\n\nIf you want to come, let me know by tomorrow.\n\nJack\nStudent Secretary", "answer": "like"},
        {"prompt": "Write the word for gap 2.", "answer": "go", "alternatives": ["travel"]},
        {"prompt": "Write the word for gap 3.", "answer": "from"},
        {"prompt": "Write the word for gap 4.", "answer": "a"},
        {"prompt": "Write the word for gap 5.", "answer": "costs", "alternatives": ["is"]},
        {"prompt": "Write the word for gap 6.", "answer": "to"}
      ],
      "4.11": [
        {"prompt": "Write the word for gap 1.", "passage": "Hi,\n\nMy name is Rachel, and I am eleven (1) ____________ old. I live in Scotland (2) ____________ a small village near Edinburgh.\n\nWhen I grow (3) ____________, I would like to become a vet because I love animals and want to help them. Mum thinks this is a great idea and encourages me (4) ____________ much as she can.\n\nI love travelling and have been to many countries with (5) ____________ family. What I really like is meeting people (6) ____________ other countries and seeing how they live and trying the food they eat. I love eating.\n\nPlease write back soon and tell me all about your life.", "answer": "years"},
        {"prompt": "Write the word for gap 2.", "answer": "in"},
        {"prompt": "Write the word for gap 3.", "answer": "up"},
        {"prompt": "Write the word for gap 4.", "answer": "as"},
        {"prompt": "Write the word for gap 5.", "answer": "my"},
        {"prompt": "Write the word for gap 6.", "answer": "from", "alternatives": ["in"]}
      ],
      "4.12": [
        {"prompt": "Write the word for gap 1.", "passage": "Hi Yoshi,\n\nI am writing (1) ____________ you because I need your help. I am doing a school project (2) ____________ Japan, and as you are Japanese, I was hoping you could help me. Could you tell me how (3) ____________ islands there are? I think the main diet is fish and rice, but do the Japanese eat anything (4) ____________? Is the language (5) ____________ same all over Japan?\n\nI would be very grateful for any help you can give (6) ____________.\n\nMany thanks and lots of love,\n\nGary", "answer": "to"},
        {"prompt": "Write the word for gap 2.", "answer": "on", "alternatives": ["about"]},
        {"prompt": "Write the word for gap 3.", "answer": "many"},
        {"prompt": "Write the word for gap 4.", "answer": "else"},
        {"prompt": "Write the word for gap 5.", "answer": "the"},
        {"prompt": "Write the word for gap 6.", "answer": "me"}
      ],
      "4.13": [
        {"prompt": "Write the word for gap 1.", "passage": "Dear Leila,\n\nI got back home last week, and it feels really good to (1) ____________ back. I was really upset (2) ____________ I left England, because my visit was too short. My English improved a (3) ____________ while I was in England.\n\nHow (4) ____________ you? (5) ____________ you still looking for a job? I am sure you (6) ____________ find one soon.\n\nLove,\nNuria", "answer": "be"},
        {"prompt": "Write the word for gap 2.", "answer": "when"},
        {"prompt": "Write the word for gap 3.", "answer": "lot"},
        {"prompt": "Write the word for gap 4.", "answer": "about", "alternatives": ["are"]},
        {"prompt": "Write the word for gap 5.", "answer": "Are"},
        {"prompt": "Write the word for gap 6.", "answer": "will"}
      ],
      "4.14": [
        {"prompt": "Write the word for gap 1.", "passage": "Dear Sir,\n\nI (1) ____________ writing to you because I left an important folder on your bus yesterday. I always catch the number 47 (2) ____________ the city centre to the university. Yesterday I made a mistake and left my university file on my seat when I got (3) ____________. It is a red file with the university name and my name (4) ____________ it. Please let me know if anyone hands it (5) ____________. I am very worried (6) ____________ it.\n\nKind regards,\nJanet White", "answer": "am"},
        {"prompt": "Write the word for gap 2.", "answer": "from"},
        {"prompt": "Write the word for gap 3.", "answer": "off"},
        {"prompt": "Write the word for gap 4.", "answer": "on"},
        {"prompt": "Write the word for gap 5.", "answer": "in"},
        {"prompt": "Write the word for gap 6.", "answer": "about"}
      ],
      "4.15": [
        {"prompt": "Write the word for gap 1.", "passage": "Dear Sir or Madam,\n\nI would like (1) ____________ room at your hotel for three nights. I need the room from September 15th to the 17th. I’d like a single room (2) ____________ a shower. I also need (3) ____________ telephone (4) ____________ my room. Please can I (5) ____________ a quiet room on the ground floor?\n\nI am going to drive to the hotel. Is (6) ____________ a hotel car park?\n\nThank you for your help.\n\nYours faithfully,\nMark Jones", "answer": "a"},
        {"prompt": "Write the word for gap 2.", "answer": "with"},
        {"prompt": "Write the word for gap 3.", "answer": "a"},
        {"prompt": "Write the word for gap 4.", "answer": "in"},
        {"prompt": "Write the word for gap 5.", "answer": "have", "alternatives": ["get", "book"]},
        {"prompt": "Write the word for gap 6.", "answer": "there"}
      ],
      "4.16": [
        {"prompt": "Write the word for gap 1.", "passage": "Dear Jenny,\n\nI hope you (1) ____________ well. I got (2) ____________ new job this week and I’m really excited.\n\nI (3) ____________ starting in the reception of this big company, and it’s very interesting. I start work in the morning at half past seven, so I have to get (4) ____________ very early, but I don’t mind. I expect to meet a lot (5) ____________ people. Here is a photo of me, and I’m wearing my new uniform. Do you like (6) ____________?\n\nLove,\nJody", "answer": "are"},
        {"prompt": "Write the word for gap 2.", "answer": "a"},
        {"prompt": "Write the word for gap 3.", "answer": "am"},
        {"prompt": "Write the word for gap 4.", "answer": "up"},
        {"prompt": "Write the word for gap 5.", "answer": "of"},
        {"prompt": "Write the word for gap 6.", "answer": "it"}
      ],
      "4.17": [
        {"prompt": "Write the word for gap 1.", "passage": "Dear Francis,\n\nI am thinking (1) ____________ going to the cinema after school tomorrow to see Frozen. Would you like to come?\n\nThe film is (2) ____________ at the Roxy Cinema and starts at 5 o’clock. If you like, we could meet outside at (3) ____________ quarter to five and catch the bus. The number 47 goes straight (4) ____________.\n\nLet me know if you (5) ____________ interested.\n\nLots (6) ____________ love,\nKim", "answer": "of", "alternatives": ["about"]},
        {"prompt": "Write the word for gap 2.", "answer": "on", "alternatives": ["showing", "playing"]},
        {"prompt": "Write the word for gap 3.", "answer": "a"},
        {"prompt": "Write the word for gap 4.", "answer": "there"},
        {"prompt": "Write the word for gap 5.", "answer": "are"},
        {"prompt": "Write the word for gap 6.", "answer": "of"}
      ],
      "4.18": [
        {"prompt": "Write the word for gap 1.", "passage": "Dear Jeff,\n\nI’m having a good holiday (1) ____________ Australia. When we arrived two weeks (2) ____________, the weather was bad. (3) ____________ was really cold. Now the weather (4) ____________ much better, and we go to the beach every day.\n\nThis week we (5) ____________ staying in Sydney. Last week we went to (6) ____________ Great Barrier Reef. I loved swimming there because the water was so warm.\n\nSee you at the end of September.\nSue", "answer": "in"},
        {"prompt": "Write the word for gap 2.", "answer": "ago"},
        {"prompt": "Write the word for gap 3.", "answer": "It"},
        {"prompt": "Write the word for gap 4.", "answer": "is"},
        {"prompt": "Write the word for gap 5.", "answer": "are"},
        {"prompt": "Write the word for gap 6.", "answer": "the"}
      ],
      "4.19": [
        {"prompt": "Write the word for gap 1.", "passage": "Hi Alice,\n\nI (1) ____________ on a language course in Spain. I came here (2) ____________ one month to learn Spanish. I am staying (3) ____________ a wonderful family. They have two kids my age, and we have a lot (4) ____________ fun together. My Spanish (5) ____________ improved tremendously.\n\nWrite back (6) ____________ tell me what you are doing this summer.\n\nKim", "answer": "am"},
        {"prompt": "Write the word for gap 2.", "answer": "for"},
        {"prompt": "Write the word for gap 3.", "answer": "with"},
        {"prompt": "Write the word for gap 4.", "answer": "of"},
        {"prompt": "Write the word for gap 5.", "answer": "has"},
        {"prompt": "Write the word for gap 6.", "answer": "to", "alternatives": ["and"]}
      ],
      "4.20": [
        {"prompt": "Write the word for gap 1.", "passage": "Dear Linda,\n\nI am going to be in town (1) ____________ Thursday. I wondered (2) ____________ you would like to meet up. Maybe we could (3) ____________ lunch together? It would be great to catch (4) ____________ on all your news.\n\nWrite back (5) ____________ and let me know if you can make it.\n\nHope (6) ____________ see you soon.\n\nMary", "answer": "on", "alternatives": ["next", "this"]},
        {"prompt": "Write the word for gap 2.", "answer": "if", "alternatives": ["whether"]},
        {"prompt": "Write the word for gap 3.", "answer": "have"},
        {"prompt": "Write the word for gap 4.", "answer": "up"},
        {"prompt": "Write the word for gap 5.", "answer": "soon", "alternatives": ["please"]},
        {"prompt": "Write the word for gap 6.", "answer": "to"}
      ],
      "4.21": [
        {"prompt": "Write the word for gap 1.", "passage": "Hi Tom,\n\nI’m writing (1) ____________ tell you about my weekend. I went (2) ____________ the cinema on Friday with friends. We saw (3) ____________ new comedy film. It was really funny! On Saturday, I visited my grandparents. We had (4) ____________ big lunch together. How (5) ____________ you? What did you do?\n\nWrite (6) ____________ soon.\n\nAnna", "answer": "to"},
        {"prompt": "Write the word for gap 2.", "answer": "to"},
        {"prompt": "Write the word for gap 3.", "answer": "a"},
        {"prompt": "Write the word for gap 4.", "answer": "a"},
        {"prompt": "Write the word for gap 5.", "answer": "about", "alternatives": ["are"]},
        {"prompt": "Write the word for gap 6.", "answer": "back"}
      ],
      "4.22": [
        {"prompt": "Write the word for gap 1.", "passage": "Dear Sarah,\n\nI hope (1) ____________ are well. Last week, I went (2) ____________ the beach with my family. The weather was so nice and sunny. We played (3) ____________ the sea and had (4) ____________ picnic. It was really fun! What (5) ____________ your holiday? Tell me all about it.\n\nSee you (6) ____________.\n\nBest,\nEmma", "answer": "you"},
        {"prompt": "Write the word for gap 2.", "answer": "to"},
        {"prompt": "Write the word for gap 3.", "answer": "in", "alternatives": ["by", "near"]},
        {"prompt": "Write the word for gap 4.", "answer": "a"},
        {"prompt": "Write the word for gap 5.", "answer": "about"},
        {"prompt": "Write the word for gap 6.", "answer": "soon"}
      ],
      "4.23": [
        {"prompt": "Write the word for gap 1.", "passage": "Dear Mike,\n\nAre you free (1) ____________ Friday evening? We’re having (2) ____________ party at my house. It starts (3) ____________ 7 pm. Bring (4) ____________ friends if you want. There will be food and music. I hope (5) ____________ can come!\n\nLet me know (6) ____________.\n\nCheers,\nLisa", "answer": "on", "alternatives": ["this", "next"]},
        {"prompt": "Write the word for gap 2.", "answer": "a"},
        {"prompt": "Write the word for gap 3.", "answer": "at", "alternatives": ["around", "about"]},
        {"prompt": "Write the word for gap 4.", "answer": "your", "alternatives": ["some"]},
        {"prompt": "Write the word for gap 5.", "answer": "you"},
        {"prompt": "Write the word for gap 6.", "answer": "soon", "alternatives": ["please"]}
      ],
      "4.24": [
        {"prompt": "Write the word for gap 1.", "passage": "Dear Alex,\n\nHow are (1) ____________ doing? I’m planning (2) ____________ trip to the mountains next month. Would you like (3) ____________ join me? We could hike (4) ____________ enjoy the views. It’s going to be (5) ____________ relaxing. Let me know (6) ____________ you’re interested.\n\nLooking forward to hearing from you.\n\nBest,\nSophie", "answer": "you"},
        {"prompt": "Write the word for gap 2.", "answer": "a"},
        {"prompt": "Write the word for gap 3.", "answer": "to"},
        {"prompt": "Write the word for gap 4.", "answer": "and"},
        {"prompt": "Write the word for gap 5.", "answer": "really", "alternatives": ["very", "so"]},
        {"prompt": "Write the word for gap 6.", "answer": "if", "alternatives": ["whether"]}
      ],
      "4.25": [
        {"prompt": "Write the word for gap 1.", "passage": "Hi Ben,\n\nI can’t wait (1) ____________ your visit next week. We’re going to (2) ____________ so much fun. I want (3) ____________ show you the city. We can (4) ____________ shopping and eat (5) ____________ nice restaurants. What (6) ____________ you think?\n\nSee you soon!\n\nJill", "answer": "for"},
        {"prompt": "Write the word for gap 2.", "answer": "have"},
        {"prompt": "Write the word for gap 3.", "answer": "to"},
        {"prompt": "Write the word for gap 4.", "answer": "go"},
        {"prompt": "Write the word for gap 5.", "answer": "at", "alternatives": ["in"]},
        {"prompt": "Write the word for gap 6.", "answer": "do"}
      ],
      "4.26": [
        {"prompt": "Write the word for gap 1.", "passage": "Dear Chris,\n\nThanks (1) ____________ your email. I had (2) ____________ great time at the concert last night. The band was (3) ____________ good and everyone danced a lot. Did you (4) ____________ to any events this weekend? Tell me (5) ____________ it.\n\nHope to hear (6) ____________ you soon.\n\nKate", "answer": "for"},
        {"prompt": "Write the word for gap 2.", "answer": "a"},
        {"prompt": "Write the word for gap 3.", "answer": "really", "alternatives": ["very", "so"]},
        {"prompt": "Write the word for gap 4.", "answer": "go"},
        {"prompt": "Write the word for gap 5.", "answer": "about"},
        {"prompt": "Write the word for gap 6.", "answer": "from"}
      ],
      "4.27": [
        {"prompt": "Write the word for gap 1.", "passage": "Hi David,\n\nI’m sorry (1) ____________ being late last night. The traffic was (2) ____________ bad. Do you want (3) ____________ meet for coffee today? I know (4) ____________ good place near the office. Let me know (5) ____________ soon (6) ____________ possible.\n\nBest,\nRachel", "answer": "for", "alternatives": ["about"]},
        {"prompt": "Write the word for gap 2.", "answer": "really", "alternatives": ["very", "so"]},
        {"prompt": "Write the word for gap 3.", "answer": "to"},
        {"prompt": "Write the word for gap 4.", "answer": "a"},
        {"prompt": "Write the word for gap 5.", "answer": "as"},
        {"prompt": "Write the word for gap 6.", "answer": "as"}
      ],
      "4.28": [
        {"prompt": "Write the word for gap 1.", "passage": "Dear Olivia,\n\nI just got (1) ____________ from my holiday in Spain. The sun was (2) ____________ hot every day. I swam (3) ____________ the pool and visited (4) ____________ old towns. The food was (5) ____________ tasty too! Have you (6) ____________ been there? I recommend it.\n\nCan’t wait to hear your news.\n\nLove,\nGrace", "answer": "back", "alternatives": ["home"]},
        {"prompt": "Write the word for gap 2.", "answer": "so", "alternatives": ["very", "really"]},
        {"prompt": "Write the word for gap 3.", "answer": "in"},
        {"prompt": "Write the word for gap 4.", "answer": "some", "alternatives": ["many", "several"]},
        {"prompt": "Write the word for gap 5.", "answer": "really", "alternatives": ["very", "so"]},
        {"prompt": "Write the word for gap 6.", "answer": "ever"}
      ],
      "4.29": [
        {"prompt": "Write the word for gap 1.", "passage": "Hi Laura,\n\nI saw your (1) ____________ photos on social media. They look (2) ____________! The place you visited seems (3) ____________ beautiful. I want (4) ____________ go there one day. Did you (5) ____________ a good time? Tell me (6) ____________ about it.\n\nWrite soon.\n\nTom", "answer": "new", "alternatives": ["latest", "holiday", "travel"]},
        {"prompt": "Write the word for gap 2.", "answer": "amazing", "alternatives": ["great", "fantastic", "wonderful", "lovely", "beautiful", "good", "nice"]},
        {"prompt": "Write the word for gap 3.", "answer": "so", "alternatives": ["really", "very"]},
        {"prompt": "Write the word for gap 4.", "answer": "to"},
        {"prompt": "Write the word for gap 5.", "answer": "have"},
        {"prompt": "Write the word for gap 6.", "answer": "more", "alternatives": ["all"]}
      ],
      "4.30": [
        {"prompt": "Write the word for gap 1.", "passage": "Dear Sam,\n\nThanks (1) ____________ inviting me to your birthday party. It sounds (2) ____________ a lot of fun. I’ll bring (3) ____________ cake if you want. What time (4) ____________ it start? Let me know (5) ____________ I can plan my day.\n\nSee you (6) ____________!\n\nBest,\nAmy", "answer": "for"},
        {"prompt": "Write the word for gap 2.", "answer": "like"},
        {"prompt": "Write the word for gap 3.", "answer": "a", "alternatives": ["some"]},
        {"prompt": "Write the word for gap 4.", "answer": "does", "alternatives": ["will"]},
        {"prompt": "Write the word for gap 5.", "answer": "so"},
        {"prompt": "Write the word for gap 6.", "answer": "there", "alternatives": ["soon", "then"]}
      ],
      "4.31": [
        {"prompt": "Write the word for gap 1.", "passage": "Hi Henry,\n\nI hope you’re well. I’m having a birthday party next week and I hope (1) ____________ can come. It’s (2) ____________ Friday evening from 8.00 p.m. until late. I’m having it (3) ____________ home to keep things simple. I’m asking everyone (4) ____________ bring some food to share. Can you bring something too? If so, (5) ____________ me know what you will bring. Then I can tell the others to bring (6) ____________ different.\n\nSee you soon,\nHelen", "answer": "you"},
        {"prompt": "Write the word for gap 2.", "answer": "on", "alternatives": ["this", "next"]},
        {"prompt": "Write the word for gap 3.", "answer": "at"},
        {"prompt": "Write the word for gap 4.", "answer": "to"},
        {"prompt": "Write the word for gap 5.", "answer": "let"},
        {"prompt": "Write the word for gap 6.", "answer": "something"}
      ],
      "4.32": [
        {"prompt": "Write the word for gap 1.", "passage": "David, I’ve passed my driving test! I took the test (1) ____________ morning. I was so worried. Luckily, everything went well. I stayed calm (2) ____________ followed all the examiner’s instructions. She (3) ____________ really friendly and helpful. I had difficulty parking the car, but in the end I did it. As soon as the test finished, the examiner (4) ____________ me I passed. Now I have to fill in (5) ____________ form and get my licence. Then I will be able to drive (6) ____________ college! See you on Monday.", "answer": "this", "alternatives": ["yesterday"]},
        {"prompt": "Write the word for gap 2.", "answer": "and"},
        {"prompt": "Write the word for gap 3.", "answer": "was"},
        {"prompt": "Write the word for gap 4.", "answer": "told"},
        {"prompt": "Write the word for gap 5.", "answer": "a"},
        {"prompt": "Write the word for gap 6.", "answer": "to"}
      ],
      "4.33": [
        {"prompt": "Write the word for gap 1.", "passage": "Dear Mark,\n\nI hope you and your family are well. I am visiting London next week and I thought it would be nice (1) ____________ meet. We haven’t seen each other (2) ____________ a long time! I am staying in London (3) ____________ Tuesday to Sunday evening. (4) ____________ you like to meet me somewhere for a snack or (5) ____________ meal? I am busy most days with meetings, but I’ll be free (6) ____________ the evenings and at the weekend. It would be great to see you again.\n\nBest wishes,\nJohn", "answer": "to"},
        {"prompt": "Write the word for gap 2.", "answer": "for", "alternatives": ["in"]},
        {"prompt": "Write the word for gap 3.", "answer": "from"},
        {"prompt": "Write the word for gap 4.", "answer": "Would"},
        {"prompt": "Write the word for gap 5.", "answer": "a"},
        {"prompt": "Write the word for gap 6.", "answer": "in", "alternatives": ["during"]}
      ],
      "4.34": [
        {"prompt": "Write the word for gap 1.", "passage": "Sorry I haven’t written for such a long time! I’ve just moved into my new room at university and I only got my internet connection today. It’s good (1) ____________ be online again! My room is in (2) ____________ large building and there are lots of other students here. I’ve already met a few of (3) ____________. The people here (4) ____________ really friendly.\n\nIn my room, there’s a bed, a wardrobe for my clothes, a chair (5) ____________ a large desk for my computer. It’s (6) ____________ to the window, so I’ll have good light when I’m studying.\n\nI’ll write again with more news soon!", "answer": "to"},
        {"prompt": "Write the word for gap 2.", "answer": "a"},
        {"prompt": "Write the word for gap 3.", "answer": "them"},
        {"prompt": "Write the word for gap 4.", "answer": "are", "alternatives": ["seem"]},
        {"prompt": "Write the word for gap 5.", "answer": "and"},
        {"prompt": "Write the word for gap 6.", "answer": "next"}
      ],
      "4.35": [
        {"prompt": "Write the word for gap 1.", "passage": "Dear Michael,\n\nI am writing to say a big thank you. It was very kind of you and your wife to invite us (1) ____________ your home. You have such (2) ____________ lovely place! It was wonderful to meet your family. Our daughters loved playing football with your children (3) ____________ Saturday afternoon. The meal in (4) ____________ evening was delicious.\n\nI would (5) ____________ to invite you and your family to come and stay with us one weekend soon. We are very busy this month, but what about one weekend (6) ____________ month?\n\nMolly", "answer": "to", "alternatives": ["into"]},
        {"prompt": "Write the word for gap 2.", "answer": "a"},
        {"prompt": "Write the word for gap 3.", "answer": "on", "alternatives": ["last"]},
        {"prompt": "Write the word for gap 4.", "answer": "the"},
        {"prompt": "Write the word for gap 5.", "answer": "like", "alternatives": ["love"]},
        {"prompt": "Write the word for gap 6.", "answer": "next"}
      ],
      "4.36": [
        {"prompt": "Write the word for gap 1.", "passage": "I’ve had a great week! I’ve been on holiday in the United Arab Emirates. We went to an amazing place today. Have you (1) ____________ heard of the Mall of the Emirates in Dubai? You don’t get bored here (2) ____________ there’s so much to see and do. There are over 700 shops (3) ____________ more than 100 places to eat. There’s also a theme park in the building. It’s got a 4D cinema and a rollercoaster. I’ve (4) ____________ on it twice – it’s really fast! But (5) ____________ best thing in the mall is the ski slope! I’m going there tomorrow. I’ll send you (6) ____________ photos later.", "answer": "ever"},
        {"prompt": "Write the word for gap 2.", "answer": "because", "alternatives": ["as", "since"]},
        {"prompt": "Write the word for gap 3.", "answer": "and", "alternatives": ["plus"]},
        {"prompt": "Write the word for gap 4.", "answer": "been"},
        {"prompt": "Write the word for gap 5.", "answer": "the"},
        {"prompt": "Write the word for gap 6.", "answer": "some"}
      ],
      "4.37": [
        {"prompt": "Write the word for gap 1.", "passage": "Dear Peter,\n\nI hope you are well. I am writing to tell you some news. Amanda and I are getting married in (1) ____________ summer and we (2) ____________ love you to come. We have lots of plans! The wedding (3) ____________ be in June. We are (4) ____________ to have a big party afterwards at my parents’ house. We have invited hundreds (5) ____________ guests. I know you live far away, but the house has a spare room and you can stay here for a few days.\n\nPlease (6) ____________ me know if you can come.\n\nJonathan", "answer": "the"},
        {"prompt": "Write the word for gap 2.", "answer": "would"},
        {"prompt": "Write the word for gap 3.", "answer": "will"},
        {"prompt": "Write the word for gap 4.", "answer": "going", "alternatives": ["hoping", "planning"]},
        {"prompt": "Write the word for gap 5.", "answer": "of"},
        {"prompt": "Write the word for gap 6.", "answer": "let"}
      ],
      "4.38": [
        {"prompt": "Write the word for gap 1.", "passage": "Dear Mum and Dad,\n\nIt was lovely to see you last weekend, but I think I forgot to put some things (1) ____________ my suitcase when I packed.\n\nFirst, (2) ____________ you seen my green jumper? (3) ____________ last time I saw it, it was on the end of my bed. Also, I think I forgot to pack my book. It’s exciting, so I really want (4) ____________ back quickly. (5) ____________ you send the jumper and the book to me as soon as possible?\n\nIf you send them by post, I’ll get them by the end (6) ____________ the week. Thanks!\n\nLove,\nSteven", "answer": "in", "alternatives": ["into"]},
        {"prompt": "Write the word for gap 2.", "answer": "have"},
        {"prompt": "Write the word for gap 3.", "answer": "The"},
        {"prompt": "Write the word for gap 4.", "answer": "it"},
        {"prompt": "Write the word for gap 5.", "answer": "Can", "alternatives": ["Could", "Will", "Would"]},
        {"prompt": "Write the word for gap 6.", "answer": "of"}
      ],
      "5.1": [
        {"kind": "writing", "label": "Email", "prompt": "Write your email to Toni using all the notes.", "passage": "You want to go swimming on Saturday with your English friend, Toni.\nIn your email:\n• ask Toni to go swimming with you on Saturday\n• say where you want to go swimming\n• say how you will travel there", "min": 25, "max": 50}
      ],
      "5.2": [
        {"kind": "writing", "label": "Email", "prompt": "Write your email using all the notes.", "passage": "You want to meet your English friend, Jane, for lunch this weekend.\nIn your email:\n• suggest meeting for lunch this weekend\n• say when you would like to have lunch\n• say where you would like to have lunch", "min": 25, "max": 50}
      ],
      "5.3": [
        {"kind": "writing", "label": "Email", "prompt": "Write your email using all the notes.", "passage": "You want to go cycling on Saturday with your English friend, Paul.\nIn your email:\n• ask Paul to go cycling with you on Saturday\n• say where you want to go cycling\n• say where you will meet", "min": 25, "max": 50}
      ],
      "5.4": [
        {"kind": "writing", "label": "Note", "prompt": "Write a note and answer all questions.", "passage": "You want your English friend, Roger, to buy you some fruit and vegetables from the supermarket.\nIn your note:\n• ask Roger to buy you some fruit and vegetables from the supermarket\n• say what fruit and vegetables you want\n• say when you will give him the money", "min": 25, "max": 50}
      ],
      "5.5": [
        {"kind": "writing", "label": "Email", "prompt": "Write your email using all the notes.", "passage": "You are going to visit your new library on Wednesday with your English friend, Peter.\nIn your email:\n• say where you want to meet\n• say what time you want to meet\n• say what books you would like to borrow from the library", "min": 25, "max": 50}
      ],
      "5.6": [
        {"kind": "writing", "label": "Email", "prompt": "Write your email using all the notes.", "passage": "You want to invite your English friend, Hannah, to your birthday party.\nIn your email:\n• invite Hannah to your birthday party\n• say when and where it is\n• tell her if she should bring anything", "min": 25, "max": 50}
      ],
      "5.7": [
        {"kind": "writing", "label": "Email", "prompt": "Write your email using all the notes.", "passage": "You want to play badminton on Saturday with your English friend, Amy.\nIn your email:\n• say where you want to play\n• say what time you want to meet\n• ask Amy what she wants to do afterwards", "min": 25, "max": 50}
      ],
      "5.8": [
        {"kind": "writing", "label": "Email", "prompt": "Write your email using all the notes.", "passage": "You arranged a time to meet your English friend Mark at a cafe but you didn’t go.\nIn your email:\n• say you are sorry you didn’t go\n• say why you missed the meeting\n• suggest a new time to meet", "min": 25, "max": 50}
      ],
      "5.9": [
        {"kind": "writing", "label": "Email", "prompt": "Write your email using all the notes.", "passage": "Your friend Eddie invited you to his house last weekend.\nIn your email:\n• thank him for inviting you to his house\n• say what you enjoyed most about the weekend\n• say you would like to meet again soon", "min": 25, "max": 50}
      ],
      "5.10": [
        {"kind": "writing", "label": "Note", "prompt": "Write a note and answer all questions.", "passage": "Last night you were at a friend’s house. You think you left something important there.\nSay:\n• what you have left\n• why it is important\n• where in the house you think it is", "min": 25, "max": 50}
      ],
      "5.11": [
        {"kind": "writing", "label": "Note", "prompt": "Write a note and answer all questions.", "passage": "You are going to paint your bedroom. Your friend Robbie is going to help you.\nSay:\n• what colour paint you are going to use\n• what time you will start\n• what clothes to wear", "min": 25, "max": 50}
      ],
      "5.12": [
        {"kind": "writing", "label": "Email", "prompt": "Write an email using all the notes.", "passage": "You took part in a sports competition at the weekend.\nIn your email:\n• say which sport the competition was for\n• explain how you felt at the start of the competition\n• say how well you did in the competition", "min": 25, "max": 50}
      ],
      "5.13": [
        {"kind": "writing", "label": "Email", "prompt": "Write an email using all the notes.", "passage": "You want to go to the shopping centre on Saturday with your English friend, Alex.\nIn your email:\n• ask Alex to go to the shopping centre with you on Saturday\n• say what you need to buy\n• explain how you will travel there", "min": 25, "max": 50}
      ],
      "5.14": [
        {"kind": "writing", "label": "Note", "prompt": "Write a note to your teacher.", "passage": "Write a note to your teacher.\nIn your note:\n• apologise for being late to class\n• explain that the bus was late\n• promise it won’t happen again", "min": 25, "max": 50}
      ],
      "5.15": [
        {"kind": "writing", "label": "Email", "prompt": "Write an email to your cousin.", "passage": "Write an email to your cousin.\nIn your email:\n• thank them for your birthday present\n• say why you like it\n• tell them when you will use it", "min": 25, "max": 50}
      ],
      "5.16": [
        {"kind": "writing", "label": "Note", "prompt": "Write a note for your mum.", "passage": "Write a note for your mum.\nIn your note:\n• say you are at your friend’s house\n• tell her what you are having for tea\n• say what time you will come home", "min": 25, "max": 50}
      ],
      "5.17": [
        {"kind": "writing", "label": "Email", "prompt": "Write your email to Pat using all the notes.", "passage": "Write an email to your English friend Pat.\nIn your email:\n• ask Pat to go to the cinema on Saturday\n• say which film you want to watch\n• tell Pat where to meet you", "min": 25, "max": 50}
      ],
      "5.18": [
        {"kind": "writing", "label": "Email", "prompt": "Write your email to the school library using all the notes.", "passage": "Write an email to the school library.\nIn your email:\n• say you lost a library book\n• describe what the book looks like\n• ask if someone has found it", "min": 25, "max": 50}
      ],
      "5.19": [
        {"kind": "writing", "label": "Note", "prompt": "Write a note to your neighbour Mrs. Brown.", "passage": "Write a note to your neighbour Mrs. Brown.\nIn your note:\n• thank her for watering your plants\n• tell her you bought her a small gift\n• say when you will visit her", "min": 25, "max": 50}
      ],
      "5.20": [
        {"kind": "writing", "label": "Email", "prompt": "Write an email to your English friend Sam about a party.", "passage": "Write an email to your English friend Sam about a party.\nIn your email:\n• invite Sam to your birthday party next week\n• say what food and drinks you will have\n• tell Sam what time to arrive", "min": 25, "max": 50}
      ],
      "5.21": [
        {"kind": "writing", "label": "Email", "prompt": "Write an email to your English friend Alex about your new hobby.", "passage": "Write an email to your English friend Alex about your new hobby.\nIn your email:\n• tell Alex what your new hobby is\n• say when and where you usually do it\n• explain why you like it so much", "min": 25, "max": 50}
      ],
      "5.22": [
        {"kind": "writing", "label": "Email", "prompt": "Write an email to your English friend Mia about a film you watched recently.", "passage": "Write an email to your English friend Mia about a film you watched recently.\nIn your email:\n• tell Mia the name of the film and what type it is\n• say who the main actors are\n• explain why you recommend it (or why you don’t recommend it)", "min": 25, "max": 50}
      ],
      "5.23": [
        {"kind": "writing", "label": "Email", "prompt": "Write an email to your English friend Tom about your school trip.", "passage": "Write an email to your English friend Tom about your school trip.\nIn your email:\n• tell Tom where you went on the school trip\n• say what you did there\n• explain what you liked best (or didn’t like)", "min": 25, "max": 50}
      ],
      "5.24": [
        {"kind": "writing", "label": "Email", "prompt": "Write an email to your English friend Lily about your new pet.", "passage": "Write an email to your English friend Lily about your new pet.\nIn your email:\n• tell Lily what kind of pet you have and its name\n• say what it looks like or what it can do\n• explain why you are happy to have this pet", "min": 25, "max": 50}
      ],
      "5.25": [
        {"kind": "writing", "label": "Note", "prompt": "Write a note for your brother.", "passage": "Write a note for your brother.\nIn your note:\n• explain why you took his bike\n• tell him where you are going now\n• say when you will be back with the bike", "min": 25, "max": 50}
      ],
      "5.26": [
        {"kind": "writing", "label": "Note", "prompt": "Write a note for your flatmate.", "passage": "Write a note for your flatmate.\nIn your note:\n• say sorry for eating his/her pizza\n• tell him/her you will buy a new one tomorrow\n• ask if he/she needs anything else from the shop", "min": 25, "max": 50}
      ],
      "5.27": [
        {"kind": "writing", "label": "Email", "prompt": "Write an email to your friend.", "passage": "Write an email to your friend.\nIn your email:\n• thank them for the invitation to their party\n• say why you are happy about it\n• tell them when you will arrive", "min": 25, "max": 50}
      ],
      "5.28": [
        {"kind": "writing", "label": "Email", "prompt": "Write an email to your English friend.", "passage": "Write an email to your English friend.\nIn your email:\n• thank them for the postcard they sent you\n• say why you like the picture on it\n• tell them where you will put it", "min": 25, "max": 50}
      ],
      "5.29": [
        {"kind": "writing", "label": "Email", "prompt": "Write an email to your aunt.", "passage": "Write an email to your aunt.\nIn your email:\n• thank her for the book she gave you\n• say why you like the story\n• tell her when you finished reading it", "min": 25, "max": 50}
      ],
      "5.30": [
        {"kind": "writing", "label": "Email", "prompt": "Write an email to your classmate.", "passage": "Write an email to your classmate.\nIn your email:\n• thank them for helping you with your homework\n• say why it was useful\n• tell them when you got a good mark because of it", "min": 25, "max": 50}
      ],
      "6.1": [
        {"kind": "writing", "label": "Story", "prompt": "Write the story shown in the pictures.", "passage": "Look at the three pictures.", "image": "images/a2-writing-p7/s01.jpg", "alt": "Picture 1: A woman packs a suitcase. Picture 2: Many cars in a traffic jam. Picture 3: The woman walks to a train with her suitcase.", "min": 35, "max": 55}
      ],
      "6.2": [
        {"kind": "writing", "label": "Story", "prompt": "Write the story shown in the pictures.", "passage": "Look at the three pictures.", "image": "images/a2-writing-p7/s02.jpg", "alt": "Picture 1: A woman buys fruit at a market. Picture 2: Her bag breaks and the fruit falls in the street. Picture 3: She picks up the fruit.", "min": 35, "max": 55}
      ],
      "6.3": [
        {"kind": "writing", "label": "Story", "prompt": "Write the story shown in the pictures.", "passage": "Look at the three pictures.", "image": "images/a2-writing-p7/s03.jpg", "alt": "Picture 1: A woman looks at a dress in a shop window. Picture 2: She wears the dress in front of a mirror. Picture 3: She is at a party in the dress.", "min": 35, "max": 55}
      ],
      "6.4": [
        {"kind": "writing", "label": "Story", "prompt": "Write the story shown in the pictures.", "passage": "Look at the three pictures.", "image": "images/a2-writing-p7/s04.jpg", "alt": "Picture 1: A sailing boat near a beach. Picture 2: Two people with backpacks walk through a forest. Picture 3: They look at monkeys in the trees.", "min": 35, "max": 55}
      ],
      "6.5": [
        {"kind": "writing", "label": "Story", "prompt": "Write the story shown in the pictures.", "passage": "Look at the three pictures.", "image": "images/a2-writing-p7/s05.jpg", "alt": "Picture 1: A woman watches television at home. Picture 2: She talks on the phone. Picture 3: She watches a film at the cinema.", "min": 35, "max": 55}
      ],
      "6.6": [
        {"kind": "writing", "label": "Story", "prompt": "Write the story shown in the pictures.", "passage": "Look at the three pictures.", "image": "images/a2-writing-p7/s06.jpg", "alt": "Picture 1: Children play football in a park. Picture 2: A dog runs with the ball in its mouth. Picture 3: The children run after the dog.", "min": 35, "max": 55}
      ],
      "6.7": [
        {"kind": "writing", "label": "Story", "prompt": "Write the story shown in the pictures.", "passage": "Look at the three pictures.", "image": "images/a2-writing-p7/s07.jpg", "alt": "Picture 1: A man with a suitcase arrives at an airport. Picture 2: He talks to a woman at a desk. Picture 3: A woman runs after him with a passport.", "min": 35, "max": 55}
      ],
      "6.8": [
        {"kind": "writing", "label": "Story", "prompt": "Write the story shown in the pictures.", "passage": "Look at the three pictures.", "image": "images/a2-writing-p7/s08.jpg", "alt": "Picture 1: Two friends pack for a camping trip. Picture 2: They try to put up a tent in the rain. Picture 3: They sit on a train.", "min": 35, "max": 55}
      ],
      "6.9": [
        {"kind": "writing", "label": "Story", "prompt": "Write the story shown in the pictures.", "passage": "Look at the three pictures.", "image": "images/a2-writing-p7/s09.jpg", "alt": "Picture 1: A family has a picnic in the park. Picture 2: They run to the car in the rain. Picture 3: They eat a meal at home.", "min": 35, "max": 55}
      ],
      "6.10": [
        {"kind": "writing", "label": "Story", "prompt": "Write the story shown in the pictures.", "passage": "Look at the three pictures.", "image": "images/a2-writing-p7/s10.jpg", "alt": "Picture 1: A man on a train holds a tissue to his nose. Picture 2: He feels ill at work and a woman talks to him. Picture 3: He is in bed with medicine next to him.", "min": 35, "max": 55}
      ],
      "6.11": [
        {"kind": "writing", "label": "Story", "prompt": "Write the story shown in the pictures.", "passage": "Look at the three pictures.", "image": "images/a2-writing-p7/s11.jpg", "alt": "Picture 1: A woman reads on a tablet at home. Picture 2: An optician checks her eyes. Picture 3: She reads on her tablet with glasses.", "min": 35, "max": 55}
      ],
      "6.12": [
        {"kind": "writing", "label": "Story", "prompt": "Write the story shown in the pictures.", "passage": "Look at the three pictures.", "image": "images/a2-writing-p7/s12.jpg", "alt": "Picture 1: A man cannot sleep because people are playing music and dancing. Picture 2: He knocks on a door. Picture 3: He sleeps in his bed.", "min": 35, "max": 55}
      ],
      "6.13": [
        {"kind": "writing", "label": "Story", "prompt": "Write the story shown in the pictures.", "passage": "Look at the three pictures.", "image": "images/a2-writing-p7/s13.jpg", "alt": "Picture 1: A family prepares a picnic in the kitchen. Picture 2: They eat the picnic next to a lake. Picture 3: Some of them swim in the lake.", "min": 35, "max": 55}
      ],
      "6.14": [
        {"kind": "writing", "label": "Story", "prompt": "Write the story shown in the pictures.", "passage": "Look at the three pictures.", "image": "images/a2-writing-p7/s14.jpg", "alt": "Picture 1: A boy wakes up in his pyjamas. Picture 2: He looks into an almost empty fridge. Picture 3: He has a drink and a croissant in a café.", "min": 35, "max": 55}
      ],
      "6.15": [
        {"kind": "writing", "label": "Story", "prompt": "Write the story shown in the pictures.", "passage": "Look at the three pictures.", "image": "images/a2-writing-p7/s15.jpg", "alt": "Picture 1: A family talks in the living room. Picture 2: A woman and a girl cook together. Picture 3: The family has dinner at the table.", "min": 35, "max": 55}
      ],
      "6.16": [
        {"kind": "writing", "label": "Story", "prompt": "Write the story shown in the pictures.", "passage": "Look at the three pictures.", "image": "images/a2-writing-p7/s16.jpg", "alt": "Picture 1: A boy and a girl walk past a handbag in the street. Picture 2: The boy makes a phone call and the girl holds the bag. Picture 3: They give the bag to a woman.", "min": 35, "max": 55}
      ],
      "6.17": [
        {"kind": "writing", "label": "Story", "prompt": "Write the story shown in the pictures.", "passage": "Look at the three pictures.", "image": "images/a2-writing-p7/s17.jpg", "alt": "Picture 1: Two children leave home with school bags. Picture 2: They get ready to start a race. Picture 3: A girl wins the race.", "min": 35, "max": 55}
      ],
      "6.18": [
        {"kind": "writing", "label": "Story", "prompt": "Write the story shown in the pictures.", "passage": "Look at the three pictures.", "image": "images/a2-writing-p7/s18.jpg", "alt": "Picture 1: A young man sits on his bed in the morning. Picture 2: He runs in the park with friends. Picture 3: They play football.", "min": 35, "max": 55}
      ],
      "6.19": [
        {"kind": "writing", "label": "Story", "prompt": "Write the story shown in the pictures.", "passage": "Look at the three pictures.", "image": "images/a2-writing-p7/s19.jpg", "alt": "Picture 1: Women buy hats and bags at a beach shop. Picture 2: They walk along the beach with a ball. Picture 3: The wind blows the ball away.", "min": 35, "max": 55}
      ],
      "6.20": [
        {"kind": "writing", "label": "Story", "prompt": "Write the story shown in the pictures.", "passage": "Look at the three pictures.", "image": "images/a2-writing-p7/s20.jpg", "alt": "Picture 1: A boy makes a sandcastle. Picture 2: Children play with a beach ball. Picture 3: They play volleyball on the beach.", "min": 35, "max": 55}
      ],
      "6.21": [
        {"kind": "writing", "label": "Story", "prompt": "Write the story shown in the pictures.", "passage": "Look at the three pictures.", "image": "images/a2-writing-p7/s21.jpg", "alt": "Picture 1: A boy holds a kite near a palm tree. Picture 2: He runs and flies the kite. Picture 3: The kite is stuck in the tree.", "min": 35, "max": 55}
      ],
      "6.22": [
        {"kind": "writing", "label": "Story", "prompt": "Write the story shown in the pictures.", "passage": "Look at the three pictures.", "image": "images/a2-writing-p7/s22.jpg", "alt": "Picture 1: Two people sit on the beach under an umbrella. Picture 2: Two girls make a sandcastle. Picture 3: A boy stands with a surfboard.", "min": 35, "max": 55}
      ],
      "6.23": [
        {"kind": "writing", "label": "Story", "prompt": "Write the story shown in the pictures.", "passage": "Look at the three pictures.", "image": "images/a2-writing-p7/s23.jpg", "alt": "Picture 1: A goldfish in a bowl. Picture 2: A white cat puts its paw in the bowl. Picture 3: A grey cat puts its head in the bowl.", "min": 35, "max": 55}
      ],
      "6.24": [
        {"kind": "writing", "label": "Story", "prompt": "Write the story shown in the pictures.", "passage": "Look at the three pictures.", "image": "images/a2-writing-p7/s24.jpg", "alt": "Picture 1: A child makes a snowman. Picture 2: The child looks at the snowman. Picture 3: The child looks at the snowman through a window.", "min": 35, "max": 55}
      ],
      "6.25": [
        {"kind": "writing", "label": "Story", "prompt": "Write the story shown in the pictures.", "passage": "Look at the three pictures.", "image": "images/a2-writing-p7/s25.jpg", "alt": "Picture 1: Two boys play football near a house. Picture 2: One boy kicks the ball high. Picture 3: The ball breaks a window.", "min": 35, "max": 55}
      ],
      "6.26": [
        {"kind": "writing", "label": "Story", "prompt": "Write the story shown in the pictures.", "passage": "Look at the three pictures.", "image": "images/a2-writing-p7/s26.jpg", "alt": "Picture 1: A man sits by a river and fishes. Picture 2: He catches a big fish. Picture 3: He holds the fish.", "min": 35, "max": 55}
      ],
      "6.27": [
        {"kind": "writing", "label": "Story", "prompt": "Write the story shown in the pictures.", "passage": "Look at the three pictures.", "image": "images/a2-writing-p7/s27.jpg", "alt": "Picture 1: A man skis down a mountain. Picture 2: He falls next to a tree. Picture 3: He sits in a chair with his leg in plaster.", "min": 35, "max": 55}
      ],
      "6.28": [
        {"kind": "writing", "label": "Story", "prompt": "Write the story shown in the pictures.", "passage": "Look at the three pictures.", "image": "images/a2-writing-p7/s28.jpg", "alt": "Picture 1: A child runs through a field of flowers. Picture 2: A child picks flowers. Picture 3: A girl gives the flowers to a woman.", "min": 35, "max": 55}
      ],
      "6.29": [
        {"kind": "writing", "label": "Story", "prompt": "Write the story shown in the pictures.", "passage": "Look at the three pictures.", "image": "images/a2-writing-p7/s29.jpg", "alt": "Picture 1: A boy holds a closed umbrella in the rain. Picture 2: He opens the umbrella. Picture 3: He walks in the rain under the umbrella.", "min": 35, "max": 55}
      ],
      "6.30": [
        {"kind": "writing", "label": "Story", "prompt": "Write the story shown in the pictures.", "passage": "Look at the three pictures.", "image": "images/a2-writing-p7/s30.jpg", "alt": "Picture 1: A rocket leaves the Earth. Picture 2: The rocket is on the Moon. Picture 3: An astronaut waves on the Moon.", "min": 35, "max": 55}
      ]
    },
    1: {
      "0.1": [
        {"prompt": "Which was the speaker’s favourite summer job?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s01.jpg", "row": 0, "alts": ["A hairdresser drying a customer’s hair", "A man cleaning a window", "Hospital staff moving a patient on a bed"], "answer": "A"},
        {"prompt": "What is the speaker doing this weekend?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s01.jpg", "row": 1, "alts": ["A boy fishing", "A person water-skiing", "A person scuba diving"], "answer": "B"},
        {"prompt": "What does the speaker want to drink?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s01.jpg", "row": 2, "alts": ["A cup of tea", "A mug of coffee", "A glass of beer"], "answer": "A"},
        {"prompt": "What sport did the speaker do at school?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s01.jpg", "row": 3, "alts": ["Two American football players", "A baseball player", "A cricket bat, ball and wicket"], "answer": "C"},
        {"prompt": "What does the speaker’s uncle do?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s01.jpg", "row": 4, "alts": ["A builder carrying wood", "A photographer", "A gardener watering plants"], "answer": "B"}
      ],
      "0.2": [
        {"prompt": "What did the speaker drop?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s02.jpg", "row": 0, "alts": ["A plate", "A mug", "A spoon"], "answer": "C"},
        {"prompt": "Where does the speaker’s sister work?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s02.jpg", "row": 1, "alts": ["A church", "A hospital", "A factory"], "answer": "A"},
        {"prompt": "What can the speaker use?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s02.jpg", "row": 2, "alts": ["A razor", "Some soap", "A comb"], "answer": "B"},
        {"prompt": "What will the speaker not be watching?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s02.jpg", "row": 3, "alts": ["People dancing", "A volleyball player", "People playing badminton"], "answer": "A"},
        {"prompt": "What is the speaker going to buy?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s02.jpg", "row": 4, "alts": ["Sunglasses", "A T-shirt", "A red scarf"], "answer": "C"}
      ],
      "0.3": [
        {"prompt": "What is the cousin’s best event?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s03.jpg", "row": 0, "alts": ["A gymnast", "A golfer", "A windsurfer"], "answer": "C"},
        {"prompt": "What gift did the speaker get?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s03.jpg", "row": 1, "alts": ["A belt", "Shoes", "A pink shirt"], "answer": "A"},
        {"prompt": "How did the spy escape?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s03.jpg", "row": 2, "alts": ["Police motorbikes", "A helicopter", "A boat"], "answer": "B"},
        {"prompt": "What gift did the teacher get?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s03.jpg", "row": 3, "alts": ["A plant in a pot", "A box of chocolates", "A bunch of flowers"], "answer": "A"},
        {"prompt": "Which fruit does the speaker choose?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s03.jpg", "row": 4, "alts": ["A melon", "Grapes", "Peaches"], "answer": "B"}
      ],
      "0.4": [
        {"prompt": "What did the speaker see at the zoo?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s04.jpg", "row": 0, "alts": ["A crocodile, a monkey and a giraffe", "A monkey and a giraffe", "Butterflies"], "answer": "C"},
        {"prompt": "What is the speaker going to do on sports day?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s04.jpg", "row": 1, "alts": ["Football, running and swimming", "Table tennis", "Football and swimming"], "answer": "B"},
        {"prompt": "What is the speaker going to study in Biology class?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s04.jpg", "row": 2, "alts": ["Flowers on a branch", "Grass", "A tree"], "answer": "C"},
        {"prompt": "What does the speaker want from the market?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s04.jpg", "row": 3, "alts": ["A red pepper", "A green pepper", "Potatoes, a red pepper and a tomato"], "answer": "A"},
        {"prompt": "Where did the plane land?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s04.jpg", "row": 4, "alts": ["A desert", "A beach", "A jungle"], "answer": "B"}
      ],
      "0.5": [
        {"prompt": "What is the speaker’s sister doing?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s05.jpg", "row": 0, "alts": ["A person having a shower", "A person sleeping in bed", "A person cooking"], "answer": "B"},
        {"prompt": "What is the speaker going to give his brother?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s05.jpg", "row": 1, "alts": ["Trainers", "Trousers", "Jeans"], "answer": "A"},
        {"prompt": "Where did the speaker find the keys?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s05.jpg", "row": 2, "alts": ["A kitchen", "A bathroom", "A living room"], "answer": "C"},
        {"prompt": "What pet will the speaker choose?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s05.jpg", "row": 3, "alts": ["A hamster", "A parrot", "A rabbit"], "answer": "B"},
        {"prompt": "Where do the friends decide to meet?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s05.jpg", "row": 4, "alts": ["A library", "A train station", "A supermarket"], "answer": "A"}
      ],
      "0.6": [
        {"prompt": "What did the speaker break?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s06.jpg", "row": 0, "alts": ["A man falling off an office chair", "A man falling from a shelf", "A man falling off a table"], "answer": "B"},
        {"prompt": "How does the speaker do the shopping?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s06.jpg", "row": 1, "alts": ["A local shop", "A supermarket checkout", "A computer and a delivery van"], "answer": "C"},
        {"prompt": "Where did the speaker stay?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s06.jpg", "row": 2, "alts": ["A hotel, with floor 1 lit in the lift", "A hotel, with floor 2 lit in the lift", "A hotel, with a high floor lit in the lift"], "answer": "C"},
        {"prompt": "What does the speaker play?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s06.jpg", "row": 3, "alts": ["An electric guitar", "A violin", "A piano"], "answer": "A"},
        {"prompt": "What is the speaker’s job?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s06.jpg", "row": 4, "alts": ["A postman and a van", "A tour guide with tourists", "A taxi driver"], "answer": "B"}
      ],
      "0.7": [
        {"prompt": "What fruit does the speaker choose?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s07.jpg", "row": 0, "alts": ["Cherries", "A mango", "Kiwis"], "answer": "C"},
        {"prompt": "How did Aunt Ellie contact the speaker?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s07.jpg", "row": 1, "alts": ["A telephone", "A postcard", "A computer"], "answer": "A"},
        {"prompt": "What will the speaker read in the waiting room?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s07.jpg", "row": 2, "alts": ["A magazine", "A newspaper", "A book"], "answer": "B"},
        {"prompt": "Where did the friends meet?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s07.jpg", "row": 3, "alts": ["A cinema", "A park", "A bus station"], "answer": "A"},
        {"prompt": "What is the speaker going to do for his anniversary?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s07.jpg", "row": 4, "alts": ["People dancing at a disco", "A cinema", "A restaurant"], "answer": "C"}
      ],
      "0.8": [
        {"prompt": "Where did the speaker see his friend?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s08.jpg", "row": 0, "alts": ["Two people eating in a restaurant", "A hairdresser with a customer", "A man with a shopping trolley"], "answer": "A"},
        {"prompt": "What did the speaker do on holiday?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s08.jpg", "row": 1, "alts": ["A sailing boat", "A person water-skiing", "A person walking in the mountains"], "answer": "C"},
        {"prompt": "Which gift does the speaker like the best?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s08.jpg", "row": 2, "alts": ["A necklace", "A pen", "A camera"], "answer": "B"},
        {"prompt": "What job does the speaker’s brother do?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s08.jpg", "row": 3, "alts": ["A postal worker", "A police officer", "A teacher"], "answer": "A"},
        {"prompt": "What did the speaker have for lunch?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s08.jpg", "row": 4, "alts": ["A fish", "A chicken", "Spaghetti"], "answer": "C"}
      ],
      "0.9": [
        {"prompt": "Where does the speaker think the dog is?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s09.jpg", "row": 0, "alts": ["A garden", "A bedroom", "A garage"], "answer": "C"},
        {"prompt": "Which is the speaker’s cap?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s09.jpg", "row": 1, "alts": ["A white and grey cap", "A pink cap", "A black cap"], "answer": "A"},
        {"prompt": "Which gift is the speaker going to give?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s09.jpg", "row": 2, "alts": ["A belt", "A watch", "A skateboard"], "answer": "B"},
        {"prompt": "How did the speaker get to school?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s09.jpg", "row": 3, "alts": ["A taxi", "A scooter", "Roller skates"], "answer": "C"},
        {"prompt": "Which instrument does the speaker like the best?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s09.jpg", "row": 4, "alts": ["A recorder", "A harmonica", "A saxophone"], "answer": "B"}
      ],
      "0.10": [
        {"prompt": "What does the speaker use for the soup?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s10.jpg", "row": 0, "alts": ["Cabbage soup", "Carrot soup", "Cauliflower soup"], "answer": "B"},
        {"prompt": "What did the speaker do during the holidays?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s10.jpg", "row": 1, "alts": ["A person kayaking", "A person climbing", "A castle"], "answer": "C"},
        {"prompt": "Where is the speaker at the moment?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s10.jpg", "row": 2, "alts": ["A woman in an office", "A train", "A bus"], "answer": "A"},
        {"prompt": "What did the speaker buy?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s10.jpg", "row": 3, "alts": ["A yellow scarf", "A red skirt", "Black leggings"], "answer": "C"},
        {"prompt": "What does the speaker want?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s10.jpg", "row": 4, "alts": ["Flip-flops", "Sandals", "Trainers"], "answer": "B"}
      ],
      "0.11": [
        {"prompt": "What do Mark’s parents do?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s11.jpg", "row": 0, "alts": ["A nurse", "Two people working in an office", "A painter"], "answer": "B"},
        {"prompt": "When is Mr. James seeing the dentist?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s11.jpg", "row": 1, "alts": ["Wednesday", "Tuesday", "Monday"], "answer": "A"},
        {"prompt": "What are they going to do at Jim’s party?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s11.jpg", "row": 2, "alts": ["A magician", "A singer", "Children in fancy dress"], "answer": "C"},
        {"prompt": "What colour hat did Mark buy?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s11.jpg", "row": 3, "alts": ["A blue hat", "A brown hat", "A black hat"], "answer": "A"},
        {"prompt": "Where is Aunt Lucy staying?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s11.jpg", "row": 4, "alts": ["A forest", "A river", "Mountains"], "answer": "B"}
      ],
      "0.12": [
        {"prompt": "When will the man go to England?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s12.jpg", "row": 0, "alts": ["September", "October", "November"], "answer": "A"},
        {"prompt": "What did Fred do yesterday?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s12.jpg", "row": 1, "alts": ["A table", "A man cutting the grass", "A man painting"], "answer": "C"},
        {"prompt": "What was the weather like on Saturday?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s12.jpg", "row": 2, "alts": ["Sunny weather", "Rainy weather", "Windy weather"], "answer": "A"},
        {"prompt": "What does Jack want for his birthday?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s12.jpg", "row": 3, "alts": ["Books", "A yellow T-shirt", "A computer game"], "answer": "C"},
        {"prompt": "When does the next train to Rome leave?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s12.jpg", "row": 4, "alts": ["7:00", "6:00", "11:00"], "answer": "A"}
      ],
      "0.13": [
        {"prompt": "Where is Rob?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s13.jpg", "row": 0, "alts": ["People playing volleyball", "People in a car", "A boy studying"], "answer": "B"},
        {"prompt": "What will the boy wear?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s13.jpg", "row": 1, "alts": ["A blue cap", "Colourful shorts", "Red tracksuit bottoms"], "answer": "C"},
        {"prompt": "How much did the speaker pay for the car?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s13.jpg", "row": 2, "alts": ["1000", "4000", "5000"], "answer": "B"},
        {"prompt": "How did the man get to Brighton?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s13.jpg", "row": 3, "alts": ["A train", "A bus", "A car"], "answer": "A"},
        {"prompt": "What is the man’s job now?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s13.jpg", "row": 4, "alts": ["A firefighter", "A waiter", "A postman"], "answer": "C"}
      ],
      "0.14": [
        {"prompt": "Where is the man’s wife?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s14.jpg", "row": 0, "alts": ["A woman sunbathing", "People in a sailing boat", "A person skiing"], "answer": "A"},
        {"prompt": "Where did the man meet Linda?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s14.jpg", "row": 1, "alts": ["A cinema", "A beach volleyball game", "A burger bar"], "answer": "A"},
        {"prompt": "What is the man taking to the party?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s14.jpg", "row": 2, "alts": ["Burgers, pizza, cookies and cola", "Burgers and pizza", "Cola and cookies"], "answer": "B"},
        {"prompt": "When does the film begin?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s14.jpg", "row": 3, "alts": ["6:00", "6:30", "7:00"], "answer": "C"},
        {"prompt": "Which road did the man take?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s14.jpg", "row": 4, "alts": ["E 32", "M16", "E 72"], "answer": "C"}
      ],
      "0.15": [
        {"prompt": "Which trousers does the man wear?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s15.jpg", "row": 0, "alts": ["Brown trousers", "Green trousers", "Blue jeans"], "answer": "B"},
        {"prompt": "Where did the man buy his apples?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s15.jpg", "row": 1, "alts": ["A farm", "A supermarket", "A market stall"], "answer": "A"},
        {"prompt": "When does the show start?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s15.jpg", "row": 2, "alts": ["6:00", "6:30", "7:00"], "answer": "C"},
        {"prompt": "Which book does Lily want?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s15.jpg", "row": 3, "alts": ["A maths book", "A history book", "A geography book"], "answer": "A"},
        {"prompt": "How many brothers and sisters does the boy have?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s15.jpg", "row": 4, "alts": ["Two children", "Three children", "Four children"], "answer": "B"}
      ],
      "0.16": [
        {"prompt": "When is Geoff moving?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s16.jpg", "row": 0, "alts": ["November", "December", "September"], "answer": "A"},
        {"prompt": "When should the speaker go for dinner?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s16.jpg", "row": 1, "alts": ["9:00", "8:00", "8:30"], "answer": "C"},
        {"prompt": "What was the weather like for the golf match?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s16.jpg", "row": 2, "alts": ["Sunny weather", "Windy weather", "Rainy weather"], "answer": "B"},
        {"prompt": "Where is Dick’s book?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s16.jpg", "row": 3, "alts": ["A book on a cupboard", "A book on the floor", "A book on a table"], "answer": "C"},
        {"prompt": "What colour is Ray’s T-shirt?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s16.jpg", "row": 4, "alts": ["A red T-shirt", "A green T-shirt", "A yellow T-shirt"], "answer": "A"}
      ],
      "0.17": [
        {"prompt": "Where does the train leave from?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s17.jpg", "row": 0, "alts": ["Platform 3", "Platform 9", "Platform 7"], "answer": "C"},
        {"prompt": "How is Jim getting to the airport?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s17.jpg", "row": 1, "alts": ["A car", "A bus", "A train"], "answer": "B"},
        {"prompt": "Which is Jack’s mum?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s17.jpg", "row": 2, "alts": ["A woman with glasses", "A woman with a pink hat", "A woman with glasses and a pink hat"], "answer": "A"},
        {"prompt": "When is the birthday party?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s17.jpg", "row": 3, "alts": ["Friday", "Sunday", "Saturday"], "answer": "B"},
        {"prompt": "What is the speaker doing next week?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s17.jpg", "row": 4, "alts": ["A man repairing a car", "A boy in a classroom", "A boy at the beach with a surfboard"], "answer": "C"}
      ],
      "0.18": [
        {"prompt": "What has Brad broken?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s18.jpg", "row": 0, "alts": ["A lamp", "A statue", "A cup"], "answer": "C"},
        {"prompt": "When is Matt going away?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s18.jpg", "row": 1, "alts": ["January", "March", "February"], "answer": "B"},
        {"prompt": "How is Geoff getting to Scotland?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s18.jpg", "row": 2, "alts": ["A train", "A plane", "A bus"], "answer": "A"},
        {"prompt": "How was Jacob’s holiday?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s18.jpg", "row": 3, "alts": ["Sunny weather at the beach", "Windy weather at the beach", "Rainy weather at the beach"], "answer": "C"},
        {"prompt": "Which is Ted’s teacher?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s18.jpg", "row": 4, "alts": ["A man with glasses", "A man with glasses and a moustache", "A man with a moustache"], "answer": "B"}
      ],
      "0.19": [
        {"prompt": "How is Chuck getting to the party?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s19.jpg", "row": 0, "alts": ["A car", "A bus", "A person walking"], "answer": "A"},
        {"prompt": "Which exam does the speaker have next week?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s19.jpg", "row": 1, "alts": ["Maths", "English", "History"], "answer": "B"},
        {"prompt": "What gift will the speaker get?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s19.jpg", "row": 2, "alts": ["Sports equipment", "DVDs with a ribbon", "A watch"], "answer": "C"},
        {"prompt": "Which event will the speaker do?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s19.jpg", "row": 3, "alts": ["High jump", "Running", "Tennis"], "answer": "B"},
        {"prompt": "Where is Sam’s party?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s19.jpg", "row": 4, "alts": ["A basketball court", "A swimming pool", "A tennis court"], "answer": "C"}
      ],
      "0.20": [
        {"prompt": "Recording 1: What did the speaker have their feet on?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s20.jpg", "row": 0, "alts": ["A man next to an office chair", "A man looking at a shelf", "A man at a table"], "answer": "C"},
        {"prompt": "Recording 2: Where did the speaker do the shopping at first?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s20.jpg", "row": 1, "alts": ["A local shop", "A supermarket checkout", "A computer and a delivery van"], "answer": "A"},
        {"prompt": "Recording 2: Which place is outside the town?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s20.jpg", "row": 1, "alts": ["A local shop", "A supermarket checkout", "A computer and a delivery van"], "answer": "B"},
        {"prompt": "Recording 3: Which room was too noisy?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s20.jpg", "row": 2, "alts": ["A hotel, with a low floor lit in the lift", "A hotel, with floor 2 lit in the lift", "A hotel, with floor 16 lit in the lift"], "answer": "A"},
        {"prompt": "Recording 4: Which instrument did the speaker try after the piano?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s20.jpg", "row": 3, "alts": ["An electric guitar", "A violin", "A piano"], "answer": "B"},
        {"prompt": "Recording 5: What was the speaker’s last job before this one?", "options": ["A", "B", "C"], "pictures": "images/a2-listening-p1/s20.jpg", "row": 4, "alts": ["A postman and a van", "A tour guide with tourists", "A taxi driver"], "answer": "C"}
      ],
      "1.1": [
        {"prompt": "How many windows need to be cleaned? ____________", "answer": "8", "alternatives": ["eight"], "passage": "You will hear someone talking about booking a window cleaner.\n\nWINDOW CLEANER"},
        {"prompt": "The caller’s name is ____________", "answer": "Chavez"},
        {"prompt": "The day the cleaner will come is ____________", "answer": "Tuesday", "alternatives": ["on Tuesday"]},
        {"prompt": "The address is ____________ Randolph Street.", "answer": "55B", "alternatives": ["55 B"]},
        {"prompt": "The house is next to the ____________", "answer": "cinema", "alternatives": ["the cinema"]}
      ],
      "1.2": [
        {"prompt": "The name of the caller is ____________", "answer": "Lenford", "passage": "You will hear someone talking about booking a gardener.\n\nGARDENER"},
        {"prompt": "Work to be done: cut a ____________ down.", "answer": "tree"},
        {"prompt": "When the gardener will come is ____________", "answer": "Thursday", "alternatives": ["on Thursday"]},
        {"prompt": "The time the gardener will come is ____________ o’clock.", "answer": "5", "alternatives": ["five"]},
        {"prompt": "What the caller will have to pay is ____________ pounds.", "answer": "10", "alternatives": ["ten"]}
      ],
      "1.3": [
        {"prompt": "How the speaker heard of the service: On the ____________", "answer": "internet", "alternatives": ["the internet"], "passage": "You will hear someone talking about booking a painter.\n\nPAINTER"},
        {"prompt": "Previous work done: Lawn ____________", "answer": "cut"},
        {"prompt": "The caller’s name is ____________", "answer": "Dunford"},
        {"prompt": "Address: ____________ Bath Road.", "answer": "171", "alternatives": ["one seven one", "a hundred and seventy-one", "one hundred and seventy-one", "a hundred and seventy one", "one hundred and seventy one"]},
        {"prompt": "What the caller will have to pay: ____________ pounds.", "answer": "25", "alternatives": ["twenty-five", "twenty five"]}
      ],
      "1.4": [
        {"prompt": "Which hairdresser will be available: ____________", "answer": "Mary", "passage": "You will hear someone talking about booking a hairdresser.\n\nHAIRDRESSER"},
        {"prompt": "What the speaker wants done to the hair: ____________", "answer": "cut and wash", "alternatives": ["a cut and a wash", "a cut and wash", "cut and a wash", "wash and cut"]},
        {"prompt": "The time of the appointment: ____________", "answer": "4", "alternatives": ["four", "4 o’clock", "four o’clock", "4:00", "4.00", "4 o'clock", "four o'clock", "4 p.m."]},
        {"prompt": "What the cost will be: ____________", "answer": "12 pounds", "alternatives": ["£12", "twelve pounds", "12", "twelve"]},
        {"prompt": "The address: ____________", "answer": "Willow Street", "alternatives": ["12 Willow Street"]}
      ],
      "1.5": [
        {"prompt": "The age of the person being looked after: ____________", "answer": "6", "alternatives": ["six", "6 years old", "six years old"], "passage": "You will hear someone talking about booking a babysitter.\n\nBABYSITTER"},
        {"prompt": "When the sitter is needed: ____________", "answer": "Thursday", "alternatives": ["on Thursday"]},
        {"prompt": "How much the sitter will cost: ____________ pounds.", "answer": "12", "alternatives": ["twelve"]},
        {"prompt": "What activity the girl prefers: favourite ____________", "answer": "book"},
        {"prompt": "The babysitter’s name: ____________", "answer": "Raquel"}
      ],
      "1.6": [
        {"prompt": "The day of the walk is ____________", "answer": "Wednesday", "passage": "You will hear someone talking about booking a dog walker.\n\nDOG WALKING"},
        {"prompt": "How long the walk will last is ____________ hours.", "answer": "2", "alternatives": ["two"]},
        {"prompt": "How much the speaker will pay is ____________ pounds.", "answer": "15", "alternatives": ["fifteen"]},
        {"prompt": "What time the dog walker will come is ____________ o’clock.", "answer": "1", "alternatives": ["one"]},
        {"prompt": "The dog walker’s name is ____________", "answer": "Franklin"}
      ],
      "1.7": [
        {"prompt": "The item of clothing that was cleaned: ____________", "answer": "jacket", "alternatives": ["a jacket", "red jacket", "a red jacket"], "passage": "You will hear someone talking about booking a dry cleaning service.\n\nDRY CLEANERS"},
        {"prompt": "Name of the caller: Mr. ____________", "answer": "Jensen"},
        {"prompt": "The colour of the item: ____________", "answer": "red"},
        {"prompt": "When the speaker will pick up the item: ____________", "answer": "Wednesday", "alternatives": ["on Wednesday"]},
        {"prompt": "How much the speaker will pay: ____________ pounds.", "answer": "5", "alternatives": ["five"]}
      ],
      "1.8": [
        {"prompt": "The day of the appointment is ____________", "answer": "Thursday", "passage": "You will hear someone talking about making an appointment with a doctor.\n\nDOCTOR’S APPOINTMENT"},
        {"prompt": "The time of the appointment is ____________ o’clock.", "answer": "5", "alternatives": ["five"]},
        {"prompt": "How long the appointment lasts is ____________ minutes.", "answer": "30", "alternatives": ["thirty"]},
        {"prompt": "The doctor’s name is Dr. ____________", "answer": "Jones"},
        {"prompt": "The clinic’s address is 17 ____________ Road.", "answer": "Langley"}
      ],
      "1.9": [
        {"prompt": "How old is the speaker’s son? ____________", "answer": "13", "alternatives": ["thirteen", "13 years old", "thirteen years old"], "passage": "You will hear someone talking about joining a youth club.\n\nYOUTH CLUB"},
        {"prompt": "What activity does he want to do? ____________", "answer": "judo"},
        {"prompt": "When are the classes: ____________", "answer": "Mondays and Fridays", "alternatives": ["Monday and Friday", "on Mondays and Fridays", "Mondays & Fridays"]},
        {"prompt": "How much will the speaker have to pay? ____________ pounds.", "answer": "7", "alternatives": ["seven"]},
        {"prompt": "The teacher’s name is: Mr. ____________", "answer": "Yokita"}
      ],
      "1.10": [
        {"prompt": "Type of Spanish course the speaker wants: ____________", "answer": "advanced", "passage": "You will hear someone talking about booking a Spanish course.\n\nLANGUAGE COURSES"},
        {"prompt": "When the course is on: ____________", "answer": "Wednesday", "alternatives": ["Wednesdays", "on Wednesday", "on Wednesdays"]},
        {"prompt": "How much the speaker will pay: ____________", "answer": "15 pounds a month", "alternatives": ["£15 a month", "fifteen pounds a month", "15 pounds", "£15", "fifteen pounds", "15", "fifteen", "15 pounds per month", "£15 per month"]},
        {"prompt": "What time the class starts: ____________", "answer": "7 o’clock", "alternatives": ["7", "seven", "seven o’clock", "7:00", "7.00", "7 o'clock", "seven o'clock", "7 p.m."]},
        {"prompt": "The teacher’s name is: Miss ____________", "answer": "Romero"}
      ],
      "1.11": [
        {"prompt": "The speaker wants to do research on the ____________.", "answer": "internet", "passage": "You will hear someone talking about the library.\n\nINFORMATION ABOUT THE LIBRARY"},
        {"prompt": "He has to speak to the ____________.", "answer": "Head of Research"},
        {"prompt": "Her surname is ____________.", "answer": "Clarkson"},
        {"prompt": "She finishes work at ____________ p.m.", "answer": "3", "alternatives": ["three"]},
        {"prompt": "The cost for downloading is ____________ pounds a day.", "answer": "2", "alternatives": ["two"]}
      ],
      "1.12": [
        {"prompt": "You cannot do the course unless you are a ____________.", "answer": "member", "passage": "You will hear someone talking about fitness courses.\n\nFITNESS COURSES"},
        {"prompt": "The speaker wants to try ____________.", "answer": "yoga for beginners", "alternatives": ["yoga"]},
        {"prompt": "To become a member, he has to pay ____________.", "answer": "20 pounds a month", "alternatives": ["£20 a month", "twenty pounds a month", "20 pounds", "£20", "twenty pounds", "20", "twenty", "20 pounds per month", "£20 per month"]},
        {"prompt": "His teacher’s surname is ____________.", "answer": "Sanderson"},
        {"prompt": "She teaches on Mondays and ____________.", "answer": "Thursdays", "alternatives": ["Thursday"]}
      ],
      "1.13": [
        {"prompt": "The level of the classes the speaker needs is ____________", "answer": "beginner", "alternatives": ["beginners", "beginner’s", "beginner's", "beginners'", "beginners’"], "passage": "You will hear someone talking about salsa classes.\n\nSALSA CLASSES"},
        {"prompt": "His teacher’s surname is ____________", "answer": "Vilanova"},
        {"prompt": "She is from ____________", "answer": "Spain"},
        {"prompt": "After becoming a member he will have to pay ____________ pounds a week.", "answer": "5", "alternatives": ["five"]},
        {"prompt": "The classes start at ____________ in the evening.", "answer": "7", "alternatives": ["seven", "7 o'clock", "7 o’clock", "7:00", "7.00"]}
      ],
      "1.14": [
        {"prompt": "The man wants to know the ____________ of the computer.", "answer": "price", "alternatives": ["best price", "cost"], "passage": "You will hear someone talking about buying a computer.\n\nCOMPUTER SHOP"},
        {"prompt": "The assistant can give him a discount of ____________ per cent.", "answer": "12", "alternatives": ["twelve"]},
        {"prompt": "He could pick up the computer on ____________.", "answer": "Wednesday"},
        {"prompt": "The price includes up to ____________ programs.", "answer": "5", "alternatives": ["five"]},
        {"prompt": "The assistant’s surname is ____________.", "answer": "Gonzalez"}
      ],
      "1.15": [
        {"prompt": "The train to Paris will take about ____________ hours.", "answer": "3", "alternatives": ["three"], "passage": "You will hear someone talking about a train to Paris.\n\nTRAIN TO PARIS"},
        {"prompt": "The cheapest fare is ____________ euros.", "answer": "70", "alternatives": ["seventy"]},
        {"prompt": "The man has a choice of ____________ trains a day.", "answer": "5", "alternatives": ["five"]},
        {"prompt": "The assistant’s surname is ____________.", "answer": "Pearson"},
        {"prompt": "His telephone number is ____________.", "answer": "3174589", "alternatives": ["317 4589", "317-4589"]}
      ],
      "1.16": [
        {"prompt": "The make of the bike is ____________", "answer": "Harrison", "passage": "You will hear someone talking about buying a mountain bike.\n\nBUYING A MOUNTAIN BIKE"},
        {"prompt": "With the discount, the customer saves ____________ pounds.", "answer": "38", "alternatives": ["thirty-eight", "thirty eight"]},
        {"prompt": "The price will include a ____________", "answer": "helmet"},
        {"prompt": "The customer’s name is ____________", "answer": "Rogers"},
        {"prompt": "Her telephone number is ____________", "answer": "6723159", "alternatives": ["672 3159", "672-3159"]}
      ],
      "1.17": [
        {"prompt": "The reservation is for Friday for ____________ people.", "answer": "6", "alternatives": ["six"], "passage": "You will hear someone talking about a restaurant reservation.\n\nRESTAURANT TABLE RESERVATION"},
        {"prompt": "The time for the reservation is ____________ o’clock.", "answer": "9", "alternatives": ["nine"]},
        {"prompt": "The reservation is in the name of ____________", "answer": "Asquith", "alternatives": ["Peter Asquith", "Mr Asquith", "Mr. Asquith"]},
        {"prompt": "The event is to celebrate a ____________ wedding anniversary.", "answer": "25th", "alternatives": ["twenty-fifth", "twenty fifth", "25"]},
        {"prompt": "One of the people is allergic to ____________ products.", "answer": "milk"}
      ],
      "1.18": [
        {"prompt": "The brand of the sauce is Doctor ____________", "answer": "Joseph’s", "alternatives": ["Josephs", "Joseph", "Joseph's"], "passage": "You will hear someone talking about barbecue sauce.\n\nBARBECUE SAUCE"},
        {"prompt": "The price of a big bottle is ____________ pounds.", "answer": "5", "alternatives": ["five"]},
        {"prompt": "The customer will need to pay ____________ pounds.", "answer": "12", "alternatives": ["twelve"]},
        {"prompt": "The customer’s name is ____________", "answer": "Whitfield"},
        {"prompt": "The customer’s telephone number is ____________", "answer": "7832951", "alternatives": ["783 2951", "783-2951"]}
      ],
      "1.19": [
        {"prompt": "Number of courts being reserved ____________", "answer": "2", "alternatives": ["two"], "passage": "You will hear someone talking about a tennis court reservation.\n\nTENNIS COURT RESERVATION"},
        {"prompt": "The caller’s brother wants to play at ____________ o’clock.", "answer": "11", "alternatives": ["eleven"]},
        {"prompt": "The caller’s name is Ralph ____________", "answer": "Masterson"},
        {"prompt": "The caller will have to pay ____________ pounds.", "answer": "8", "alternatives": ["eight"]},
        {"prompt": "The caller’s telephone number is ____________", "answer": "8431934", "alternatives": ["843 1934", "843-1934"]}
      ],
      "1.20": [
        {"prompt": "The name of the person in charge of activities ____________", "answer": "Anthea", "passage": "You will hear someone talking about hotel activities.\n\nHOTEL ACTIVITIES"},
        {"prompt": "The yoga class lasts for ____________ hours.", "answer": "1.5", "alternatives": ["1,5", "one and a half", "one point five", "1 1/2", "1½", "1:30"]},
        {"prompt": "The hotel provides all ____________ needed.", "answer": "mats", "alternatives": ["equipment", "yoga mats"]},
        {"prompt": "The Junior club starts at ____________ in the morning.", "answer": "7", "alternatives": ["seven", "7 o'clock", "7 o’clock", "7:00", "7.00"]},
        {"prompt": "The guest’s name is Sally ____________", "answer": "Charles"}
      ],
      "2.1": [
        {"prompt": "How many stamps does the speaker buy?", "options": ["More than 100.", "100.", "Less than 100."], "answer": "100."},
        {"prompt": "How many envelopes does the speaker need?", "options": ["More than 10.", "10.", "Less than 10."], "answer": "More than 10."},
        {"prompt": "Which service does the speaker choose?", "options": ["Registered.", "Normal.", "Express."], "answer": "Normal."},
        {"prompt": "Where was his packet posted?", "options": ["Europe.", "England.", "Somewhere else."], "answer": "Somewhere else."},
        {"prompt": "How much does the packet weigh?", "options": ["Less than 1 kilo.", "1 kilo.", "More than 1 kilo."], "answer": "Less than 1 kilo."}
      ],
      "2.2": [
        {"prompt": "Which is the shortest membership the speaker can get?", "options": ["A week.", "A month.", "A year."], "answer": "A month."},
        {"prompt": "What kind of membership does the speaker have to have?", "options": ["Family.", "Husband and wife.", "Individual."], "answer": "Individual."},
        {"prompt": "How many days does the gym close every week?", "options": ["None.", "One.", "Two."], "answer": "None."},
        {"prompt": "What happens with the towels?", "options": ["You have to pay for the towels.", "Towels are free.", "You have to bring your own towel."], "answer": "Towels are free."},
        {"prompt": "What is the membership price for the speaker?", "options": ["10 pounds.", "15 pounds.", "20 pounds."], "answer": "10 pounds."}
      ],
      "2.3": [
        {"prompt": "Who are the speakers?", "options": ["A customer and a worker in a bank.", "Two workers in a bank.", "Two customers in a bank."], "answer": "A customer and a worker in a bank."},
        {"prompt": "What kind of account does the speaker choose?", "options": ["A normal account.", "A savings account.", "A cheque book account."], "answer": "A savings account."},
        {"prompt": "What does the speaker want?", "options": ["No interest.", "A little interest.", "As much interest as possible."], "answer": "As much interest as possible."},
        {"prompt": "How much money does the speaker decide to deposit?", "options": ["100 pounds.", "Less than 100 pounds.", "More than 100 pounds."], "answer": "Less than 100 pounds."},
        {"prompt": "How often does the speaker want statements?", "options": ["Every week.", "Every month.", "No statements."], "answer": "No statements."}
      ],
      "2.4": [
        {"prompt": "What is the speaker looking for?", "options": ["A news magazine.", "A stamp magazine.", "A fashion magazine."], "answer": "A stamp magazine."},
        {"prompt": "How often does he want his magazine?", "options": ["Every two weeks.", "Every week.", "Every month."], "answer": "Every two weeks."},
        {"prompt": "Which kind of magazine does the speaker choose for his wife?", "options": ["Indoor gardening.", "Beginners.", "Outdoor gardening."], "answer": "Beginners."},
        {"prompt": "How does the speaker want to get his magazines?", "options": ["Delivered to his house.", "Delivered to his office.", "Pick them up himself."], "answer": "Pick them up himself."},
        {"prompt": "What else does the speaker want?", "options": ["The Times.", "The Telegraph.", "The Guardian."], "answer": "The Times."}
      ],
      "2.5": [
        {"prompt": "What does the speaker want the mechanic to do?", "options": ["Repair the windscreen wipers.", "Repair the horn.", "Repair the brakes."], "answer": "Repair the brakes."},
        {"prompt": "How old is the car?", "options": ["Less than 7 years.", "7 years.", "More than 7 years."], "answer": "Less than 7 years."},
        {"prompt": "What other problems does the car have?", "options": ["Problems starting.", "Funny noises in the rain.", "Going up hills."], "answer": "Going up hills."},
        {"prompt": "When could the speaker give the car to the mechanic?", "options": ["On Tuesday.", "On Monday.", "On Wednesday."], "answer": "On Monday."},
        {"prompt": "How will the man pay the bill?", "options": ["By cheque.", "By credit card.", "By cash."], "answer": "By cheque."}
      ],
      "2.6": [
        {"prompt": "How long will the speaker take to get to Lyon?", "options": ["40 minutes.", "2 hours.", "3 hours."], "answer": "40 minutes."},
        {"prompt": "Where does the speaker decide to sit?", "options": ["A seat with a table.", "A normal seat.", "A window seat."], "answer": "A window seat."},
        {"prompt": "What services does the speaker want?", "options": ["Lunch.", "Nothing.", "A hot snack."], "answer": "Nothing."},
        {"prompt": "When does the speaker want to travel?", "options": ["On Tuesday.", "On Monday.", "On Wednesday."], "answer": "On Monday."},
        {"prompt": "How does the speaker pay for the ticket?", "options": ["By cheque.", "By cash.", "By credit card."], "answer": "By credit card."}
      ],
      "2.7": [
        {"prompt": "Where do the people decide to go?", "options": ["South of France.", "Madrid.", "The Canary Islands."], "answer": "Madrid."},
        {"prompt": "What sort of accommodation do they choose?", "options": ["An apartment.", "A bungalow.", "A hotel."], "answer": "An apartment."},
        {"prompt": "How long do they want to go for?", "options": ["7 days.", "10 days.", "14 days."], "answer": "14 days."},
        {"prompt": "When will they go?", "options": ["In November.", "In December.", "In January."], "answer": "In November."},
        {"prompt": "How many people will be going?", "options": ["4.", "5.", "3."], "answer": "5."}
      ],
      "2.8": [
        {"prompt": "What meat will the speaker buy?", "options": ["Beef.", "Pork.", "Lamb."], "answer": "Beef."},
        {"prompt": "What is the speaker going to cook?", "options": ["A stew.", "Burgers.", "Steaks."], "answer": "Steaks."},
        {"prompt": "How many people will be eating the meat?", "options": ["8.", "7.", "6."], "answer": "7."},
        {"prompt": "What will the speaker pay?", "options": ["17 pounds a kilo.", "14 pounds a kilo.", "11 pounds a kilo."], "answer": "17 pounds a kilo."},
        {"prompt": "How will the steaks be cut?", "options": ["Thin cut.", "Medium cut.", "Thick cut."], "answer": "Thick cut."}
      ],
      "2.9": [
        {"prompt": "What time did the customer want an appointment?", "options": ["3.30.", "3.00.", "4.00."], "answer": "3.00."},
        {"prompt": "What does the customer want done?", "options": ["A change of colour.", "A much shorter cut.", "A trim."], "answer": "A trim."},
        {"prompt": "What was the customer’s favourite style?", "options": ["Short hair.", "Long hair.", "A fringe."], "answer": "A fringe."},
        {"prompt": "Which style is the customer interested in?", "options": ["The modern one.", "The classic one.", "The adventurous one."], "answer": "The classic one."},
        {"prompt": "When is the customer’s next appointment?", "options": ["3 in the afternoon.", "4 in the afternoon.", "In the morning."], "answer": "In the morning."}
      ],
      "2.10": [
        {"prompt": "What do the people want to drink?", "options": ["Wine.", "Still water.", "Sparkling water."], "answer": "Still water."},
        {"prompt": "Which soup do they choose?", "options": ["Vegetable.", "Fish.", "Chicken."], "answer": "Vegetable."},
        {"prompt": "Which main course will they have?", "options": ["Roast beef.", "Grilled cod.", "Spinach lasagne."], "answer": "Spinach lasagne."},
        {"prompt": "What will they have for dessert?", "options": ["Apple pie.", "Apple crumble.", "Vanilla ice cream."], "answer": "Vanilla ice cream."},
        {"prompt": "How will the people pay for their meal?", "options": ["With cash.", "By cheque.", "By credit card."], "answer": "With cash."}
      ],
      "2.11": [
        {"prompt": "The plumber works for", "options": ["AAA Plumbers.", "A1 Plumbers.", "ABC Plumbers."], "answer": "A1 Plumbers."},
        {"prompt": "The plumber needs to turn off", "options": ["the gas.", "the electricity.", "the water."], "answer": "the water."},
        {"prompt": "The plumber would like some", "options": ["tea.", "coffee.", "milk."], "answer": "tea."},
        {"prompt": "The plumber found", "options": ["only the cufflink.", "only the earrings.", "the cufflink and the earrings."], "answer": "the cufflink and the earrings."},
        {"prompt": "The speaker knows the lady’s", "options": ["telephone number.", "new address.", "sister’s address."], "answer": "telephone number."}
      ],
      "2.12": [
        {"prompt": "The speaker’s pet which is ill is", "options": ["his cat.", "his parrot.", "his dog."], "answer": "his dog."},
        {"prompt": "The animal is", "options": ["2 years old.", "5 years old.", "3 years old."], "answer": "5 years old."},
        {"prompt": "The animal felt bad on", "options": ["Sunday.", "Monday.", "Saturday."], "answer": "Sunday."},
        {"prompt": "The animal has been eating", "options": ["biscuits.", "chocolate.", "tuna."], "answer": "tuna."},
        {"prompt": "The speaker is expecting", "options": ["2 puppies.", "1 puppy.", "3 puppies."], "answer": "3 puppies."}
      ],
      "2.13": [
        {"prompt": "The speaker’s family enjoys watching", "options": ["dancing.", "swimming.", "football."], "answer": "football."},
        {"prompt": "The TV is", "options": ["3 years old.", "1 year old.", "2 years old."], "answer": "3 years old."},
        {"prompt": "The satellite dish is", "options": ["in the garden.", "on the roof.", "on the garage."], "answer": "on the roof."},
        {"prompt": "The speaker touched the", "options": ["white cable.", "blue cable.", "green cable."], "answer": "white cable."},
        {"prompt": "The repair man found", "options": ["the slipper.", "what was wrong with the TV.", "the remote control."], "answer": "what was wrong with the TV."}
      ],
      "2.14": [
        {"prompt": "The speaker’s sister lives near", "options": ["Tesco.", "Asda.", "M and S."], "answer": "Asda."},
        {"prompt": "The speaker knows", "options": ["the phone number.", "the address.", "the way."], "answer": "the phone number."},
        {"prompt": "The speaker’s sister lives in", "options": ["Brown road.", "Brown avenue.", "Brown street."], "answer": "Brown street."},
        {"prompt": "Her front door is", "options": ["blue.", "green.", "white."], "answer": "white."},
        {"prompt": "In total, the customer paid", "options": ["50p.", "2 pounds.", "1 pound."], "answer": "2 pounds."}
      ],
      "2.15": [
        {"prompt": "How old was Chuck when he got his first computer?", "options": ["12.", "13.", "10."], "answer": "10."},
        {"prompt": "Who just had a baby?", "options": ["The speaker’s daughter.", "The speaker’s son.", "The speaker’s brother."], "answer": "The speaker’s brother."},
        {"prompt": "Where do they go for baby products?", "options": ["Tesco.", "Mothercare.", "Marks."], "answer": "Mothercare."},
        {"prompt": "How much does the speaker want to spend on baby products?", "options": ["Less than 70 pounds.", "70 pounds.", "More than 70 pounds."], "answer": "Less than 70 pounds."},
        {"prompt": "When does the speaker want to begin cooking?", "options": ["At 5 o’clock.", "At 6 o’clock.", "At 7 o’clock."], "answer": "At 7 o’clock."}
      ],
      "2.16": [
        {"prompt": "What subject does the teacher teach David?", "options": ["Maths.", "English.", "Geography."], "answer": "Maths."},
        {"prompt": "What is one of David’s problems?", "options": ["Talks too much.", "Doesn’t do his homework.", "Misbehaves."], "answer": "Doesn’t do his homework."},
        {"prompt": "Which pet did David have?", "options": ["Dog.", "Cat.", "Rabbit."], "answer": "Rabbit."},
        {"prompt": "How old was the teacher’s pet when he lost it?", "options": ["12.", "8.", "2."], "answer": "8."},
        {"prompt": "Which class will David go to?", "options": ["6A.", "6B.", "6C."], "answer": "6A."}
      ],
      "2.17": [
        {"prompt": "How did the patient get hurt?", "options": ["Pulled a muscle.", "Fell over.", "Strained something."], "answer": "Fell over."},
        {"prompt": "What did the patient use to clean the scratches?", "options": ["Water.", "Iodine.", "Disinfectant."], "answer": "Water."},
        {"prompt": "What else did the patient hurt?", "options": ["Her elbow.", "Her shoulder.", "Her knee."], "answer": "Her shoulder."},
        {"prompt": "How did the patient come to the clinic?", "options": ["By taxi.", "By bus.", "By car."], "answer": "By taxi."},
        {"prompt": "When will the patient call the doctor?", "options": ["On Tuesday.", "On Wednesday.", "On Monday."], "answer": "On Monday."}
      ],
      "2.18": [
        {"prompt": "How much does the speaker pay for the bananas?", "options": ["70p a kilo.", "80p a kilo.", "90p a kilo."], "answer": "90p a kilo."},
        {"prompt": "What other fruit does the customer buy?", "options": ["Some melon.", "Some mangoes.", "Some peaches."], "answer": "Some melon."},
        {"prompt": "Where does the customer live?", "options": ["Above a church.", "Above a hairdresser’s.", "Above a supermarket."], "answer": "Above a hairdresser’s."},
        {"prompt": "How many potatoes does the customer need?", "options": ["3 kilos.", "4 kilos.", "5 kilos."], "answer": "5 kilos."},
        {"prompt": "Which cabbage does the customer decide on?", "options": ["The crinkly one.", "The green one.", "The red one."], "answer": "The crinkly one."}
      ],
      "2.19": [
        {"prompt": "Which tooth is giving problems?", "options": ["The one at the front.", "The one on the left.", "The one at the back."], "answer": "The one on the left."},
        {"prompt": "When was the filling done?", "options": ["A few months ago.", "A year ago.", "A long time ago."], "answer": "A long time ago."},
        {"prompt": "Who will be paying for the treatment?", "options": ["The patient’s company.", "The patient.", "The patient’s insurance."], "answer": "The patient’s company."},
        {"prompt": "When does the patient decide to have the treatment?", "options": ["On Tuesday.", "On Friday.", "On Wednesday."], "answer": "On Friday."},
        {"prompt": "How long will her appointment last?", "options": ["30 minutes.", "1 hour.", "2 hours."], "answer": "2 hours."}
      ],
      "2.20": [
        {"prompt": "Which cinema is the driver looking for?", "options": ["The Roxy.", "The Empire.", "The Odeon."], "answer": "The Odeon."},
        {"prompt": "Where should the driver turn?", "options": ["3rd on the left.", "2nd on the left.", "1st on the left."], "answer": "3rd on the left."},
        {"prompt": "Which shop is the cinema next to?", "options": ["The one selling food.", "The one selling shoes.", "The one selling clothes."], "answer": "The one selling shoes."},
        {"prompt": "Where will the driver park?", "options": ["In an underground car park.", "On the street.", "In an open air car park."], "answer": "In an underground car park."},
        {"prompt": "What time does the film start?", "options": ["7 o’clock.", "7.30.", "6.30."], "answer": "7.30."}
      ],
      "3.1": [
        {"prompt": "What does the P.E. teacher look like?", "options": ["She is wearing a green sweater.", "She is wearing a grey tracksuit and a red hat.", "She is short and has a blue jacket on."], "answer": "She is wearing a grey tracksuit and a red hat.", "passage": "You will hear two people talking about a teacher."},
        {"prompt": "Where will they meet?", "options": ["At the gym.", "At the bus stop.", "At the tennis club."], "answer": "At the bus stop.", "passage": "You will hear two friends talking about meeting up."},
        {"prompt": "What kind of boots does the customer want?", "options": ["A casual pair of boots in dark blue.", "A smart, flat pair of boots.", "A high-heeled pair in light blue."], "answer": "A casual pair of boots in dark blue.", "passage": "You will hear two people talking in a shop."},
        {"prompt": "What is one of them going to have on their toast?", "options": ["Chocolate spread.", "Strawberry jam.", "Eggs."], "answer": "Strawberry jam.", "passage": "You will hear two people talking about having breakfast."},
        {"prompt": "What are the photographs like?", "options": ["They are all too dark.", "They are fantastic.", "They are all bad."], "answer": "They are all bad.", "passage": "You will hear two friends talking about some photographs."}
      ],
      "3.2": [
        {"prompt": "What do they need to buy?", "options": ["Some chocolate.", "Some flour.", "Some eggs and sugar."], "answer": "Some eggs and sugar.", "passage": "You will hear somebody talking about going to the supermarket."},
        {"prompt": "Which animals did they see eating?", "options": ["The penguins and the parrots.", "The giraffes.", "The lions and the monkeys."], "answer": "The penguins and the parrots.", "passage": "You will hear two friends talking about a visit to a zoo."},
        {"prompt": "When is Anna’s birthday?", "options": ["On the 31st of July.", "On the 1st of August.", "On the 5th of August."], "answer": "On the 1st of August.", "passage": "You will hear two people talking about a birthday."},
        {"prompt": "Why hasn’t the student got the homework?", "options": ["He forgot to take the books home.", "He did the wrong thing.", "He left his homework at home."], "answer": "He left his homework at home.", "passage": "You will hear a teacher and a pupil talking about homework."},
        {"prompt": "What prize did the winner choose?", "options": ["A concert ticket.", "A voucher.", "A story book."], "answer": "A concert ticket.", "passage": "You will hear two friends talking about a competition."}
      ],
      "3.3": [
        {"prompt": "How did one of them break their arm?", "options": ["She was knocked over by a scooter and fell.", "She fell off a bike.", "She fell off her skateboard."], "answer": "She was knocked over by a scooter and fell.", "passage": "You will hear two friends talking about an injury."},
        {"prompt": "Who is going to the concert?", "options": ["Emma and Elaine.", "Mike and Chris together with the friends who are talking.", "The two friends who are talking are going alone."], "answer": "Mike and Chris together with the friends who are talking.", "passage": "You will hear two friends talking about a concert."},
        {"prompt": "Which job does one of them say they would not like to do?", "options": ["A journalist.", "A gym teacher.", "A doctor."], "answer": "A doctor.", "passage": "You will hear some friends talking about jobs."},
        {"prompt": "Where is the library?", "options": ["Next to the post office on Main Street.", "Past the cinema on Market Road.", "On Bridge Street."], "answer": "Next to the post office on Main Street.", "passage": "You will hear someone giving directions."},
        {"prompt": "When will the sofa be delivered?", "options": ["At the weekend.", "On Friday afternoon.", "On Monday morning."], "answer": "On Friday afternoon.", "passage": "You will hear two people talking about a delivery."}
      ],
      "3.4": [
        {"prompt": "Which film will they watch at the cinema?", "options": ["A Month on Mars.", "Summer Story.", "A Cry in the Dark."], "answer": "Summer Story.", "passage": "You will hear two friends talking about a film."},
        {"prompt": "When will they go shopping?", "options": ["On Monday.", "At the weekend.", "On Wednesday."], "answer": "On Wednesday.", "passage": "You will hear two people talking about their plans for the following week."},
        {"prompt": "What should they take with them?", "options": ["Some food and water.", "Some food and a camera.", "A camera and some sun cream."], "answer": "Some food and water.", "passage": "You will hear two friends talking about a school trip."},
        {"prompt": "When will the visitors arrive?", "options": ["On Monday.", "On Sunday.", "On Saturday."], "answer": "On Sunday.", "passage": "You will hear some people talking about some French visitors."},
        {"prompt": "Which stands will they visit?", "options": ["The ‘Tin Tin’ stand.", "The ‘Asterix and Obelix’ stand.", "The ‘Manga’ and ‘Marvel’ stands."], "answer": "The ‘Manga’ and ‘Marvel’ stands.", "passage": "You will hear two friends talking about visiting a Comic Fair."}
      ],
      "3.5": [
        {"prompt": "What was the problem?", "options": ["The car broke down.", "The train station was closed due to bad weather.", "The trains and buses don’t run regularly on Sundays."], "answer": "The trains and buses don’t run regularly on Sundays.", "passage": "You will hear two friends talking about being late."},
        {"prompt": "How much did one of them spend on jeans?", "options": ["60 pounds.", "30 pounds.", "20 pounds."], "answer": "60 pounds.", "passage": "You will hear two friends talking about some clothes."},
        {"prompt": "What time will they meet?", "options": ["4.30 p.m.", "6 o’clock.", "5 o’clock."], "answer": "6 o’clock.", "passage": "You will hear two friends talking about meeting up."},
        {"prompt": "How much is the trip for a family of four?", "options": ["40 pounds.", "35 pounds.", "12 pounds."], "answer": "40 pounds.", "passage": "You will hear two friends talking about a boat trip."},
        {"prompt": "What is the best thing about the cafe?", "options": ["The bananas.", "The milkshakes.", "The burgers."], "answer": "The milkshakes.", "passage": "You will hear two friends talking about a new cafe."}
      ],
      "3.6": [
        {"prompt": "What’s wrong with the computer?", "options": ["The battery doesn’t work properly.", "The charger is lost.", "It doesn’t have an antivirus."], "answer": "The battery doesn’t work properly.", "passage": "You will hear two people talking about a computer."},
        {"prompt": "What new pet will they get?", "options": ["A dog.", "A hamster.", "A rabbit."], "answer": "A hamster.", "passage": "You will hear two people talking about pets."},
        {"prompt": "What job will the two speakers do together?", "options": ["Wash the dishes.", "Clean the windows.", "Cut the grass."], "answer": "Cut the grass.", "passage": "You will hear someone talking about doing chores."},
        {"prompt": "What are they going to buy?", "options": ["A red T-shirt and some blue jeans.", "A blue T-shirt and some black jeans.", "Some blue and black jeans."], "answer": "A blue T-shirt and some black jeans.", "passage": "You will hear two friends talking about some clothes."},
        {"prompt": "Where were the keys?", "options": ["In the drawer.", "In their bedroom.", "Under the sofa."], "answer": "Under the sofa.", "passage": "You will hear somebody talking about some keys."}
      ],
      "3.7": [
        {"prompt": "What are they going to do?", "options": ["Ride their scooters at the skatepark.", "Try out the new bike track on their bicycles.", "Go skateboarding."], "answer": "Try out the new bike track on their bicycles.", "passage": "You will hear two friends talking about meeting up."},
        {"prompt": "What will they buy their friend?", "options": ["A comic for his collection.", "A new video game.", "Some new trainers."], "answer": "Some new trainers.", "passage": "You will hear two friends talking about a present."},
        {"prompt": "What will one of their cousins do?", "options": ["Organise the music.", "Bake a cake.", "Organise the party games."], "answer": "Organise the music.", "passage": "You will hear two friends talking about a party."},
        {"prompt": "What is the next instrument that they will learn to play?", "options": ["The drums.", "The guitar.", "The piano."], "answer": "The piano.", "passage": "You will hear two friends talking about playing an instrument."},
        {"prompt": "What does the patient need?", "options": ["Braces.", "A filling.", "A good clean."], "answer": "A filling.", "passage": "You will hear a dentist talking to a patient."}
      ],
      "3.8": [
        {"prompt": "What did one of them get from her mother?", "options": ["Tickets to a festival.", "A mobile phone.", "A new computer."], "answer": "A new computer.", "passage": "You will hear two friends talking about birthday presents."},
        {"prompt": "Which water sport will they both do together?", "options": ["Kayaking.", "Scuba diving.", "Paddle surf."], "answer": "Kayaking.", "passage": "You will hear two friends talking about a summer camp."},
        {"prompt": "Which is the newest book in the series?", "options": ["Double A5 on Mystery Mountain.", "Double A5 Strikes Again.", "Double A5 on a Mission."], "answer": "Double A5 Strikes Again.", "passage": "You will hear two friends talking about books."},
        {"prompt": "What have they decided to have?", "options": ["Fish and chips.", "Shepherd’s pie.", "Chicken and chips."], "answer": "Fish and chips.", "passage": "You will hear two people talking about dinner."},
        {"prompt": "What have they decided to do?", "options": ["Go to the cinema.", "Go shopping in town.", "Go on a picnic with friends."], "answer": "Go on a picnic with friends.", "passage": "You will hear two friends talking about the weekend."}
      ],
      "3.9": [
        {"prompt": "What instrument does the cousin’s friend play?", "options": ["The guitar.", "The drums.", "The harmonica."], "answer": "The drums.", "passage": "You will hear two friends talking about a band."},
        {"prompt": "What have they agreed to do?", "options": ["Exchange the skateboard for the skates.", "Exchange an old skateboard for a new one.", "Exchange the bike for the skateboard."], "answer": "Exchange the bike for the skateboard.", "passage": "You will hear two friends talking about exchanging something."},
        {"prompt": "What does one of them say about her holiday in Greece?", "options": ["The hotel pool was not great.", "The beaches were full of people.", "The visits to the monuments were boring."], "answer": "The hotel pool was not great.", "passage": "You will hear two friends talking about a holiday."},
        {"prompt": "Where are they going now?", "options": ["Shopping in town.", "To the cinema.", "To visit a relative and have something to eat."], "answer": "To visit a relative and have something to eat.", "passage": "You will hear some people talking about going out."},
        {"prompt": "Which part of their schoolwork have they both completed?", "options": ["The English project.", "The History project.", "The Maths homework."], "answer": "The English project.", "passage": "You will hear two friends talking about schoolwork."}
      ],
      "3.10": [
        {"prompt": "Where did one of them go on holiday the previous year?", "options": ["To a campsite close to Barcelona.", "To a hotel in Italy.", "To Greece."], "answer": "To a campsite close to Barcelona.", "passage": "You will hear two friends talking about a holiday."},
        {"prompt": "Where are the headphones?", "options": ["Mum has them.", "Dad has them.", "The headphones have been lost."], "answer": "Dad has them.", "passage": "You will hear two people talking about some headphones."},
        {"prompt": "What would the speaker like for his birthday?", "options": ["A new video game.", "A trip into town to watch a film.", "A pair of jeans and a T-shirt."], "answer": "A pair of jeans and a T-shirt.", "passage": "You will hear some people talking about shopping."},
        {"prompt": "What did the speaker decide to have as a snack?", "options": ["A cheese sandwich.", "A doughnut.", "A piece of cake."], "answer": "A doughnut.", "passage": "You will hear some people talking about food."},
        {"prompt": "Why did one of them arrive late?", "options": ["Because she missed the train.", "Because she stopped to buy a piece of cake.", "Because she couldn’t get a lift to the station."], "answer": "Because she missed the train.", "passage": "You will hear two friends talking about meeting up."}
      ],
      "3.11": [
        {"prompt": "How did the athlete feel?", "options": ["Homesick.", "Excited.", "Tired."], "answer": "Homesick.", "passage": "You hear someone speaking to an Olympic athlete."},
        {"prompt": "What is the situation?", "options": ["The computer needs new software.", "The computer is too slow.", "The computer doesn’t respond."], "answer": "The computer doesn’t respond.", "passage": "You hear two people talking about a computer."},
        {"prompt": "What are their feelings about the book?", "options": ["They both liked it.", "One of the speakers preferred another book.", "They both felt the book could have been better."], "answer": "One of the speakers preferred another book.", "passage": "You hear two people talking about a book."},
        {"prompt": "How did the speaker feel about the experience?", "options": ["She needed more space.", "She needed more privacy.", "She enjoyed it."], "answer": "She enjoyed it.", "passage": "You hear someone speaking about living at college."},
        {"prompt": "How does she feel about her ability?", "options": ["She thinks she is very talented.", "She would like to have lessons.", "She learnt a lot from the internet."], "answer": "She thinks she is very talented.", "passage": "You hear someone speaking about singing."}
      ],
      "3.12": [
        {"prompt": "How does the victim feel?", "options": ["Lucky she was saved.", "Guilty for causing the fire.", "Worried about something."], "answer": "Worried about something.", "passage": "You hear a fireman talking to the victim of a fire."},
        {"prompt": "What is the speaker’s problem?", "options": ["His brother is too strict.", "His brother is too nosey.", "His brother is too noisy."], "answer": "His brother is too nosey.", "passage": "You hear someone speak about living at home."},
        {"prompt": "How does the student feel about the course?", "options": ["He likes the course.", "It’s very boring.", "The teacher is very dull."], "answer": "He likes the course.", "passage": "You hear a teacher speaking to a student."},
        {"prompt": "How did the speaker get started?", "options": ["Her mother was a cook.", "A friend helped her get started.", "Her father has his own restaurant."], "answer": "A friend helped her get started.", "passage": "You hear someone speak about cooking."},
        {"prompt": "How does she feel about his help?", "options": ["Grateful.", "Surprised.", "Annoyed."], "answer": "Annoyed.", "passage": "You hear a man trying to help an old lady."}
      ],
      "3.13": [
        {"prompt": "What is the problem with the pet?", "options": ["It can’t sleep well.", "It acts differently.", "It vomits a lot."], "answer": "It acts differently.", "passage": "You hear someone speaking to a vet about her pet."},
        {"prompt": "How do they both feel about tea?", "options": ["They both dislike the other’s tea.", "They agree they don’t like tea.", "They agree one makes better tea than the other."], "answer": "They both dislike the other’s tea.", "passage": "You hear two people talking about tea."},
        {"prompt": "Who does she blame for the bad experience?", "options": ["The chef of the restaurant for being slow.", "Her friend for coming late.", "A member of the restaurant’s staff."], "answer": "A member of the restaurant’s staff.", "passage": "You hear someone talking about eating out."},
        {"prompt": "What is the speaker doing?", "options": ["Giving advice.", "Complaining about other campers.", "Explaining what happened on her camping trip."], "answer": "Giving advice.", "passage": "You hear someone speaking about camping."},
        {"prompt": "How does the speaker feel about the experience?", "options": ["It was enjoyable.", "It was disappointing.", "It was frightening."], "answer": "It was disappointing.", "passage": "You hear some people talking about a film."}
      ],
      "3.14": [
        {"prompt": "What is one speaker explaining?", "options": ["Why something is useful.", "How to find something useful.", "How to make cheese on toast."], "answer": "Why something is useful.", "passage": "You hear some people talking about the internet."},
        {"prompt": "What is the programme about?", "options": ["How to fish.", "How animals work with humans.", "Why dolphins are in danger."], "answer": "How animals work with humans.", "passage": "You hear some people talking about a television programme."},
        {"prompt": "What does the speaker feel?", "options": ["Superior to his parent.", "Admiration for his parent.", "Anger at his parent."], "answer": "Superior to his parent.", "passage": "You hear someone speaking about a parent."},
        {"prompt": "What happened to the speaker?", "options": ["She had to eat food she didn’t like.", "She was tired with the amount of travelling.", "She neglected to do something."], "answer": "She neglected to do something.", "passage": "You hear someone talking about going on a trip."},
        {"prompt": "What happened to one of the speakers?", "options": ["Her phone got left behind.", "Her phone was stolen.", "Her phone got broken."], "answer": "Her phone got left behind.", "passage": "You hear some people talking about food."}
      ],
      "3.15": [
        {"prompt": "Why does he feel lonely?", "options": ["He is bullied at school.", "His family doesn’t have enough free time.", "He wears strange clothes."], "answer": "His family doesn’t have enough free time.", "passage": "You hear someone speaking about being an only child."},
        {"prompt": "What do they agree about?", "options": ["What food to take.", "Which day to go.", "The plan they made."], "answer": "The plan they made.", "passage": "You hear some people talking about a picnic."},
        {"prompt": "What are his reasons for doing the job?", "options": ["To get some money.", "To become famous.", "To get useful experience."], "answer": "To get some money.", "passage": "You hear someone speaking about working as a model."},
        {"prompt": "What was the waiter’s reaction?", "options": ["He was defensive.", "He was sorry.", "He was rude."], "answer": "He was sorry.", "passage": "You hear someone speaking about a problem in a restaurant."},
        {"prompt": "What is the speaker’s reaction?", "options": ["She doesn’t like the pizza.", "She’s not hungry now.", "She didn’t expect the pizza."], "answer": "She didn’t expect the pizza.", "passage": "You hear some people talking about pizza."}
      ],
      "3.16": [
        {"prompt": "What does the man want the girl to do?", "options": ["Go into the school.", "Talk to the teacher.", "Remove some clothing."], "answer": "Remove some clothing.", "passage": "You hear a man talking to his daughter."},
        {"prompt": "What are they talking about?", "options": ["The car documents.", "A newspaper article.", "A police report."], "answer": "The car documents.", "passage": "You hear two people talking about an incident."},
        {"prompt": "What are they doing?", "options": ["Trying to buy a cute duck.", "Feeding some wild birds.", "Watching to see how friendly the ducks are."], "answer": "Feeding some wild birds.", "passage": "You hear two people speaking about some birds."},
        {"prompt": "What is attractive about the house?", "options": ["How big the kitchen is.", "The selling price.", "The view."], "answer": "The view.", "passage": "You hear some people talking about a house."},
        {"prompt": "What is the problem?", "options": ["The man needs the woman to do something.", "The woman is on the phone to her office.", "The woman wants the man to repair the shower."], "answer": "The man needs the woman to do something.", "passage": "You hear some people talking about a parcel."}
      ],
      "3.17": [
        {"prompt": "Where is she?", "options": ["In a playground.", "In the cinema.", "In the car."], "answer": "In a playground.", "passage": "You hear a lady talking to her daughter."},
        {"prompt": "What does the man need?", "options": ["A travel guide.", "Information about tap water.", "Someone who speaks English."], "answer": "Information about tap water.", "passage": "You hear two people talking."},
        {"prompt": "What is the man doing?", "options": ["Apologising.", "Persuading.", "Complaining."], "answer": "Complaining.", "passage": "You hear someone speaking about another person."},
        {"prompt": "Where are they?", "options": ["In a library.", "In a book shop.", "In a bank."], "answer": "In a library.", "passage": "You hear two people talking about books."},
        {"prompt": "What happened recently?", "options": ["The lady didn’t have enough money for her ticket.", "The cost of a trip increased.", "The train to Bedford was cancelled."], "answer": "The cost of a trip increased.", "passage": "You hear two people talking about travelling."}
      ],
      "3.18": [
        {"prompt": "What is Alice’s job?", "options": ["She makes curtains.", "She is a painter.", "She is an actor."], "answer": "She is an actor.", "passage": "You hear two people talking about Alice."},
        {"prompt": "How does the boss feel?", "options": ["Fortunate.", "Angry.", "Sorry."], "answer": "Angry.", "passage": "You hear two people talking about a job."},
        {"prompt": "What does the lady want the boy to do?", "options": ["Call his mummy.", "Watch a film.", "Speak more quietly."], "answer": "Speak more quietly.", "passage": "You hear two people talking in a museum."},
        {"prompt": "What’s the problem?", "options": ["The man is still waiting for the shoes.", "The shoes cost too much.", "The shoes arrived damaged."], "answer": "The man is still waiting for the shoes.", "passage": "You hear two people talking about some shoes."},
        {"prompt": "How does the speaker feel?", "options": ["He feels Jack’s opinion was correct.", "He doesn’t agree with Jack.", "He wants to speak to Jack."], "answer": "He doesn’t agree with Jack.", "passage": "You hear two people talking about a concert."}
      ],
      "3.19": [
        {"prompt": "What does the man want to know?", "options": ["Whether something is available.", "If Samsung makes a 27-inch TV.", "The price of a TV."], "answer": "Whether something is available.", "passage": "You hear someone speaking on the telephone."},
        {"prompt": "Why did the speaker’s friend walk home alone?", "options": ["The speaker had a problem in school.", "The speaker was doing sport.", "The speaker missed school due to illness."], "answer": "The speaker missed school due to illness.", "passage": "You hear someone speaking about walking home after school with a friend."},
        {"prompt": "What happened to Joe?", "options": ["He was tripped by someone.", "Joe lost his balance.", "Someone chased him around the playground."], "answer": "Joe lost his balance.", "passage": "You hear someone speaking about an incident."},
        {"prompt": "How does he feel?", "options": ["Apologetic.", "Disappointed.", "Surprised."], "answer": "Surprised.", "passage": "You hear a man speaking about his daughter."},
        {"prompt": "How did the speaker spend the evening?", "options": ["Relaxing at home.", "Spending time with a horse.", "Reading about a special programme."], "answer": "Relaxing at home.", "passage": "You hear someone speaking about spending some free time."}
      ],
      "3.20": [
        {"prompt": "What does the speaker say about the move?", "options": ["The van belonged to his friend.", "He took too much furniture.", "He thinks he should have done things differently."], "answer": "He thinks he should have done things differently.", "passage": "You hear someone speaking about moving flats."},
        {"prompt": "What is the speaker saying?", "options": ["He won’t arrive on time.", "He’s asking about the weather.", "He plans to go to Boston."], "answer": "He won’t arrive on time.", "passage": "You hear someone on the phone."},
        {"prompt": "What is the problem?", "options": ["The ticket for the movie costs too much.", "The time the film is shown is a problem.", "There aren’t any seats left."], "answer": "The time the film is shown is a problem.", "passage": "You hear someone speaking about a film."},
        {"prompt": "What point is the speaker making?", "options": ["Kids enjoy creating loud sounds.", "Kids should have music classes.", "Kids are very good at making music."], "answer": "Kids enjoy creating loud sounds.", "passage": "You hear someone speaking about young musicians."},
        {"prompt": "What problem is the speaker describing?", "options": ["There were no TVs left.", "The TV advertised was not available.", "The amount needed to buy the item had changed."], "answer": "The amount needed to buy the item had changed.", "passage": "You hear someone speaking about a TV."}
      ],
      "4.1": [
        {"prompt": "Samantha", "options": ["Model planes", "Chess", "Painting", "Collecting stamps", "Dancing", "Model trains", "Collecting coins", "Writing poetry"], "answer": "Chess", "passage": "What hobby does each person have?"},
        {"prompt": "Nick", "options": ["Model planes", "Chess", "Painting", "Collecting stamps", "Dancing", "Model trains", "Collecting coins", "Writing poetry"], "answer": "Collecting stamps"},
        {"prompt": "Allison", "options": ["Model planes", "Chess", "Painting", "Collecting stamps", "Dancing", "Model trains", "Collecting coins", "Writing poetry"], "answer": "Collecting coins"},
        {"prompt": "Ian", "options": ["Model planes", "Chess", "Painting", "Collecting stamps", "Dancing", "Model trains", "Collecting coins", "Writing poetry"], "answer": "Model trains"},
        {"prompt": "Kevin", "options": ["Model planes", "Chess", "Painting", "Collecting stamps", "Dancing", "Model trains", "Collecting coins", "Writing poetry"], "answer": "Model planes"}
      ],
      "4.2": [
        {"prompt": "Angel", "options": ["Harry Potter", "War and Peace", "James Bond", "Car mechanics", "Biographies", "Cooking with Delia", "Famous planes", "Superman"], "answer": "Biographies", "passage": "What book does each person like?"},
        {"prompt": "Henry", "options": ["Harry Potter", "War and Peace", "James Bond", "Car mechanics", "Biographies", "Cooking with Delia", "Famous planes", "Superman"], "answer": "Car mechanics"},
        {"prompt": "Hannah", "options": ["Harry Potter", "War and Peace", "James Bond", "Car mechanics", "Biographies", "Cooking with Delia", "Famous planes", "Superman"], "answer": "Cooking with Delia"},
        {"prompt": "Seb", "options": ["Harry Potter", "War and Peace", "James Bond", "Car mechanics", "Biographies", "Cooking with Delia", "Famous planes", "Superman"], "answer": "Famous planes"},
        {"prompt": "Nora", "options": ["Harry Potter", "War and Peace", "James Bond", "Car mechanics", "Biographies", "Cooking with Delia", "Famous planes", "Superman"], "answer": "War and Peace"}
      ],
      "4.3": [
        {"prompt": "Gracie", "options": ["Nature", "A laugh a minute", "The big quiz", "Fashion night", "The big interview", "The cookery show", "Spy school", "Top of the pops"], "answer": "The big quiz", "passage": "What TV programme did each person like?"},
        {"prompt": "Toni", "options": ["Nature", "A laugh a minute", "The big quiz", "Fashion night", "The big interview", "The cookery show", "Spy school", "Top of the pops"], "answer": "Nature"},
        {"prompt": "Natalie", "options": ["Nature", "A laugh a minute", "The big quiz", "Fashion night", "The big interview", "The cookery show", "Spy school", "Top of the pops"], "answer": "A laugh a minute"},
        {"prompt": "Joseph", "options": ["Nature", "A laugh a minute", "The big quiz", "Fashion night", "The big interview", "The cookery show", "Spy school", "Top of the pops"], "answer": "The cookery show"},
        {"prompt": "Audrey", "options": ["Nature", "A laugh a minute", "The big quiz", "Fashion night", "The big interview", "The cookery show", "Spy school", "Top of the pops"], "answer": "Fashion night"}
      ],
      "4.4": [
        {"prompt": "Donna", "options": ["Camels", "Tigers", "Zebras", "Rhinos", "Crocodiles", "Lions", "Elephants", "Hippos"], "answer": "Tigers", "passage": "What animal did each person study?"},
        {"prompt": "Chris", "options": ["Camels", "Tigers", "Zebras", "Rhinos", "Crocodiles", "Lions", "Elephants", "Hippos"], "answer": "Crocodiles"},
        {"prompt": "Chloe", "options": ["Camels", "Tigers", "Zebras", "Rhinos", "Crocodiles", "Lions", "Elephants", "Hippos"], "answer": "Zebras"},
        {"prompt": "Adam", "options": ["Camels", "Tigers", "Zebras", "Rhinos", "Crocodiles", "Lions", "Elephants", "Hippos"], "answer": "Lions"},
        {"prompt": "Oliver", "options": ["Camels", "Tigers", "Zebras", "Rhinos", "Crocodiles", "Lions", "Elephants", "Hippos"], "answer": "Camels"}
      ],
      "4.5": [
        {"prompt": "Vicky", "options": ["Kitten", "Turtle", "Pony", "Parrot", "Python", "Hamster", "Puppy", "Goldfish"], "answer": "Python", "passage": "What pet did each person have?"},
        {"prompt": "Dan", "options": ["Kitten", "Turtle", "Pony", "Parrot", "Python", "Hamster", "Puppy", "Goldfish"], "answer": "Pony"},
        {"prompt": "Camilla", "options": ["Kitten", "Turtle", "Pony", "Parrot", "Python", "Hamster", "Puppy", "Goldfish"], "answer": "Kitten"},
        {"prompt": "Matt", "options": ["Kitten", "Turtle", "Pony", "Parrot", "Python", "Hamster", "Puppy", "Goldfish"], "answer": "Hamster"},
        {"prompt": "Ella", "options": ["Kitten", "Turtle", "Pony", "Parrot", "Python", "Hamster", "Puppy", "Goldfish"], "answer": "Turtle"}
      ],
      "4.6": [
        {"prompt": "Mia", "options": ["Chemistry", "Biology", "Maths", "Social Studies", "Geography", "Physics", "History", "Art"], "answer": "Maths", "passage": "What subject does each person like?"},
        {"prompt": "Alec", "options": ["Chemistry", "Biology", "Maths", "Social Studies", "Geography", "Physics", "History", "Art"], "answer": "Geography"},
        {"prompt": "Emily", "options": ["Chemistry", "Biology", "Maths", "Social Studies", "Geography", "Physics", "History", "Art"], "answer": "History"},
        {"prompt": "Ben", "options": ["Chemistry", "Biology", "Maths", "Social Studies", "Geography", "Physics", "History", "Art"], "answer": "Chemistry"},
        {"prompt": "Lisa", "options": ["Chemistry", "Biology", "Maths", "Social Studies", "Geography", "Physics", "History", "Art"], "answer": "Biology"}
      ],
      "4.7": [
        {"prompt": "Emma", "options": ["Tracksuit", "Trousers", "Hat and scarf", "Jumper", "Jacket", "Shirts", "Shoes", "Skirt"], "answer": "Trousers", "passage": "What clothes did each person buy?"},
        {"prompt": "Joe", "options": ["Tracksuit", "Trousers", "Hat and scarf", "Jumper", "Jacket", "Shirts", "Shoes", "Skirt"], "answer": "Jacket"},
        {"prompt": "Olivia", "options": ["Tracksuit", "Trousers", "Hat and scarf", "Jumper", "Jacket", "Shirts", "Shoes", "Skirt"], "answer": "Skirt"},
        {"prompt": "Rob", "options": ["Tracksuit", "Trousers", "Hat and scarf", "Jumper", "Jacket", "Shirts", "Shoes", "Skirt"], "answer": "Tracksuit"},
        {"prompt": "Eva", "options": ["Tracksuit", "Trousers", "Hat and scarf", "Jumper", "Jacket", "Shirts", "Shoes", "Skirt"], "answer": "Shoes"}
      ],
      "4.8": [
        {"prompt": "Fred", "options": ["War films", "Spy films", "Westerns", "Documentaries", "Romantic comedies", "Historical dramas", "Science fiction", "Horror films"], "answer": "Spy films", "passage": "What kind of film did each person like?"},
        {"prompt": "May", "options": ["War films", "Spy films", "Westerns", "Documentaries", "Romantic comedies", "Historical dramas", "Science fiction", "Horror films"], "answer": "Romantic comedies"},
        {"prompt": "Sophie", "options": ["War films", "Spy films", "Westerns", "Documentaries", "Romantic comedies", "Historical dramas", "Science fiction", "Horror films"], "answer": "Historical dramas"},
        {"prompt": "Bill", "options": ["War films", "Spy films", "Westerns", "Documentaries", "Romantic comedies", "Historical dramas", "Science fiction", "Horror films"], "answer": "War films"},
        {"prompt": "Kate", "options": ["War films", "Spy films", "Westerns", "Documentaries", "Romantic comedies", "Historical dramas", "Science fiction", "Horror films"], "answer": "Westerns"}
      ],
      "4.9": [
        {"prompt": "Megan", "options": ["Walking dogs", "Waitress", "Babysitting", "Window cleaner", "Gardener", "Car wash", "Dish washer", "Guide"], "answer": "Gardener", "passage": "What job did each person do?"},
        {"prompt": "Roger", "options": ["Walking dogs", "Waitress", "Babysitting", "Window cleaner", "Gardener", "Car wash", "Dish washer", "Guide"], "answer": "Window cleaner"},
        {"prompt": "Jane", "options": ["Walking dogs", "Waitress", "Babysitting", "Window cleaner", "Gardener", "Car wash", "Dish washer", "Guide"], "answer": "Waitress"},
        {"prompt": "Sally", "options": ["Walking dogs", "Waitress", "Babysitting", "Window cleaner", "Gardener", "Car wash", "Dish washer", "Guide"], "answer": "Guide"},
        {"prompt": "Jack", "options": ["Walking dogs", "Waitress", "Babysitting", "Window cleaner", "Gardener", "Car wash", "Dish washer", "Guide"], "answer": "Walking dogs"}
      ],
      "4.10": [
        {"prompt": "Liz", "options": ["Balloon animals", "Karaoke", "Tarot cards", "Chatting", "Dancing", "Eating", "Charades", "Playing games"], "answer": "Karaoke", "passage": "What was each person doing?"},
        {"prompt": "Ralph", "options": ["Balloon animals", "Karaoke", "Tarot cards", "Chatting", "Dancing", "Eating", "Charades", "Playing games"], "answer": "Dancing"},
        {"prompt": "Annie", "options": ["Balloon animals", "Karaoke", "Tarot cards", "Chatting", "Dancing", "Eating", "Charades", "Playing games"], "answer": "Playing games"},
        {"prompt": "Maria", "options": ["Balloon animals", "Karaoke", "Tarot cards", "Chatting", "Dancing", "Eating", "Charades", "Playing games"], "answer": "Eating"},
        {"prompt": "Jim", "options": ["Balloon animals", "Karaoke", "Tarot cards", "Chatting", "Dancing", "Eating", "Charades", "Playing games"], "answer": "Balloon animals"}
      ],
      "4.11": [
        {"prompt": "Mark", "options": ["Jewellery", "Shoes", "Jacket", "Scarves", "Ties", "Jeans", "Blouses", "Trainers"], "answer": "Jacket", "passage": "What did each person buy?"},
        {"prompt": "Megan", "options": ["Jewellery", "Shoes", "Jacket", "Scarves", "Ties", "Jeans", "Blouses", "Trainers"], "answer": "Blouses"},
        {"prompt": "Sue", "options": ["Jewellery", "Shoes", "Jacket", "Scarves", "Ties", "Jeans", "Blouses", "Trainers"], "answer": "Scarves"},
        {"prompt": "Rob", "options": ["Jewellery", "Shoes", "Jacket", "Scarves", "Ties", "Jeans", "Blouses", "Trainers"], "answer": "Jeans"},
        {"prompt": "Andy", "options": ["Jewellery", "Shoes", "Jacket", "Scarves", "Ties", "Jeans", "Blouses", "Trainers"], "answer": "Trainers"}
      ],
      "4.12": [
        {"prompt": "Jim", "options": ["Boats", "Sheriff", "Archery", "Pony ride", "Dragon", "Shotgun", "Acrobats", "Rodeo"], "answer": "Rodeo", "passage": "Which activity did each person do?"},
        {"prompt": "Sam", "options": ["Boats", "Sheriff", "Archery", "Pony ride", "Dragon", "Shotgun", "Acrobats", "Rodeo"], "answer": "Dragon"},
        {"prompt": "Molly", "options": ["Boats", "Sheriff", "Archery", "Pony ride", "Dragon", "Shotgun", "Acrobats", "Rodeo"], "answer": "Pony ride"},
        {"prompt": "Rachel", "options": ["Boats", "Sheriff", "Archery", "Pony ride", "Dragon", "Shotgun", "Acrobats", "Rodeo"], "answer": "Shotgun"},
        {"prompt": "Dad", "options": ["Boats", "Sheriff", "Archery", "Pony ride", "Dragon", "Shotgun", "Acrobats", "Rodeo"], "answer": "Sheriff"}
      ],
      "4.13": [
        {"prompt": "Sally", "options": ["Socks", "Cigars", "Video", "Shorts", "Bow ties", "Hat", "Car", "Flippers"], "answer": "Flippers", "passage": "Which present did each person give?"},
        {"prompt": "Molly", "options": ["Socks", "Cigars", "Video", "Shorts", "Bow ties", "Hat", "Car", "Flippers"], "answer": "Bow ties"},
        {"prompt": "Jack and Hilda", "options": ["Socks", "Cigars", "Video", "Shorts", "Bow ties", "Hat", "Car", "Flippers"], "answer": "Socks"},
        {"prompt": "Maria", "options": ["Socks", "Cigars", "Video", "Shorts", "Bow ties", "Hat", "Car", "Flippers"], "answer": "Cigars"},
        {"prompt": "Son", "options": ["Socks", "Cigars", "Video", "Shorts", "Bow ties", "Hat", "Car", "Flippers"], "answer": "Video"}
      ],
      "4.14": [
        {"prompt": "Chris", "options": ["Egypt", "Mexico", "Australia", "Milan", "France", "Canada", "Scotland", "Argentina"], "answer": "Australia", "passage": "Where does each person live?"},
        {"prompt": "Charlie", "options": ["Egypt", "Mexico", "Australia", "Milan", "France", "Canada", "Scotland", "Argentina"], "answer": "Canada"},
        {"prompt": "Emma", "options": ["Egypt", "Mexico", "Australia", "Milan", "France", "Canada", "Scotland", "Argentina"], "answer": "Milan"},
        {"prompt": "Ray", "options": ["Egypt", "Mexico", "Australia", "Milan", "France", "Canada", "Scotland", "Argentina"], "answer": "Scotland"},
        {"prompt": "Rex", "options": ["Egypt", "Mexico", "Australia", "Milan", "France", "Canada", "Scotland", "Argentina"], "answer": "Egypt"}
      ],
      "4.15": [
        {"prompt": "Sam", "options": ["Liverpool", "Birmingham", "Aberdeen", "Cardiff", "London", "Glasgow", "Manchester", "Newcastle"], "answer": "Cardiff", "passage": "Where is each person going to work?"},
        {"prompt": "Monica", "options": ["Liverpool", "Birmingham", "Aberdeen", "Cardiff", "London", "Glasgow", "Manchester", "Newcastle"], "answer": "London"},
        {"prompt": "Amy", "options": ["Liverpool", "Birmingham", "Aberdeen", "Cardiff", "London", "Glasgow", "Manchester", "Newcastle"], "answer": "Birmingham"},
        {"prompt": "Dick", "options": ["Liverpool", "Birmingham", "Aberdeen", "Cardiff", "London", "Glasgow", "Manchester", "Newcastle"], "answer": "Aberdeen"},
        {"prompt": "Harry", "options": ["Liverpool", "Birmingham", "Aberdeen", "Cardiff", "London", "Glasgow", "Manchester", "Newcastle"], "answer": "Liverpool"}
      ],
      "4.16": [
        {"prompt": "6A", "options": ["Table tennis", "Baseball", "Volleyball", "Hockey", "Archery", "Tennis", "Badminton", "Swimming"], "answer": "Volleyball", "passage": "Which sporting activity is each class going to do this year?"},
        {"prompt": "6B", "options": ["Table tennis", "Baseball", "Volleyball", "Hockey", "Archery", "Tennis", "Badminton", "Swimming"], "answer": "Badminton"},
        {"prompt": "6C", "options": ["Table tennis", "Baseball", "Volleyball", "Hockey", "Archery", "Tennis", "Badminton", "Swimming"], "answer": "Baseball"},
        {"prompt": "6D", "options": ["Table tennis", "Baseball", "Volleyball", "Hockey", "Archery", "Tennis", "Badminton", "Swimming"], "answer": "Hockey"},
        {"prompt": "6E", "options": ["Table tennis", "Baseball", "Volleyball", "Hockey", "Archery", "Tennis", "Badminton", "Swimming"], "answer": "Table tennis"}
      ],
      "4.17": [
        {"prompt": "Mum", "options": ["Underwater diving", "Salsa", "Sailing", "Kite surfing", "Snorkelling", "Tennis", "Yoga", "Water skiing"], "answer": "Kite surfing", "passage": "Which activity did each person do on holiday?"},
        {"prompt": "Joe", "options": ["Underwater diving", "Salsa", "Sailing", "Kite surfing", "Snorkelling", "Tennis", "Yoga", "Water skiing"], "answer": "Underwater diving"},
        {"prompt": "Dad", "options": ["Underwater diving", "Salsa", "Sailing", "Kite surfing", "Snorkelling", "Tennis", "Yoga", "Water skiing"], "answer": "Snorkelling"},
        {"prompt": "Marta", "options": ["Underwater diving", "Salsa", "Sailing", "Kite surfing", "Snorkelling", "Tennis", "Yoga", "Water skiing"], "answer": "Salsa"},
        {"prompt": "Fred", "options": ["Underwater diving", "Salsa", "Sailing", "Kite surfing", "Snorkelling", "Tennis", "Yoga", "Water skiing"], "answer": "Sailing"}
      ],
      "4.18": [
        {"prompt": "Mum", "options": ["Spanish omelette", "Salmon", "Sardines", "Pizza", "Steak", "Paella", "Lamb", "Lasagne"], "answer": "Sardines", "passage": "What did each person eat?"},
        {"prompt": "Rachel", "options": ["Spanish omelette", "Salmon", "Sardines", "Pizza", "Steak", "Paella", "Lamb", "Lasagne"], "answer": "Paella"},
        {"prompt": "Roberto", "options": ["Spanish omelette", "Salmon", "Sardines", "Pizza", "Steak", "Paella", "Lamb", "Lasagne"], "answer": "Lamb"},
        {"prompt": "Jim", "options": ["Spanish omelette", "Salmon", "Sardines", "Pizza", "Steak", "Paella", "Lamb", "Lasagne"], "answer": "Lasagne"},
        {"prompt": "Dad", "options": ["Spanish omelette", "Salmon", "Sardines", "Pizza", "Steak", "Paella", "Lamb", "Lasagne"], "answer": "Steak"}
      ],
      "4.19": [
        {"prompt": "Sam", "options": ["Ginger", "Shorty", "Curly", "Brown Eyes", "Fat Boy", "Slim", "Blue Eyes", "Rabbit"], "answer": "Curly", "passage": "What was each person’s nickname?"},
        {"prompt": "Jack", "options": ["Ginger", "Shorty", "Curly", "Brown Eyes", "Fat Boy", "Slim", "Blue Eyes", "Rabbit"], "answer": "Shorty"},
        {"prompt": "Raymond", "options": ["Ginger", "Shorty", "Curly", "Brown Eyes", "Fat Boy", "Slim", "Blue Eyes", "Rabbit"], "answer": "Slim"},
        {"prompt": "Jill", "options": ["Ginger", "Shorty", "Curly", "Brown Eyes", "Fat Boy", "Slim", "Blue Eyes", "Rabbit"], "answer": "Blue Eyes"},
        {"prompt": "Nicky", "options": ["Ginger", "Shorty", "Curly", "Brown Eyes", "Fat Boy", "Slim", "Blue Eyes", "Rabbit"], "answer": "Ginger"}
      ],
      "4.20": [
        {"prompt": "Micky", "options": ["Lying in a hammock", "Taking photos", "Shopping", "Gardening", "Getting her hair done", "Sitting in the shade", "Playing with rabbits", "Painting"], "answer": "Playing with rabbits", "passage": "What did each person do on holiday?"},
        {"prompt": "Sally", "options": ["Lying in a hammock", "Taking photos", "Shopping", "Gardening", "Getting her hair done", "Sitting in the shade", "Playing with rabbits", "Painting"], "answer": "Getting her hair done"},
        {"prompt": "Mum", "options": ["Lying in a hammock", "Taking photos", "Shopping", "Gardening", "Getting her hair done", "Sitting in the shade", "Playing with rabbits", "Painting"], "answer": "Lying in a hammock"},
        {"prompt": "Dad", "options": ["Lying in a hammock", "Taking photos", "Shopping", "Gardening", "Getting her hair done", "Sitting in the shade", "Playing with rabbits", "Painting"], "answer": "Sitting in the shade"},
        {"prompt": "Lisa", "options": ["Lying in a hammock", "Taking photos", "Shopping", "Gardening", "Getting her hair done", "Sitting in the shade", "Playing with rabbits", "Painting"], "answer": "Painting"}
      ]
    },
    2: {
      "0.1": [
        {"kind": "speaking", "label": "Friends", "prompt": "Phase 1: give short answers", "passage": "Good morning/afternoon/evening. My name is … and this is my colleague … Can I have your mark sheets, please?", "questions": ["(To Candidate A) What’s your name?", "(To Candidate B) And what’s your name?", "(To Candidate A) How old are you?", "(To Candidate B) And you?", "(To Candidate A & B) Do you work or are you a student? (Do you work? Do you study?)", "Where do you live? (Do you live in … (name of town)?)"]},
        {"kind": "speaking", "label": "Friends", "prompt": "Phase 2: give longer answers (2–3 sentences)", "passage": "Now, let’s talk about friends.", "questions": ["How often do you see your friends? (Do you see your friends every day?)", "What do you like doing with your friends? (Do you like going to the cinema?)", "Now please tell me something about one of your friends. (Why do you like your friend? Where did you meet your friend?)"], "examples": [["How often do you see your friends? (Do you see your friends every day?)", ["I see my friends every day at school. We talk and play together after classes."]], ["What do you like doing with your friends? (Do you like going to the cinema?)", ["I like playing football with my friends. We also go to the cinema sometimes. It is fun."]], ["Now please tell me something about one of your friends. (Why do you like your friend? Where did you meet your friend?)", ["My friend is Anna. She is nice and funny. I met her at school and we like the same music."]]]}
      ],
      "0.2": [
        {"kind": "speaking", "label": "Family", "prompt": "Phase 1: give short answers", "passage": "Good morning/afternoon/evening. My name is … and this is my colleague … Can I have your mark sheets, please?", "questions": ["(To Candidate A) What’s your name?", "(To Candidate B) And what’s your name?", "(To Candidate A) How old are you?", "(To Candidate B) And you?", "(To Candidate A & B) Do you work or are you a student? (Do you work? Do you study?)", "Where do you live? (Do you live in … (name of town)?)"]},
        {"kind": "speaking", "label": "Family", "prompt": "Phase 2: give longer answers (2–3 sentences)", "passage": "Now, let’s talk about family.", "questions": ["How many people are in your family? (Do you have brothers or sisters?)", "What do you like doing with your family? (Do you like cooking with your family?)", "Now please tell me something about your family. (Who is in your family? What do you do together?)"], "examples": [["How many people are in your family? (Do you have brothers or sisters?)", ["There are four people in my family. I have one brother and my parents. We live together in a house."]], ["What do you like doing with your family? (Do you like cooking with your family?)", ["I like watching films with my family. Sometimes we cook together. It is nice to spend time with them."]], ["Now please tell me something about your family. (Who is in your family? What do you do together?)", ["My family is small. My mum is kind and she cooks good food. We go to the park at weekends."]]]}
      ],
      "0.3": [
        {"kind": "speaking", "label": "School", "prompt": "Phase 1: give short answers", "passage": "Good morning/afternoon/evening. My name is … and this is my colleague … Can I have your mark sheets, please?", "questions": ["(To Candidate A) What’s your name?", "(To Candidate B) And what’s your name?", "(To Candidate A) How old are you?", "(To Candidate B) And you?", "(To Candidate A & B) Do you work or are you a student? (Do you work? Do you study?)", "Where do you live? (Do you live in … (name of town)?)"]},
        {"kind": "speaking", "label": "School", "prompt": "Phase 2: give longer answers (2–3 sentences)", "passage": "Now, let’s talk about school.", "questions": ["How often do you go to school? (Do you go every day?)", "What is your favourite subject? (Do you like English?)", "Now please tell me something about your school. (Where is it? What do you like about it?)"], "examples": [["How often do you go to school? (Do you go every day?)", ["I go to school every day from Monday to Friday. I start at eight o’clock. I go by bus."]], ["What is your favourite subject? (Do you like English?)", ["My favourite subject is English. I like it because the teacher is nice. We play games in class."]], ["Now please tell me something about your school. (Where is it? What do you like about it?)", ["My school is big and it is near my home. I have many friends there. I like my school because the lessons are interesting."]]]}
      ],
      "0.4": [
        {"kind": "speaking", "label": "Animals", "prompt": "Phase 1: give short answers", "passage": "Good morning/afternoon/evening. My name is … and this is my colleague … Can I have your mark sheets, please?", "questions": ["(To Candidate A) What’s your name?", "(To Candidate B) And what’s your name?", "(To Candidate A) How old are you?", "(To Candidate B) And you?", "(To Candidate A & B) Do you work or are you a student? (Do you work? Do you study?)", "Where do you live? (Do you live in … (name of town)?)"]},
        {"kind": "speaking", "label": "Animals", "prompt": "Phase 2: give longer answers (2–3 sentences)", "passage": "Now, let’s talk about animals.", "questions": ["What animals have you seen? (Have you seen elephants?)", "How do animals help people? (Do dogs help?)", "Now please tell me something about your pet or an animal you like. (What is its name? What does it eat? How do you care for it?)"], "examples": [["What animals have you seen? (Have you seen elephants?)", ["I have seen dogs and cats. Yes, I have seen elephants at the zoo. They are very big."]], ["How do animals help people? (Do dogs help?)", ["Dogs help people. They can find things and protect homes. Some dogs help blind people."]], ["Now please tell me something about your pet or an animal you like. (What is its name? What does it eat? How do you care for it?)", ["I have a cat. Her name is Luna. She eats fish and I play with her every day."]]]}
      ],
      "0.5": [
        {"kind": "speaking", "label": "Hobbies", "prompt": "Phase 1: give short answers", "passage": "Good morning/afternoon/evening. My name is … and this is my colleague … Can I have your mark sheets, please?", "questions": ["(To Candidate A) What’s your name?", "(To Candidate B) And what’s your name?", "(To Candidate A) How old are you?", "(To Candidate B) And you?", "(To Candidate A & B) Do you work or are you a student? (Do you work? Do you study?)", "Where do you live? (Do you live in … (name of town)?)"]},
        {"kind": "speaking", "label": "Hobbies", "prompt": "Phase 2: give longer answers (2–3 sentences)", "passage": "Now, let’s talk about hobbies.", "questions": ["What hobbies do you have? (Do you like drawing?)", "When do you do your hobbies? (Do you do them after school?)", "Now please tell me something about one of your hobbies. (Why do you like it? How did you start? What do you need for it?)"], "examples": [["What hobbies do you have? (Do you like drawing?)", ["I like drawing and playing football. Yes, I like drawing pictures of animals. It is relaxing."]], ["When do you do your hobbies? (Do you do them after school?)", ["I do my hobbies after school and at weekends. Yes, I draw after school. I play football on Saturday."]], ["Now please tell me something about one of your hobbies. (Why do you like it? How did you start? What do you need for it?)", ["I like drawing because it is fun. I started when I was young. I need paper and pencils."]]]}
      ],
      "0.6": [
        {"kind": "speaking", "label": "Food", "prompt": "Phase 1: give short answers", "passage": "Good morning/afternoon/evening. My name is … and this is my colleague … Can I have your mark sheets, please?", "questions": ["(To Candidate A) What’s your name?", "(To Candidate B) And what’s your name?", "(To Candidate A) How old are you?", "(To Candidate B) And you?", "(To Candidate A & B) Do you work or are you a student? (Do you work? Do you study?)", "Where do you live? (Do you live in … (name of town)?)"]},
        {"kind": "speaking", "label": "Food", "prompt": "Phase 2: give longer answers (2–3 sentences)", "passage": "Now, let’s talk about food.", "questions": ["What is your favourite food? (Do you like pasta?)", "How often do you cook? (Do you cook every day?)", "Now please tell me something about a food you don’t like. (Why don’t you like it? Have you tried it? What does it taste like?)"], "examples": [["What is your favourite food? (Do you like pasta?)", ["My favourite food is pizza. Yes, I like pasta too. I eat pizza every Friday."]], ["How often do you cook? (Do you cook every day?)", ["I cook sometimes with my mum. No, I don’t cook every day. I help at weekends."]], ["Now please tell me something about a food you don’t like. (Why don’t you like it? Have you tried it? What does it taste like?)", ["I don’t like fish. I tried it once and it tasted bad. I prefer chicken."]]]}
      ],
      "0.7": [
        {"kind": "speaking", "label": "Travel", "prompt": "Phase 1: give short answers", "passage": "Good morning/afternoon/evening. My name is … and this is my colleague … Can I have your mark sheets, please?", "questions": ["(To Candidate A) What’s your name?", "(To Candidate B) And what’s your name?", "(To Candidate A) How old are you?", "(To Candidate B) And you?", "(To Candidate A & B) Do you work or are you a student? (Do you work? Do you study?)", "Where do you live? (Do you live in … (name of town)?)"]},
        {"kind": "speaking", "label": "Travel", "prompt": "Phase 2: give longer answers (2–3 sentences)", "passage": "Now, let’s talk about travel.", "questions": ["How do you like to travel? (Do you like flying?)", "Where would you like to go? (Would you like to go to the sea?)", "Now please tell me something about a trip you remember. (Where was it? What happened? Was it fun?)"], "examples": [["How do you like to travel? (Do you like flying?)", ["I like travelling by train. Yes, I like flying too. Trains are more comfortable."]], ["Where would you like to go? (Would you like to go to the sea?)", ["I would like to go to the mountains. Yes, I would like to go to the sea too. I like swimming."]], ["Now please tell me something about a trip you remember. (Where was it? What happened? Was it fun?)", ["I went to the beach last summer. We swam and played games. Yes, it was fun."]]]}
      ],
      "0.8": [
        {"kind": "speaking", "label": "Sports", "prompt": "Phase 1: give short answers", "passage": "Good morning/afternoon/evening. My name is … and this is my colleague … Can I have your mark sheets, please?", "questions": ["(To Candidate A) What’s your name?", "(To Candidate B) And what’s your name?", "(To Candidate A) How old are you?", "(To Candidate B) And you?", "(To Candidate A & B) Do you work or are you a student? (Do you work? Do you study?)", "Where do you live? (Do you live in … (name of town)?)"]},
        {"kind": "speaking", "label": "Sports", "prompt": "Phase 2: give longer answers (2–3 sentences)", "passage": "Now, let’s talk about sports.", "questions": ["What sports do you watch? (Do you watch tennis?)", "How often do you play sports? (Do you play every week?)", "Now please tell me something about a sport you like. (How do you play it? Why is it good? When did you last play?)"], "examples": [["What sports do you watch? (Do you watch tennis?)", ["I watch football on TV. Yes, I watch tennis sometimes. I like exciting matches."]], ["How often do you play sports? (Do you play every week?)", ["I play football twice a week. Yes, I play every week. I play with my friends."]], ["Now please tell me something about a sport you like. (How do you play it? Why is it good? When did you last play?)", ["I like football. We run and kick the ball. It is good for health. I played last Saturday."]]]}
      ],
      "0.9": [
        {"kind": "speaking", "label": "Music", "prompt": "Phase 1: give short answers", "passage": "Good morning/afternoon/evening. My name is … and this is my colleague … Can I have your mark sheets, please?", "questions": ["(To Candidate A) What’s your name?", "(To Candidate B) And what’s your name?", "(To Candidate A) How old are you?", "(To Candidate B) And you?", "(To Candidate A & B) Do you work or are you a student? (Do you work? Do you study?)", "Where do you live? (Do you live in … (name of town)?)"]},
        {"kind": "speaking", "label": "Music", "prompt": "Phase 2: give longer answers (2–3 sentences)", "passage": "Now, let’s talk about music.", "questions": ["What music do you listen to? (Do you listen to rock?)", "How do you listen to music? (Do you use headphones?)", "Now please tell me something about your favourite music group. (Who are they? What songs do they have? Have you seen them live?)"], "examples": [["What music do you listen to? (Do you listen to rock?)", ["I listen to pop music. Yes, I listen to rock sometimes. I like happy songs."]], ["How do you listen to music? (Do you use headphones?)", ["I listen on my phone. Yes, I use headphones. I listen when I walk to school."]], ["Now please tell me something about your favourite music group. (Who are they? What songs do they have? Have you seen them live?)", ["My favourite group is Coldplay. They have many good songs. No, I have not seen them live."]]]}
      ],
      "0.10": [
        {"kind": "speaking", "label": "Shopping", "prompt": "Phase 1: give short answers", "passage": "Good morning/afternoon/evening. My name is … and this is my colleague … Can I have your mark sheets, please?", "questions": ["(To Candidate A) What’s your name?", "(To Candidate B) And what’s your name?", "(To Candidate A) How old are you?", "(To Candidate B) And you?", "(To Candidate A & B) Do you work or are you a student? (Do you work? Do you study?)", "Where do you live? (Do you live in … (name of town)?)"]},
        {"kind": "speaking", "label": "Shopping", "prompt": "Phase 2: give longer answers (2–3 sentences)", "passage": "Now, let’s talk about shopping.", "questions": ["What do you buy when shopping? (Do you buy food?)", "How do you pay when shopping? (Do you pay with cash?)", "Now please tell me something about shopping online. (What do you buy? Is it easy? What did you buy last?)"], "examples": [["What do you buy when shopping? (Do you buy food?)", ["I buy clothes and food. Yes, I buy food every week. I like shopping for new things."]], ["How do you pay when shopping? (Do you pay with cash?)", ["I pay with a card. Sometimes I pay with cash. Cards are easier."]], ["Now please tell me something about shopping online. (What do you buy? Is it easy? What did you buy last?)", ["I buy books online. Yes, it is easy. I bought a T-shirt last month."]]]}
      ],
      "0.11": [
        {"kind": "speaking", "label": "Books", "prompt": "Phase 1: give short answers", "passage": "Good morning/afternoon/evening. My name is … and this is my colleague … Can I have your mark sheets, please?", "questions": ["(To Candidate A) What’s your name?", "(To Candidate B) And what’s your name?", "(To Candidate A) How old are you?", "(To Candidate B) And you?", "(To Candidate A & B) Do you work or are you a student? (Do you work? Do you study?)", "Where do you live? (Do you live in … (name of town)?)"]},
        {"kind": "speaking", "label": "Books", "prompt": "Phase 2: give longer answers (2–3 sentences)", "passage": "Now, let’s talk about books.", "questions": ["What kind of books do you read? (Do you read story books?)", "How often do you read? (Do you read every day?)", "Now please tell me something about a book you like. (What is it about? Why do you like it? Have you read it again?)"], "examples": [["What kind of books do you read? (Do you read story books?)", ["I read adventure books. Yes, I read story books. They are exciting."]], ["How often do you read? (Do you read every day?)", ["I read every evening. Yes, I read every day. I read before I sleep."]], ["Now please tell me something about a book you like. (What is it about? Why do you like it? Have you read it again?)", ["I like Harry Potter. It is about a boy wizard. I like it because it is magical. Yes, I have read it again."]]]}
      ],
      "0.12": [
        {"kind": "speaking", "label": "Weather", "prompt": "Phase 1: give short answers", "passage": "Good morning/afternoon/evening. My name is … and this is my colleague … Can I have your mark sheets, please?", "questions": ["(To Candidate A) What’s your name?", "(To Candidate B) And what’s your name?", "(To Candidate A) How old are you?", "(To Candidate B) And you?", "(To Candidate A & B) Do you work or are you a student? (Do you work? Do you study?)", "Where do you live? (Do you live in … (name of town)?)"]},
        {"kind": "speaking", "label": "Weather", "prompt": "Phase 2: give longer answers (2–3 sentences)", "passage": "Now, let’s talk about weather.", "questions": ["What is the weather like today? (Is it sunny today?)", "What weather do you like? (Do you like rain?)", "Now please tell me something about weather in your country. (What is it like in summer? Do you have snow? What was the weather yesterday?)"], "examples": [["What is the weather like today? (Is it sunny today?)", ["It is cloudy today. No, it is not sunny. It is a bit cold."]], ["What weather do you like? (Do you like rain?)", ["I like sunny weather. No, I don’t like rain. I prefer warm days."]], ["Now please tell me something about weather in your country. (What is it like in summer? Do you have snow? What was the weather yesterday?)", ["In summer it is hot. Yes, we have snow in winter. Yesterday it was rainy."]]]}
      ],
      "0.13": [
        {"kind": "speaking", "label": "Films", "prompt": "Phase 1: give short answers", "passage": "Good morning/afternoon/evening. My name is … and this is my colleague … Can I have your mark sheets, please?", "questions": ["(To Candidate A) What’s your name?", "(To Candidate B) And what’s your name?", "(To Candidate A) How old are you?", "(To Candidate B) And you?", "(To Candidate A & B) Do you work or are you a student? (Do you work? Do you study?)", "Where do you live? (Do you live in … (name of town)?)"]},
        {"kind": "speaking", "label": "Films", "prompt": "Phase 2: give longer answers (2–3 sentences)", "passage": "Now, let’s talk about films.", "questions": ["What kind of films do you watch? (Do you watch action films?)", "How often do you watch films? (Do you watch films every week?)", "Now please tell me something about a film you like. (What happens in it? Why do you like it? Have you seen it many times?)"], "examples": [["What kind of films do you watch? (Do you watch action films?)", ["I watch comedy films. Yes, I watch action films sometimes. I like funny stories."]], ["How often do you watch films? (Do you watch films every week?)", ["I watch films at weekends. Yes, I watch films every week. I watch with my family."]], ["Now please tell me something about a film you like. (What happens in it? Why do you like it? Have you seen it many times?)", ["I like Frozen. It is about a princess with ice powers. I like the songs. Yes, I have seen it many times."]]]}
      ],
      "0.14": [
        {"kind": "speaking", "label": "Clothes", "prompt": "Phase 1: give short answers", "passage": "Good morning/afternoon/evening. My name is … and this is my colleague … Can I have your mark sheets, please?", "questions": ["(To Candidate A) What’s your name?", "(To Candidate B) And what’s your name?", "(To Candidate A) How old are you?", "(To Candidate B) And you?", "(To Candidate A & B) Do you work or are you a student? (Do you work? Do you study?)", "Where do you live? (Do you live in … (name of town)?)"]},
        {"kind": "speaking", "label": "Clothes", "prompt": "Phase 2: give longer answers (2–3 sentences)", "passage": "Now, let’s talk about clothes.", "questions": ["What clothes do you like wearing? (Do you like jeans?)", "Where do you buy clothes? (Do you buy clothes online?)", "Now please tell me something about your favourite clothes. (What do they look like? When do you wear them? Where did you get them?)"], "examples": [["What clothes do you like wearing? (Do you like jeans?)", ["I like wearing T-shirts and jeans. Yes, I like jeans. They are comfortable."]], ["Where do you buy clothes? (Do you buy clothes online?)", ["I buy clothes in shops. Sometimes I buy online. Shops are better for trying on."]], ["Now please tell me something about your favourite clothes. (What do they look like? When do you wear them? Where did you get them?)", ["My favourite is a blue hoodie. I wear it at weekends. I got it from a shop in town."]]]}
      ],
      "0.15": [
        {"kind": "speaking", "label": "Daily routine", "prompt": "Phase 1: give short answers", "passage": "Good morning/afternoon/evening. My name is … and this is my colleague … Can I have your mark sheets, please?", "questions": ["(To Candidate A) What’s your name?", "(To Candidate B) And what’s your name?", "(To Candidate A) How old are you?", "(To Candidate B) And you?", "(To Candidate A & B) Do you work or are you a student? (Do you work? Do you study?)", "Where do you live? (Do you live in … (name of town)?)"]},
        {"kind": "speaking", "label": "Daily routine", "prompt": "Phase 2: give longer answers (2–3 sentences)", "passage": "Now, let’s talk about daily routine.", "questions": ["What time do you get up? (Do you get up at 7 o’clock?)", "What do you do in the morning? (Do you have breakfast?)", "Now please tell me something about your day yesterday. (What did you eat? Who did you see? What time did you finish?)"], "examples": [["What time do you get up? (Do you get up at 7 o’clock?)", ["I get up at half past six. No, I get up earlier than 7. I have school early."]], ["What do you do in the morning? (Do you have breakfast?)", ["I have a shower and get dressed. Yes, I have breakfast. I eat cereal."]], ["Now please tell me something about your day yesterday. (What did you eat? Who did you see? What time did you finish?)", ["Yesterday I went to school. I ate pasta for lunch. I saw my friends. I finished at four o’clock."]]]}
      ],
      "0.16": [
        {"kind": "speaking", "label": "The area where you live", "prompt": "Phase 1: give short answers", "passage": "Good morning/afternoon/evening. My name is … and this is my colleague … Can I have your mark sheets, please?", "questions": ["(To Candidate A) What’s your name?", "(To Candidate B) And what’s your name?", "(To Candidate A) How old are you?", "(To Candidate B) And you?", "(To Candidate A & B) Do you work or are you a student? (Do you work? Do you study?)", "Where do you live? (Do you live in … (name of town)?)"]},
        {"kind": "speaking", "label": "The area where you live", "prompt": "Phase 2: give longer answers (2–3 sentences)", "passage": "Now, let’s talk about the area where you live.", "questions": ["What do you like doing outdoors in your area? (Do you like going to the park in your area?)", "How do you travel in the area where you live? (Do you travel by bus in the area where you live?)", "Now please tell me something about the people who live near you. (Do you have many neighbours? When do you see your neighbours? Do your friends live near you?)"], "examples": [["What do you like doing outdoors in your area? (Do you like going to the park in your area?)", ["I like walking in the park. Yes, I go to the park near my home. It is nice and quiet."]], ["How do you travel in the area where you live? (Do you travel by bus in the area where you live?)", ["I walk or take the bus. Yes, I travel by bus sometimes. The bus stop is near my house."]], ["Now please tell me something about the people who live near you. (Do you have many neighbours? When do you see your neighbours? Do your friends live near you?)", ["I have some neighbours. I see them in the morning. Yes, one of my friends lives near me."]]]}
      ],
      "0.17": [
        {"kind": "speaking", "label": "Your health", "prompt": "Phase 1: give short answers", "passage": "Good morning/afternoon/evening. My name is … and this is my colleague … Can I have your mark sheets, please?", "questions": ["(To Candidate A) What’s your name?", "(To Candidate B) And what’s your name?", "(To Candidate A) How old are you?", "(To Candidate B) And you?", "(To Candidate A & B) Do you work or are you a student? (Do you work? Do you study?)", "Where do you live? (Do you live in … (name of town)?)"]},
        {"kind": "speaking", "label": "Your health", "prompt": "Phase 2: give longer answers (2–3 sentences)", "passage": "Now, let’s talk about your health.", "questions": ["How important is your health to you? (Do you pay much attention to your health?)", "Do you like keeping active? (Do you do exercise every day?)", "Now please tell me something about your health. (Are you in good health? What should people do to keep fit, do you think? How many meals do you have each day?)"], "examples": [["How important is your health to you? (Do you pay much attention to your health?)", ["My health is very important. Yes, I try to eat well. I want to be healthy."]], ["Do you like keeping active? (Do you do exercise every day?)", ["Yes, I like playing football. No, I don’t exercise every day. I play at weekends."]], ["Now please tell me something about your health. (Are you in good health? What should people do to keep fit, do you think? How many meals do you have each day?)", ["I am usually healthy. People should exercise and eat fruit. I have three meals every day."]]]}
      ],
      "0.18": [
        {"kind": "speaking", "label": "Holidays", "prompt": "Phase 1: give short answers", "passage": "Good morning/afternoon/evening. My name is … and this is my colleague … Can I have your mark sheets, please?", "questions": ["(To Candidate A) What’s your name?", "(To Candidate B) And what’s your name?", "(To Candidate A) How old are you?", "(To Candidate B) And you?", "(To Candidate A & B) Do you work or are you a student? (Do you work? Do you study?)", "Where do you live? (Do you live in … (name of town)?)"]},
        {"kind": "speaking", "label": "Holidays", "prompt": "Phase 2: give longer answers (2–3 sentences)", "passage": "Now, let’s talk about holidays.", "questions": ["Where do you like to go on holiday? (Do you prefer the beach or the mountains?)", "What do you like doing most on holiday? (Do you prefer relaxing or being active?)", "Now please tell me something about your holidays. (What was your last holiday like? Where did you go? Did you have a good time?)"], "examples": [["Where do you like to go on holiday? (Do you prefer the beach or the mountains?)", ["I like going to the beach. I prefer the beach because I like swimming in the sea."]], ["What do you like doing most on holiday? (Do you prefer relaxing or being active?)", ["I like swimming and playing games. I prefer being active. Relaxing is boring."]], ["Now please tell me something about your holidays. (What was your last holiday like? Where did you go? Did you have a good time?)", ["My last holiday was in Spain. I went to the beach with my family. Yes, I had a good time."]]]}
      ],
      "0.19": [
        {"kind": "speaking", "label": "Pets", "prompt": "Phase 1: give short answers", "passage": "Good morning/afternoon/evening. My name is … and this is my colleague … Can I have your mark sheets, please?", "questions": ["(To Candidate A) What’s your name?", "(To Candidate B) And what’s your name?", "(To Candidate A) How old are you?", "(To Candidate B) And you?", "(To Candidate A & B) Do you work or are you a student? (Do you work? Do you study?)", "Where do you live? (Do you live in … (name of town)?)"]},
        {"kind": "speaking", "label": "Pets", "prompt": "Phase 2: give longer answers (2–3 sentences)", "passage": "Now, let’s talk about pets.", "questions": ["Do you have any pets at home? (What kind of pet do you have?)", "How do you look after your pet every day? (Do you play with your pet every day?)", "Now please tell me something about having pets. (What are the advantages of having a pet? Is it easy to look after a pet? Would you like to have another pet one day?)"], "examples": [["Do you have any pets at home? (What kind of pet do you have?)", ["Yes, I have a cat. Her name is Luna. She is very friendly."]], ["How do you look after your pet every day? (Do you play with your pet every day?)", ["I feed her and clean her bowl. Yes, I play with her every day. She likes toys."]], ["Now please tell me something about having pets. (What are the advantages of having a pet? Is it easy to look after a pet? Would you like to have another pet one day?)", ["Pets are good company. It is not always easy to look after them. Yes, I would like a dog one day."]]]}
      ],
      "0.20": [
        {"kind": "speaking", "label": "School subjects", "prompt": "Phase 1: give short answers", "passage": "Good morning/afternoon/evening. My name is … and this is my colleague … Can I have your mark sheets, please?", "questions": ["(To Candidate A) What’s your name?", "(To Candidate B) And what’s your name?", "(To Candidate A) How old are you?", "(To Candidate B) And you?", "(To Candidate A & B) Do you work or are you a student? (Do you work? Do you study?)", "Where do you live? (Do you live in … (name of town)?)"]},
        {"kind": "speaking", "label": "School subjects", "prompt": "Phase 2: give longer answers (2–3 sentences)", "passage": "Now, let’s talk about school subjects.", "questions": ["What is your favourite school subject? (Do you enjoy it very much?)", "What kind of subjects do you like best? (Do you prefer practical subjects?)", "Now please tell me something about the subjects you study. (Which subject do you like the least? How many subjects do you have this year? Do you think students should study more practical subjects?)"], "examples": [["What is your favourite school subject? (Do you enjoy it very much?)", ["My favourite subject is English. Yes, I enjoy it very much. The teacher is nice."]], ["What kind of subjects do you like best? (Do you prefer practical subjects?)", ["I like languages and art. No, I don’t prefer practical subjects. I like learning new things."]], ["Now please tell me something about the subjects you study. (Which subject do you like the least? How many subjects do you have this year? Do you think students should study more practical subjects?)", ["I like maths the least. I have ten subjects this year. Yes, practical subjects are useful."]]]}
      ],
      "0.21": [
        {"kind": "speaking", "label": "Your free time", "prompt": "Phase 1: give short answers", "passage": "Good morning/afternoon/evening. My name is … and this is my colleague … Can I have your mark sheets, please?", "questions": ["(To Candidate A) What’s your name?", "(To Candidate B) And what’s your name?", "(To Candidate A) How old are you?", "(To Candidate B) And you?", "(To Candidate A & B) Do you work or are you a student? (Do you work? Do you study?)", "Where do you live? (Do you live in … (name of town)?)"]},
        {"kind": "speaking", "label": "Your free time", "prompt": "Phase 2: give longer answers (2–3 sentences)", "passage": "Now, let’s talk about your free time.", "questions": ["What do you like doing in your free time? (Do you like sport?)", "Who do you spend your free time with? (Do you spend time with your family?)", "Now please tell me something about what you like doing at the weekend. (What do you do? Who do you do it with? Why do you like it?)"], "examples": [["What do you like doing in your free time? (Do you like sport?)", ["I like playing football with my friends. We play in the park after school. It is fun and we run a lot."]], ["Who do you spend your free time with? (Do you spend time with your family?)", ["I spend my free time with my friends and my brother. We watch films or play games together. Sometimes I stay at home with my family."]], ["Now please tell me something about what you like doing at the weekend. (What do you do? Who do you do it with? Why do you like it?)", ["At the weekend I like going to the park with my friends. We play football and talk. I like it because it is relaxing and I can see my friends."]]]}
      ],
      "1.1": [
        {"kind": "speaking", "label": "Free time", "prompt": "Phase 1: talk together for 1–2 minutes", "passage": "Now, in this part of the test you are going to talk together. Here are some pictures that show different ways people spend their free time. Do you like these different ways of spending free time? Say why or why not.", "image": "images/a2-speaking-p2/s01.jpg", "alt": "Picture 1: A boy reading in an armchair. Picture 2: Two people playing a video game. Picture 3: Four friends walking in a park. Picture 4: Two boys sitting on the floor in front of a television.", "questions": [], "examples": [["Do you like these different ways of spending free time? Say why or why not.", ["Candidate A: I like reading a book because it’s relaxing and I can learn new things. What about you? Do you like reading?", "Candidate B: No, I don’t like reading much, it’s boring for me. But I like playing video games because it’s exciting and fun. And you? What do you think about video games?", "Candidate A: I like video games sometimes, but not too much because my eyes get tired. I prefer walking with friends because fresh air is good. Do you like walking?", "Candidate B: Yes, walking with friends is nice, we can talk and see places. Watching TV with someone is okay, but I like it with family. What do you think?", "Candidate A: I think watching TV is boring alone, but good with others. So, all are nice in different ways."]]]},
        {"kind": "speaking", "label": "Free time", "prompt": "Phase 2: answer the examiner’s questions", "passage": "After you have talked together, the examiner asks you both some questions.", "questions": ["(To Candidate A) Which of these free time activities do you like best? (Why?)", "(To Candidate B) And you? Which of these free time activities do you like best? (Why?)", "(To Candidate B) Do you prefer spending free time alone or with others? (Why?)", "(To Candidate A) And what about you? Do you prefer spending free time alone or with others? (Why?)", "(To Candidate A) What do you usually do in your free time at weekends? (Why?)", "(To Candidate B) And you? What do you usually do in your free time at weekends? (Why?)"], "examples": [["1. Which of these free time activities do you like best? (Why?)", ["I like walking with friends best. Because I can talk and see nice places."]], ["2. And you? Which of these free time activities do you like best? (Why?)", ["I like playing video games best. Because they’re exciting and I can win."]], ["3. Do you prefer spending free time alone or with others? (Why?)", ["I prefer spending it with others. Because it’s more fun and not lonely."]], ["4. And what about you? Do you prefer spending free time alone or with others? (Why?)", ["I sometimes prefer being alone. Because I can think and relax."]], ["5. What do you usually do in your free time at weekends? (Why?)", ["At weekends, I usually play football. Because it’s fun and healthy."]], ["6. And you? What do you usually do in your free time at weekends? (Why?)", ["I usually go to the cinema. Because I like films and popcorn."]]]}
      ],
      "1.2": [
        {"kind": "speaking", "label": "Ways to travel", "prompt": "Phase 1: talk together for 1–2 minutes", "passage": "Now, in this part of the test you are going to talk together. Here are some pictures that show different ways to travel. Do you like these different ways to travel? Say why or why not.", "image": "images/a2-speaking-p2/s02.jpg", "alt": "Picture 1: A woman travelling by car. Picture 2: Three friends riding bicycles. Picture 3: People standing on a crowded bus. Picture 4: An adult and a child walking to a plane.", "questions": [], "examples": [["Do you like these different ways to travel? Say why or why not.", ["Candidate A: I like travelling by car because it’s fast and comfortable. What about you? Do you like cars?", "Candidate B: Yes, cars are good, but I prefer cycling because it’s healthy and fun with friends. And you? What do you think about cycling?", "Candidate A: Cycling is nice in good weather, but not for long trips. I don’t like buses because they are crowded. Do you like buses?", "Candidate B: No, buses are slow sometimes. I like planes because they are quick for long distances. What do you think?", "Candidate A: Planes are exciting, but I am scared of flying. So, all ways are okay for different times."]]]},
        {"kind": "speaking", "label": "Ways to travel", "prompt": "Phase 2: answer the examiner’s questions", "passage": "After you have talked together, the examiner asks you both some questions.", "questions": ["(To Candidate A) Which of these ways to travel do you like best? (Why?)", "(To Candidate B) And you? Which of these ways to travel do you like best? (Why?)", "(To Candidate B) Do you prefer travelling alone or with others? (Why?)", "(To Candidate A) And what about you? Do you prefer travelling alone or with others? (Why?)", "(To Candidate A) What do you usually do when you travel long distances? (Why?)", "(To Candidate B) And you? What do you usually do when you travel long distances? (Why?)"], "examples": [["1. Which of these ways to travel do you like best? (Why?)", ["I like travelling by car best. Because I can stop when I want and listen to music."]], ["2. And you? Which of these ways to travel do you like best? (Why?)", ["I like cycling best. Because it’s exercise and I can see nature."]], ["3. Do you prefer travelling alone or with others? (Why?)", ["I prefer travelling with others. Because it’s more fun and we can talk."]], ["4. And what about you? Do you prefer travelling alone or with others? (Why?)", ["I sometimes prefer travelling alone. Because I can read or think quietly."]], ["5. What do you usually do when you travel long distances? (Why?)", ["I usually take a plane. Because it’s fast and saves time."]], ["6. And you? What do you usually do when you travel long distances? (Why?)", ["I usually take a train. Because it’s comfortable and I can look out of the window."]]]}
      ],
      "1.3": [
        {"kind": "speaking", "label": "Places to visit on holiday", "prompt": "Phase 1: talk together for 1–2 minutes", "passage": "Now, in this part of the test you are going to talk together. Here are some pictures that show different places to visit on holiday. Do you like these different places to visit on holiday? Say why or why not.", "image": "images/a2-speaking-p2/s03.jpg", "alt": "Picture 1: A beach with palm trees. Picture 2: People skiing in the mountains. Picture 3: A cottage in the countryside. Picture 4: A crowd in a city square.", "questions": [], "examples": [["Do you like these different places to visit on holiday? Say why or why not.", ["Candidate A: I like the beach because it’s sunny and I can swim. What about you? Do you like beaches?", "Candidate B: Yes, beaches are relaxing, but I prefer skiing in the mountains because it’s exciting and cold. And you? What do you think about mountains?", "Candidate A: Mountains are nice for winter, but I don’t like the cold. I like the countryside hut because it’s quiet. Do you like the countryside?", "Candidate B: Yes, the countryside is peaceful. The city with the festival looks fun. What do you think?", "Candidate A: The city is busy, but good for shopping. All places are good for different holidays."]]]},
        {"kind": "speaking", "label": "Places to visit on holiday", "prompt": "Phase 2: answer the examiner’s questions", "passage": "After you have talked together, the examiner asks you both some questions.", "questions": ["(To Candidate A) Which of these places do you like best for a holiday? (Why?)", "(To Candidate B) And you? Which of these places do you like best for a holiday? (Why?)", "(To Candidate B) Do you prefer holidays in hot or cold places? (Why?)", "(To Candidate A) And what about you? Do you prefer holidays in hot or cold places? (Why?)", "(To Candidate A) What do you usually do on your holidays? (Why?)", "(To Candidate B) And you? What do you usually do on your holidays? (Why?)"], "examples": [["1. Which of these places do you like best for a holiday? (Why?)", ["I like the beach best. Because I can relax in the sun."]], ["2. And you? Which of these places do you like best for a holiday? (Why?)", ["I like the mountains best. Because I can ski and see snow."]], ["3. Do you prefer holidays in hot or cold places? (Why?)", ["I prefer hot places. Because I like swimming and warm weather."]], ["4. And what about you? Do you prefer holidays in hot or cold places? (Why?)", ["I prefer cold places. Because I like winter sports and fresh air."]], ["5. What do you usually do on your holidays? (Why?)", ["I usually go to the sea. Because I like the water and sand."]], ["6. And you? What do you usually do on your holidays? (Why?)", ["I usually visit cities. Because I like museums and new food."]]]}
      ],
      "1.4": [
        {"kind": "speaking", "label": "School subjects", "prompt": "Phase 1: talk together for 1–2 minutes", "passage": "Now, in this part of the test you are going to talk together. Here are some pictures that show different school subjects. Do you like these different school subjects? Say why or why not.", "image": "images/a2-speaking-p2/s04.jpg", "alt": "Picture 1: A boy doing maths on a blackboard. Picture 2: Students writing in a classroom. Picture 3: A teacher helping a girl stretch in a gym. Picture 4: A girl painting a picture.", "questions": [], "examples": [["Do you like these different school subjects? Say why or why not.", ["Candidate A: I like maths because I enjoy working with numbers. What about you? Do you like maths?", "Candidate B: No, maths is hard for me. But I like science because we do experiments. And you? What do you think about science?", "Candidate A: Science is fun when the teacher shows us things. I don’t like PE because it’s tiring. Do you like PE?", "Candidate B: Yes, PE is good, we move and play. Art is nice because we draw and paint. What do you think?", "Candidate A: Art is relaxing, I like colours. All subjects are okay, but some are better."]]]},
        {"kind": "speaking", "label": "School subjects", "prompt": "Phase 2: answer the examiner’s questions", "passage": "After you have talked together, the examiner asks you both some questions.", "questions": ["(To Candidate A) Which of these school subjects do you like best? (Why?)", "(To Candidate B) And you? Which of these school subjects do you like best? (Why?)", "(To Candidate B) Do you prefer subjects with books or active subjects? (Why?)", "(To Candidate A) And what about you? Do you prefer subjects with books or active subjects? (Why?)", "(To Candidate A) What subject do you study every day? (Why?)", "(To Candidate B) And you? What subject do you study every day? (Why?)"], "examples": [["1. Which of these school subjects do you like best? (Why?)", ["I like art best. Because I can draw pictures."]], ["2. And you? Which of these school subjects do you like best? (Why?)", ["I like science best. Because experiments are exciting."]], ["3. Do you prefer subjects with books or active subjects? (Why?)", ["I prefer active subjects. Because they are fun and not boring."]], ["4. And what about you? Do you prefer subjects with books or active subjects? (Why?)", ["I prefer subjects with books. Because I like reading and learning."]], ["5. What subject do you study every day? (Why?)", ["I study English every day. Because it’s important for talking."]], ["6. And you? What subject do you study every day? (Why?)", ["I study maths every day. Because we need it for counting."]]]}
      ],
      "1.5": [
        {"kind": "speaking", "label": "Hobbies", "prompt": "Phase 1: talk together for 1–2 minutes", "passage": "Now, in this part of the test you are going to talk together. Here are some pictures that show different hobbies. Do you like these different hobbies? Say why or why not.", "image": "images/a2-speaking-p2/s05.jpg", "alt": "Picture 1: A boy reading in a library. Picture 2: A girl playing the guitar. Picture 3: Two children gardening. Picture 4: A boy and an older man building a model ship.", "questions": [], "examples": [["Do you like these different hobbies? Say why or why not.", ["Candidate A: I like reading books because it’s quiet and interesting. What about you? Do you like reading?", "Candidate B: Yes, reading is good for learning. But I like playing the guitar because I love music and it’s fun. And you? What do you think about the guitar?", "Candidate A: The guitar is nice, but hard to learn. I don’t like gardening because it’s dirty. Do you like gardening?", "Candidate B: Yes, gardening is relaxing. Building models is creative. What do you think?", "Candidate A: Building models is fun because you use your hands. All hobbies are good for free time."]]]},
        {"kind": "speaking", "label": "Hobbies", "prompt": "Phase 2: answer the examiner’s questions", "passage": "After you have talked together, the examiner asks you both some questions.", "questions": ["(To Candidate A) Which of these hobbies do you like best? (Why?)", "(To Candidate B) And you? Which of these hobbies do you like best? (Why?)", "(To Candidate B) Do you prefer indoor hobbies or outdoor hobbies? (Why?)", "(To Candidate A) And what about you? Do you prefer indoor hobbies or outdoor hobbies? (Why?)", "(To Candidate A) What hobby would you like to try? (Why?)", "(To Candidate B) And you? What hobby would you like to try? (Why?)"], "examples": [["1. Which of these hobbies do you like best? (Why?)", ["I like reading books best. Because I can imagine stories."]], ["2. And you? Which of these hobbies do you like best? (Why?)", ["I like playing the guitar best. Because I can make songs."]], ["3. Do you prefer indoor hobbies or outdoor hobbies? (Why?)", ["I prefer indoor hobbies. Because I can do them at home."]], ["4. And what about you? Do you prefer indoor hobbies or outdoor hobbies? (Why?)", ["I prefer outdoor hobbies. Because fresh air is good."]], ["5. What hobby would you like to try? (Why?)", ["I would like to try building models. Because it’s creative."]], ["6. And you? What hobby would you like to try? (Why?)", ["I would like to try gardening. Because I like plants."]]]}
      ],
      "1.6": [
        {"kind": "speaking", "label": "Homes", "prompt": "Phase 1: talk together for 1–2 minutes", "passage": "Now, in this part of the test you are going to talk together. Here are some pictures that show different homes. Do you like these different homes? Say why or why not.", "image": "images/a2-speaking-p2/s06.jpg", "alt": "Picture 1: A modern block of flats. Picture 2: A house with a garden. Picture 3: A wooden house on the beach. Picture 4: An old stone cottage in the woods.", "questions": [], "examples": [["Do you like these different homes? Say why or why not.", ["Candidate A: I like the city house because it’s modern and near shops. What about you? Do you like city homes?", "Candidate B: No, the city is noisy. I like the countryside house because it’s peaceful and it has a garden. And you? What do you think about the countryside?", "Candidate A: The countryside is nice for nature, but far from friends. I don’t like the beach hut because it’s small. Do you like the beach?", "Candidate B: Yes, the beach hut is fun because it’s near the sea. The farm house looks old but cosy. What do you think?", "Candidate A: The farm is good for animals. All homes are different and nice."]]]},
        {"kind": "speaking", "label": "Homes", "prompt": "Phase 2: answer the examiner’s questions", "passage": "After you have talked together, the examiner asks you both some questions.", "questions": ["(To Candidate A) Which of these homes do you like best? (Why?)", "(To Candidate B) And you? Which of these homes do you like best? (Why?)", "(To Candidate B) Do you prefer living in the city or in the countryside? (Why?)", "(To Candidate A) And what about you? Do you prefer living in the city or in the countryside? (Why?)", "(To Candidate A) What kind of home do you live in? (Why?)", "(To Candidate B) And you? What kind of home do you live in? (Why?)"], "examples": [["1. Which of these homes do you like best? (Why?)", ["I like the countryside house best. Because it’s quiet and has trees."]], ["2. And you? Which of these homes do you like best? (Why?)", ["I like the beach hut best. Because I can hear the sea."]], ["3. Do you prefer living in the city or in the countryside? (Why?)", ["I prefer the countryside. Because it’s clean and green."]], ["4. And what about you? Do you prefer living in the city or in the countryside? (Why?)", ["I prefer the city. Because there are many people and things to do."]], ["5. What kind of home do you live in? (Why?)", ["I live in a flat in the city. Because my family works there."]], ["6. And you? What kind of home do you live in? (Why?)", ["I live in a house in a small town. Because it’s near school."]]]}
      ],
      "1.7": [
        {"kind": "speaking", "label": "Jobs", "prompt": "Phase 1: talk together for 1–2 minutes", "passage": "Now, in this part of the test you are going to talk together. Here are some pictures that show different jobs. Do you like these different jobs? Say why or why not.", "image": "images/a2-speaking-p2/s07.jpg", "alt": "Picture 1: A teacher at a blackboard. Picture 2: A doctor. Picture 3: A firefighter. Picture 4: A chef.", "questions": [], "examples": [["Do you like these different jobs? Say why or why not.", ["Candidate A: I like the teacher’s job because teachers help children learn. What about you? Do you like teaching?", "Candidate B: Yes, teachers are important. But I like the doctor’s job because doctors help sick people. And you? What do you think about doctors?", "Candidate A: Doctors do a good job, but it’s hard work. I don’t like the firefighter’s job because it’s dangerous. Do you like firefighters?", "Candidate B: Yes, firefighters are brave. The chef’s job is fun because chefs cook food. What do you think?", "Candidate A: The chef’s job is nice. I like eating. All jobs are useful."]]]},
        {"kind": "speaking", "label": "Jobs", "prompt": "Phase 2: answer the examiner’s questions", "passage": "After you have talked together, the examiner asks you both some questions.", "questions": ["(To Candidate A) Which of these jobs do you like best? (Why?)", "(To Candidate B) And you? Which of these jobs do you like best? (Why?)", "(To Candidate B) Do you prefer indoor jobs or outdoor jobs? (Why?)", "(To Candidate A) And what about you? Do you prefer indoor jobs or outdoor jobs? (Why?)", "(To Candidate A) What job would you like to have in the future? (Why?)", "(To Candidate B) And you? What job would you like to have in the future? (Why?)"], "examples": [["1. Which of these jobs do you like best? (Why?)", ["I like the doctor’s job best. Because I can save lives."]], ["2. And you? Which of these jobs do you like best? (Why?)", ["I like the chef’s job best. Because I love food."]], ["3. Do you prefer indoor jobs or outdoor jobs? (Why?)", ["I prefer indoor jobs. Because they are safe."]], ["4. And what about you? Do you prefer indoor jobs or outdoor jobs? (Why?)", ["I prefer outdoor jobs. Because fresh air is nice."]], ["5. What job would you like to have in the future? (Why?)", ["I would like to be a teacher. Because I like children."]], ["6. And you? What job would you like to have in the future? (Why?)", ["I would like to be a doctor. Because I want to help people."]]]}
      ],
      "1.8": [
        {"kind": "speaking", "label": "Clothes", "prompt": "Phase 1: talk together for 1–2 minutes", "passage": "Now, in this part of the test you are going to talk together. Here are some pictures that show different clothes. Do you like these different clothes? Say why or why not.", "image": "images/a2-speaking-p2/s08.jpg", "alt": "Picture 1: A man in a grey T-shirt and jeans. Picture 2: A man in a suit and tie. Picture 3: A man in a winter coat with a hood. Picture 4: A man in a tracksuit top.", "questions": [], "examples": [["Do you like these different clothes? Say why or why not.", ["Candidate A: I like the T-shirt and jeans because they are comfortable and casual. What about you? Do you like casual clothes?", "Candidate B: Yes, casual is nice. But I like the suit because it’s smart and elegant. And you? What do you think about the suit?", "Candidate A: The suit is nice for special days, but not every day. I don’t like the big winter coat because it’s too hot for me. Do you like the winter coat?", "Candidate B: Yes, the winter coat is good in cold weather. The sports tracksuit is perfect for running. What do you think?", "Candidate A: Sports clothes are good for exercise. All clothes are useful for different situations."]]]},
        {"kind": "speaking", "label": "Clothes", "prompt": "Phase 2: answer the examiner’s questions", "passage": "After you have talked together, the examiner asks you both some questions.", "questions": ["(To Candidate A) Which of these clothes do you like best? (Why?)", "(To Candidate B) And you? Which of these clothes do you like best? (Why?)", "(To Candidate B) Do you prefer comfortable clothes or smart clothes? (Why?)", "(To Candidate A) And what about you? Do you prefer comfortable clothes or smart clothes? (Why?)", "(To Candidate A) What clothes do you wear to school? (Why?)", "(To Candidate B) And you? What clothes do you wear to school? (Why?)"], "examples": [["1. Which of these clothes do you like best? (Why?)", ["I like the T-shirt and jeans best. Because they are comfortable and easy to wear."]], ["2. And you? Which of these clothes do you like best? (Why?)", ["I like the sports tracksuit best. Because I can run and play in it."]], ["3. Do you prefer comfortable clothes or smart clothes? (Why?)", ["I prefer comfortable clothes. Because they are nice for school and playing."]], ["4. And what about you? Do you prefer comfortable clothes or smart clothes? (Why?)", ["I prefer smart clothes. Because they look good and elegant."]], ["5. What clothes do you wear to school? (Why?)", ["I wear a school uniform to school. Because it is the rule."]], ["6. And you? What clothes do you wear to school? (Why?)", ["I wear jeans and a T-shirt to school. Because they are comfortable."]]]}
      ],
      "1.9": [
        {"kind": "speaking", "label": "Toys", "prompt": "Phase 1: talk together for 1–2 minutes", "passage": "Now, in this part of the test you are going to talk together. Here are some pictures that show different toys. Do you like these different toys? Say why or why not.", "image": "images/a2-speaking-p2/s09.jpg", "alt": "Picture 1: Two children with a teddy bear. Picture 2: A tower of building blocks. Picture 3: A toy car. Picture 4: A doll.", "questions": [], "examples": [["Do you like these different toys? Say why or why not.", ["Candidate A: I like the teddy bear because it’s soft and cuddly. What about you? Do you like teddy bears?", "Candidate B: Yes, teddy bears are cute. But I like building blocks because I can make towers. And you? What do you think about blocks?", "Candidate A: Blocks are fun for creating things. I don’t like the doll because it’s for girls. Do you like dolls?", "Candidate B: Dolls are okay for making up stories. The toy car is exciting for racing. What do you think?", "Candidate A: Toy cars are good for boys. All toys are fun in different ways."]]]},
        {"kind": "speaking", "label": "Toys", "prompt": "Phase 2: answer the examiner’s questions", "passage": "After you have talked together, the examiner asks you both some questions.", "questions": ["(To Candidate A) Which of these toys do you like best? (Why?)", "(To Candidate B) And you? Which of these toys do you like best? (Why?)", "(To Candidate B) Do you prefer toys you can build with or toys you can hug? (Why?)", "(To Candidate A) And what about you? Do you prefer toys you can build with or toys you can hug? (Why?)", "(To Candidate A) What toy did you like when you were little? (Why?)", "(To Candidate B) And you? What toy did you like when you were little? (Why?)"], "examples": [["1. Which of these toys do you like best? (Why?)", ["I like the teddy bear best. Because I can hug it."]], ["2. And you? Which of these toys do you like best? (Why?)", ["I like the toy car best. Because I can race it."]], ["3. Do you prefer toys you can build with or toys you can hug? (Why?)", ["I prefer toys I can hug. Because they are soft."]], ["4. And what about you? Do you prefer toys you can build with or toys you can hug? (Why?)", ["I prefer toys I can build with. Because I can make new things."]], ["5. What toy did you like when you were little? (Why?)", ["When I was little, I liked my train set. Because it moved."]], ["6. And you? What toy did you like when you were little? (Why?)", ["When I was little, I liked my doll house. Because I could play family."]]]}
      ],
      "1.10": [
        {"kind": "speaking", "label": "Musical instruments", "prompt": "Phase 1: talk together for 1–2 minutes", "passage": "Now, in this part of the test you are going to talk together. Here are some pictures that show different musical instruments. Do you like these different musical instruments? Say why or why not.", "image": "images/a2-speaking-p2/s10.jpg", "alt": "Picture 1: Two people playing guitars. Picture 2: A boy playing the trumpet. Picture 3: A person playing the drums. Picture 4: A boy playing the piano.", "questions": [], "examples": [["Do you like these different musical instruments? Say why or why not.", ["Candidate A: I like the guitar because it sounds nice and you can sing with it. What about you? Do you like the guitar?", "Candidate B: Yes, the guitar is good. But I like the drums best because they are loud and exciting. And you? What do you think about the drums?", "Candidate A: The drums are too loud for me. I don’t like the trumpet because it’s very noisy. Do you like the trumpet?", "Candidate B: No, the trumpet is hard to play. The piano is beautiful and quiet. What do you think?", "Candidate A: Yes, the piano is calm and relaxing. All instruments are nice but different."]]]},
        {"kind": "speaking", "label": "Musical instruments", "prompt": "Phase 2: answer the examiner’s questions", "passage": "After you have talked together, the examiner asks you both some questions.", "questions": ["(To Candidate A) Which of these musical instruments do you like best? (Why?)", "(To Candidate B) And you? Which of these musical instruments do you like best? (Why?)", "(To Candidate B) Do you prefer loud instruments or quiet instruments? (Why?)", "(To Candidate A) And what about you? Do you prefer loud instruments or quiet instruments? (Why?)", "(To Candidate A) Can you play any musical instrument? (Why? / Why not?)", "(To Candidate B) And you? Can you play any musical instrument? (Why? / Why not?)"], "examples": [["1. Which of these musical instruments do you like best? (Why?)", ["I like the guitar best. Because it sounds beautiful and I can sing."]], ["2. And you? Which of these musical instruments do you like best? (Why?)", ["I like the drums best. Because they are loud and fun."]], ["3. Do you prefer loud instruments or quiet instruments? (Why?)", ["I prefer quiet instruments. Because they are relaxing."]], ["4. And what about you? Do you prefer loud instruments or quiet instruments? (Why?)", ["I prefer loud instruments. Because they give me energy."]], ["5. Can you play any musical instrument? (Why? / Why not?)", ["Yes, I can play the guitar a little. My dad teaches me."]], ["6. And you? Can you play any musical instrument? (Why? / Why not?)", ["No, I can’t play any instrument. It’s difficult for me."]]]}
      ],
      "1.11": [
        {"kind": "speaking", "label": "Kinds of food", "prompt": "Phase 1: talk together for 1–2 minutes", "passage": "Now, in this part of the test you are going to talk together. Here are some pictures that show different kinds of food. Do you like these different kinds of food? Say why or why not.", "image": "images/a2-speaking-p2/s11.jpg", "alt": "Picture 1: A burger. Picture 2: A piece of chocolate cake. Picture 3: A salad. Picture 4: A roast chicken.", "questions": [], "examples": [["Do you like these different kinds of food? Say why or why not.", ["Candidate A: I like burgers. They’re tasty and easy to eat. What about you?", "Candidate B: Burgers are okay, but I prefer chicken. It’s healthier. Do you like chicken?", "Candidate A: Yes, chicken is good. Salad is fine too, but a bit boring on its own. Do you eat salad?", "Candidate B: Sometimes. The cake looks nice, but I don’t eat sweet things very often. What do you think?", "Candidate A: Cake is good for a treat. I think I like the chicken and the burger best."]]]},
        {"kind": "speaking", "label": "Kinds of food", "prompt": "Phase 2: answer the examiner’s questions", "passage": "After you have talked together, the examiner asks you both some questions.", "questions": ["(To Candidate A) Which of these kinds of food do you like best? (Why?)", "(To Candidate B) And you? Which of these kinds of food do you like best? (Why?)", "(To Candidate B) Do you prefer sweet or savoury food? (Why?)", "(To Candidate A) And what about you? Do you prefer sweet or savoury food? (Why?)", "(To Candidate A) What do you usually eat for your main meal? (Why?)", "(To Candidate B) And you? What do you usually eat for your main meal? (Why?)"], "examples": [["1. Which of these kinds of food do you like best? (Why?)", ["The burger. It’s filling and everyone seems to like them."]], ["2. And you? Which of these kinds of food do you like best? (Why?)", ["Chicken. It’s simple and not too heavy."]], ["3. Do you prefer sweet or savoury food? (Why?)", ["Savoury. Sweet things are nice, but I can’t eat a lot of them."]], ["4. And what about you? Do you prefer sweet or savoury food? (Why?)", ["I prefer sweet. Cake or chocolate is always a good idea."]], ["5. What do you usually eat for your main meal? (Why?)", ["Usually chicken or something with rice. Nothing too complicated."]], ["6. And you? What do you usually eat for your main meal? (Why?)", ["Pasta or salad. Depends on the day."]]]}
      ],
      "1.12": [
        {"kind": "speaking", "label": "Sports", "prompt": "Phase 1: talk together for 1–2 minutes", "passage": "Now, in this part of the test you are going to talk together. Here are some pictures that show different sports. Do you like these different sports? Say why or why not.", "image": "images/a2-speaking-p2/s12.jpg", "alt": "Picture 1: A person playing football. Picture 2: A person swimming. Picture 3: Two people doing judo. Picture 4: A person mountain biking.", "questions": [], "examples": [["Do you like these different sports? Say why or why not.", ["Candidate A: I like football. I play it with friends after school. What about you?", "Candidate B: Football is okay, but I’m not very good. I prefer swimming. It’s quieter. Do you swim?", "Candidate A: Not really. Judo looks interesting, but I’ve never tried it. Do you do judo?", "Candidate B: No. Mountain biking is fun, but you need a good bike. What do you think?", "Candidate A: Biking is nice if you’re outside. I think football is the easiest of these."]]]},
        {"kind": "speaking", "label": "Sports", "prompt": "Phase 2: answer the examiner’s questions", "passage": "After you have talked together, the examiner asks you both some questions.", "questions": ["(To Candidate A) Which of these sports do you like best? (Why?)", "(To Candidate B) And you? Which of these sports do you like best? (Why?)", "(To Candidate B) Do you prefer team sports or individual sports? (Why?)", "(To Candidate A) And what about you? Do you prefer team sports or individual sports? (Why?)", "(To Candidate A) What sports do you usually do? (Why?)", "(To Candidate B) And you? What sports do you usually do? (Why?)"], "examples": [["1. Which of these sports do you like best? (Why?)", ["Football. You don’t need much equipment and you can play anywhere."]], ["2. And you? Which of these sports do you like best? (Why?)", ["Swimming. I can go at my own speed."]], ["3. Do you prefer team sports or individual sports? (Why?)", ["Team sports. It’s more fun with other people."]], ["4. And what about you? Do you prefer team sports or individual sports? (Why?)", ["Individual. I don’t have to wait for anyone else."]], ["5. What sports do you usually do? (Why?)", ["Football mostly, and sometimes swimming at school."]], ["6. And you? What sports do you usually do? (Why?)", ["Swimming once a week. My mum takes me."]]]}
      ],
      "1.13": [
        {"kind": "speaking", "label": "Weekend plans", "prompt": "Phase 1: talk together for 1–2 minutes", "passage": "Now, in this part of the test you are going to talk together. Here are some pictures that show different weekend plans. Do you like these different weekend plans? Say why or why not.", "image": "images/a2-speaking-p2/s13.jpg", "alt": "Picture 1: A family walking in the woods. Picture 2: Two people watching television. Picture 3: A woman reading in bed. Picture 4: People dancing at a concert.", "questions": [], "examples": [["Do you like these different weekend plans? Say why or why not.", ["Candidate A: Walking in the park with family is nice. Fresh air is good. What about you?", "Candidate B: Walking is okay, but I prefer staying home and watching TV. It’s more relaxing. Do you watch TV a lot?", "Candidate A: Sometimes. Reading in bed is quiet, but I fall asleep. Do you read?", "Candidate B: Not much. Going to a concert looks fun, but expensive. What do you think?", "Candidate A: Concerts are exciting if you like the music. I think walking or TV are the easiest."]]]},
        {"kind": "speaking", "label": "Weekend plans", "prompt": "Phase 2: answer the examiner’s questions", "passage": "After you have talked together, the examiner asks you both some questions.", "questions": ["(To Candidate A) Which of these weekend plans do you like best? (Why?)", "(To Candidate B) And you? Which of these weekend plans do you like best? (Why?)", "(To Candidate B) Do you prefer going out or staying in at the weekend? (Why?)", "(To Candidate A) And what about you? Do you prefer going out or staying in at the weekend? (Why?)", "(To Candidate A) What do you usually do at the weekend? (Why?)", "(To Candidate B) And you? What do you usually do at the weekend? (Why?)"], "examples": [["1. Which of these weekend plans do you like best? (Why?)", ["Walking in the park. It’s simple and you can talk."]], ["2. And you? Which of these weekend plans do you like best? (Why?)", ["Watching TV at home. I don’t have to go anywhere."]], ["3. Do you prefer going out or staying in at the weekend? (Why?)", ["Going out a bit. Sitting at home all day gets boring."]], ["4. And what about you? Do you prefer going out or staying in at the weekend? (Why?)", ["Staying in. I’m usually tired after school."]], ["5. What do you usually do at the weekend? (Why?)", ["Meet friends or go for a walk. Depends on the weather."]], ["6. And you? What do you usually do at the weekend? (Why?)", ["Homework and then TV or games. Sometimes I help at home."]]]}
      ],
      "1.14": [
        {"kind": "speaking", "label": "Kinds of entertainment", "prompt": "Phase 1: talk together for 1–2 minutes", "passage": "Now, in this part of the test you are going to talk together. Here are some pictures that show different kinds of entertainment. Do you like these different kinds of entertainment? Say why or why not.", "image": "images/a2-speaking-p2/s14.jpg", "alt": "Picture 1: A rock concert. Picture 2: A cinema. Picture 3: A theatre stage. Picture 4: A funfair.", "questions": [], "examples": [["Do you like these different kinds of entertainment? Say why or why not.", ["Candidate A: Going to a concert is exciting. The music is better live. What about you?", "Candidate B: Concerts are good, but loud. I prefer the cinema. It’s more comfortable. Do you go to the cinema?", "Candidate A: Sometimes. Theatre is interesting, but I don’t go often. Do you like theatre?", "Candidate B: Not really. The fairground looks fun, especially the big wheel. What do you think?", "Candidate A: Fairgrounds are good for a day out. I think the cinema or concerts are the best of these."]]]},
        {"kind": "speaking", "label": "Kinds of entertainment", "prompt": "Phase 2: answer the examiner’s questions", "passage": "After you have talked together, the examiner asks you both some questions.", "questions": ["(To Candidate A) Which of these kinds of entertainment do you like best? (Why?)", "(To Candidate B) And you? Which of these kinds of entertainment do you like best? (Why?)", "(To Candidate B) Do you prefer cultural entertainment or exciting entertainment? (Why?)", "(To Candidate A) And what about you? Do you prefer cultural entertainment or exciting entertainment? (Why?)", "(To Candidate A) What do you usually do for entertainment? (Why?)", "(To Candidate B) And you? What do you usually do for entertainment? (Why?)"], "examples": [["1. Which of these kinds of entertainment do you like best? (Why?)", ["Cinema. It’s easy to go with friends and not too expensive."]], ["2. And you? Which of these kinds of entertainment do you like best? (Why?)", ["Concerts. The atmosphere is better than just listening at home."]], ["3. Do you prefer cultural entertainment or exciting entertainment? (Why?)", ["Exciting. Theatre is a bit slow for me."]], ["4. And what about you? Do you prefer cultural entertainment or exciting entertainment? (Why?)", ["Cultural, I think. You see something different."]], ["5. What do you usually do for entertainment? (Why?)", ["Watch films or play games. Sometimes I go out with friends."]], ["6. And you? What do you usually do for entertainment? (Why?)", ["Listen to music or watch videos. Not much else."]]]}
      ],
      "1.15": [
        {"kind": "speaking", "label": "Holiday activities", "prompt": "Phase 1: talk together for 1–2 minutes", "passage": "Now, in this part of the test you are going to talk together. Here are some pictures that show different holiday activities. Do you like these different kinds of activities? Say why or why not.", "image": "images/a2-speaking-p2/s15.jpg", "alt": "Picture 1: A sunlounger on a beach. Picture 2: A woman taking a photo of the Eiffel Tower. Picture 3: People playing beach volleyball. Picture 4: A woman rock climbing.", "questions": [], "examples": [["Do you like these different kinds of activities? Say why or why not.", ["Candidate A: Going to the beach is nice. You can relax and swim. What about you?", "Candidate B: The beach is good, but I prefer sightseeing in a city. You see different things. Do you like cities?", "Candidate A: Sometimes. Beach volleyball looks fun, but I’m not very good. Do you play volleyball?", "Candidate B: Not really. Rock climbing looks exciting, but a bit scary. What do you think?", "Candidate A: Climbing is interesting if you’re not afraid of heights. I think the beach is the best of these."]]]},
        {"kind": "speaking", "label": "Holiday activities", "prompt": "Phase 2: answer the examiner’s questions", "passage": "After you have talked together, the examiner asks you both some questions.", "questions": ["(To Candidate A) Which of these holiday activities do you like best? (Why?)", "(To Candidate B) And you? Which of these holiday activities do you like best? (Why?)", "(To Candidate B) Do you prefer quiet and relaxing holidays or busy and active holidays? (Why?)", "(To Candidate A) And what about you? Do you prefer quiet and relaxing holidays or busy and active holidays? (Why?)", "(To Candidate A) What do you usually do on your holidays? (Why?)", "(To Candidate B) And you? What do you usually do on your holidays? (Why?)"], "examples": [["1. Which of these holiday activities do you like best? (Why?)", ["The beach. It’s simple and you don’t have to plan much."]], ["2. And you? Which of these holiday activities do you like best? (Why?)", ["Sightseeing. You see famous places and take photos."]], ["3. Do you prefer quiet and relaxing holidays or busy and active holidays? (Why?)", ["Quiet ones. School is busy enough."]], ["4. And what about you? Do you prefer quiet and relaxing holidays or busy and active holidays? (Why?)", ["Active. I get bored if I just sit around."]], ["5. What do you usually do on your holidays? (Why?)", ["Go to the sea with my family. We stay near the beach."]], ["6. And you? What do you usually do on your holidays? (Why?)", ["Visit cities or go somewhere in the mountains. Depends on the year."]]]}
      ],
      "1.16": [
        {"kind": "speaking", "label": "Kinds of pets", "prompt": "Phase 1: talk together for 1–2 minutes", "passage": "Now, in this part of the test you are going to talk together. Here are some pictures that show different kinds of pets. Do you like these different kinds of pets? Say why or why not.", "image": "images/a2-speaking-p2/s16.jpg", "alt": "Picture 1: A dog. Picture 2: A kitten. Picture 3: A goldfish in a bowl. Picture 4: A small snake in a person’s hand.", "questions": [], "examples": [["Do you like these different kinds of pets? Say why or why not.", ["Candidate A: I like dogs. They’re friendly and you can take them outside. What about you?", "Candidate B: Dogs are nice, but they need a lot of walking. Cats are easier. Do you like cats?", "Candidate A: Cats are okay. Fish are quiet, but a bit boring. Do you have fish?", "Candidate B: No. Snakes are interesting, but I’m not sure I’d want one. What do you think?", "Candidate A: Snakes are a bit scary for me. I think dogs are the best of these."]]]},
        {"kind": "speaking", "label": "Kinds of pets", "prompt": "Phase 2: answer the examiner’s questions", "passage": "After you have talked together, the examiner asks you both some questions.", "questions": ["(To Candidate A) Which of these kinds of pets do you like best? (Why?)", "(To Candidate B) And you? Which of these kinds of pets do you like best? (Why?)", "(To Candidate B) Do you prefer furry pets or non-furry pets? (Why?)", "(To Candidate A) And what about you? Do you prefer furry pets or non-furry pets? (Why?)", "(To Candidate A) What kind of pet would you like to have? (Why?)", "(To Candidate B) And you? What kind of pet would you like to have? (Why?)"], "examples": [["1. Which of these kinds of pets do you like best? (Why?)", ["Dogs. You can play with them and they’re good company."]], ["2. And you? Which of these kinds of pets do you like best? (Why?)", ["Cats. They don’t need as much attention."]], ["3. Do you prefer furry pets or non-furry pets? (Why?)", ["Furry ones. They’re nicer to touch."]], ["4. And what about you? Do you prefer furry pets or non-furry pets? (Why?)", ["Non-furry. Less hair around the house."]], ["5. What kind of pet would you like to have? (Why?)", ["A dog. I’d take it for walks after school."]], ["6. And you? What kind of pet would you like to have? (Why?)", ["A cat, or maybe a fish. Something small."]]]}
      ],
      "1.17": [
        {"kind": "speaking", "label": "Seasons of the year", "prompt": "Phase 1: talk together for 1–2 minutes", "passage": "Now, in this part of the test you are going to talk together. Here are some pictures that show different seasons of the year. Talk about these seasons. Say if you like them or not and why.", "image": "images/a2-speaking-p2/s17.jpg", "alt": "Picture 1: A person skiing in the snow. Picture 2: White flowers in a wood. Picture 3: A beach with a parasol. Picture 4: A tree with autumn leaves.", "questions": [], "examples": [["Talk about these seasons. Say if you like them or not and why.", ["Candidate A: Summer is nice. The beach looks good and there’s no school. What about you?", "Candidate B: Summer is good, but it gets too hot sometimes. I like spring better. The flowers are pretty. Do you like spring?", "Candidate A: Spring is okay. Winter is cold, but skiing looks fun. Do you ski?", "Candidate B: Not really. Autumn is nice too — the trees look good. What do you think?", "Candidate A: Autumn is fine. I think summer is still the best though."]]]},
        {"kind": "speaking", "label": "Seasons of the year", "prompt": "Phase 2: answer the examiner’s questions", "passage": "After you have talked together, the examiner asks you both some questions.", "questions": ["(To Candidate A) Which of these seasons do you like best? (Why?)", "(To Candidate B) And you? Which of these seasons do you like best? (Why?)", "(To Candidate B) Do you prefer hot seasons or cold seasons? (Why?)", "(To Candidate A) And what about you? Do you prefer hot seasons or cold seasons? (Why?)", "(To Candidate A) What do you usually do in your favourite season? (Why?)", "(To Candidate B) And you? What do you usually do in your favourite season? (Why?)"], "examples": [["1. Which of these seasons do you like best? (Why?)", ["Summer. More free time and the weather is better."]], ["2. And you? Which of these seasons do you like best? (Why?)", ["Spring. It’s not too hot and everything looks fresh."]], ["3. Do you prefer hot seasons or cold seasons? (Why?)", ["Hot ones. I don’t like wearing a lot of clothes."]], ["4. And what about you? Do you prefer hot seasons or cold seasons? (Why?)", ["Cold. Hot weather makes me tired."]], ["5. What do you usually do in your favourite season? (Why?)", ["Go outside more — park, friends, sometimes the beach."]], ["6. And you? What do you usually do in your favourite season? (Why?)", ["Walk around and take photos. Not much else."]]]}
      ],
      "1.18": [
        {"kind": "speaking", "label": "Ways of learning English", "prompt": "Phase 1: talk together for 1–2 minutes", "passage": "Now, in this part of the test you are going to talk together. Here are some pictures that show different ways of learning English. Talk about these ways of learning English. Say if you like them or not and why.", "image": "images/a2-speaking-p2/s18.jpg", "alt": "Picture 1: Big Ben and the Houses of Parliament in London. Picture 2: A person watching a lesson on a laptop. Picture 3: Students and a teacher in a classroom. Picture 4: A woman listening with headphones.", "questions": [], "examples": [["Talk about these ways of learning English. Say if you like them or not and why.", ["Candidate A: Studying in a classroom is normal. You have a teacher. What about you?", "Candidate B: The classroom is fine, but online lessons are easier. You can do them at home. Do you do online lessons?", "Candidate A: Sometimes. Listening with headphones is good for pronunciation. Do you listen to English?", "Candidate B: A bit. Going to England looks interesting, but expensive. What do you think?", "Candidate A: Studying abroad would be good if you can. I think the classroom or online lessons are the most practical."]]]},
        {"kind": "speaking", "label": "Ways of learning English", "prompt": "Phase 2: answer the examiner’s questions", "passage": "After you have talked together, the examiner asks you both some questions.", "questions": ["(To Candidate A) Which of these ways of learning English do you like best? (Why?)", "(To Candidate B) And you? Which of these ways of learning English do you like best? (Why?)", "(To Candidate B) Do you prefer learning English alone or with other people? (Why?)", "(To Candidate A) And what about you? Do you prefer learning English alone or with other people? (Why?)", "(To Candidate A) How do you usually learn English? (Why?)", "(To Candidate B) And you? How do you usually learn English? (Why?)"], "examples": [["1. Which of these ways of learning English do you like best? (Why?)", ["Online lessons. You can do them when you want."]], ["2. And you? Which of these ways of learning English do you like best? (Why?)", ["Listening with headphones. It’s easy and you can do it anywhere."]], ["3. Do you prefer learning English alone or with other people? (Why?)", ["With other people. It’s more interesting."]], ["4. And what about you? Do you prefer learning English alone or with other people? (Why?)", ["Alone. I can go at my own speed."]], ["5. How do you usually learn English? (Why?)", ["At school, and sometimes online at home."]], ["6. And you? How do you usually learn English? (Why?)", ["School and listening to things. Not much else."]]]}
      ],
      "1.19": [
        {"kind": "speaking", "label": "Household chores", "prompt": "Phase 1: talk together for 1–2 minutes", "passage": "Now, in this part of the test you are going to talk together. Here are some pictures that show different household chores. Talk about these household chores. Say if you like doing them or not and why.", "image": "images/a2-speaking-p2/s19.jpg", "alt": "Picture 1: A person vacuuming the floor. Picture 2: A woman washing the dishes. Picture 3: A woman loading a washing machine. Picture 4: A man cleaning a window.", "questions": [], "examples": [["Talk about these household chores. Say if you like doing them or not and why.", ["Candidate A: Washing dishes isn’t too bad. You can listen to music. What about you?", "Candidate B: Washing dishes is okay. Vacuuming is worse — it’s noisy. Do you vacuum?", "Candidate A: Sometimes. Doing laundry is simple, but folding takes time. Do you do laundry?", "Candidate B: Not often. Cleaning windows is boring. What do you think?", "Candidate A: Windows are fine if someone else does them. I think vacuuming is the one I like least."]]]},
        {"kind": "speaking", "label": "Household chores", "prompt": "Phase 2: answer the examiner’s questions", "passage": "After you have talked together, the examiner asks you both some questions.", "questions": ["(To Candidate A) Which of these household chores do you dislike the most? (Why?)", "(To Candidate B) And you? Which of these household chores do you dislike the most? (Why?)", "(To Candidate B) Do you prefer cleaning chores or washing chores? (Why?)", "(To Candidate A) And what about you? Do you prefer cleaning chores or washing chores? (Why?)", "(To Candidate A) What household chores do you usually do at home? (Why?)", "(To Candidate B) And you? What household chores do you usually do at home? (Why?)"], "examples": [["1. Which of these household chores do you dislike the most? (Why?)", ["Vacuuming. It’s loud and takes time."]], ["2. And you? Which of these household chores do you dislike the most? (Why?)", ["Washing dishes when there’s a lot. It takes forever."]], ["3. Do you prefer cleaning chores or washing chores? (Why?)", ["Cleaning. At least you can see the result."]], ["4. And what about you? Do you prefer cleaning chores or washing chores? (Why?)", ["Washing. It’s more straightforward."]], ["5. What household chores do you usually do at home? (Why?)", ["Wash dishes and sometimes vacuum. My parents do the rest."]], ["6. And you? What household chores do you usually do at home? (Why?)", ["Put my clothes in the washing machine and tidy my room. Not much more."]]]}
      ],
      "1.20": [
        {"kind": "speaking", "label": "Places to eat", "prompt": "Phase 1: talk together for 1–2 minutes", "passage": "Now, in this part of the test you are going to talk together. Here are some pictures that show different places to eat. Talk about these places to eat. Say if you like them or not and why.", "image": "images/a2-speaking-p2/s20.jpg", "alt": "Picture 1: A family eating at home. Picture 2: Children eating in a school canteen. Picture 3: A waiter serving people in a restaurant. Picture 4: A couple having a picnic in a park.", "questions": [], "examples": [["Talk about these places to eat. Say if you like them or not and why.", ["Candidate A: Eating at home is fine. The food is what you’re used to. What about you?", "Candidate B: Home is okay, but restaurants are nicer for special days. Do you go to restaurants?", "Candidate A: Sometimes. The school canteen is not great. The food is basic. Do you eat at school?", "Candidate B: Not if I can help it. Picnics are nice in good weather. What do you think?", "Candidate A: Picnics are good if it’s sunny. I think home is the easiest most of the time."]]]},
        {"kind": "speaking", "label": "Places to eat", "prompt": "Phase 2: answer the examiner’s questions", "passage": "After you have talked together, the examiner asks you both some questions.", "questions": ["(To Candidate A) Which of these places to eat do you like best? (Why?)", "(To Candidate B) And you? Which of these places to eat do you like best? (Why?)", "(To Candidate B) Do you prefer eating out or eating at home? (Why?)", "(To Candidate A) And what about you? Do you prefer eating out or eating at home? (Why?)", "(To Candidate A) Where do you usually eat your meals? (Why?)", "(To Candidate B) And you? Where do you usually eat your meals? (Why?)"], "examples": [["1. Which of these places to eat do you like best? (Why?)", ["At home. It’s cheaper and I know the food."]], ["2. And you? Which of these places to eat do you like best? (Why?)", ["Restaurants. The food is usually better."]], ["3. Do you prefer eating out or eating at home? (Why?)", ["Eating out sometimes. It’s a change."]], ["4. And what about you? Do you prefer eating out or eating at home? (Why?)", ["At home. Eating out costs money."]], ["5. Where do you usually eat your meals? (Why?)", ["At home with my family. School lunch is not great."]], ["6. And you? Where do you usually eat your meals? (Why?)", ["At home mostly. Sometimes a picnic if the weather is good."]]]}
      ]
    }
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
