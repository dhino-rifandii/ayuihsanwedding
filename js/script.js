/**
 * Digital Wedding Invitation - Ayu & Ihsan
 * Vanilla JavaScript (ES6+)
 * 
 * Configurable endpoints and data:
 * - Google Apps Script URL for RSVP
 * - Love story timeline items
 * - Bank accounts
 */

// =============================================================================
// 1. CONFIGURATION
// =============================================================================
const WEDDING_CONFIG = {
  // Target date for countdown (WIB / UTC+7)
  weddingDate: new Date('2026-12-13T09:00:00+07:00').getTime(),

  // Google Apps Script Web App URL for Google Sheets integration
  // Set your deployed Web App URL here. Leave empty to test graceful fallback.
  googleScriptUrl: 'https://script.google.com/macros/s/AKfycbxjPIgyWWlng8AzAdg-xvVuroKdLAUVtgX9XbHPrI5Xngi4CFjQ3PWpSNbWZbNIYyrAMQ/exec',

  // Initial guestbook entries
  initialWishes: [
    {
      name: 'Ustadz Ahmad Fauzi',
      status: 'Hadir',
      time: '1 jam yang lalu',
      message: 'Baarakallahu laka wa baaraka \'alaika wa jama\'a bainakuma fii khoir. Semoga menjadi keluarga yang sakinah, mawaddah, warahmah.'
    },
    {
      name: 'Rina & Dimas',
      status: 'Hadir',
      time: '3 jam yang lalu',
      message: 'Selamat berbahagia Ayu & Ihsan! Semoga dilancarkan semua rangkaian acaranya sampai hari H. Aamiin.'
    },
    {
      name: 'H. Madhari Family',
      status: 'Hadir',
      time: '5 jam yang lalu',
      message: 'Doa terbaik untuk Ayu dan Ihsan, semoga Allah senantiasa melimpahkan berkah dan kebahagiaan dunia akhirat.'
    }
  ]
};

// =============================================================================
// 2. DOM ELEMENTS & STATE
// =============================================================================
const DOM = {
  cover: document.getElementById('cover'),
  btnOpen: document.getElementById('btn-open-invitation'),
  guestName: document.getElementById('guest-name'),
  audio: document.getElementById('wedding-audio'),
  musicToggle: document.getElementById('music-toggle'),
  musicIconPlaying: document.getElementById('music-icon-playing'),
  musicIconPaused: document.getElementById('music-icon-paused'),
  btnShare: document.getElementById('btn-share'),

  // Countdown
  cdDays: document.getElementById('cd-days'),
  cdHours: document.getElementById('cd-hours'),
  cdMinutes: document.getElementById('cd-minutes'),
  cdSeconds: document.getElementById('cd-seconds'),

  // RSVP & Wishes
  rsvpForm: document.getElementById('rsvp-form'),
  rsvpFeedback: document.getElementById('rsvp-feedback'),
  btnSubmitRsvp: document.getElementById('btn-submit-rsvp'),
  wishesList: document.getElementById('wishes-list'),
  wishesCounter: document.getElementById('wishes-counter'),

  // Toast
  toast: document.getElementById('toast'),

  // Navigation
  navItems: document.querySelectorAll('.bottom-nav .nav-item')
};

let isAudioPlaying = false;

// =============================================================================
// 3. INITIALIZATION
// =============================================================================
document.addEventListener('DOMContentLoaded', () => {
  document.body.classList.add('cover-active');

  initGuestNameFromUrl();
  initCoverAndAudio();
  initCountdown();
  initCopyButtons();
  initRsvpAndWishes();
  initScrollAnimations();
  initBottomNavSpy();
  initShareFeature();
});

// =============================================================================
// 4. GUEST PERSONALIZATION VIA URL PARAMETERS
// =============================================================================
function initGuestNameFromUrl() {
  const urlParams = new URLSearchParams(window.location.search);
  const guest = urlParams.get('to') || urlParams.get('u') || urlParams.get('guest');

  if (guest && DOM.guestName) {
    const cleanName = guest.trim();
    // Sanitize by assigning via textContent
    DOM.guestName.textContent = cleanName;

    // Auto-fill RSVP name field for convenience
    const rsvpNameInput = document.getElementById('rsvp-name');
    if (rsvpNameInput) {
      rsvpNameInput.value = cleanName;
    }
  }
}

// =============================================================================
// 5. COVER SCREEN & AUDIO CONTROLLER
// =============================================================================
function initCoverAndAudio() {
  if (!DOM.btnOpen) return;

  DOM.btnOpen.addEventListener('click', () => {
    // Unlock cover
    if (DOM.cover) {
      DOM.cover.classList.add('is-unlocked');
    }
    document.body.classList.remove('cover-active');

    // Attempt audio playback
    playAudio();

    // Scroll to hero smoothly
    const hero = document.getElementById('hero');
    if (hero) {
      setTimeout(() => {
        hero.scrollIntoView({ behavior: 'smooth' });
      }, 300);
    }
  });

  // Toggle button in floating controls
  if (DOM.musicToggle) {
    DOM.musicToggle.addEventListener('click', () => {
      if (isAudioPlaying) {
        pauseAudio();
      } else {
        playAudio();
      }
    });
  }
}

function playAudio() {
  if (!DOM.audio) return;

  DOM.audio.play()
    .then(() => {
      isAudioPlaying = true;
      updateMusicUI(true);
    })
    .catch((err) => {
      console.warn('Autoplay prevented or audio source unavailable:', err);
      // Fallback: try gentle Web Audio synth chime if audio file cannot be loaded
      trySynthAmbient();
      isAudioPlaying = false;
      updateMusicUI(false);
    });
}

function pauseAudio() {
  if (!DOM.audio) return;
  DOM.audio.pause();
  isAudioPlaying = false;
  updateMusicUI(false);
}

function updateMusicUI(isPlaying) {
  if (!DOM.musicToggle) return;

  if (isPlaying) {
    DOM.musicToggle.classList.add('is-playing');
    DOM.musicIconPlaying.classList.remove('is-hidden');
    DOM.musicIconPaused.classList.add('is-hidden');
    DOM.musicToggle.setAttribute('title', 'Matikan Musik');
  } else {
    DOM.musicToggle.classList.remove('is-playing');
    DOM.musicIconPlaying.classList.add('is-hidden');
    DOM.musicIconPaused.classList.remove('is-hidden');
    DOM.musicToggle.setAttribute('title', 'Nyalakan Musik');
  }
}

// Gentle Web Audio fallback in case offline or audio file blocked
function trySynthAmbient() {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(440, ctx.currentTime); // A4
    gain.gain.setValueAtTime(0.01, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1.5);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 1.5);
  } catch (e) {
    // Ignore audio context failures
  }
}

// =============================================================================
// 6. REAL-TIME COUNTDOWN
// =============================================================================
function initCountdown() {
  function updateTimer() {
    const now = new Date().getTime();
    const distance = WEDDING_CONFIG.weddingDate - now;

    if (distance <= 0) {
      if (DOM.cdDays) DOM.cdDays.textContent = '00';
      if (DOM.cdHours) DOM.cdHours.textContent = '00';
      if (DOM.cdMinutes) DOM.cdMinutes.textContent = '00';
      if (DOM.cdSeconds) DOM.cdSeconds.textContent = '00';
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    if (DOM.cdDays) DOM.cdDays.textContent = String(days).padStart(2, '0');
    if (DOM.cdHours) DOM.cdHours.textContent = String(hours).padStart(2, '0');
    if (DOM.cdMinutes) DOM.cdMinutes.textContent = String(minutes).padStart(2, '0');
    if (DOM.cdSeconds) DOM.cdSeconds.textContent = String(seconds).padStart(2, '0');
  }

  updateTimer();
  setInterval(updateTimer, 1000);
}

// =============================================================================
// 7. COPY TO CLIPBOARD & TOAST
// =============================================================================
function initCopyButtons() {
  const copyButtons = document.querySelectorAll('.btn-copy');

  copyButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-target');
      const targetEl = document.getElementById(targetId);

      if (!targetEl) return;
      const textToCopy = targetEl.textContent.replace(/\s+/g, '').trim();

      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(textToCopy)
          .then(() => showToast('Nomor rekening berhasil disalin!'))
          .catch(() => fallbackCopy(textToCopy));
      } else {
        fallbackCopy(textToCopy);
      }
    });
  });
}

function fallbackCopy(text) {
  const tempInput = document.createElement('textarea');
  tempInput.value = text;
  tempInput.style.position = 'fixed';
  tempInput.style.left = '-9999px';
  document.body.appendChild(tempInput);
  tempInput.select();
  try {
    document.execCommand('copy');
    showToast('Nomor rekening berhasil disalin!');
  } catch (err) {
    showToast('Gagal menyalin nomor rekening');
  }
  document.body.removeChild(tempInput);
}

function showToast(message) {
  if (!DOM.toast) return;
  DOM.toast.textContent = message;
  DOM.toast.classList.add('is-visible');

  setTimeout(() => {
    DOM.toast.classList.remove('is-visible');
  }, 2800);
}

// =============================================================================
// 8. RSVP & GUEST WISHES
// =============================================================================
function initRsvpAndWishes() {
  loadAndRenderWishes();

  if (!DOM.rsvpForm) return;

  DOM.rsvpForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = document.getElementById('rsvp-name').value.trim();
    const pax = document.getElementById('rsvp-pax').value;
    const status = document.getElementById('rsvp-status').value;
    const message = document.getElementById('rsvp-message').value.trim();

    if (!name || !status || !message) {
      showRsvpFeedback('Mohon lengkapi semua data formulir.', 'error');
      return;
    }

    // Set loading UI
    DOM.btnSubmitRsvp.disabled = true;
    const originalBtnText = DOM.btnSubmitRsvp.innerHTML;
    DOM.btnSubmitRsvp.innerHTML = '<span>Mengirim data...</span>';

    const rsvpPayload = {
      name,
      pax,
      status,
      message,
      timestamp: new Date().toISOString()
    };

    // If Google Apps Script URL is configured, send via POST fetch
    if (WEDDING_CONFIG.googleScriptUrl && WEDDING_CONFIG.googleScriptUrl.trim() !== '') {
      try {
        const response = await fetch(WEDDING_CONFIG.googleScriptUrl, {
          method: 'POST',
          mode: 'no-cors', // standard for GAS Web App
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(rsvpPayload)
        });

        // Add to local list and save
        saveLocalWish(rsvpPayload);
        showRsvpFeedback('Alhamdulillah, konfirmasi kehadiran dan doa Anda telah tersimpan!', 'success');
        DOM.rsvpForm.reset();
      } catch (err) {
        console.error('RSVP submission error:', err);
        showRsvpFeedback('Gagal mengirim ke server. Silakan coba kembali.', 'error');
      } finally {
        DOM.btnSubmitRsvp.disabled = false;
        DOM.btnSubmitRsvp.innerHTML = originalBtnText;
      }
    } else {
      // Endpoint is not connected yet: provide clear, honest feedback as instructed
      setTimeout(() => {
        // Still save locally for visual interaction
        saveLocalWish(rsvpPayload);

        showRsvpFeedback(
          'Integrasi Google Sheets belum dikonfigurasi (URL Endpoint masih kosong). Ucapan Anda sementara telah disimpan di browser lokal.',
          'error'
        );

        DOM.rsvpForm.reset();
        DOM.btnSubmitRsvp.disabled = false;
        DOM.btnSubmitRsvp.innerHTML = originalBtnText;
      }, 600);
    }
  });
}

function showRsvpFeedback(text, type) {
  if (!DOM.rsvpFeedback) return;
  DOM.rsvpFeedback.textContent = text;
  DOM.rsvpFeedback.className = `form-feedback is-${type}`;
  DOM.rsvpFeedback.classList.remove('is-hidden');

  setTimeout(() => {
    DOM.rsvpFeedback.classList.add('is-hidden');
  }, 7000);
}

function getStoredWishes() {
  try {
    const raw = localStorage.getItem('wedding_wishes_ayu_ihsan');
    return raw ? JSON.parse(raw) : WEDDING_CONFIG.initialWishes;
  } catch (e) {
    return WEDDING_CONFIG.initialWishes;
  }
}

function saveLocalWish(newWish) {
  const current = getStoredWishes();
  const entry = {
    name: newWish.name,
    status: newWish.status,
    time: 'Baru saja',
    message: newWish.message
  };

  current.unshift(entry);
  try {
    localStorage.setItem('wedding_wishes_ayu_ihsan', JSON.stringify(current));
  } catch (e) {
    console.warn('LocalStorage unavailable');
  }
  loadAndRenderWishes();
}

async function loadAndRenderWishes() {
  if (!DOM.wishesList) return;

  // Render data lokal terlebih dahulu agar cepat
  let wishes = getStoredWishes();
  renderWishesHtml(wishes);

  // Jika URL Google Apps Script diset, ambil data live dari Google Sheets
  if (WEDDING_CONFIG.googleScriptUrl && WEDDING_CONFIG.googleScriptUrl.trim() !== '') {
    try {
      const res = await fetch(WEDDING_CONFIG.googleScriptUrl);
      if (res.ok) {
        const liveWishes = await res.json();
        if (Array.isArray(liveWishes) && liveWishes.length > 0) {
          wishes = liveWishes;
          localStorage.setItem('wedding_wishes_ayu_ihsan', JSON.stringify(liveWishes));
          renderWishesHtml(wishes);
        }
      }
    } catch (err) {
      // Offline fallback: tetap menampilkan data lokal
    }
  }
}

function renderWishesHtml(wishes) {
  if (!DOM.wishesList) return;

  if (DOM.wishesCounter) {
    DOM.wishesCounter.textContent = `${wishes.length} Ucapan & Doa`;
  }

  DOM.wishesList.innerHTML = wishes.map((item) => `
    <article class="wish-item">
      <div class="wish-meta">
        <span class="wish-author">
          ${escapeHtml(item.name)}
          ${item.status ? `<span class="wish-status-badge">${escapeHtml(item.status)}</span>` : ''}
        </span>
        <time class="wish-time">${escapeHtml(item.time || 'Terkirim')}</time>
      </div>
      <p class="wish-text">${escapeHtml(item.message)}</p>
    </article>
  `).join('');
}

// =============================================================================
// 11. SCROLL REVEAL ANIMATIONS (IntersectionObserver)
// =============================================================================
function initScrollAnimations() {
  if (!('IntersectionObserver' in window)) {
    // Fallback: reveal all immediately
    document.querySelectorAll('.reveal-fade, .reveal-left, .reveal-right, .reveal-scale')
      .forEach(el => el.classList.add('revealed'));
    return;
  }

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        obs.unobserve(entry.target);
      }
    });
  }, {
    root: null,
    rootMargin: '0px 0px -40px 0px',
    threshold: 0.12
  });

  document.querySelectorAll('.reveal-fade, .reveal-left, .reveal-right, .reveal-scale')
    .forEach(el => observer.observe(el));
}

// =============================================================================
// 12. BOTTOM NAVIGATION SCROLL SPY
// =============================================================================
function initBottomNavSpy() {
  const sections = document.querySelectorAll('header[id], section[id], footer[id]');
  if (!sections.length || !DOM.navItems.length) return;

  window.addEventListener('scroll', () => {
    let currentId = '';
    const scrollPos = window.scrollY + 200;

    sections.forEach(sec => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        currentId = sec.getAttribute('id');
      }
    });

    if (currentId) {
      DOM.navItems.forEach(item => {
        if (item.getAttribute('data-section') === currentId) {
          item.classList.add('active');
        } else {
          item.classList.remove('active');
        }
      });
    }
  }, { passive: true });
}

// =============================================================================
// 13. SHARE FEATURE (Web Share API with WhatsApp Fallback)
// =============================================================================
function initShareFeature() {
  if (!DOM.btnShare) return;

  DOM.btnShare.addEventListener('click', () => {
    const title = 'The Wedding of Ayu & Ihsan';
    const text = 'Undangan Pernikahan Ayu Khoirunnisa & Ihsan Nul Amal - Minggu, 13 Desember 2026';
    const url = window.location.href;

    if (navigator.share) {
      navigator.share({ title, text, url })
        .catch((err) => {
          if (err.name !== 'AbortError') {
            openWhatsAppShare(text, url);
          }
        });
    } else {
      openWhatsAppShare(text, url);
    }
  });
}

function openWhatsAppShare(text, url) {
  const waMessage = encodeURIComponent(`${text}\n\nBuka undangan di:\n${url}`);
  const waUrl = `https://api.whatsapp.com/send?text=${waMessage}`;
  window.open(waUrl, '_blank', 'noopener,noreferrer');
}

// =============================================================================
// 14. HELPER UTILITIES
// =============================================================================
function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
