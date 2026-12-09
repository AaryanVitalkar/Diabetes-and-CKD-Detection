/* ═══════════════════════════════════════════════════════════
   BREATHSENSE AI — APPLICATION LOGIC
   Smart Non-Invasive Diabetes Detection System
   
   This file contains all frontend logic with clearly marked
   placeholder functions for backend/IoT integration.
   ═══════════════════════════════════════════════════════════ */


// ──────────────────────────────────────────────
// TRAINED DECISION TREE MODEL (Client-Side)
// Input order: [age, bmi, ambient_temp, ambient_humidity, acetone_ppm]
// Returns: [P(Normal), P(Diabetic)]
// ──────────────────────────────────────────────
function score(input) {
  var var0;
  if (input[4] <= 1.5649999976158142) {
    if (input[1] <= 29.050000190734863) {
      if (input[0] <= 45.5) {
        if (input[4] <= 0.9150000214576721) {
          var0 = [0.8783269961977186, 0.12167300380228137];
        } else {
          var0 = [0.6971830985915493, 0.3028169014084507];
        }
      } else {
        if (input[4] <= 0.9549999833106995) {
          var0 = [0.6855345911949685, 0.31446540880503143];
        } else {
          var0 = [0.43373493975903615, 0.5662650602409639];
        }
      }
    } else {
      if (input[0] <= 37.5) {
        if (input[4] <= 0.8950000107288361) {
          var0 = [0.8648648648648649, 0.13513513513513514];
        } else {
          var0 = [0.4230769230769231, 0.5769230769230769];
        }
      } else {
        if (input[1] <= 31.5) {
          var0 = [0.4421052631578947, 0.5578947368421052];
        } else {
          var0 = [0.15151515151515152, 0.8484848484848485];
        }
      }
    }
  } else {
    if (input[4] <= 2.524999976158142) {
      if (input[0] <= 48.5) {
        if (input[4] <= 1.7100000381469727) {
          var0 = [0.5625, 0.4375];
        } else {
          var0 = [0.19767441860465115, 0.8023255813953488];
        }
      } else {
        if (input[1] <= 25.75) {
          var0 = [0.15789473684210525, 0.8421052631578947];
        } else {
          var0 = [0.0, 1.0];
        }
      }
    } else {
      if (input[1] <= 38.0) {
        var0 = [0.0, 1.0];
      } else {
        if (input[4] <= 3.125) {
          var0 = [1.0, 0.0];
        } else {
          var0 = [0.0, 1.0];
        }
      }
    }
  }
  return var0;
}



// ──────────────────────────────────────────
// PLACEHOLDER FUNCTIONS FOR BACKEND INTEGRATION
// Replace these with real API calls when connecting
// to your database and ESP32 cloud.
// ──────────────────────────────────────────

/**
 * Placeholder: Save patient registration data to your database.
 * @param {Object} patientData - The form data from registration.
 * @returns {Promise<Object>} - Mock success response.
 */
async function savePatientToDB(patientData) {
  console.log('[DB] savePatientToDB called with:', patientData);
  // TODO: Replace with actual POST to your backend API
  // e.g., await fetch('/api/patients', { method: 'POST', body: JSON.stringify(patientData) });
  return new Promise(resolve => {
    setTimeout(() => resolve({ success: true, patientId: 'PAT-' + Date.now() }), 800);
  });
}

/**
 * Placeholder: Authenticate patient login credentials.
 * @param {string} email - Patient email.
 * @param {string} password - Patient password.
 * @returns {Promise<Object>} - Mock auth response.
 */
async function authenticatePatient(email, password) {
  console.log('[AUTH] authenticatePatient called with:', email);
  // TODO: Replace with actual auth API call
  // e.g., await fetch('/api/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) });
  return new Promise(resolve => {
    setTimeout(() => resolve({ success: true, token: 'mock-jwt-token', name: 'Patient' }), 600);
  });
}

// NOTE: The mock fetchFromCloud() placeholder has been removed.
// Live sensor data is now fetched directly from the Blynk Cloud REST API
// via the event listener on #fetchDataBtn below.

/**
 * Placeholder: Run SVM prediction via backend ML model.
 * @param {Object} inputData - Check-up form parameters.
 * @returns {Promise<Object>} - Mock prediction result.
 */
async function runSVMPrediction(inputData) {
  console.log('[ML] runSVMPrediction called with:', inputData);
  // TODO: Replace with actual ML backend call
  // e.g., await fetch('/api/predict', { method: 'POST', body: JSON.stringify(inputData) });

  // Frontend simulation logic:
  const acetone = parseFloat(inputData.acetone);
  const bmi = parseFloat(inputData.bmi);
  const age = parseInt(inputData.age);

  // Smart simulation: multiple risk factors
  let riskScore = 0;
  if (acetone > 1.8) riskScore += 2;
  if (acetone > 2.5) riskScore += 1;
  if (bmi > 28) riskScore += 2;
  if (bmi > 32) riskScore += 1;
  if (age > 45) riskScore += 1;

  const isDiabetic = riskScore >= 2;
  let riskType = '';
  if (isDiabetic) {
    riskType = acetone > 2.5 ? 'Type 1 Diabetes Risk' : 'Type 2 Diabetes Risk';
  }

  return new Promise(resolve => {
    setTimeout(() => {
      resolve({
        isDiabetic,
        riskType,
        confidence: isDiabetic
          ? (75 + Math.random() * 23).toFixed(1)
          : (85 + Math.random() * 14).toFixed(1),
        riskScore,
      });
    }, 2000);
  });
}

/**
 * Placeholder: Save check-up results to patient record.
 * @param {Object} result - The prediction result.
 */
async function saveCheckUpResult(result) {
  console.log('[DB] saveCheckUpResult called with:', result);
  // TODO: Replace with actual API call
}


// ──────────────────────────────────────────
// LOCAL STORAGE HELPERS (Frontend-only DB)
// ──────────────────────────────────────────

function getPatientData() {
  const data = localStorage.getItem('breathsense_patient');
  return data ? JSON.parse(data) : null;
}

function setPatientData(data) {
  localStorage.setItem('breathsense_patient', JSON.stringify(data));
}

function getLocalCheckupHistory() {
  try {
    const raw = localStorage.getItem('breathsense_history');
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    console.warn('[Storage] Failed to parse local history:', e);
    return [];
  }
}

function addCheckupToHistory(record) {
  if (!record || typeof record !== 'object') return;
  try {
    const history = getLocalCheckupHistory();
    const existingIndex = history.findIndex(h => h && h.id === record.id);
    if (existingIndex >= 0) {
      history[existingIndex] = record;
    } else {
      history.unshift(record);
    }
    localStorage.setItem('breathsense_history', JSON.stringify(history));
    console.log('[Storage] Saved record to localStorage:', record.id);
  } catch (e) {
    console.error('[Storage] Error saving checkup record:', e);
  }
}

function clearCheckupHistory() {
  localStorage.removeItem('breathsense_history');
}

/**
 * Defensive Normalizer for legacy & new records.
 * Ensures every record property has safe defaults so render loops never crash.
 */
