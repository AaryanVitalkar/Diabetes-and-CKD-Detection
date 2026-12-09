// ═══════════════════════════════════════════════════════════
//  PATIENT LOGIN — Firebase Authentication
//  BreathSense AI
// ═══════════════════════════════════════════════════════════

import { auth } from "./firebase-config.js";
import { signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-auth.js";

// ──────────────────────────────────────────
// LOGIN FORM HANDLER
// ──────────────────────────────────────────

const loginForm = document.getElementById("login-form");

loginForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  e.stopImmediatePropagation(); // Block any old handler in app.js from firing

  const email = document.getElementById("login-email").value.trim();
  const password = document.getElementById("login-password").value;

  // ── Basic field check ──
  if (!email || !password) {
    alert("Please enter both email and password.");
    return;
  }

  // ── Disable button during auth ──
  const submitBtn = document.getElementById("login-submit-btn");
  submitBtn.disabled = true;
  const originalHTML = submitBtn.innerHTML;
  submitBtn.innerHTML = '<span class="spinner-inline"></span> Logging in...';

  try {
    // ── Strictly await Firebase Auth ──
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    console.log("[Login] Firebase Auth success. UID:", user.uid);

    // ── Success: redirect to dashboard ──
    // This line ONLY executes if signInWithEmailAndPassword resolved successfully.
    loginForm.reset();

    // SPA navigation — switch to dashboard
    // navigateTo is defined in app.js (global scope)
    if (typeof navigateTo === "function") {
      // Also mark logged-in state for the SPA's own auth guards
      if (typeof setLoggedIn === "function") setLoggedIn(true);
      if (typeof updateAuthUI === "function") updateAuthUI();
      navigateTo("dashboard");
    } else {
      // Fallback: hard redirect if navigateTo isn't available
      window.location.href = "index.html";
    }

  } catch (error) {
    // ── Firebase threw an error — NO redirection happens ──
    console.error("[Login] Firebase Auth error:", error.code, error.message);

    // User-friendly messages for common error codes
    let message = "Invalid Email or Password. Please try again.";
    switch (error.code) {
      case "auth/user-not-found":
        message = "No account found with this email. Please register first.";
        break;
      case "auth/wrong-password":
        message = "Incorrect password. Please try again.";
        break;
      case "auth/invalid-email":
        message = "Invalid email address format.";
        break;
      case "auth/user-disabled":
        message = "This account has been disabled. Contact support.";
        break;
      case "auth/too-many-requests":
        message = "Too many failed attempts. Please try again later.";
        break;
      case "auth/invalid-credential":
        message = "Invalid Email or Password. Please try again.";
        break;
    }
    alert("⚠️ " + message);

  } finally {
    submitBtn.disabled = false;
    submitBtn.innerHTML = originalHTML;
    // Re-create Lucide icons inside the button
    if (typeof lucide !== "undefined") {
      lucide.createIcons({ nodes: [submitBtn] });
    }
  }
});
