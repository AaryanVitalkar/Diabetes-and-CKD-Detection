// ═══════════════════════════════════════════════════════════
//  PATIENT REGISTRATION — Firebase Auth + Firestore
//  BreathSense AI
// ═══════════════════════════════════════════════════════════

import { auth, db } from "./firebase-config.js";
import { createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-auth.js";
import { doc, setDoc, serverTimestamp }    from "https://www.gstatic.com/firebasejs/10.8.1/firebase-firestore.js";

// ──────────────────────────────────────────
// REGISTRATION FORM HANDLER
// ──────────────────────────────────────────

const registerForm = document.getElementById("register-form");

registerForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  e.stopImmediatePropagation(); // Prevent the old app.js handler from also firing

  // ── Capture all input values ──
  const firstName      = document.getElementById("reg-first-name").value.trim();
  const lastName       = document.getElementById("reg-last-name").value.trim();
  const dob            = document.getElementById("reg-dob").value;
  const contact        = document.getElementById("reg-contact").value.trim();
  const address        = document.getElementById("reg-address").value.trim();
  const email          = document.getElementById("reg-email").value.trim();
  const bloodGroup     = document.getElementById("reg-blood-group").value;
  const emergencyName  = document.getElementById("reg-emergency-name").value.trim();
  const emergencyPhone = document.getElementById("reg-emergency-phone").value.trim();
  const password       = document.getElementById("reg-password").value;
  const confirmPassword = document.getElementById("reg-confirm-password").value;

  // ── Basic validation ──
  if (!firstName || !lastName || !email || !password) {
    alert("Please fill in all required fields (First Name, Last Name, Email, Password).");
    return;
  }

  if (password !== confirmPassword) {
    alert("Passwords do not match. Please re-enter.");
    return;
  }

  if (password.length < 6) {
    alert("Password must be at least 6 characters.");
    return;
  }

  // ── Disable button during submission ──
  const submitBtn = document.getElementById("register-submit-btn");
  submitBtn.disabled = true;
  const originalHTML = submitBtn.innerHTML;
  submitBtn.innerHTML = '<span class="spinner-inline"></span> Registering...';

  try {
    // ── Step 1: Create Firebase Auth account ──
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    // ── Step 2: Save patient profile to Firestore ──
    // Uses user.uid as the document ID in the "patients" collection
    await setDoc(doc(db, "patients", user.uid), {
      firstName,
      lastName,
      dob,
      contact,
      address,
      email,
      bloodGroup,
      emergencyName,
      emergencyPhone,
      uid: user.uid,
      createdAt: serverTimestamp(),
    });

    // ── Success ──
    alert("🎉 Registration successful! Please login to continue.");
    registerForm.reset();

    // Redirect: switch to login tab (SPA) or navigate to login.html
    // Since this is a SPA, switch to the login tab
    const loginTab = document.querySelector('[data-auth-tab="login"]');
    if (loginTab) loginTab.click();

  } catch (error) {
    console.error("[Firebase Registration Error]", error);

    // User-friendly error messages
    let message = "Registration failed. Please try again.";
    switch (error.code) {
      case "auth/email-already-in-use":
        message = "This email is already registered. Please login instead.";
        break;
      case "auth/invalid-email":
        message = "Invalid email address format.";
        break;
      case "auth/weak-password":
        message = "Password is too weak. Use at least 6 characters.";
        break;
      case "auth/operation-not-allowed":
        message = "Email/Password sign-up is not enabled. Contact admin.";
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
