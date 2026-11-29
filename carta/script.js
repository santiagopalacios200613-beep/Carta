/* =========================================================
   1. GUIRNALDA DE LUCES NAVIDEÑAS
   ========================================================= */
const garland = document.getElementById('garlandLights');
const bulbColors = ['#ff3b3b', '#ffd166', '#06d6a0', '#4cc9f0', '#ff9f1c'];
const bulbCount = Math.floor(window.innerWidth / 38);

for (let i = 0; i < bulbCount; i++) {
  const bulb = document.createElement('div');
  bulb.className = 'bulb';
  const color = bulbColors[i % bulbColors.length];
  bulb.style.backgroundColor = color;
  bulb.style.boxShadow = `0 0 14px ${color}, 0 0 28px ${color}`;
  bulb.style.animationDelay = `${(i % 5) * 0.26}s`;
  garland.appendChild(bulb);
}

/* =========================================================
   2. NIEVE CRISTALINA, ESTRELLAS FUGACES, CHISPAS Y FUEGOS ARTIFICIALES
   ========================================================= */
const canvas = document.getElementById('snowCanvas');
const ctx = canvas.getContext('2d');
let width = canvas.width = window.innerWidth;
let height = canvas.height = window.innerHeight;

window.addEventListener('resize', () => {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
});

const snowflakes = Array.from({ length: 165 }, (_, idx) => ({
  x: Math.random() * width,
  y: Math.random() * height,
  r: Math.random() * 3.8 + 1,
  speedY: Math.random() * 1.35 + 0.45,
  speedX: Math.random() * 0.6 - 0.3,
  opacity: Math.random() * 0.78 + 0.22,
  sway: Math.random() * Math.PI * 2,
  isCrystal: idx % 6 === 0,
  rot: Math.random() * Math.PI
}));

const ambientSparkles = Array.from({ length: 45 }, () => ({
  x: Math.random() * width,
  y: Math.random() * height,
  size: Math.random() * 2.8 + 1,
  phase: Math.random() * Math.PI * 2,
  speed: Math.random() * 0.045 + 0.02
}));

let shootingStars = [];
let cursorSparks = [];
let confettiParticles = [];

setInterval(() => {
  if (Math.random() > 0.25) {
    shootingStars.push({
      x: Math.random() * width * 0.85,
      y: Math.random() * height * 0.35,
      vx: Math.random() * 7.5 + 6,
      vy: Math.random() * 3 + 2,
      len: Math.random() * 85 + 60,
      life: 48
    });
  }
}, 2400);

function emitSparksAt(x, y, amount = 2) {
  for (let i = 0; i < amount; i++) {
    cursorSparks.push({
      x: x + (Math.random() - 0.5) * 16,
      y: y + (Math.random() - 0.5) * 16,
      vx: (Math.random() - 0.5) * 2.4,
      vy: Math.random() * -2.2 - 0.4,
      size: Math.random() * 3.6 + 1.5,
      life: 34
    });
  }
}

document.addEventListener('mousemove', e => {
  if (Math.random() > 0.35) {
    emitSparksAt(e.clientX, e.clientY, 1);
  }
});

document.addEventListener('pointerdown', e => {
  emitSparksAt(e.clientX, e.clientY, 12);
});

function spawnConfetti() {
  const colors = ['#e5b85c', '#fff2c6', '#d62839', '#16a34a', '#ffffff', '#f59e0b', '#38bdf8'];
  for (let i = 0; i < 140; i++) {
    confettiParticles.push({
      x: width / 2 + (Math.random() - 0.5) * 320,
      y: height * 0.45,
      vx: (Math.random() - 0.5) * 16,
      vy: Math.random() * -15 - 3,
      size: Math.random() * 8 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * 360,
      vRot: (Math.random() - 0.5) * 16,
      life: 135
    });
  }
}