function normalizeHistoryRecord(record) {
  if (!record || typeof record !== 'object') return null;

  // 1. Metrics / Inputs fallback
  const metrics = record.metrics || record.inputs || {};

  // 2. Test Type fallback
  let testType = record.testType || record.test_type || 'Diabetes';

  // 3. Date fallback
  const rawDate = record.date || record.timestamp || record.id?.replace(/^CHK-/, '');
  let formattedDate = 'Recent Screening';
  let formattedTime = '';
  if (rawDate) {
    try {
      const d = new Date(isNaN(Number(rawDate)) ? rawDate : Number(rawDate));
      if (!isNaN(d.getTime())) {
        formattedDate = d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
        formattedTime = d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
      } else {
        formattedDate = String(rawDate);
      }
    } catch (_) {
      formattedDate = String(rawDate);
    }
  } else {
    formattedDate = new Date().toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
  }

  // 4. Risk Percentage & Probability fallback
  let riskPct = 0;
  if (record.riskPercentage !== undefined && record.riskPercentage !== null && !isNaN(Number(record.riskPercentage))) {
    riskPct = Number(record.riskPercentage);
  } else if (record.probability !== undefined && !isNaN(Number(record.probability))) {
    riskPct = Math.round(Number(record.probability) * 100);
  } else if (record.confidence_pct !== undefined && !isNaN(Number(record.confidence_pct))) {
    riskPct = Number(record.confidence_pct);
  } else if (record.prediction && typeof record.prediction === 'object') {
    if (record.prediction.confidence !== undefined) riskPct = Number(record.prediction.confidence);
    else if (record.prediction.riskScore !== undefined) riskPct = Math.round(Number(record.prediction.riskScore) * 100);
  }

  // 5. Risk Level fallback
  let riskLevel = record.riskLevel || record.risk;
  if (!riskLevel) {
    if (record.prediction && typeof record.prediction === 'object') {
      riskLevel = record.prediction.riskLevel || record.prediction.riskType;
      if (!riskLevel && record.prediction.isDiabetic !== undefined) {
        riskLevel = record.prediction.isDiabetic ? 'Elevated Risk' : 'Low Risk';
      }
    } else if (typeof record.prediction === 'string') {
      riskLevel = record.prediction;
    }
  }
  if (!riskLevel || riskLevel === 'Unknown') {
    if (riskPct >= 70) riskLevel = 'High Risk';
    else if (riskPct >= 40) riskLevel = 'Moderate Risk';
    else if (riskPct > 0) riskLevel = 'Low Risk';
    else riskLevel = 'Normal Baseline';
  }

  // 6. Healthy vs At Risk status
  // If risk is 'Low Risk' or riskPercentage < 40 -> healthy. Otherwise -> at-risk.
  const lowerRisk = String(riskLevel).toLowerCase();
  const isHealthy =
    lowerRisk.includes('low') ||
    lowerRisk.includes('normal') ||
    lowerRisk.includes('no diabetes') ||
    (riskPct < 40 && !lowerRisk.includes('high') && !lowerRisk.includes('elevated') && !lowerRisk.includes('moderate'));

  const status = isHealthy ? 'healthy' : (lowerRisk.includes('moderate') ? 'moderate' : 'risk');
  const badgeColor = record.badgeColor || (isHealthy ? '#16a34a' : (status === 'moderate' ? '#f59e0b' : '#dc2626'));

  // 7. Recommendation fallback
  const recommendation = record.recommendation || (record.prediction && record.prediction.recommendation) ||
    (isHealthy
      ? 'Vitals and VOC biomarkers are within expected healthy limits. Maintain regular checkups.'
      : 'Elevated screening values detected. Consultation with a medical professional recommended.');

  return {
    id: record.id || 'CHK-' + Date.now(),
    testType,
    dateStr: formattedDate,
    timeStr: formattedTime,
    rawDate: rawDate || new Date().toISOString(),
    riskLevel,
    riskPercentage: Math.max(0, Math.min(100, Math.round(riskPct))),
    isHealthy,
    status,
    badgeColor,
    recommendation,
    metrics
  };
}

async function getCheckupHistory() {
  let records = [];

  // 1. Load local records
  const local = getLocalCheckupHistory();
  if (Array.isArray(local) && local.length > 0) {
    records = [...local];
  }

  // 2. Fetch Firestore records if user is authenticated
  try {
    const { db, auth } = await import('./firebase-config.js');
    const { collection, getDocs } = await import('https://www.gstatic.com/firebasejs/10.8.1/firebase-firestore.js');

    const user = auth.currentUser || await new Promise(resolve => {
      const unsub = auth.onAuthStateChanged(u => { unsub(); resolve(u); });
    });

    if (user) {
      const snap = await getDocs(collection(db, "patients", user.uid, "checkups"));
      if (!snap.empty) {
        const firestoreRecords = snap.docs.map(d => {
          const data = d.data();
          data.id = data.id || d.id;
          return data;
        });

        // Merge records (deduplicating by id)
        const recordMap = new Map();
        firestoreRecords.forEach(r => {
          if (r && r.id) recordMap.set(r.id, r);
        });
        records.forEach(r => {
          if (r && r.id && !recordMap.has(r.id)) {
            recordMap.set(r.id, r);
          }
        });
        records = Array.from(recordMap.values());
      }
    }
  } catch (e) {
    console.warn("Firestore history fetch skipped/failed, using local records:", e);
  }

  // Sort newest first
  records.sort((a, b) => {
    const tA = new Date(a.date || a.timestamp || 0).getTime() || 0;
    const tB = new Date(b.date || b.timestamp || 0).getTime() || 0;
    return tB - tA;
  });

  return records;
}

function isLoggedIn() {
  return localStorage.getItem('breathsense_logged_in') === 'true';
}

function setLoggedIn(val) {
  localStorage.setItem('breathsense_logged_in', val ? 'true' : 'false');
}


// ──────────────────────────────────────────
// DOM REFERENCES
// ──────────────────────────────────────────
const pages = document.querySelectorAll('.page');
const navbar = document.getElementById('main-nav');
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const navLinksPublic = document.getElementById('nav-links');
const navLinksAuth = document.getElementById('nav-links-auth');
const toastContainer = document.getElementById('toast-container');

// Forms
const registerForm = document.getElementById('register-form');
const loginForm = document.getElementById('login-form');
const checkupForm = document.getElementById('checkup-form');

// Auth tabs
const authTabs = document.querySelectorAll('.auth-tab');
const authLoginForm = document.getElementById('auth-login-form');
const authRegisterForm = document.getElementById('auth-register-form');
const authTabIndicator = document.getElementById('auth-tab-indicator');

// Check Up specific (Diabetes)
const heightInput = document.getElementById('ck-height');
const weightInput = document.getElementById('ck-weight');
const bmiInput = document.getElementById('ck-bmi');
const bmiBadge = document.getElementById('bmi-badge');
const fetchSensorBtn = document.getElementById('fetchDataBtn');
const sensorStatus = document.getElementById('sensorStatus');

// Modal
const resultModal = document.getElementById('result-modal');
const modalCloseBtn = document.getElementById('modal-close-btn');
const modalLoading = document.getElementById('modal-loading');
const modalResult = document.getElementById('modal-result');
const resultIcon = document.getElementById('result-icon');
const resultTitle = document.getElementById('result-title');
const resultDesc = document.getElementById('result-desc');
const resultDataGrid = document.getElementById('result-data-grid');
const viewDietBtn = document.getElementById('view-diet-btn');
const newCheckupBtn = document.getElementById('new-checkup-btn');
const saveResultBtn = document.getElementById('save-result-btn');

