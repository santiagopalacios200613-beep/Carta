/* =========================================================
   1. GUIRNALDA DE LUCES NAVIDEÑAS
   ========================================================= */
const garland = document.getElementById('garlandLights');
const bulbColors = ['#ff3b3b', '#ffd166', '#06d6a0', '#4cc9f0', '#ff9f1c'];
const isMobile = window.innerWidth <= 860;
const bulbCount = Math.min(Math.floor(window.innerWidth / (isMobile ? 54 : 38)), 42);

if (garland) {
  for (let i = 0; i < bulbCount; i++) {
    const bulb = document.createElement('div');
    bulb.className = 'bulb';
    const color = bulbColors[i % bulbColors.length];
    bulb.style.backgroundColor = color;
    bulb.style.boxShadow = isMobile ? 'none' : `0 0 12px ${color}`;
    bulb.style.animationDelay = `${(i % 5) * 0.28}s`;
    garland.appendChild(bulb);
  }
}

/* =========================================================
   2. NIEVE CRISTALINA, ESTRELLAS FUGACES Y CONFETI (OPTIMIZADO)
   ========================================================= */
const canvas = document.getElementById('snowCanvas');
const ctx = canvas ? canvas.getContext('2d') : null;
let width = canvas ? (canvas.width = window.innerWidth) : window.innerWidth;
let height = canvas ? (canvas.height = window.innerHeight) : window.innerHeight;

window.addEventListener('resize', () => {
  if (!canvas) return;
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
});

const flakeCount = isMobile ? 48 : 120;
const snowflakes = Array.from({ length: flakeCount }, (_, idx) => ({
  x: Math.random() * width,
  y: Math.random() * height,
  r: Math.random() * 3.5 + 1.2,
  speedY: Math.random() * 1.2 + 0.45,
  speedX: Math.random() * 0.5 - 0.25,
  opacity: Math.random() * 0.75 + 0.25,
  sway: Math.random() * Math.PI * 2,
  isCrystal: !isMobile && idx % 6 === 0,
  rot: Math.random() * Math.PI
}));

let shootingStars = [];
let cursorSparks = [];
let confettiParticles = [];
let isPageHidden = false;

document.addEventListener('visibilitychange', () => {
  isPageHidden = document.hidden;
  if (!isPageHidden) {
    requestAnimationFrame(animateCanvas);
  }
});

setInterval(() => {
  if (isPageHidden) return;
  if (shootingStars.length < 2 && Math.random() > 0.35) {
    shootingStars.push({
      x: Math.random() * width * 0.85,
      y: Math.random() * height * 0.3,
      vx: Math.random() * 7 + 5,
      vy: Math.random() * 2.8 + 1.8,
      len: Math.random() * 75 + 50,
      life: 40
    });
  }
}, 2800);

function emitSparksAt(x, y, amount = 2) {
  const maxSparks = isMobile ? 25 : 80;
  if (cursorSparks.length > maxSparks) return;
  for (let i = 0; i < amount; i++) {
    cursorSparks.push({
      x: x + (Math.random() - 0.5) * 14,
      y: y + (Math.random() - 0.5) * 14,
      vx: (Math.random() - 0.5) * 2.2,
      vy: Math.random() * -2 - 0.4,
      size: Math.random() * 3.2 + 1.4,
      life: 28
    });
  }
}

if (!isMobile) {
  document.addEventListener('mousemove', e => {
    if (Math.random() > 0.55) {
      emitSparksAt(e.clientX, e.clientY, 1);
    }
  });
}

document.addEventListener('pointerdown', e => {
  emitSparksAt(e.clientX, e.clientY, isMobile ? 6 : 12);
});

function spawnConfetti() {
  const colors = ['#e5b85c', '#fff2c6', '#d62839', '#16a34a', '#ffffff', '#38bdf8'];
  const count = isMobile ? 55 : 120;
  for (let i = 0; i < count; i++) {
    confettiParticles.push({
      x: width / 2 + (Math.random() - 0.5) * 280,
      y: height * 0.45,
      vx: (Math.random() - 0.5) * 15,
      vy: Math.random() * -14 - 3,
      size: Math.random() * 7 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * 360,
      vRot: (Math.random() - 0.5) * 14,
      life: 110
    });
  }
}