function drawCrystalFlake(x, y, radius, rot, opacity) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.strokeStyle = `rgba(255, 255, 255, ${opacity})`;
  ctx.lineWidth = 1.15;
  for (let i = 0; i < 3; i++) {
    ctx.rotate(Math.PI / 3);
    ctx.beginPath();
    ctx.moveTo(-radius * 1.45, 0);
    ctx.lineTo(radius * 1.45, 0);
    ctx.stroke();
  }
  ctx.restore();
}

function animateCanvas() {
  ctx.clearRect(0, 0, width, height);

  snowflakes.forEach(flake => {
    flake.sway += 0.016;
    flake.rot += 0.012;
    flake.y += flake.speedY;
    flake.x += flake.speedX + Math.sin(flake.sway) * 0.42;

    if (flake.y > height) {
      flake.y = -10;
      flake.x = Math.random() * width;
    }
    if (flake.x > width) flake.x = 0;
    if (flake.x < 0) flake.x = width;

    if (flake.isCrystal) {
      drawCrystalFlake(flake.x, flake.y, flake.r, flake.rot, flake.opacity);
    } else {
      ctx.beginPath();
      ctx.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${flake.opacity})`;
      ctx.fill();
    }
  });

  ambientSparkles.forEach(sp => {
    sp.phase += sp.speed;
    const alpha = (Math.sin(sp.phase) + 1) * 0.46;
    ctx.beginPath();
    ctx.arc(sp.x, sp.y, sp.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 240, 194, ${alpha})`;
    ctx.fill();
  });

  shootingStars = shootingStars.filter(s => s.life > 0);
  shootingStars.forEach(s => {
    s.x += s.vx;
    s.y += s.vy;
    s.life--;
    const grad = ctx.createLinearGradient(s.x, s.y, s.x - s.len, s.y - s.len * 0.4);
    grad.addColorStop(0, 'rgba(255, 240, 194, 0.98)');
    grad.addColorStop(1, 'rgba(255, 240, 194, 0)');
    ctx.strokeStyle = grad;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(s.x, s.y);
    ctx.lineTo(s.x - s.len, s.y - s.len * 0.4);
    ctx.stroke();
  });

  cursorSparks = cursorSparks.filter(c => c.life > 0);
  cursorSparks.forEach(c => {
    c.x += c.vx;
    c.y += c.vy;
    c.life--;
    ctx.beginPath();
    ctx.arc(c.x, c.y, c.size * (c.life / 34), 0, Math.PI * 2);
    ctx.fillStyle = `rgba(229, 184, 92, ${c.life / 34})`;
    ctx.fill();
  });

  confettiParticles = confettiParticles.filter(p => p.life > 0);
  confettiParticles.forEach(p => {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.32;
    p.rotation += p.vRot;
    p.life--;

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate((p.rotation * Math.PI) / 180);
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
    ctx.restore();
  });

  requestAnimationFrame(animateCanvas);
}
animateCanvas();

/* =========================================================
   3. CONTADOR REGRESIVO EN VIVO HASTA NAVIDAD 2026
   ========================================================= */
function updateChristmasCountdown() {
  const target = new Date('2026-12-25T00:00:00');
  const now = new Date();
  const diff = Math.max(0, target - now);

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);

  const elD = document.getElementById('cdDays');
  const elH = document.getElementById('cdHours');
  const elM = document.getElementById('cdMins');
  const elS = document.getElementById('cdSecs');

  if (elD) elD.textContent = String(days).padStart(2, '0');
  if (elH) elH.textContent = String(hours).padStart(2, '0');
  if (elM) elM.textContent = String(mins).padStart(2, '0');
  if (elS) elS.textContent = String(secs).padStart(2, '0');
}
updateChristmasCountdown();
setInterval(updateChristmasCountdown, 1000);

/* =========================================================
   4. PLAYLIST NAVIDEÑA DE 4 CANCIONES Y LÍNEA DE PROGRESO
   ========================================================= */
const playlist = [
  'music/navidad.mp3',
  'music/cancion2.mp3',
  'music/cancion3.mp3',
  'music/cancion4.mp3'
];

