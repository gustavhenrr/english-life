// Already signed in: go straight to the levels
if (currentUser()) location.replace("index.html");

// Modes: login, signup, forgot (ask for the e-mail), reset (type the code and a new password)
let mode = "login";
const form = $("auth-form");
const error = $("error");
const notice = $("notice");

function setMode(next) {
  mode = next;
  const inAuth = next === "login" || next === "signup";
  $("tabs").hidden = !inAuth;
  $("password-field").hidden = !inAuth;
  $("forgot").hidden = next !== "login";
  $("name-field").hidden = next !== "signup";
  $("photo-field").hidden = next !== "signup";
  $("pw-hint").hidden = next !== "signup";
  $("confirm-field").hidden = next !== "signup";
  $("code-field").hidden = next !== "reset";
  $("new-password-field").hidden = next !== "reset";
  $("reset-hint").hidden = next !== "reset";
  $("back").hidden = inAuth;
  $("submit").textContent = {
    login: "Log in",
    signup: "Create account",
    forgot: "Send code",
    reset: "Set new password and log in"
  }[next];
  $("password").autocomplete = next === "signup" ? "new-password" : "current-password";
  document.querySelectorAll(".auth-tab").forEach(tab => {
    tab.setAttribute("aria-selected", tab.dataset.mode === next ? "true" : "false");
  });
  error.hidden = true;
  notice.hidden = true;
}

function showError(message) {
  error.textContent = message;
  error.hidden = false;
}

function showNotice(message) {
  notice.textContent = message;
  notice.hidden = false;
}

document.querySelectorAll(".auth-tab").forEach(tab => {
  tab.onclick = () => setMode(tab.dataset.mode);
});
$("forgot").onclick = () => setMode("forgot");
$("back").onclick = () => setMode("login");

// Show / hide buttons on every password field
document.querySelectorAll(".pw-toggle").forEach(button => {
  button.onclick = () => {
    const input = $(button.dataset.target);
    const showing = input.type === "password";
    input.type = showing ? "text" : "password";
    button.textContent = showing ? "Hide" : "Show";
  };
});

// Links from the landing page open straight on the sign-up form
if (new URLSearchParams(location.search).get("mode") === "signup") setMode("signup");

// Optional photo at sign-up, resized like on the profile page
let pendingPhoto = null;
function showPhotoPreview() {
  const preview = $("photo-preview");
  if (pendingPhoto) {
    preview.innerHTML = `<img src="${pendingPhoto}" alt="" style="width:100%;height:100%;border-radius:50%;object-fit:cover">`;
    preview.style.background = "none";
  } else {
    preview.innerHTML = "";
    preview.style.background = "";
    preview.textContent = ($("name").value.trim() || "?").charAt(0).toUpperCase();
  }
}
$("name").addEventListener("input", () => { if (!pendingPhoto) showPhotoPreview(); });
$("photo").onchange = async e => {
  error.hidden = true;
  const file = e.target.files[0];
  if (!file) { pendingPhoto = null; showPhotoPreview(); return; }
  if (file.size > 8 * 1024 * 1024) return showError("Choose an image up to 8 MB.");
  try {
    pendingPhoto = await resizePhoto(file);
    showPhotoPreview();
  } catch (err) {
    showError(err.message);
  }
};
showPhotoPreview();

form.onsubmit = async e => {
  e.preventDefault();
  error.hidden = true;
  notice.hidden = true;
  const email = $("username").value.trim().toLowerCase();

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return showError("Enter a valid e-mail address.");
  }

  try {
    if (mode === "forgot") {
      await sendRecoveryCode(email);
      setMode("reset");
      showNotice("If this e-mail has an account, a 6-digit code was sent to it. Enter the code and your new password below.");
      return;
    }

    if (mode === "reset") {
      const code = $("code").value.trim();
      const newPassword = $("new-password").value;
      if (!code) return showError("Enter the code from your e-mail.");
      if (passwordProblem(newPassword)) return showError(passwordProblem(newPassword));
      await resetPasswordWithCode(email, code, newPassword);
      location.replace("index.html");
      return;
    }

    const password = $("password").value;
    const name = $("name").value.trim();
    if (mode === "signup") {
      if (!name) return showError("Enter your name.");
      if (passwordProblem(password)) return showError(passwordProblem(password));
      if ($("confirm").value !== password) return showError("The passwords do not match.");
      const result = await signUp(email, password, name, pendingPhoto);
      if (result.needsConfirmation) {
        // Only when e-mail confirmation is switched on in Supabase
        form.reset();
        pendingPhoto = null;
        showPhotoPreview();
        setMode("login");
        showNotice("Account created. Check your e-mail, open the confirmation link, then log in.");
        return;
      }
    } else {
      await logIn(email, password);
    }
    location.replace("index.html");
  } catch (err) {
    showError(err.message || "Something went wrong. Please try again.");
  }
};