// Store the last prediction for saving
let lastPredictionData = null;


// ──────────────────────────────────────────
// AUTH STATE MANAGEMENT
// ──────────────────────────────────────────

function updateAuthUI() {
  const loggedIn = isLoggedIn();

  if (loggedIn) {
    navLinksPublic.style.display = 'none';
    navLinksAuth.style.display = '';
    // Update patient name on dashboard
    const patient = getPatientData();
    if (patient) {
      const nameEl = document.getElementById('dashboard-patient-name');
      if (nameEl) nameEl.textContent = patient.firstName || 'Patient';
      updateProfilePage(patient);
    }
    updateDashboardStats();
    updateDashboardRecent();
  } else {
    navLinksPublic.style.display = '';
    navLinksAuth.style.display = 'none';
  }
}


// ──────────────────────────────────────────
// AUTH TABS (Login / Register Toggle)
// ──────────────────────────────────────────

function switchAuthTab(tab) {
  authTabs.forEach(t => t.classList.toggle('active', t.dataset.authTab === tab));

  if (tab === 'login') {
    authLoginForm.classList.add('active');
    authRegisterForm.classList.remove('active');
  } else {
    authLoginForm.classList.remove('active');
    authRegisterForm.classList.add('active');
  }

  // Move indicator
  const activeTab = document.querySelector(`.auth-tab[data-auth-tab="${tab}"]`);
  if (activeTab && authTabIndicator) {
    authTabIndicator.style.left = activeTab.offsetLeft + 'px';
    authTabIndicator.style.width = activeTab.offsetWidth + 'px';
  }
}

authTabs.forEach(tab => {
  tab.addEventListener('click', () => switchAuthTab(tab.dataset.authTab));
});

// Initialize indicator position on load
window.addEventListener('load', () => {
  const activeTab = document.querySelector('.auth-tab.active');
  if (activeTab && authTabIndicator) {
    authTabIndicator.style.left = activeTab.offsetLeft + 'px';
    authTabIndicator.style.width = activeTab.offsetWidth + 'px';
  }
});


// ──────────────────────────────────────────
// PAGE NAVIGATION (SPA)
// ──────────────────────────────────────────

/**
 * Switch the active page view.
 * @param {string} pageId - The page key.
 */
function navigateTo(pageId) {
  // If trying to access protected pages without login, redirect to home
  const protectedPages = ['dashboard', 'checkup', 'patient-data', 'history', 'diet'];
  if (protectedPages.includes(pageId) && !isLoggedIn()) {
    showToast('Please login first to access this page.', 'warning');
    pageId = 'home';
  }

  // Deactivate all pages
  pages.forEach(p => {
    p.classList.remove('active');
  });

  // Update nav links (both public and auth)
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.toggle('active', link.dataset.page === pageId);
  });

  // Activate target page
  const target = document.getElementById(`page-${pageId}`);
  if (target) {
    requestAnimationFrame(() => {
      target.classList.add('active');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      observeAnimations();
    });
  }

  // Close mobile menu
  navLinksPublic.classList.remove('open');
  navLinksAuth.classList.remove('open');
  mobileMenuBtn.classList.remove('open');

  // Refresh dashboard data when visiting it
  if (pageId === 'dashboard') {
    updateDashboardStats();
    updateDashboardRecent();
    updateWelcomeGreeting();
  }
  if (pageId === 'history') {
    renderHistoryPage();
  }
  if (pageId === 'patient-data') {
    const patient = getPatientData();
    if (patient) updateProfilePage(patient);
  }
}


// Navigation click handlers (nav links - both public and auth)
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    if (link.dataset.page) {
      navigateTo(link.dataset.page);
    }
  });
});

// Navigation click handlers (data-navigate buttons/links)
document.querySelectorAll('[data-navigate]').forEach(el => {
  el.addEventListener('click', (e) => {
    e.preventDefault();
    navigateTo(el.dataset.navigate);
    closeModal();
  });
});

// Logo click → Home or Dashboard based on auth
document.querySelector('.nav-logo').addEventListener('click', (e) => {
  e.preventDefault();
  navigateTo(isLoggedIn() ? 'dashboard' : 'home');
});

// Logout
document.getElementById('logout-btn').addEventListener('click', (e) => {
  e.preventDefault();
  setLoggedIn(false);
  updateAuthUI();
  navigateTo('home');
  showToast('You have been logged out successfully.', 'info');
});

// Mobile menu toggle
mobileMenuBtn.addEventListener('click', () => {
  mobileMenuBtn.classList.toggle('open');
  if (isLoggedIn()) {
    navLinksAuth.classList.toggle('open');
  } else {
    navLinksPublic.classList.toggle('open');
  }
});


// ──────────────────────────────────────────
// NAVBAR SCROLL EFFECT
// ──────────────────────────────────────────
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });


// ──────────────────────────────────────────
// INTERSECTION OBSERVER (Scroll Animations)
// ──────────────────────────────────────────

function observeAnimations() {
  const animElements = document.querySelectorAll('.anim-fade-up:not(.visible)');
  if (!animElements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  });

  animElements.forEach(el => observer.observe(el));
}

// Initial observe
observeAnimations();


// ──────────────────────────────────────────
// TOAST NOTIFICATIONS
// ──────────────────────────────────────────

/**
 * Show a toast notification.
 * @param {string} message - Toast message text.
 * @param {'success'|'error'|'warning'|'info'} type - Toast variant.
 * @param {number} duration - Time in ms before auto-dismiss.
 */
function showToast(message, type = 'info', duration = 4000) {
  const iconMap = {
    success: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
    error: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>',
    warning: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
    info: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>',
  };

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `${iconMap[type] || iconMap.info}<span>${message}</span>`;
  toastContainer.appendChild(toast);

  // Trigger animation
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      toast.classList.add('show');
    });
  });

  // Auto-remove
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 400);
  }, duration);
}


// ──────────────────────────────────────────
// PASSWORD TOGGLE
// ──────────────────────────────────────────
document.querySelectorAll('.toggle-password').forEach(btn => {
  btn.addEventListener('click', () => {
    const target = document.getElementById(btn.dataset.target);
    if (!target) return;

    const isPassword = target.type === 'password';
    target.type = isPassword ? 'text' : 'password';

    // Swap icon
    const icon = btn.querySelector('svg, i');
    if (icon) {
      btn.innerHTML = isPassword
        ? '<i data-lucide="eye-off"></i>'
        : '<i data-lucide="eye"></i>';
      lucide.createIcons({ nodes: [btn] });
    }
  });
});