const bgMusic = document.getElementById('bgMusic');
const trackDisplay = document.getElementById('trackDisplay');
const btnPrev = document.getElementById('btnPrev');
const btnRewind = document.getElementById('btnRewind');
const btnPlay = document.getElementById('btnPlay');
const btnPause = document.getElementById('btnPause');
const btnForward = document.getElementById('btnForward');
const btnNext = document.getElementById('btnNext');
const btnVolDown = document.getElementById('btnVolDown');
const btnVolUp = document.getElementById('btnVolUp');
const btnMute = document.getElementById('btnMute');
const volDisplay = document.getElementById('volDisplay');
const musicVisualizer = document.getElementById('musicVisualizer');
const progressBar = document.getElementById('progressBar');
const currentTimeDisplay = document.getElementById('currentTimeDisplay');
const durationDisplay = document.getElementById('durationDisplay');

let currentTrackIndex = 0;
let currentVolume = 0.45;
let userManuallyMuted = false;
let userManuallyPaused = false;
let isDraggingProgress = false;

function formatTime(seconds) {
  if (!isFinite(seconds) || seconds < 0) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

function updateProgressUI() {
  if (!bgMusic || !progressBar || isDraggingProgress) return;
  const duration = bgMusic.duration || 0;
  const current = bgMusic.currentTime || 0;
  const pct = duration > 0 ? (current / duration) * 100 : 0;

  progressBar.value = pct;
  progressBar.style.setProperty('--progress', `${pct}%`);
  if (currentTimeDisplay) currentTimeDisplay.textContent = formatTime(current);
  if (durationDisplay) durationDisplay.textContent = formatTime(duration);
}

function loadTrack(index, autoPlay = true) {
  if (!bgMusic || playlist.length === 0) return;
  currentTrackIndex = (index + playlist.length) % playlist.length;
  bgMusic.src = playlist[currentTrackIndex];
  bgMusic.volume = currentVolume;
  bgMusic.muted = userManuallyMuted;
  updateAudioUI();
  updateProgressUI();

  if (autoPlay && !userManuallyPaused) {
    bgMusic.play().then(updateAudioUI).catch(() => {});
  }
}

function updateAudioUI() {
  if (!bgMusic) return;

  if (trackDisplay) {
    trackDisplay.textContent = `${currentTrackIndex + 1}/${playlist.length}`;
  }

  if (bgMusic.paused) {
    btnPause.classList.add('active-state');
    btnPlay.classList.remove('active-state');
  } else {
    btnPlay.classList.add('active-state');
    btnPause.classList.remove('active-state');
  }

  const pct = bgMusic.muted ? 0 : Math.round(bgMusic.volume * 100);
  volDisplay.textContent = `${pct}%`;

  if (bgMusic.muted || pct === 0) {
    btnMute.textContent = '🔊';
    btnMute.classList.add('muted');
  } else {
    btnMute.textContent = '🔇';
    btnMute.classList.remove('muted');
  }

  if (!bgMusic.paused && !bgMusic.muted && pct > 0) {
    musicVisualizer.classList.add('playing');
  } else {
    musicVisualizer.classList.remove('playing');
  }
}

if (bgMusic) {
  bgMusic.addEventListener('timeupdate', updateProgressUI);
  bgMusic.addEventListener('loadedmetadata', updateProgressUI);
  bgMusic.addEventListener('ended', () => {
    loadTrack(currentTrackIndex + 1, true);
  });
}

if (progressBar) {
  progressBar.addEventListener('input', e => {
    isDraggingProgress = true;
    const pct = parseFloat(e.target.value);
    progressBar.style.setProperty('--progress', `${pct}%`);
    if (bgMusic && isFinite(bgMusic.duration) && currentTimeDisplay) {
      currentTimeDisplay.textContent = formatTime((pct / 100) * bgMusic.duration);
    }
  });

  progressBar.addEventListener('change', e => {
    if (bgMusic && isFinite(bgMusic.duration)) {
      const pct = parseFloat(e.target.value);
      bgMusic.currentTime = (pct / 100) * bgMusic.duration;
    }
    isDraggingProgress = false;
  });
}

if (btnRewind) {
  btnRewind.addEventListener('click', e => {
    e.stopPropagation();
    if (!bgMusic) return;
    bgMusic.currentTime = Math.max(0, bgMusic.currentTime - 10);
    updateProgressUI();
  });
}

if (btnForward) {
  btnForward.addEventListener('click', e => {
    e.stopPropagation();
    if (!bgMusic || !isFinite(bgMusic.duration)) return;
    bgMusic.currentTime = Math.min(bgMusic.duration, bgMusic.currentTime + 10);
    updateProgressUI();
  });
}

function initAutoplayOnEntry() {
  if (!bgMusic || userManuallyMuted || userManuallyPaused) return;

  if (!bgMusic.getAttribute('src') && playlist.length > 0) {
    bgMusic.src = playlist[0];
  }
  bgMusic.volume = currentVolume;
  bgMusic.muted = false;

  const playPromise = bgMusic.play();
  if (playPromise !== undefined) {
    playPromise
      .then(() => {
        updateAudioUI();
        removeEntryListeners();
      })
      .catch(() => {
        bgMusic.muted = true;
        bgMusic.play().catch(() => {});
        updateAudioUI();
      });
  }
}

const entryEvents = ['pointerdown', 'mousemove', 'touchstart', 'keydown', 'scroll'];

function onFirstEntryInteraction() {
  if (!bgMusic || userManuallyMuted || userManuallyPaused) return;
  bgMusic.muted = false;
  bgMusic.volume = currentVolume;
  bgMusic.play()
    .then(() => {
      updateAudioUI();
      removeEntryListeners();
    })
    .catch(() => {});
}

function removeEntryListeners() {
  entryEvents.forEach(evt => {
    window.removeEventListener(evt, onFirstEntryInteraction);
  });
}

updateAudioUI();
initAutoplayOnEntry();
window.addEventListener('DOMContentLoaded', initAutoplayOnEntry);
window.addEventListener('load', initAutoplayOnEntry);

entryEvents.forEach(evt => {
  window.addEventListener(evt, onFirstEntryInteraction, { passive: true });
});

if (btnPrev) {
  btnPrev.addEventListener('click', e => {
    e.stopPropagation();
    removeEntryListeners();
    userManuallyPaused = false;
    userManuallyMuted = false;
    bgMusic.muted = false;
    if (bgMusic.currentTime > 3) {
      bgMusic.currentTime = 0;
      bgMusic.play().then(updateAudioUI).catch(() => {});
    } else {
      loadTrack(currentTrackIndex - 1, true);
    }
  });
}

if (btnPlay) {
  btnPlay.addEventListener('click', e => {
    e.stopPropagation();
    removeEntryListeners();
    userManuallyPaused = false;
    userManuallyMuted = false;
    bgMusic.muted = false;
    if (bgMusic.volume === 0) {
      currentVolume = 0.45;
      bgMusic.volume = currentVolume;
    }
    bgMusic.play().then(updateAudioUI).catch(() => {});
  });
}

if (btnPause) {
  btnPause.addEventListener('click', e => {
    e.stopPropagation();
    removeEntryListeners();
    userManuallyPaused = true;
    bgMusic.pause();
    updateAudioUI();
  });
}

if (btnNext) {
  btnNext.addEventListener('click', e => {
    e.stopPropagation();
    removeEntryListeners();
    userManuallyPaused = false;
    userManuallyMuted = false;
    bgMusic.muted = false;
    if (bgMusic.volume === 0) {
      currentVolume = 0.45;
      bgMusic.volume = currentVolume;
    }
    loadTrack(currentTrackIndex + 1, true);
  });
}

if (btnVolDown) {
  btnVolDown.addEventListener('click', e => {
    e.stopPropagation();
    userManuallyMuted = false;
    bgMusic.muted = false;
    currentVolume = Math.max(0, +(currentVolume - 0.1).toFixed(2));
    bgMusic.volume = currentVolume;
    if (bgMusic.paused && !userManuallyPaused) bgMusic.play().catch(() => {});
    updateAudioUI();
  });
}

if (btnVolUp) {
  btnVolUp.addEventListener('click', e => {
    e.stopPropagation();
    userManuallyMuted = false;
    bgMusic.muted = false;
    currentVolume = Math.min(1, +(currentVolume + 0.1).toFixed(2));
    bgMusic.volume = currentVolume;
    if (bgMusic.paused && !userManuallyPaused) bgMusic.play().catch(() => {});
    updateAudioUI();
  });
}

if (btnMute) {
  btnMute.addEventListener('click', e => {
    e.stopPropagation();
    bgMusic.muted = !bgMusic.muted;
    userManuallyMuted = bgMusic.muted;
    if (!bgMusic.muted) {
      if (bgMusic.volume === 0) {
        currentVolume = 0.45;
        bgMusic.volume = currentVolume;
      }
      if (bgMusic.paused && !userManuallyPaused) bgMusic.play().catch(() => {});
    }
    updateAudioUI();
  });
}

/* =========================================================
   5. ABRIR Y CERRAR LA CARTA CON ANIMACIÓN EN CASCADA
   ========================================================= */
const envelopeStage = document.getElementById('envelopeStage');
const envelopeCard = document.getElementById('envelopeCard');
const letterWrapper = document.getElementById('letterWrapper');
const openSealBtn = document.getElementById('openSealBtn');
const closeLetterBtn = document.getElementById('closeLetterBtn');
const giftCards = document.querySelectorAll('.gift-card');

giftCards.forEach((card, index) => {
  card.style.animationDelay = `${0.25 + index * 0.15}s`;
});

function openChristmasLetter() {
  if (!envelopeStage || envelopeStage.classList.contains('opened')) return;

  envelopeCard.classList.add('unsealing');
  spawnConfetti();

  setTimeout(() => {
    envelopeStage.classList.add('opened');
    letterWrapper.classList.add('visible');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, 550);
}

function closeChristmasLetter() {
  if (!envelopeStage || !envelopeStage.classList.contains('opened')) return;

  letterWrapper.classList.remove('visible');

  setTimeout(() => {
    envelopeStage.classList.remove('opened');
    setTimeout(() => {
      envelopeCard.classList.remove('unsealing');
    }, 250);
  }, 300);
}

if (openSealBtn) {
  openSealBtn.addEventListener('click', openChristmasLetter);
}

if (closeLetterBtn) {
  closeLetterBtn.addEventListener('click', closeChristmasLetter);
}

/* =========================================================
   6. EFECTO 3D, FOCO DE LUZ Y VISTA AMPLIADA (LIGHTBOX)
   ========================================================= */
giftCards.forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    const x = px / 100 - 0.5;
    const y = py / 100 - 0.5;

    card.style.setProperty('--mouse-x', `${px}%`);
    card.style.setProperty('--mouse-y', `${py}%`);
    card.style.transform = `perspective(700px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-6px)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

const giftLightbox = document.getElementById('giftLightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose = document.getElementById('lightboxClose');

document.querySelectorAll('.gift-image-frame').forEach(frame => {
  frame.addEventListener('click', () => {
    if (!giftLightbox) return;
    lightboxImg.src = frame.dataset.zoom;
    lightboxImg.alt = frame.dataset.caption || '';
    lightboxCaption.textContent = frame.dataset.caption || '';
    giftLightbox.classList.add('open');
  });
});

if (lightboxClose) {
  lightboxClose.addEventListener('click', () => giftLightbox.classList.remove('open'));
}

if (giftLightbox) {
  giftLightbox.addEventListener('click', e => {
    if (e.target === giftLightbox) giftLightbox.classList.remove('open');
  });
}