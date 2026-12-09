// ═══════════════════════════════════════════════════════════
//  FIREBASE CONFIGURATION TEMPLATE — BreathSense AI
//  Copy this file to firebase-config.js and fill in your own
//  Firebase project credentials.
// ═══════════════════════════════════════════════════════════

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-app.js";
import { getAuth }       from "https://www.gstatic.com/firebasejs/10.8.1/firebase-auth.js";
import { getFirestore }  from "https://www.gstatic.com/firebasejs/10.8.1/firebase-firestore.js";

// Firebase project configuration
const firebaseConfig = {
  apiKey: "YOUR_FIREBASE_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.firebasestorage.app",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize and export Firebase services
export const auth = getAuth(app);
export const db   = getFirestore(app);