// ──────────────────────────────────────────
// FORM: PATIENT REGISTRATION
// ──────────────────────────────────────────
// NOTE: Registration is now handled by Firebase Auth in register.js (module script).
// The original placeholder handler below has been disabled to avoid conflicts.
/*
registerForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  // Gather form data
  const formData = new FormData(registerForm);
  const patientData = Object.fromEntries(formData.entries());

  // Basic validation
  if (patientData.password !== patientData.confirmPassword) {
    showToast('Passwords do not match. Please re-enter.', 'error');
    return;
  }

  if (patientData.password.length < 6) {
    showToast('Password must be at least 6 characters.', 'warning');
    return;
  }

  // Disable button during save
  const submitBtn = document.getElementById('register-submit-btn');
  submitBtn.disabled = true;
  submitBtn.innerHTML = '<span class="spinner-inline"></span> Registering...';

  try {
    // Call placeholder function
    const result = await savePatientToDB(patientData);

    if (result.success) {
      // Save patient data locally
      patientData.patientId = result.patientId;
      delete patientData.password;
      delete patientData.confirmPassword;
      setPatientData(patientData);

      showToast('Registration successful! Please login to continue.', 'success');
      registerForm.reset();

      // Switch to login tab
      setTimeout(() => switchAuthTab('login'), 1000);
    }
  } catch (err) {
    showToast('Registration failed. Please try again.', 'error');
    console.error('[Register Error]', err);
  } finally {
    submitBtn.disabled = false;
    submitBtn.innerHTML = '<i data-lucide="check-circle-2"></i> Register Patient';
    lucide.createIcons({ nodes: [submitBtn] });
  }
});
*/



// ──────────────────────────────────────────
// FORM: PATIENT LOGIN
// ──────────────────────────────────────────
// NOTE: Login is now handled by Firebase Auth in login.js (module script).
// The original placeholder handler below has been disabled to avoid
// the security flaw where authenticatePatient() always returned success.
/*
loginForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const email = document.getElementById('login-email').value.trim();
  const password = document.getElementById('login-password').value;

  if (!email || !password) {
    showToast('Please enter both email and password.', 'warning');
    return;
  }

  const submitBtn = document.getElementById('login-submit-btn');
  submitBtn.disabled = true;
  submitBtn.innerHTML = '<span class="spinner-inline"></span> Logging in...';

  try {
    const result = await authenticatePatient(email, password);

    if (result.success) {
      setLoggedIn(true);
      
      // If no patient data exists, create a mock one from login email
      if (!getPatientData()) {
        setPatientData({
          firstName: result.name || email.split('@')[0],
          lastName: '',
          email: email,
          patientId: 'PAT-' + Date.now(),
          dob: '',
          contact: '',
          address: '',
          bloodGroup: '',
          emergencyName: '',
          emergencyPhone: '',
        });
      }

      updateAuthUI();
      showToast(`Welcome back! Redirecting to Dashboard...`, 'success');
      loginForm.reset();

      setTimeout(() => navigateTo('dashboard'), 800);
    }
  } catch (err) {
    showToast('Login failed. Check your credentials.', 'error');
    console.error('[Login Error]', err);
  } finally {
    submitBtn.disabled = false;
    submitBtn.innerHTML = '<i data-lucide="arrow-right-circle"></i> Login';
    lucide.createIcons({ nodes: [submitBtn] });
  }
});
*/


// ──────────────────────────────────────────
// BMI AUTO-CALCULATION (Real-Time)
// ──────────────────────────────────────────

function calculateBMI() {
  const height = parseFloat(heightInput.value);
  const weight = parseFloat(weightInput.value);

  if (height > 0 && weight > 0) {
    const heightM = height / 100;
    const bmi = weight / (heightM * heightM);
    const bmiRounded = bmi.toFixed(1);

    bmiInput.value = bmiRounded;

    // Determine BMI category
    let category = '';
    let cssClass = '';
    if (bmi < 18.5) {
      category = 'Underweight';
      cssClass = 'underweight';
    } else if (bmi < 25) {
      category = 'Normal';
      cssClass = 'normal';
    } else if (bmi < 30) {
      category = 'Overweight';
      cssClass = 'overweight';
    } else {
      category = 'Obese';
      cssClass = 'obese';
    }

    bmiBadge.textContent = category;
    bmiBadge.className = `bmi-badge ${cssClass}`;
  } else {
    bmiInput.value = '';
    bmiBadge.textContent = '—';
    bmiBadge.className = 'bmi-badge';
  }
}

heightInput?.addEventListener('input', calculateBMI);
weightInput?.addEventListener('input', calculateBMI);


// ──────────────────────────────────────────
// FETCH LIVE SENSOR DATA (Blynk REST API)
// ──────────────────────────────────────────
const BLYNK_TOKEN = window.APP_CONFIG?.BLYNK_TOKEN || "";
const BLYNK_URL = window.APP_CONFIG?.BLYNK_URL || "https://blr1.blynk.cloud/external/api";

// Map these to the actual IDs in the HTML form
const fetchBtn = document.getElementById("fetchDataBtn"); // Using the ID we set earlier
const statusText = document.getElementById("sensorStatus") || document.querySelector('.sensor-status');
const acetoneInput = document.querySelector('input[name="acetone"], #acetone');
const tempInput = document.querySelector('input[name="temperature"], #temperature');
const humInput = document.querySelector('input[name="humidity"], #humidity');

if (fetchBtn) {
  // Ensure any previous event listeners are cleared if re-rendering or old code is still active
  const newBtn = fetchBtn.cloneNode(true);
  fetchBtn.parentNode.replaceChild(newBtn, fetchBtn);

  newBtn.addEventListener("click", async () => {
    if (!BLYNK_TOKEN || BLYNK_TOKEN === "YOUR_BLYNK_AUTH_TOKEN") {
      showToast("Blynk sensor token is not configured. Copy config.example.js to config.js and add your token.", "warning");
      return;
    }

    try {
      newBtn.innerHTML = '<i data-lucide="loader-2" class="spin-icon"></i> Fetching Live Data...';
      newBtn.disabled = true;
      if (typeof lucide !== 'undefined') lucide.createIcons({ nodes: [newBtn] });

      if (statusText) {
        statusText.innerHTML = '<i data-lucide="loader-2" class="spin-icon"></i> Sensor: Checking...';
        statusText.style.color = "gray";
        statusText.className = 'toolbar-status';
        if (typeof lucide !== 'undefined') lucide.createIcons({ nodes: [statusText] });
      }

      // 1. Check Hardware Status
      const statusRes = await fetch(`${BLYNK_URL}/isHardwareConnected?token=${BLYNK_TOKEN}`);
      const isOnline = await statusRes.json();

      if (!isOnline) {
        if (statusText) {
          statusText.innerHTML = '<i data-lucide="wifi-off"></i> Sensor: Offline';
          statusText.style.color = "#dc2626";
          if (typeof lucide !== 'undefined') lucide.createIcons({ nodes: [statusText] });
        }
        alert("The ESP32 is offline. Please power it on and connect it to Wi-Fi.");
        return;
      }

      if (statusText) {
        statusText.innerHTML = '<i data-lucide="wifi"></i> Sensor: Connected';
        statusText.style.color = "#16a34a";
        statusText.className = 'toolbar-status connected';
        if (typeof lucide !== 'undefined') lucide.createIcons({ nodes: [statusText] });
      }

      // 2. Fetch Actual Values from V0, V1, V2
      const [v0Res, v1Res, v2Res] = await Promise.all([
        fetch(`${BLYNK_URL}/get?token=${BLYNK_TOKEN}&V0`),
        fetch(`${BLYNK_URL}/get?token=${BLYNK_TOKEN}&V1`),
        fetch(`${BLYNK_URL}/get?token=${BLYNK_TOKEN}&V2`)
      ]);

      const acetone = parseFloat(await v0Res.text());
      const temp = parseFloat(await v1Res.text());
      const humidity = parseFloat(await v2Res.text());

      // 3. Inject Values into Form
      if (acetoneInput && !isNaN(acetone)) acetoneInput.value = acetone.toFixed(2);
      if (tempInput && !isNaN(temp)) tempInput.value = temp.toFixed(1);
      if (humInput && !isNaN(humidity)) humInput.value = humidity.toFixed(1);

      // Trigger input events in case there are dependent calculations
      acetoneInput?.dispatchEvent(new Event('input', { bubbles: true }));

    } catch (error) {
      console.error("Blynk API Error:", error);
      if (statusText) {
        statusText.innerHTML = '<i data-lucide="wifi-off"></i> Sensor: Error';
        statusText.style.color = "#dc2626";
        if (typeof lucide !== 'undefined') lucide.createIcons({ nodes: [statusText] });
      }
      alert("Failed to connect to the cloud. Check your network.");
    } finally {
      newBtn.innerHTML = '<i data-lucide="cloud-download"></i> Fetch Live Sensor Data';
      newBtn.disabled = false;
      if (typeof lucide !== 'undefined') lucide.createIcons({ nodes: [newBtn] });
    }
  });
}






