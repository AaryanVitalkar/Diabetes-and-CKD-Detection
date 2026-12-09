// ═══════════════════════════════════════════════════════════
//  PATIENT PROFILE — Live Firestore Data Loader
//  BreathSense AI
// ═══════════════════════════════════════════════════════════

import { auth, db } from "./firebase-config.js";
import { onAuthStateChanged }  from "https://www.gstatic.com/firebasejs/10.8.1/firebase-auth.js";
import { doc, getDoc }         from "https://www.gstatic.com/firebasejs/10.8.1/firebase-firestore.js";

// ──────────────────────────────────────────
// AUTH STATE LISTENER → FETCH & POPULATE
// ──────────────────────────────────────────

onAuthStateChanged(auth, async (user) => {
  if (!user) {
    // No user is signed in — redirect to home page (login).
    console.log("[Profile] No authenticated user detected. Redirecting to login.");
    return;
  }

  console.log("[Profile] User detected:", user.uid);

  try {
    // ── Fetch patient document from Firestore ──
    const patientRef = doc(db, "patients", user.uid);
    const patientSnap = await getDoc(patientRef);

    if (!patientSnap.exists()) {
      console.warn("[Profile] No patient document found for UID:", user.uid);
      return;
    }

    const data = patientSnap.data();
    console.log("[Profile] Patient data loaded:", data);

    // ── Helper: safely set an element's text content ──
    const setEl = (id, value) => {
      const el = document.getElementById(id);
      if (el) {
        el.innerText = value || "N/A";
      } else {
        console.warn(`[Profile] Element #${id} not found in DOM.`);
      }
    };

    // ── Populate Profile Page (exact IDs from HTML) ──

    // Full Name: combine firstName + lastName
    const fullName = `${data.firstName || ""} ${data.lastName || ""}`.trim();
    setEl("profile-name", fullName || "Patient");

    // Patient ID: display the Firebase Auth UID (shortened)
    const shortId = `PAT-${user.uid.substring(0, 8).toUpperCase()}`;
    setEl("profile-id", shortId);

    // Avatar Letter: first letter of firstName
    const avatarLetter = document.getElementById("profile-avatar-letter");
    if (avatarLetter && data.firstName) {
      avatarLetter.innerText = data.firstName[0].toUpperCase();
    }

    // Remaining fields
    setEl("profile-email", data.email);
    setEl("profile-contact", data.contact);
    setEl("profile-blood", data.bloodGroup);
    setEl("profile-address", data.address);
    setEl("profile-emergency-name", data.emergencyName);
    setEl("profile-emergency-phone", data.emergencyPhone);

    // Format Date of Birth nicely
    if (data.dob) {
      const dobDate = new Date(data.dob);
      const formattedDob = dobDate.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
      });
      setEl("profile-dob", formattedDob);
    } else {
      setEl("profile-dob", "N/A");
    }

    // ── Also update Dashboard welcome name ──
    setEl("dashboard-patient-name", data.firstName || "Patient");

  } catch (error) {
    console.error("[Profile] Error fetching patient data:", error);
  }
});
