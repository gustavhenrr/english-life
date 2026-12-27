renderSidebar(null);

const profile = currentProfile();
let pendingPhoto = undefined; // undefined: keep, null: remove, string: new photo

function showAvatar(photo) {
  const preview = $("avatar-preview");
  if (photo) {
    preview.innerHTML = `<img src="${photo}" alt="" style="width:100%;height:100%;border-radius:50%;object-fit:cover">`;
    preview.style.background = "none";
  } else {
    preview.innerHTML = "";
    preview.style.background = "";
    preview.textContent = (profile.name || "?").charAt(0).toUpperCase();
  }
}

function setMessage(id, text) {
  const el = $(id);
  el.textContent = text;
  el.hidden = false;
}

function hideMessages() {
  $("error").hidden = true;
  $("ok").hidden = true;
}

$("name").value = profile.name;
$("email").textContent = profile.email || "";
showAvatar(profile.photo);
fetchPlan().then(plan => {
  $("plan").textContent = PLAN_LABELS[plan];
  const up = $("upgrade");
  if (plan !== "plus") {
    up.href = "assinar.html";
    up.hidden = false;
  }
});

$("photo").onchange = async e => {
  hideMessages();
  const file = e.target.files[0];
  if (!file) return;
  if (file.size > 8 * 1024 * 1024) {
    return setMessage("error", "Choose an image up to 8 MB.");
  }
  try {
    pendingPhoto = await resizePhoto(file);
    showAvatar(pendingPhoto);
  } catch (err) {
    setMessage("error", err.message);
  }
};

$("remove-photo").onclick = () => {
  hideMessages();
  pendingPhoto = null;
  $("photo").value = "";
  showAvatar(null);
};

$("save").onclick = async () => {
  hideMessages();
  const name = $("name").value.trim();
  if (!name) return setMessage("error", "Enter a name.");
  const changes = { name };
  if (pendingPhoto !== undefined) changes.photo = pendingPhoto;
  try {
    await saveProfile(changes);
  } catch (err) {
    return setMessage("error", err.message);
  }
  pendingPhoto = undefined;
  renderSidebar(null);
  setMessage("ok", "Saved.");
};