// ──────────────────────────────────────────
// MODAL: OPEN / CLOSE
// ──────────────────────────────────────────

function openModal() {
  resultModal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  resultModal.classList.remove('active');
  document.body.style.overflow = '';
}

modalCloseBtn.addEventListener('click', closeModal);

// Close on backdrop click
resultModal.addEventListener('click', (e) => {
  if (e.target === resultModal) closeModal();
});

// Close on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && resultModal.classList.contains('active')) {
    closeModal();
  }
});

// New Check Up button
newCheckupBtn.addEventListener('click', () => {
  closeModal();
  if (checkupForm) checkupForm.reset();
  if (bmiInput) bmiInput.value = '';
  if (bmiBadge) {
    bmiBadge.textContent = '—';
    bmiBadge.className = 'bmi-badge';
  }
});


// ──────────────────────────────────────────
// SAVE RESULT TO HISTORY
// ──────────────────────────────────────────
saveResultBtn.addEventListener('click', async () => {
  if (!lastPredictionData) {
    showToast('No result data to save.', 'warning');
    return;
  }

  saveResultBtn.disabled = true;
  saveResultBtn.innerHTML = '<span class="spinner-inline"></span> Saving...';

  try {
    // 1. Always save to local history first
    addCheckupToHistory(lastPredictionData);

    // 2. Also persist to Firestore if authenticated
    try {
      const { db, auth } = await import('./firebase-config.js');
      const { doc, setDoc } = await import('https://www.gstatic.com/firebasejs/10.8.1/firebase-firestore.js');

      const user = auth.currentUser || await new Promise(resolve => {
        const unsub = auth.onAuthStateChanged(u => { unsub(); resolve(u); });
      });

      if (user) {
        const checkupRef = doc(db, "patients", user.uid, "checkups", lastPredictionData.id);
        await setDoc(checkupRef, lastPredictionData);
      }
    } catch (cloudErr) {
      console.warn('[Storage] Cloud sync on save button failed:', cloudErr);
    }

    showToast('Checkup result saved to your history!', 'success');
    saveResultBtn.innerHTML = '<i data-lucide="check"></i> Saved!';
    if (typeof lucide !== 'undefined') lucide.createIcons({ nodes: [saveResultBtn] });

    updateDashboardStats();
    updateDashboardRecent();
  } catch (err) {
    console.error("Error saving result", err);
    showToast('Error saving result to history.', 'error');
    saveResultBtn.disabled = false;
    saveResultBtn.innerHTML = '<i data-lucide="save"></i> Save to History';
    if (typeof lucide !== 'undefined') lucide.createIcons({ nodes: [saveResultBtn] });
  }
});


