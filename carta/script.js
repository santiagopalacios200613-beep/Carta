/* =========================================================
   1. GUIRNALDA DE LUCES NAVIDEÑAS
   ========================================================= */
const garland = document.getElementById('garlandLights');
const bulbColors = ['#ff3b3b', '#ffd166', '#06d6a0', '#4cc9f0', '#ff9f1c'];
const isMobile = window.innerWidth <= 860;
const bulbCount = Math.min(Math.floor(window.innerWidth / (isMobile ? 64 : 44)), 34);

if (garland) {
  for (let i = 0; i < bulbCount; i++) {
    const bulb = document.createElement('div');
    bulb.className = 'bulb';
    bulb.style.backgroundColor = bulbColors[i % bulbColors.length];
    garland.appendChild(bulb);
  }
}

/* =========================================================
   2. NIEVE SUAVE (SIN SATURAR MEMORIA EN MÓVIL)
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

const flakeCount = isMobile ? 22 : 60;
const snowflakes = Array.from({ length: flakeCount }, () => ({
  x: Math.random() * width,
  y: Math.random() * height,
  r: Math.random() * 2.8 + 1.2,
  speedY: Math.random() * 1.05 + 0.45,
  speedX: Math.random() * 0.35 - 0.175,
  opacity: Math.random() * 0.65 + 0.25
}));

let isPageHidden = false;
let rafId = null;

document.addEventListener('visibilitychange', () => {
  isPageHidden = document.hidden;
  if (!isPageHidden && !rafId) {
    rafId = requestAnimationFrame(animateCanvas);
  }
});

function animateCanvas() {
  rafId = null;
  if (isPageHidden || !ctx) return;

  ctx.clearRect(0, 0, width, height);

  for (let i = 0; i < snowflakes.length; i++) {
    const flake = snowflakes[i];
    flake.y += flake.speedY;
    flake.x += flake.speedX;

    if (flake.y > height) {
      flake.y = -8;
      flake.x = Math.random() * width;
    }
    if (flake.x > width) flake.x = 0;
    if (flake.x < 0) flake.x = width;

    ctx.beginPath();
    ctx.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 255, 255, ${flake.opacity})`;
    ctx.fill();
  }

  rafId = requestAnimationFrame(animateCanvas);
}

rafId = requestAnimationFrame(animateCanvas);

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

function ensureSrcLoaded() {
  if (!bgMusic || playlist.length === 0) return;
  const currentSrc = bgMusic.getAttribute('src');
  if (!currentSrc) {
    bgMusic.src = playlist[currentTrackIndex] || playlist[0];
    bgMusic.load();
  }
}

function loadTrack(index, autoPlay = true) {
  if (!bgMusic || playlist.length === 0) return;
  currentTrackIndex = (index + playlist.length) % playlist.length;
  bgMusic.src = playlist[currentTrackIndex];
  bgMusic.load();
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
      btnMute.textContent = '🔇';
      btnMute.classList.add('muted');
    } else {
      btnMute.textContent = '🔊';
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

function forcePlayMusic() {
  if (!bgMusic || userManuallyMuted || userManuallyPaused) return;
  ensureSrcLoaded();
  bgMusic.muted = false;
  if (bgMusic.volume === 0) {
    currentVolume = 0.45;
  }
  bgMusic.volume = currentVolume;

  const promise = bgMusic.play();
  if (promise && typeof promise.then === 'function') {
    promise
      .then(() => {
        updateAudioUI();
        window.removeEventListener('click', startMusicFromTap);
        window.removeEventListener('touchend', startMusicFromTap);
      })
      .catch(() => {
        updateAudioUI();
      });
  }
}

function startMusicFromTap() {
  forcePlayMusic();
}

ensureSrcLoaded();
if (bgMusic) {
  bgMusic.volume = currentVolume;
  bgMusic.muted = false;
}
updateAudioUI();
updateProgressUI();

window.addEventListener('click', startMusicFromTap, { passive: true });
window.addEventListener('touchend', startMusicFromTap, { passive: true });

btnPrev?.addEventListener('click', e => {
  e.stopPropagation();
  window.removeEventListener('click', startMusicFromTap);
  window.removeEventListener('touchend', startMusicFromTap);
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
  window.removeEventListener('click', startMusicFromTap);
  window.removeEventListener('touchend', startMusicFromTap);
  userManuallyPaused = false;
  userManuallyMuted = false;
  bgMusic.muted = false;
  ensureSrcLoaded();
  if (bgMusic.volume === 0) {
    currentVolume = 0.45;
    bgMusic.volume = currentVolume;
  }
  bgMusic.play().then(updateAudioUI).catch(() => {});
});

btnPause?.addEventListener('click', e => {
  e.stopPropagation();
  window.removeEventListener('click', startMusicFromTap);
  window.removeEventListener('touchend', startMusicFromTap);
  userManuallyPaused = true;
  bgMusic.pause();
  updateAudioUI();
});

btnNext?.addEventListener('click', e => {
  e.stopPropagation();
  window.removeEventListener('click', startMusicFromTap);
  window.removeEventListener('touchend', startMusicFromTap);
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
const letterWrapper = document.getElementById('letterWrapper');
const openSealBtn = document.getElementById('openSealBtn');
const closeLetterBtn = document.getElementById('closeLetterBtn');

function openChristmasLetter() {
  if (!envelopeStage || envelopeStage.classList.contains('opened')) return;

  forcePlayMusic();

  envelopeStage.classList.add('opened');
  if (letterWrapper) {
    letterWrapper.classList.add('visible');
  }
  window.scrollTo({ top: 0, behavior: 'auto' });

  setTimeout(() => {
    if (bgMusic && bgMusic.paused && !userManuallyPaused && !userManuallyMuted) {
      forcePlayMusic();
    }
  }, 80);
}

function closeChristmasLetter() {
  if (!envelopeStage || !envelopeStage.classList.contains('opened')) return;
  if (letterWrapper) {
    letterWrapper.classList.remove('visible');
  }
  envelopeStage.classList.remove('opened');
}

openSealBtn?.addEventListener('pointerdown', forcePlayMusic, { passive: true });
openSealBtn?.addEventListener('click', openChristmasLetter);
closeLetterBtn?.addEventListener('click', closeChristmasLetter);

/* =========================================================
   6. VISTA AMPLIADA DE REGALO (LIGHTBOX)
   ========================================================= */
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
