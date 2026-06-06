import {
  signUpEmail,
  loginEmail,
  signInGoogle,
  watchAuth,
  logoutUser
} from "./auth.js";

export function initAuthUI() {

  // SIGN UP
  document.getElementById("signup-btn").onclick = async () => {
    const email = document.getElementById("signup-email").value;
    const password = document.getElementById("signup-password").value;
    await signUpEmail(email, password);
  };

  // LOGIN
  document.getElementById("login-btn").onclick = async () => {
    const email = document.getElementById("login-email").value;
    const password = document.getElementById("login-password").value;
    await loginEmail(email, password);
  };

  // GOOGLE LOGIN
  document.getElementById("google-btn").onclick = async () => {
    await signInGoogle();
  };

  // LOGOUT
  document.getElementById("logout-btn").onclick = async () => {
    await logoutUser();
  };

  // AUTH STATE WATCHER
  watchAuth(user => {
  const status    = document.getElementById("auth-status");
  const logoutBtn = document.getElementById("logout-btn");
  const forms     = document.getElementById("auth-forms");

  // ⭐ These two are the important ones
  const panel     = document.getElementById("account-panel");
  const dropdown  = document.getElementById("account-dropdown");

  if (user) {
    // Logged in
    status.innerText = "Logged in as " + user.email;
    logoutBtn.classList.remove("hidden");
    forms.classList.add("hidden");

    // ⭐ Close BOTH UI elements on login/signup
    if (panel)    panel.classList.add("hidden");
    if (dropdown) dropdown.classList.add("hidden");

  } else {
    // Logged out
    status.innerText = "Not logged in";
    logoutBtn.classList.add("hidden");
    forms.classList.remove("hidden");

    // ⭐ Close BOTH UI elements on logout
    if (panel)    panel.classList.add("hidden");
    if (dropdown) dropdown.classList.add("hidden");
  }
});
}