// ──────────────────────────────────────────
// FORM: CHECK UP / PREDICTION (Diabetes)
// ──────────────────────────────────────────
checkupForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  // Validate BMI is calculated
  if (!bmiInput.value) {
    showToast('Please enter Height and Weight to calculate BMI.', 'warning');
    return;
  }

  // Gather form data
  const formData = new FormData(checkupForm);
  const inputData = Object.fromEntries(formData.entries());
  inputData.bmi = bmiInput.value;
  inputData.algorithm = "Decision Tree (m2cgen)";

  // Open modal with loading state
  modalLoading.style.display = '';
  modalResult.style.display = 'none';
  openModal();

  // Reset save button
  saveResultBtn.disabled = false;
  saveResultBtn.innerHTML = '<i data-lucide="save"></i> Save to History';

  try {
    // ── Parse the 5 model inputs from the form ──
    const age = parseFloat(inputData.age);
    const bmi = parseFloat(inputData.bmi);
    const temp = parseFloat(inputData.temperature);
    const humidity = parseFloat(inputData.humidity);
    const acetone = parseFloat(inputData.acetone);
    const height = parseFloat(inputData.height) || 0;
    const weight = parseFloat(inputData.weight) || 0;

    // ── Run the trained Decision Tree model ──
    const probabilities = score([age, bmi, temp, humidity, acetone]);
    const diabeticProb = probabilities[1];
    const isDiabetic = diabeticProb >= 0.5;
    const predictionStr = isDiabetic ? 'Elevated Risk Detected' : 'Normal Baseline';
    const confidence = Math.round((isDiabetic ? diabeticProb : probabilities[0]) * 100);
    const riskPercentage = Math.round(diabeticProb * 100);
    const riskLevel = isDiabetic ? 'High Risk' : 'Low Risk';
    const recommendation = isDiabetic
      ? "Elevated breath VOC concentration detected. Recommend scheduling a fasting plasma glucose test."
      : "Breath acetone and metabolic indicators are within expected ranges. Maintain routine annual checkups.";

    // Standardized historyEntry format
    const historyEntry = {
      id: 'CHK-' + Date.now(),
      testType: 'Diabetes',
      date: new Date().toLocaleString(),
      riskLevel: riskLevel,
      riskPercentage: riskPercentage,
      recommendation: recommendation,
      metrics: {
        age,
        bmi,
        height,
        weight,
        temperature: temp,
        humidity,
        acetone,
        algorithm: "Decision Tree (m2cgen)"
      },
      // Backward compatibility fields for legacy readers:
      inputs: {
        age,
        bmi,
        height,
        weight,
        temperature: temp,
        humidity,
        acetone,
        algorithm: "Decision Tree (m2cgen)"
      },
      prediction: {
        isDiabetic,
        riskType: predictionStr,
        confidence,
        riskScore: diabeticProb,
        riskLevel,
        recommendation
      },
      timestamp: new Date().toISOString()
    };

    lastPredictionData = historyEntry;

    // Save to localStorage immediately
    addCheckupToHistory(historyEntry);

    // Auto-save to Firestore if authenticated
    try {
      const { db, auth } = await import('./firebase-config.js');
      const { doc, setDoc } = await import('https://www.gstatic.com/firebasejs/10.8.1/firebase-firestore.js');

      const user = auth.currentUser || await new Promise(resolve => {
        const unsub = auth.onAuthStateChanged(u => { unsub(); resolve(u); });
      });

      if (user) {
        const checkupRef = doc(db, 'patients', user.uid, 'checkups', historyEntry.id);
        await setDoc(checkupRef, historyEntry);
        console.log('[Firestore] Checkup saved:', historyEntry.id);
      }
    } catch (saveErr) {
      console.warn('[Firestore] Auto-save skipped/failed, saved locally:', saveErr);
    }

    // Switch to result view
    modalLoading.style.display = 'none';
    modalResult.style.display = '';

    // Populate result
    if (isDiabetic) {
      resultIcon.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>';
      resultIcon.className = 'result-icon positive';
      resultTitle.textContent = 'Elevated Risk Detected';
      resultTitle.style.color = '#e07474';
      resultDesc.textContent = `Our Decision Tree model indicates an Elevated Risk with ${confidence}% confidence. Please consult a medical professional and review the personalized diet & precautions below.`;
      viewDietBtn.style.display = '';
    } else {
      resultIcon.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>';
      resultIcon.className = 'result-icon negative';
      resultTitle.textContent = 'Normal Baseline';
      resultTitle.style.color = '#6abf7b';
      resultDesc.textContent = `Great news! Our Decision Tree model shows no significant diabetes risk (${confidence}% confidence). Continue maintaining a healthy lifestyle and schedule periodic screenings.`;
      viewDietBtn.style.display = 'none';
    }

    // Populate data grid
    resultDataGrid.innerHTML = `
      <div class="result-data-item">
        <span class="result-data-label">BMI</span>
        <span class="result-data-value">${inputData.bmi}</span>
      </div>
      <div class="result-data-item">
        <span class="result-data-label">Acetone</span>
        <span class="result-data-value">${inputData.acetone} ppm</span>
      </div>
      <div class="result-data-item">
        <span class="result-data-label">Age</span>
        <span class="result-data-value">${inputData.age} years</span>
      </div>
      <div class="result-data-item">
        <span class="result-data-label">Temperature</span>
        <span class="result-data-value">${inputData.temperature}°C</span>
      </div>
      <div class="result-data-item">
        <span class="result-data-label">Humidity</span>
        <span class="result-data-value">${inputData.humidity}%</span>
      </div>
      <div class="result-data-item">
        <span class="result-data-label">Algorithm</span>
        <span class="result-data-value">Decision Tree</span>
      </div>
      <div class="result-data-item" style="grid-column: span 2;">
        <span class="result-data-label">Confidence</span>
        <div class="confidence-bar-bg" style="width: 100%; height: 8px; background: var(--bg-tertiary, #e2e8f0); border-radius: 4px; margin: 4px 0; overflow: hidden;">
          <div class="confidence-bar-fill" style="width: ${confidence}%; height: 100%; background: ${isDiabetic ? 'linear-gradient(90deg, #f59e0b, #ef4444)' : 'linear-gradient(90deg, #34d399, #10b981)'}; border-radius: 4px; transition: width 1s ease-in-out;"></div>
        </div>
        <span class="result-data-value" style="font-size: 0.8rem; text-align: right; display: block;">${confidence}%</span>
      </div>
      <div class="result-data-item">
        <span class="result-data-label">Result</span>
        <span class="result-data-value" style="color: ${isDiabetic ? '#e07474' : '#6abf7b'}">${predictionStr}</span>
      </div>
    `;

    // Add actionable recommendation underneath the final prediction result
    const recommendationText = isDiabetic
      ? "Recommendation: Elevated breath VOC concentration detected. Recommend scheduling a fasting plasma glucose test."
      : "Recommendation: Breath acetone and metabolic indicators are within expected ranges. Maintain routine annual checkups.";

    // Check if recommendation block already exists
    let recBlock = document.getElementById('result-recommendation');
    if (!recBlock) {
      recBlock = document.createElement('div');
      recBlock.id = 'result-recommendation';
      recBlock.style.marginTop = '20px';
      recBlock.style.padding = '15px';
      recBlock.style.borderRadius = '8px';
      recBlock.style.backgroundColor = 'var(--bg-secondary, #f8fafc)';
      recBlock.style.borderLeft = `4px solid ${isDiabetic ? '#ef4444' : '#10b981'}`;
      recBlock.style.fontSize = '0.9rem';
      recBlock.style.lineHeight = '1.5';
      resultDataGrid.parentNode.insertBefore(recBlock, document.getElementById('result-actions'));
    }
    recBlock.style.borderLeft = `4px solid ${isDiabetic ? '#ef4444' : '#10b981'}`;
    recBlock.innerHTML = `<strong>Actionable Recommendation:</strong><br/>${recommendationText}`;

    lucide.createIcons({ nodes: [saveResultBtn] });

    // Refresh dashboard stats in the background
    updateDashboardStats();
    updateDashboardRecent();

  } catch (err) {
    closeModal();
    showToast('Prediction failed. Please try again.', 'error');
    console.error('[Prediction Error]', err);
  }
});


// ──────────────────────────────────────────
// DASHBOARD FUNCTIONS
// ──────────────────────────────────────────

function updateWelcomeGreeting() {
  const hour = new Date().getHours();
  let greeting = 'Good Morning';
  if (hour >= 12 && hour < 17) greeting = 'Good Afternoon';
  else if (hour >= 17) greeting = 'Good Evening';

  const el = document.getElementById('welcome-time-greeting');
  if (el) el.textContent = greeting;
}

async function updateDashboardStats() {
  try {
    const history = await getCheckupHistory();
    const total = history.length;
    let healthy = 0;
    let risk = 0;

    history.forEach(h => {
      try {
        const norm = normalizeHistoryRecord(h);
        if (norm) {
          if (norm.isHealthy) healthy++;
          else risk++;
        }
      } catch (_) { }
    });

    const totalEl = document.getElementById('stat-total-checkups');
    const healthyEl = document.getElementById('stat-healthy-count');
    const riskEl = document.getElementById('stat-risk-count');
    const lastEl = document.getElementById('stat-last-checkup');

    if (totalEl) totalEl.textContent = total;
    if (healthyEl) healthyEl.textContent = healthy;
    if (riskEl) riskEl.textContent = risk;

    if (total > 0) {
      const normFirst = normalizeHistoryRecord(history[0]);
      if (lastEl) lastEl.textContent = normFirst ? normFirst.dateStr : 'Recent';
    } else {
      if (lastEl) lastEl.textContent = '—';
    }
  } catch (err) {
    console.error('[Dashboard Stats Error]', err);
  }
}