function drawCrystalFlake(x, y, radius, rot, opacity) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.strokeStyle = `rgba(255, 255, 255, ${opacity})`;
  ctx.lineWidth = 1.1;
  for (let i = 0; i < 3; i++) {
    ctx.rotate(Math.PI / 3);
    ctx.beginPath();
    ctx.moveTo(-radius * 1.4, 0);
    ctx.lineTo(radius * 1.4, 0);
    ctx.stroke();
  }
  ctx.restore();
}

function animateCanvas() {
  if (isPageHidden || !ctx) return;
  ctx.clearRect(0, 0, width, height);

  for (let i = 0; i < snowflakes.length; i++) {
    const flake = snowflakes[i];
    flake.sway += 0.015;
    flake.rot += 0.01;
    flake.y += flake.speedY;
    flake.x += flake.speedX + Math.sin(flake.sway) * 0.35;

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
  }

  shootingStars = shootingStars.filter(s => s.life > 0);
  for (let i = 0; i < shootingStars.length; i++) {
    const s = shootingStars[i];
    s.x += s.vx;
    s.y += s.vy;
    s.life--;
    ctx.strokeStyle = `rgba(255, 240, 194, ${Math.min(1, s.life / 25)})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(s.x, s.y);
    ctx.lineTo(s.x - s.len * 0.6, s.y - s.len * 0.25);
    ctx.stroke();
  }

  cursorSparks = cursorSparks.filter(c => c.life > 0);
  for (let i = 0; i < cursorSparks.length; i++) {
    const c = cursorSparks[i];
    c.x += c.vx;
    c.y += c.vy;
    c.life--;
    ctx.beginPath();
    ctx.arc(c.x, c.y, c.size * (c.life / 28), 0, Math.PI * 2);
    ctx.fillStyle = `rgba(229, 184, 92, ${c.life / 28})`;
    ctx.fill();
  }

  confettiParticles = confettiParticles.filter(p => p.life > 0);
  for (let i = 0; i < confettiParticles.length; i++) {
    const p = confettiParticles[i];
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
  }

  requestAnimationFrame(animateCanvas);
}
requestAnimationFrame(animateCanvas);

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
    btnPause?.classList.add('active-state');
    btnPlay?.classList.remove('active-state');
  } else {
    btnPlay?.classList.add('active-state');
    btnPause?.classList.remove('active-state');
  }

  const pct = bgMusic.muted ? 0 : Math.round(bgMusic.volume * 100);
  if (volDisplay) volDisplay.textContent = `${pct}%`;

  if (btnMute) {
    if (bgMusic.muted || pct === 0) {
      btnMute.textContent = '🔊';
      btnMute.classList.add('muted');
    } else {
      btnMute.textContent = '🔇';
      btnMute.classList.remove('muted');
    }
  }

  if (musicVisualizer) {
    if (!bgMusic.paused && !bgMusic.muted && pct > 0) {
      musicVisualizer.classList.add('playing');
    } else {
      musicVisualizer.classList.remove('playing');
    }
  }
}

if (bgMusic) {
  bgMusic.addEventListener('timeupdate', updateProgressUI);
  bgMusic.addEventListener('loadedmetadata', updateProgressUI);
  bgMusic.addEventListener('play', updateAudioUI);
  bgMusic.addEventListener('pause', updateAudioUI);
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

btnRewind?.addEventListener('click', e => {
  e.stopPropagation();
  if (!bgMusic) return;
  bgMusic.currentTime = Math.max(0, bgMusic.currentTime - 10);
  updateProgressUI();
});

btnForward?.addEventListener('click', e => {
  e.stopPropagation();
  if (!bgMusic || !isFinite(bgMusic.duration)) return;
  bgMusic.currentTime = Math.min(bgMusic.duration, bgMusic.currentTime + 10);
  updateProgressUI();
});

const entryEvents = ['pointerdown', 'touchstart', 'keydown'];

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
entryEvents.forEach(evt => {
  window.addEventListener(evt, onFirstEntryInteraction, { passive: true });
});

btnPrev?.addEventListener('click', e => {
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

btnPlay?.addEventListener('click', e => {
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

btnPause?.addEventListener('click', e => {
  e.stopPropagation();
  removeEntryListeners();
  userManuallyPaused = true;
  bgMusic.pause();
  updateAudioUI();
});

btnNext?.addEventListener('click', e => {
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

btnVolDown?.addEventListener('click', e => {
  e.stopPropagation();
  userManuallyMuted = false;
  bgMusic.muted = false;
  currentVolume = Math.max(0, +(currentVolume - 0.1).toFixed(2));
  bgMusic.volume = currentVolume;
  if (bgMusic.paused && !userManuallyPaused) bgMusic.play().catch(() => {});
  updateAudioUI();
});

btnVolUp?.addEventListener('click', e => {
  e.stopPropagation();
  userManuallyMuted = false;
  bgMusic.muted = false;
  currentVolume = Math.min(1, +(currentVolume + 0.1).toFixed(2));
  bgMusic.volume = currentVolume;
  if (bgMusic.paused && !userManuallyPaused) bgMusic.play().catch(() => {});
  updateAudioUI();
});

btnMute?.addEventListener('click', e => {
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

/* =========================================================
   5. ABRIR Y CERRAR LA CARTA
   ========================================================= */
const envelopeStage = document.getElementById('envelopeStage');
const envelopeCard = document.getElementById('envelopeCard');
const letterWrapper = document.getElementById('letterWrapper');
const openSealBtn = document.getElementById('openSealBtn');
const closeLetterBtn = document.getElementById('closeLetterBtn');
const giftCards = document.querySelectorAll('.gift-card');

giftCards.forEach((card, index) => {
  card.style.transitionDelay = `${0.12 + index * 0.1}s`;
});

function openChristmasLetter() {
  if (!envelopeStage || envelopeStage.classList.contains('opened')) return;

  envelopeCard?.classList.add('unsealing');
  spawnConfetti();

  setTimeout(() => {
    envelopeStage.classList.add('opened');
    letterWrapper?.classList.add('visible');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, 500);
}

function closeChristmasLetter() {
  if (!envelopeStage || !envelopeStage.classList.contains('opened')) return;

  letterWrapper?.classList.remove('visible');

  setTimeout(() => {
    envelopeStage.classList.remove('opened');
    setTimeout(() => {
      envelopeCard?.classList.remove('unsealing');
    }, 250);
  }, 280);
}

openSealBtn?.addEventListener('click', openChristmasLetter);
closeLetterBtn?.addEventListener('click', closeChristmasLetter);

/* =========================================================
   6. FOCO DE LUZ Y VISTA AMPLIADA (LIGHTBOX)
   ========================================================= */
if (!isMobile) {
  giftCards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const px = ((e.clientX - rect.left) / rect.width) * 100;
      const py = ((e.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty('--mouse-x', `${px}%`);
      card.style.setProperty('--mouse-y', `${py}%`);
    });
  });
}

const giftLightbox = document.getElementById('giftLightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose = document.getElementById('lightboxClose');

document.querySelectorAll('.gift-image-frame').forEach(frame => {
  frame.addEventListener('click', () => {
    if (!giftLightbox || !lightboxImg || !lightboxCaption) return;
    lightboxImg.src = frame.dataset.zoom;
    lightboxImg.alt = frame.dataset.caption || '';
    lightboxCaption.textContent = frame.dataset.caption || '';
    giftLightbox.classList.add('open');
  });
});

lightboxClose?.addEventListener('click', () => giftLightbox?.classList.remove('open'));
giftLightbox?.addEventListener('click', e => {
  if (e.target === giftLightbox) giftLightbox.classList.remove('open');
});
