import { auth, db } from "./firebase.js";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/13.0.0/firebase-auth.js";

import {
  doc,
  setDoc,
  getDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.0.0/firebase-firestore.js";

// Display messages on the page
function showMessage(message, isError = false) {
  const box = document.getElementById("authMessage");

  if (box) {
    box.textContent = message;
    box.className = isError
      ? "alert alert-danger"
      : "alert alert-success";
    box.classList.remove("d-none");
  } else {
    alert(message);
  }
}

// REGISTER NEW STUDENT
const registerForm = document.getElementById("registerForm");

if (registerForm) {
  registerForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const name = document.getElementById("registerName")?.value.trim();
    const email = document.getElementById("registerEmail")?.value.trim();
    const password = document.getElementById("registerPassword")?.value;

    if (!name || !email || !password) {
      showMessage("Please fill in all fields.", true);
      return;
    }

    try {
      const result = await createUserWithEmailAndPassword(
        auth, email, password
      );

      await setDoc(doc(db, "users", result.user.uid), {
        uid: result.user.uid,
        name: name,
        email: result.user.email,
        preferredLanguage: "en",
        education: "",
        createdAt: serverTimestamp()
      });

      window.location.href = "dashboard.html";
    } catch (error) {
      console.error(error);
      showMessage(getErrorMessage(error), true);
    }
  });
}

// LOGIN EXISTING STUDENT
const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const email = document.getElementById("loginEmail")?.value.trim();
    const password = document.getElementById("loginPassword")?.value;

    if (!email || !password) {
      showMessage("Enter your email and password.", true);
      return;
    }

    try {
      await signInWithEmailAndPassword(auth, email, password);
      window.location.href = "dashboard.html";
    } catch (error) {
      console.error(error);
      showMessage(getErrorMessage(error), true);
    }
  });
}

// FRIENDLY ERROR MESSAGES
function getErrorMessage(error) {
  const messages = {
    "auth/email-already-in-use": "This email is already registered.",
    "auth/invalid-email": "Please enter a valid email.",
    "auth/weak-password": "Password must be at least 6 characters.",
    "auth/invalid-credential": "Incorrect email or password.",
    "auth/network-request-failed": "Check your internet connection."
  };

  return messages[error.code] || "Something went wrong. Please try again.";
}

// PROTECT DASHBOARD, PROFILE AND OPPORTUNITIES
onAuthStateChanged(auth, (user) => {
  const page = window.location.pathname.split("/").pop().toLowerCase();

  const protectedPages = [
    "dashboard.html",
    "profile.html",
    "opportunities.html"
  ];

  if (!user && protectedPages.includes(page)) {
    window.location.replace("login.html");
    return;
  }

  if (user) {
    const emailElement = document.getElementById("currentUserEmail");
    if (emailElement) {
      emailElement.textContent = user.email || "";
    }

    const nameElement = document.getElementById("currentUserName");

    if (nameElement) {
      getDoc(doc(db, "users", user.uid))
        .then((snapshot) => {
          if (snapshot.exists()) {
            nameElement.textContent =
              snapshot.data().name || user.email;
          }
        })
        .catch(console.error);
    }
  }
});

// LOGOUT
window.logoutUser = async function () {
  try {
    await signOut(auth);
    window.location.replace("login.html");
  } catch (error) {
    console.error(error);
    showMessage("Unable to log out. Please try again.", true);
  }
};