async function updateDashboardRecent() {
  try {
    const history = await getCheckupHistory();
    const container = document.getElementById('dashboard-recent-list');
    if (!container) return;

    if (history.length === 0) {
      container.innerHTML = `
        <div class="recent-empty">
          <i data-lucide="inbox"></i>
          <p>No checkups yet. Start your first screening!</p>
          <button class="btn btn-primary btn-sm" data-navigate="checkup">
            <i data-lucide="stethoscope"></i> Start Check Up
          </button>
        </div>
      `;
      if (typeof lucide !== 'undefined') lucide.createIcons({ nodes: [container] });
      container.querySelectorAll('[data-navigate]').forEach(el => {
        el.addEventListener('click', (e) => {
          e.preventDefault();
          navigateTo(el.dataset.navigate);
        });
      });
      return;
    }

    const recent = history.slice(0, 3);
    const itemsHtml = [];

    recent.forEach(record => {
      try {
        const norm = normalizeHistoryRecord(record);
        if (!norm) return;

        const isHealthy = norm.isHealthy;
        const iconName = isHealthy ? 'shield-check' : (norm.status === 'moderate' ? 'alert-circle' : 'alert-triangle');
        const typeBadge = 'Diabetes Test';
        const titleText = `Diabetes: ${norm.riskLevel}`;

        itemsHtml.push(`
          <div class="recent-item ${norm.status}">
            <div class="recent-item-icon" style="color: ${norm.badgeColor};">
              <i data-lucide="${iconName}"></i>
            </div>
            <div class="recent-item-info">
              <div style="display: flex; align-items: center; gap: 8px;">
                <strong>${titleText}</strong>
                <span style="font-size: 0.72rem; padding: 2px 6px; border-radius: 4px; background: var(--bg-tertiary); color: var(--text-secondary);">${typeBadge}</span>
              </div>
              <span class="recent-item-meta">
                <span><i data-lucide="calendar"></i> ${norm.dateStr}</span>
                ${norm.timeStr ? `<span><i data-lucide="clock"></i> ${norm.timeStr}</span>` : ''}
                <span>Risk: ${norm.riskPercentage}%</span>
              </span>
            </div>
            <div class="recent-item-badge ${norm.status}">
              ${norm.riskLevel}
            </div>
          </div>
        `);
      } catch (err) {
        console.warn('[Dashboard Recent] Item render error:', err);
      }
    });

    container.innerHTML = itemsHtml.join('');
    if (typeof lucide !== 'undefined') lucide.createIcons({ nodes: [container] });
  } catch (e) {
    console.error('[Dashboard Recent Error]', e);
  }
}


// ──────────────────────────────────────────
// PROFILE PAGE
// ──────────────────────────────────────────

function updateProfilePage(patient) {
  const setEl = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val || '—';
  };

  setEl('profile-name', `${patient.firstName || ''} ${patient.lastName || ''}`.trim() || 'Patient');
  setEl('profile-id', patient.patientId || 'PAT-000000');
  setEl('profile-email', patient.email);
  setEl('profile-contact', patient.contact);
  setEl('profile-dob', patient.dob ? new Date(patient.dob).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }) : '—');
  setEl('profile-blood', patient.bloodGroup);
  setEl('profile-address', patient.address);
  setEl('profile-emergency-name', patient.emergencyName);
  setEl('profile-emergency-phone', patient.emergencyPhone);

  // Avatar initials
  const avatarLetter = document.getElementById('profile-avatar-letter');
  if (avatarLetter && patient.firstName) {
    avatarLetter.textContent = patient.firstName[0].toUpperCase();
  }
}


// ──────────────────────────────────────────
// HISTORY PAGE
// ──────────────────────────────────────────

