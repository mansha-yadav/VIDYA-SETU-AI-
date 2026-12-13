
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.0.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/13.0.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/13.0.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDh9hl-oI4XSHsc6BqjjG1mxccsqEUUb6I",
  authDomain: "siksha-sathi.firebaseapp.com",
  projectId: "siksha-sathi",
  storageBucket: "siksha-sathi.firebasestorage.app",
  messagingSenderId: "803663354945",
  appId: "1:803663354945:web:3c9131ef4d19fe7bc93ac0",
  measurementId: "G-L5VKHJRSQZ"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);