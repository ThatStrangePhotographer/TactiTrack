// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBVzWu68wsX5qXCS996-t4m5-QJWn6X5b8",
  authDomain: "tactitrack-d7f40.firebaseapp.com",
  projectId: "tactitrack-d7f40",
  storageBucket: "tactitrack-d7f40.firebasestorage.app",
  messagingSenderId: "418511797708",
  appId: "1:418511797708:web:05ffc7b24dc8bd56eef169",
  measurementId: "G-20FY6BE87T"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };