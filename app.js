// Extracted inline script 1

/* =========================================================
   0. Mobile Navigation Drawer Toggle
   ========================================================= */
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

function closeMobileNav() {
  if (!navLinks || !navToggle) return;
  navLinks.classList.remove('open');
  navToggle.setAttribute('aria-expanded', 'false');
  navToggle.textContent = '☰';
}

if (navToggle && navLinks) {
  navToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navToggle.textContent = isOpen ? '✕' : '☰';
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMobileNav);
  });

  document.addEventListener('click', (e) => {
    if (navLinks.classList.contains('open') && !navLinks.contains(e.target) && e.target !== navToggle) {
      closeMobileNav();
    }
  });

  window.addEventListener('scroll', () => {
    if (navLinks.classList.contains('open')) {
      closeMobileNav();
    }
  }, { passive: true });
}

/* =========================================================
   1. Toast Notification Helper
   ========================================================= */
const toastEl = document.getElementById('toast');
let toastTimer = null;

function showToast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove('show');
  }, 3400);
}

/* =========================================================
   2. Web Audio Celebration Fanfare (No External Sound URLs)
   ========================================================= */
let audioCtx = null;

function playCelebrationChime() {
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    if (!audioCtx) audioCtx = new AudioContextClass();
    if (audioCtx.state === 'suspended') audioCtx.resume();

    const notes = [
      { freq: 261.63, time: 0.00, dur: 0.22 },
      { freq: 261.63, time: 0.26, dur: 0.22 },
      { freq: 293.66, time: 0.52, dur: 0.44 },
      { freq: 261.63, time: 1.00, dur: 0.44 },
      { freq: 349.23, time: 1.48, dur: 0.44 },
      { freq: 329.63, time: 1.96, dur: 0.72 }
    ];

    const now = audioCtx.currentTime;
    notes.forEach((n) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(n.freq, now + n.time);

      gain.gain.setValueAtTime(0.001, now + n.time);
      gain.gain.exponentialRampToValueAtTime(0.14, now + n.time + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, now + n.time + n.dur);

      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now + n.time);
      osc.stop(now + n.time + n.dur + 0.02);
    });
  } catch (err) {
    // Gracefully ignore if audio is blocked
  }
}

/* =========================================================
   3. Confetti Shower Generator
   ========================================================= */
function launchConfetti(count = 75) {
  const colors = ['#ffd36e', '#69c4ff', '#ff6b9d', '#47d7ac', '#ffffff', '#ff9f43'];
  for (let i = 0; i < count; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti';
    piece.style.left = Math.random() * 100 + 'vw';
    piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    piece.style.width = (7 + Math.random() * 7) + 'px';
    piece.style.height = (10 + Math.random() * 10) + 'px';
    piece.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
    const duration = 2.4 + Math.random() * 2.4;
    const delay = Math.random() * 0.6;
    piece.style.animationDuration = duration + 's';
    piece.style.animationDelay = delay + 's';
    document.body.appendChild(piece);

    setTimeout(() => {
      piece.remove();
    }, (duration + delay) * 1000 + 100);
  }
}

/* =========================================================
   4. Interactive 2D Canvas Fireworks Engine
   ========================================================= */
const fwCanvas = document.getElementById('fireworksCanvas');
const fwCtx = fwCanvas ? fwCanvas.getContext('2d') : null;
let fwWidth = 0;
let fwHeight = 0;
const rockets = [];
const sparks = [];

function resizeFireworksCanvas() {
  if (!fwCanvas) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  fwWidth = window.innerWidth;
  fwHeight = window.innerHeight;
  fwCanvas.width = Math.floor(fwWidth * dpr);
  fwCanvas.height = Math.floor(fwHeight * dpr);
  if (fwCtx) {
    fwCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
}
window.addEventListener('resize', resizeFireworksCanvas);
resizeFireworksCanvas();

function spawnRocket(targetX, targetY) {
  const palette = ['#ffd36e', '#69c4ff', '#ff6b9d', '#47d7ac', '#ffe9a8'];
  rockets.push({
    x: targetX || fwWidth * (0.2 + Math.random() * 0.6),
    y: fwHeight + 10,
    tx: targetX || fwWidth * (0.18 + Math.random() * 0.64),
    ty: targetY || fwHeight * (0.16 + Math.random() * 0.34),
    speed: 7 + Math.random() * 3,
    color: palette[Math.floor(Math.random() * palette.length)]
  });
}

function explodeFirework(x, y, color) {
  const count = fwWidth < 600 ? 32 : 48;
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.15;
    const velocity = 1.6 + Math.random() * 4.4;
    sparks.push({
      x,
      y,
      vx: Math.cos(angle) * velocity,
      vy: Math.sin(angle) * velocity,
      alpha: 1,
      decay: 0.014 + Math.random() * 0.015,
      color,
      size: 2 + Math.random() * 2
    });
  }
}

function launchFireworksSalvo(waves = 5) {
  for (let i = 0; i < waves; i++) {
    setTimeout(() => {
      spawnRocket();
    }, i * 260);
  }
}

function animateFireworks() {
  if (!fwCtx) return;
  fwCtx.clearRect(0, 0, fwWidth, fwHeight);

  for (let i = rockets.length - 1; i >= 0; i--) {
    const r = rockets[i];
    const dx = r.tx - r.x;
    const dy = r.ty - r.y;
    const dist = Math.hypot(dx, dy);

    if (dist < 14) {
      explodeFirework(r.x, r.y, r.color);
      rockets.splice(i, 1);
    } else {
      r.x += (dx / dist) * r.speed;
      r.y += (dy / dist) * r.speed;
      fwCtx.beginPath();
      fwCtx.arc(r.x, r.y, 2.6, 0, Math.PI * 2);
      fwCtx.fillStyle = r.color;
      fwCtx.fill();
    }
  }

  for (let i = sparks.length - 1; i >= 0; i--) {
    const s = sparks[i];
    s.x += s.vx;
    s.y += s.vy;
    s.vy += 0.045;
    s.vx *= 0.985;
    s.alpha -= s.decay;

    if (s.alpha <= 0) {
      sparks.splice(i, 1);
    } else {
      fwCtx.save();
      fwCtx.globalAlpha = Math.max(0, s.alpha);
      fwCtx.beginPath();
      fwCtx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
      fwCtx.fillStyle = s.color;
      fwCtx.fill();
      fwCtx.restore();
    }
  }

  requestAnimationFrame(animateFireworks);
}
requestAnimationFrame(animateFireworks);

/* =========================================================
   5. Hero Action Buttons ("Let's Celebrate" & "Surprise")
   ========================================================= */
const celebrateBtn = document.getElementById('celebrate');
const surpriseBtn = document.getElementById('surprise');

if (celebrateBtn) {
  celebrateBtn.addEventListener('click', () => {
    launchConfetti(90);
    launchFireworksSalvo(6);
    playCelebrationChime();
    showToast('🎉 HAPPY 19TH BIRTHDAY CHAMCHAM! LET’S GO!!');
  });
}

if (surpriseBtn) {
  surpriseBtn.addEventListener('click', () => {
    launchConfetti(60);
    launchFireworksSalvo(4);
    const specialSection = document.getElementById('special-wish');
    if (specialSection) {
      specialSection.scrollIntoView({ behavior: 'smooth' });
    }
    showToast('💌 Surprise unlocked! Read the squad note below!');
  });
}

/* =========================================================
   6. 3D Cake Cutting & Replay Choreography
   ========================================================= */
const cakeStage = document.getElementById('cakeStage');
const birthdayCake = document.getElementById('birthdayCake');
const cutCakeBtn = document.getElementById('cutCake');
const replayCakeBtn = document.getElementById('replayCake');
const cakeMessage = document.getElementById('cakeMessage');
let isCakeCut = false;

function handleCakeSlice() {
  if (!birthdayCake) return;
  if (isCakeCut) {
    launchConfetti(50);
    launchFireworksSalvo(3);
    showToast('🎂 Cake is already sliced! Hit Replay to light the candles again.');
    return;
  }

  isCakeCut = true;
  birthdayCake.classList.add('cutting');
  playCelebrationChime();

  setTimeout(() => {
    birthdayCake.classList.add('cut');
    if (cakeStage) cakeStage.classList.add('is-cut');
    if (cakeMessage) {
      cakeMessage.textContent = '✨ Wish made! Happy 19th Birthday, ChamCham! 🎂🥳';
    }
    launchConfetti(95);
    launchFireworksSalvo(6);
    showToast('🎂 Happy 19th Birthday, ChamCham! Make it legendary!');
  }, 560);
}

if (cutCakeBtn && birthdayCake) {
  cutCakeBtn.addEventListener('click', handleCakeSlice);
  birthdayCake.addEventListener('click', handleCakeSlice);
}

if (replayCakeBtn && birthdayCake) {
  replayCakeBtn.addEventListener('click', () => {
    isCakeCut = false;
    birthdayCake.classList.remove('cutting', 'cut');
    if (cakeStage) cakeStage.classList.remove('is-cut');
    if (cakeMessage) {
      cakeMessage.textContent = '19 looks good on you, ChamCham! 🎉';
    }
    showToast('🕯️ Candles relit! Ready for another wish.');
  });
}

/* =========================================================
   7. Memory Lane Photo Lightbox Modal (with Mobile Swipe)
   ========================================================= */
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxHint = document.getElementById('lightboxHint');
const closeLightboxBtn = document.getElementById('closeLightbox');
const lightboxPrevBtn = document.getElementById('lightboxPrev');
const lightboxNextBtn = document.getElementById('lightboxNext');
const memoryCards = Array.from(document.querySelectorAll('.memory'));
let currentMemoryIdx = 0;
let touchStartX = 0;
let touchStartY = 0;

function renderLightboxItem(index) {
  if (!memoryCards.length || !lightboxImg) return;
  currentMemoryIdx = (index + memoryCards.length) % memoryCards.length;
  const card = memoryCards[currentMemoryIdx];
  const img = card.querySelector('img');
  const caption = card.querySelector('span');
  if (!img) return;

  lightboxImg.src = img.currentSrc || img.src;
  lightboxImg.alt = img.alt || 'Memory photo';
  if (lightboxCaption) {
    lightboxCaption.textContent = caption ? caption.textContent : '';
  }
  if (lightboxHint) {
    lightboxHint.textContent = `Photo ${currentMemoryIdx + 1} of ${memoryCards.length} • Swipe to browse`;
  }
}

memoryCards.forEach((card, idx) => {
  card.addEventListener('click', () => {
    if (!lightbox) return;
    renderLightboxItem(idx);
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  });
});

function closeLightbox() {
  if (!lightbox) return;
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}
// ... existing code ... -->
// Mobile quick dock celebration trigger
const mobileBoomBtn = document.getElementById('mobileBoomBtn');
if (mobileBoomBtn) {
  mobileBoomBtn.addEventListener('click', () => {
    launchConfetti(80);
    launchFireworksSalvo(5);
    playCelebrationChime();
    showToast('🎆 Level 19 fireworks for ChamCham!');
  });
}

// Launch a subtle welcome burst after page load
window.addEventListener('load', () => {
  setTimeout(() => {
    launchFireworksSalvo(3);
  }, 600);
});
