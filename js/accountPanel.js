import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import { auth } from "./firebase.js";

let isLoggedIn = false;

onAuthStateChanged(auth, (user) => {
  isLoggedIn = !!user;
});

export function initAccountPanel() {
  const icon = document.getElementById("account-icon");
  const panel = document.getElementById("account-panel");
  const dropdown = document.getElementById("account-dropdown");

  // ICON CLICK
  icon.onclick = () => {
    if (isLoggedIn) {
      dropdown.classList.toggle("hidden");
    } else {
      panel.classList.remove("hidden");
    }
  };

  // LOGIN BUTTON
  const loginBtn = document.getElementById("login-btn");
  const loginEmail = document.getElementById("login-email");
  const loginPassword = document.getElementById("login-password");

  loginBtn.onclick = async () => {
    try {
      await signInWithEmailAndPassword(auth, loginEmail.value, loginPassword.value);

      // ⭐ Close login panel after login
      panel.classList.add("hidden");
      dropdown.classList.add("hidden");

    } catch (err) {
      console.error(err);
    }
  };

  // LOGOUT BUTTON
  document.getElementById("logout-btn").onclick = async () => {
    await signOut(auth);

    // ⭐ Close dropdown after logout
    dropdown.classList.add("hidden");
    panel.classList.add("hidden");
  };
}