async function renderHistoryPage() {
  const container = document.getElementById('history-records-container');
  if (!container) return;

  let allHistory = [];
  try {
    allHistory = await getCheckupHistory();
  } catch (err) {
    console.error('[History] Error getting checkup history:', err);
    allHistory = getLocalCheckupHistory();
  }

  if (!Array.isArray(allHistory)) allHistory = [];

  // Filter valid records
  const filteredHistory = allHistory.filter(record => {
    if (!record || typeof record !== 'object') return false;
    return !!normalizeHistoryRecord(record);
  });

  // Sort filtered records in descending order (newest first)
  filteredHistory.sort((a, b) => {
    const normA = normalizeHistoryRecord(a);
    const normB = normalizeHistoryRecord(b);
    const getTs = (rec, norm) => {
      if (!rec) return 0;
      const raw = rec.timestamp || rec.date || (norm ? norm.rawDate : null) || (rec.id ? String(rec.id).replace(/^CHK-/, '') : 0);
      const num = Number(raw);
      if (!isNaN(num) && num > 1000000000) return num;
      const d = new Date(raw);
      const t = d.getTime();
      return isNaN(t) ? 0 : t;
    };
    return getTs(b, normB) - getTs(a, normA);
  });

  // Statistics
  const totalCount = filteredHistory.length;
  let healthyCount = 0;
  let riskCount = 0;

  filteredHistory.forEach(record => {
    try {
      const norm = normalizeHistoryRecord(record);
      if (!norm) return;
      if (norm.isHealthy) {
        healthyCount++;
      } else {
        riskCount++;
      }
    } catch (_) { }
  });

  // Update summary header counters
  const totalEl = document.getElementById('history-total');
  const healthyEl = document.getElementById('history-healthy');
  const riskEl = document.getElementById('history-risk');

  if (totalEl) totalEl.textContent = totalCount;
  if (healthyEl) healthyEl.textContent = healthyCount;
  if (riskEl) riskEl.textContent = riskCount;

  // Render cards or empty state
  const cardsHtml = [];

  if (totalCount > 0) {
    filteredHistory.forEach((record, index) => {
      try {
        const norm = normalizeHistoryRecord(record);
        if (!norm) return;

        const iconName = norm.isHealthy ? 'shield-check' : (norm.status === 'moderate' ? 'alert-circle' : 'alert-triangle');

        const acetoneVal = norm.metrics.acetone ?? norm.metrics.acetone_ppm ?? norm.metrics.breath_acetone_ppm ?? record.acetone ?? record.acetone_ppm ?? '—';
        const bmiVal = norm.metrics.bmi ? Number(norm.metrics.bmi).toFixed(1) : (record.bmi ? Number(record.bmi).toFixed(1) : '—');
        const ageVal = norm.metrics.age ?? record.age ?? '—';
        const ageDisplay = ageVal !== '—' ? `${ageVal} yrs` : '—';
        const tempVal = norm.metrics.temperature !== undefined ? `${norm.metrics.temperature}°C`
          : (norm.metrics.ambient_temp_c !== undefined ? `${norm.metrics.ambient_temp_c}°C`
            : (record.temperature !== undefined ? `${record.temperature}°C` : '—'));
        const humVal = norm.metrics.humidity !== undefined ? `${norm.metrics.humidity}%`
          : (norm.metrics.ambient_humidity_pct !== undefined ? `${norm.metrics.ambient_humidity_pct}%`
            : (record.humidity !== undefined ? `${record.humidity}%` : '—'));
        const heightVal = norm.metrics.height ?? record.height;
        const weightVal = norm.metrics.weight ?? record.weight;
        const hwVal = (heightVal && weightVal) ? `${heightVal} cm / ${weightVal} kg` : '—';

        const primaryBiomarkerHtml = `
          <div class="record-primary-biomarker diabetes">
            <div class="biomarker-label">
              <i data-lucide="activity"></i> Primary Biomarker (Breath Acetone)
            </div>
            <div class="biomarker-value">
              ${acetoneVal} <span class="biomarker-unit">ppm</span>
            </div>
          </div>
        `;

        const dataGridHtml = `
          <div class="record-data-item">
            <span class="record-data-label">Breath Acetone</span>
            <span class="record-data-value" style="color: var(--accent-dark);">${acetoneVal} ppm</span>
          </div>
          <div class="record-data-item">
            <span class="record-data-label">BMI</span>
            <span class="record-data-value">${bmiVal}</span>
          </div>
          <div class="record-data-item">
            <span class="record-data-label">Age</span>
            <span class="record-data-value">${ageDisplay}</span>
          </div>
          <div class="record-data-item">
            <span class="record-data-label">Temperature</span>
            <span class="record-data-value">${tempVal}</span>
          </div>
          <div class="record-data-item">
            <span class="record-data-label">Humidity</span>
            <span class="record-data-value">${humVal}</span>
          </div>
          <div class="record-data-item">
            <span class="record-data-label">Height / Weight</span>
            <span class="record-data-value">${hwVal}</span>
          </div>
          <div class="record-data-item">
            <span class="record-data-label">Risk Probability</span>
            <span class="record-data-value" style="color: ${norm.badgeColor}; font-weight: 700;">${norm.riskPercentage}%</span>
          </div>
          <div class="record-data-item">
            <span class="record-data-label">Screening Type</span>
            <span class="record-data-value" style="color: var(--accent-dark); font-weight: 700;">Diabetes Screening</span>
          </div>
        `;

        const algoName = norm.metrics.algorithm || 'Decision Tree (m2cgen)';

        cardsHtml.push(`
          <div class="history-record-card ${norm.status}" style="--delay: ${index * 0.04}s">
            <div class="record-header">
              <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap;">
                <span class="record-type-pill diabetes">
                  <i data-lucide="droplets"></i> Diabetes Screening
                </span>
                <div class="record-status-badge ${norm.status}">
                  <i data-lucide="${iconName}"></i>
                  <span>${norm.riskLevel} (${norm.riskPercentage}%)</span>
                </div>
              </div>
              <div class="record-date">
                <i data-lucide="calendar"></i>
                <span>${norm.dateStr}</span>
                ${norm.timeStr ? `<span class="record-time"><i data-lucide="clock"></i> ${norm.timeStr}</span>` : ''}
                <button class="btn-delete-record" data-id="${norm.id}" title="Delete Record">
                  <i data-lucide="trash-2"></i>
                </button>
              </div>
            </div>
            <div class="record-body">
              ${primaryBiomarkerHtml}
              <div class="record-data-grid">
                ${dataGridHtml}
              </div>
              ${norm.recommendation ? `
                <div class="record-recommendation" style="border-left: 3px solid ${norm.badgeColor};">
                  <i data-lucide="stethoscope" style="color: ${norm.badgeColor};"></i>
                  <div><strong style="color: var(--text-primary);">Clinical Recommendation: </strong>${norm.recommendation}</div>
                </div>
              ` : ''}
            </div>
            <div class="record-footer">
              <span class="record-id"><i data-lucide="hash"></i> ${norm.id}</span>
              <span class="record-algo"><i data-lucide="brain-circuit"></i> ${algoName}</span>
            </div>
          </div>
        `);
      } catch (cardErr) {
        console.error(`[History Render] Error rendering card at index ${index}:`, cardErr, record);
      }
    });
  }

  // Render cards or empty state
  if (cardsHtml.length > 0) {
    container.innerHTML = cardsHtml.join('');
  } else {
    container.innerHTML = `
      <div class="history-empty" id="history-empty-state">
        <div class="history-empty-icon"><i data-lucide="droplets"></i></div>
        <h3>No checkup history recorded yet.</h3>
        <p>Complete your first breath test in the Checkup tab.</p>
        <button class="btn btn-primary" id="btn-start-diabetes-checkup">
          <i data-lucide="stethoscope"></i> Start Diabetes Checkup
        </button>
      </div>
    `;
    const btn = container.querySelector('#btn-start-diabetes-checkup');
    if (btn) {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        navigateTo('checkup');
      });
    }
  }

  if (typeof lucide !== 'undefined') {
    lucide.createIcons({ nodes: [container] });
  }

  // Bind individual delete buttons
  container.querySelectorAll('.btn-delete-record').forEach(btn => {
    btn.addEventListener('click', async (e) => {
      e.preventDefault();
      e.stopPropagation();
      const recordId = btn.getAttribute('data-id');
      if (!recordId) return;

      if (!confirm('Delete this checkup record?')) return;

      const originalHtml = btn.innerHTML;
      btn.innerHTML = '<span class="spinner-inline" style="width:14px;height:14px;border-width:2px;"></span>';
      btn.disabled = true;

      try {
        // 1. Delete from Firestore if authenticated
        try {
          const { db, auth } = await import('./firebase-config.js');
          const { doc, deleteDoc } = await import('https://www.gstatic.com/firebasejs/10.8.1/firebase-firestore.js');
          const user = auth.currentUser || await new Promise(resolve => {
            const unsub = auth.onAuthStateChanged(u => { unsub(); resolve(u); });
          });
          if (user) {
            await deleteDoc(doc(db, `patients/${user.uid}/checkups`, recordId));
          }
        } catch (fErr) {
          console.warn('[Firestore Delete] Cloud delete skipped/failed:', fErr);
        }

        // 2. Always delete from localStorage
        const local = getLocalCheckupHistory();
        const updatedLocal = local.filter(h => h && h.id !== recordId);
        localStorage.setItem('breathsense_history', JSON.stringify(updatedLocal));

        showToast('Record deleted successfully.', 'success');

        // Re-render and update summary counters instantly
        renderHistoryPage();
        updateDashboardStats();
        updateDashboardRecent();
      } catch (err) {
        console.error('Error deleting record:', err);
        showToast('Failed to delete record.', 'error');
        btn.innerHTML = originalHtml;
        btn.disabled = false;
        if (typeof lucide !== 'undefined') lucide.createIcons({ nodes: [btn] });
      }
    });
  });
}

// Clear history button
const clearHistoryBtn = document.getElementById('clear-history-btn');
if (clearHistoryBtn) {
  clearHistoryBtn.addEventListener('click', async () => {
    const allRecords = await getCheckupHistory();
    if (!allRecords || allRecords.length === 0) {
      showToast('No checkup records to clear.', 'info');
      return;
    }

    const confirmMsg = `Are you sure you want to clear your checkup history? (${allRecords.length} record${allRecords.length > 1 ? 's' : ''} will be removed).`;
    if (!confirm(confirmMsg)) return;

    try {
      // 1. Delete from Firestore if authenticated
      try {
        const { db, auth } = await import('./firebase-config.js');
        const { doc, deleteDoc } = await import('https://www.gstatic.com/firebasejs/10.8.1/firebase-firestore.js');
        const user = auth.currentUser || await new Promise(resolve => {
          const unsub = auth.onAuthStateChanged(u => { unsub(); resolve(u); });
        });
        if (user) {
          const idsToDelete = allRecords.map(r => r.id).filter(Boolean);
          await Promise.all(idsToDelete.map(id => deleteDoc(doc(db, `patients/${user.uid}/checkups`, id))));
        }
      } catch (fErr) {
        console.warn('[Firestore Clear] Clear in cloud failed:', fErr);
      }

      // 2. Clear from localStorage
      clearCheckupHistory();

      showToast('All checkup records cleared.', 'success');
      renderHistoryPage();
      updateDashboardStats();
      updateDashboardRecent();
    } catch (err) {
      console.error('Error clearing history:', err);
      showToast('Failed to clear records.', 'error');
    }
  });
}


// ──────────────────────────────────────────
// INITIALIZATION
// ──────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  lucide.createIcons();
  observeAnimations();
  updateAuthUI();

  // If already logged in, go to dashboard
  if (isLoggedIn()) {
    navigateTo('dashboard');
  }
});
