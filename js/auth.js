import { auth, db } from "./firebase.js";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

import {
  doc,
  setDoc,
  getDoc
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";


// -----------------------------
// EMAIL SIGN UP
// -----------------------------
export async function signUpEmail(email, password) {
  const userCred = await createUserWithEmailAndPassword(auth, email, password);

  await setDoc(doc(db, "users", userCred.user.uid), {
    email,
    subscription: "free",
    createdAt: Date.now()
  });

  return userCred.user;
}


// -----------------------------
// EMAIL LOGIN
// -----------------------------
export async function loginEmail(email, password) {
  return signInWithEmailAndPassword(auth, email, password);
}


// -----------------------------
// GOOGLE SIGN IN
// -----------------------------
export async function signInGoogle() {
  const provider = new GoogleAuthProvider();
  const result = await signInWithPopup(auth, provider);

  const user = result.user;
  const ref = doc(db, "users", user.uid);
  const snap = await getDoc(ref);

  if (!snap.exists()) {
    await setDoc(ref, {
      email: user.email,
      subscription: "free",
      createdAt: Date.now()
    });
  }

  return user;
}


// -----------------------------
// AUTH STATE LISTENER
// -----------------------------
export function watchAuth(callback) {
  onAuthStateChanged(auth, callback);
}


// -----------------------------
// LOG OUT  ⭐ NEW
// -----------------------------
export async function logoutUser() {
  return signOut(auth);
}
