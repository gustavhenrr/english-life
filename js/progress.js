/* ------------------------------------------------------------------
   PROGRESS IN THE ACCOUNT (table public.progress, one row per set)
   The page always works from the copy in this browser. This file sends what changed here to the account
   and brings what changed on other devices. Without connection, or before the table exists, nothing is lost:
   the changes wait in the browser until the next visit.
------------------------------------------------------------------- */
const SYNC_PAGE = 1000;       // rows read at a time (the limit of the server)
const SYNC_CHUNK = 200;       // rows sent at a time
const SYNC_MAX_SIZE = 40000;  // same limit as in the table

let syncRunning = null;
let syncAgain = false;
let syncTimer = 0;
let syncLast = 0;

function syncUserId() {
  const session = savedSession();
  return session ? session.user.id : null;
}

/* What the account and this browser had in common the last time:
   slots[id] = { v: time of the row in the account, h: code of its content, sent: code of a change on its way }
   pulled = time of the newest row already read */
function readSyncMemory(uid) {
  try {
    const memory = JSON.parse(localStorage.getItem("english-exam-sync-v1:" + uid));
    if (memory && memory.slots) return memory;
  } catch (e) { /* unreadable: start again */ }
  return { pulled: "", slots: {} };
}

function writeSyncMemory(uid, memory) {
  localStorage.setItem("english-exam-sync-v1:" + uid, JSON.stringify(memory));
}

/* When a set changed in two places, the one with more done is kept, so progress is never lost */
function amountDone(items) {
  return items.reduce((sum, item) => sum + (item.done ? 1000 : 0) + (item.given !== undefined ? 1 : 0), 0);
}

/* Every row of this account changed since the last visit, one minute before included */
async function pullProgress(uid, pulled) {
  const rows = [];
  for (;;) {
    let query = authClient.from("progress").select("level,paper,slot,items,updated_at").eq("user_id", uid);
    if (pulled) query = query.gte("updated_at", new Date(new Date(pulled).getTime() - 60000).toISOString());
    const { data, error } = await query
      .order("updated_at").order("level").order("paper").order("slot")
      .range(rows.length, rows.length + SYNC_PAGE - 1);
    if (error) throw error;
    rows.push(...data);
    if (data.length < 100) return rows;
  }
}

/* Puts the rows of the account in this browser. Returns the ids of the sets that changed here */
function takeRows(uid, rows) {
  const memory = readSyncMemory(uid);
  const data = readSaved();
  const local = slotTexts(data);
  const changed = [];
  rows.forEach(row => {
    const id = slotId(row.level, row.paper, row.slot);
    const base = memory.slots[id];
    if (row.updated_at > memory.pulled) memory.pulled = row.updated_at;
    if (base && base.v === row.updated_at) return;
    const items = Array.isArray(row.items) ? row.items : [];
    const code = textCode(stableText(items));
    const here = local.get(id);
    const own = base && base.sent === code;   // our own change: it arrived, but the page closed before the answer came
    const touched = here !== undefined && (base ? textCode(here) !== base.h : here !== "[]");
    memory.slots[id] = { v: row.updated_at, h: code };
    if (here !== undefined && textCode(here) === code) return;
    if (touched && (own || amountDone(slotOf(data, id)) >= amountDone(items))) return;   // sent in the next step
    putSlot(data, id, items);
    changed.push(id);
  });
  if (changed.length) localStorage.setItem(storeKey(), JSON.stringify(data));
  writeSyncMemory(uid, memory);
  return changed;
}

/* Sends the sets that changed in this browser */
async function pushProgress(uid) {
  const memory = readSyncMemory(uid);
  const data = readSaved();
  const waiting = [];
  slotTexts(data).forEach((text, id) => {
    const base = memory.slots[id];
    const code = textCode(text);
    if (base ? base.h === code : text === "[]") return;
    const [level, paper, slot] = id.split("|");
    if (!EXAMS[level] || !/^[0-3]$/.test(paper) || !/^[0-9](\.[1-9][0-9]?)?$/.test(slot)) return;
    // The database refuses the character \u0000
    const items = JSON.parse(text.replace(/\\u0000/g, ""));
    // The database adds spaces when it measures the size, so some room is left
    if (new Blob([text]).size > SYNC_MAX_SIZE * 0.9) return;
    waiting.push({ id, code, row: { user_id: uid, level, paper: Number(paper), slot, items } });
  });

  const send = async group => {
    const before = readSyncMemory(uid);
    group.forEach(({ id, code }) => { before.slots[id] = { ...(before.slots[id] || { v: "", h: "" }), sent: code }; });
    writeSyncMemory(uid, before);
    const { data: saved, error } = await authClient.from("progress")
      .upsert(group.map(change => change.row), { onConflict: "user_id,level,paper,slot" })
      .select("level,paper,slot,updated_at");
    if (error) {
      // One bad row must not hold the others back
      if (!/^2[23]/.test(error.code || "")) throw error;
      if (group.length > 1) for (const change of group) await send([change]);
      return;
    }
    const after = readSyncMemory(uid);
    const times = new Map(saved.map(row => [slotId(row.level, row.paper, row.slot), row.updated_at]));
    group.forEach(({ id, code }) => { if (times.has(id)) after.slots[id] = { v: times.get(id), h: code }; });
    writeSyncMemory(uid, after);
  };
  for (let i = 0; i < waiting.length; i += SYNC_CHUNK) await send(waiting.slice(i, i + SYNC_CHUNK));
}

async function runSync() {
  const uid = syncUserId();
  if (!authClient || !uid) return;
  const rows = await pullProgress(uid, readSyncMemory(uid).pulled);
  if (syncUserId() !== uid) return;   // another account signed in meanwhile
  const shown = showSlots(takeRows(uid, rows));
  if (shown.length) window.dispatchEvent(new CustomEvent("progresschange", { detail: shown }));
  await pushProgress(uid);
}

/* One at a time, also between tabs of the same browser */
function syncProgress() {
  clearTimeout(syncTimer);
  syncTimer = 0;
  if (syncRunning) { syncAgain = true; return syncRunning; }
  syncLast = Date.now();
  const work = async () => {
    do { syncAgain = false; await runSync(); } while (syncAgain);
  };
  syncRunning = (navigator.locks ? navigator.locks.request("english-exam-sync", work) : work())
    .catch(() => { syncAgain = false; /* no connection or no table yet: it stays in this browser */ })
    .finally(() => { syncRunning = null; });
  return syncRunning;
}

window.addEventListener("progresssaved", () => {
  clearTimeout(syncTimer);
  syncTimer = setTimeout(syncProgress, 1200);
});
document.addEventListener("visibilitychange", () => {
  // Leaving: send now. Coming back: see what changed on other devices
  if (document.visibilityState === "hidden" ? syncTimer : Date.now() - syncLast > 20000) syncProgress();
});
window.addEventListener("online", syncProgress);
syncProgress();
