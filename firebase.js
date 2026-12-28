import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyA2qt2pbC50V7mT0f1Rxp8g0_iaUr9jvsg",
  authDomain: "smart-school-results.firebaseapp.com",
  projectId: "smart-school-results",
  storageBucket: "smart-school-results.firebasestorage.app",
  messagingSenderId: "128136014633",
  appId: "1:128136014633:web:88790aa00c181a04526538",
  measurementId: "G-QFYKN9TCSL"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
