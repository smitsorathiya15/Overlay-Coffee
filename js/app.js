/**
 * Overlay Coffee — Application UI Logic
 * Handles interactive 4K tour video engine, 3D HUD, menu filters, gallery lightbox, live Melbourne hours & reservation modal.
 */

document.addEventListener('DOMContentLoaded', () => {
  initLiveHours();
  initHeader();
  initTourHUD();
  initLightingSwitcher();
  initAudioToggle();
  initMenuFilters();
  initGalleryLightbox();
  initReservationModal();
  initQuickOrder();
  initMobileMenu();
  initTourVideoEngine();
});

/* --------------------------------------------------------------------------
   1. Live Melbourne Time & Cafe Open/Closed Status
   -------------------------------------------------------------------------- */
function initLiveHours() {
  const statusDot = document.getElementById('status-dot');
  const statusText = document.getElementById('status-text');
  const melbTimeEl = document.getElementById('melb-time');

  function updateStatus() {
    const now = new Date();
    const melbTimeStr = now.toLocaleTimeString('en-AU', {
      timeZone: 'Australia/Melbourne',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });

    const melbDate = new Date(now.toLocaleString('en-US', { timeZone: 'Australia/Melbourne' }));
    const day = melbDate.getDay();
    const hour = melbDate.getHours();
    const minute = melbDate.getMinutes();
    const totalMinutes = hour * 60 + minute;

    const openMin = (day === 0 || day === 6) ? 480 : 420;
    const closeMin = 960;

    let isOpen = totalMinutes >= openMin && totalMinutes < closeMin;
    let isClosingSoon = totalMinutes >= (closeMin - 45) && totalMinutes < closeMin;

    if (melbTimeEl) {
      melbTimeEl.textContent = `${melbTimeStr} • Melbourne`;
    }

    if (statusDot && statusText) {
      if (isOpen) {
        statusDot.style.background = isClosingSoon ? '#f59e0b' : '#10b981';
        statusDot.style.boxShadow = isClosingSoon ? '0 0 10px #f59e0b' : '0 0 10px #10b981';
        statusText.textContent = isClosingSoon ? 'Closing Soon (4:00 PM)' : 'Open Today (Until 4:00 PM)';
      } else {
        statusDot.style.background = '#ef4444';
        statusDot.style.boxShadow = '0 0 10px #ef4444';
        statusText.textContent = day === 0 || day === 6 ? 'Closed • Opens 8:00 AM' : 'Closed • Opens 7:00 AM';
      }
    }

    const days = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
    const currentDayClass = `hours-${days[day]}`;
    document.querySelectorAll('.hours-table tr').forEach(row => {
      if (row.classList.contains(currentDayClass)) {
        row.classList.add('current-day');
      }
    });
  }

  updateStatus();
  setInterval(updateStatus, 30000);
}

/* --------------------------------------------------------------------------
   2. Header Scroll Effect
   -------------------------------------------------------------------------- */
function initHeader() {
  const header = document.querySelector('.header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }, { passive: true });
}

/* --------------------------------------------------------------------------
   3. 3D Tour HUD Dynamic Updates
   -------------------------------------------------------------------------- */
function initTourHUD() {
  const stopNum = document.getElementById('tour-stop-num');
  const stopTitle = document.getElementById('tour-stop-title');
  const stopSubtitle = document.getElementById('tour-stop-subtitle');
  const stopCardTitle = document.getElementById('stop-card-title');
  const stopCardDesc = document.getElementById('stop-card-desc');
  const stopFeatures = document.getElementById('stop-features');
  const stopThumbImg = document.getElementById('stop-thumb-img');
  const timelineSteps = document.querySelectorAll('.timeline-step');

  window.onTourStopChanged = (stopData, index) => {
    if (!stopData) return;

    if (stopNum) stopNum.textContent = `0${stopData.id}`;
    if (stopTitle) stopTitle.textContent = stopData.title;
    if (stopSubtitle) stopSubtitle.textContent = stopData.subtitle;
    if (stopCardTitle) stopCardTitle.textContent = stopData.title;
    if (stopCardDesc) stopCardDesc.textContent = stopData.desc;

    if (stopFeatures) {
      stopFeatures.innerHTML = stopData.features
        .map(f => `<span class="stop-feat-tag"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M20 6L9 17l-5-5"/></svg>${f}</span>`)
        .join('');
    }

    if (stopThumbImg) {
      stopThumbImg.src = stopData.img;
      stopThumbImg.alt = stopData.title;
    }

    timelineSteps.forEach((step, idx) => {
      if (idx === index) {
        step.classList.add('active');
      } else {
        step.classList.remove('active');
      }
    });
  };

  timelineSteps.forEach((step) => {
    step.addEventListener('click', () => {
      const stopIdx = parseInt(step.getAttribute('data-stop'), 10) - 1;
      if (window.Overlay3D) {
        window.Overlay3D.jumpToStop(stopIdx);
      }
    });
  });
}

/* --------------------------------------------------------------------------
   4. Lighting Controller Theme Switcher
   -------------------------------------------------------------------------- */
function initLightingSwitcher() {
  const lightBtns = document.querySelectorAll('.light-btn');
  lightBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      lightBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const theme = btn.getAttribute('data-theme');
      if (window.Overlay3D) {
        window.Overlay3D.setLightingTheme(theme);
      }
    });
  });
}

/* --------------------------------------------------------------------------
   5. Cozy Ambient Audio Engine Toggle
   -------------------------------------------------------------------------- */
function initAudioToggle() {
  const audioBtn = document.querySelector('.btn-audio');
  if (!audioBtn) return;

  audioBtn.addEventListener('click', () => {
    if (window.CafeAudio) {
      const isPlaying = window.CafeAudio.toggle();
      if (isPlaying) {
        audioBtn.classList.add('playing');
        audioBtn.setAttribute('title', 'Mute Ambient Cafe Atmosphere');
        showToast('🎵 Ambient cafe soundscape playing...');
      } else {
        audioBtn.classList.remove('playing');
        audioBtn.setAttribute('title', 'Play Ambient Cafe Atmosphere');
      }
    }
  });
}

/* --------------------------------------------------------------------------
   6. Menu Filter Tabs
   -------------------------------------------------------------------------- */
function initMenuFilters() {
  const filterBtns = document.querySelectorAll('.menu-filter-btn');
  const menuCards = document.querySelectorAll('.menu-item-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');
      menuCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.style.display = 'flex';
          card.style.opacity = '1';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* --------------------------------------------------------------------------
   7. Gallery Lightbox Modal
   -------------------------------------------------------------------------- */
function initGalleryLightbox() {
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightboxModal = document.getElementById('lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');

  if (!lightboxModal) return;

  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      const title = item.querySelector('h5') ? item.querySelector('h5').textContent : 'Overlay Coffee Melbourne';
      if (img && lightboxImg) {
        lightboxImg.src = img.src;
        if (lightboxCaption) lightboxCaption.textContent = title;
        lightboxModal.classList.add('active');
      }
    });
  });

  const closeLightbox = () => {
    lightboxModal.classList.remove('active');
  };

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  lightboxModal.addEventListener('click', (e) => {
    if (e.target === lightboxModal) closeLightbox();
  });
}

/* --------------------------------------------------------------------------
   8. Reservation & Pre-Order Modal
   -------------------------------------------------------------------------- */
function initReservationModal() {
  const modal = document.getElementById('reservation-modal');
  const openBtns = document.querySelectorAll('.btn-open-reserve');
  const closeBtn = document.getElementById('reserve-modal-close');
  const form = document.getElementById('reservation-form');

  if (!modal) return;

  const openModal = () => {
    modal.classList.add('active');
    const dateInput = document.getElementById('reserve-date');
    if (dateInput && !dateInput.value) {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      dateInput.value = tomorrow.toISOString().split('T')[0];
    }
  };

  const closeModal = () => {
    modal.classList.remove('active');
  };

  openBtns.forEach(btn => btn.addEventListener('click', openModal));
  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      closeModal();
      showToast('☕ Reservation confirmed! A confirmation email has been sent.');
      form.reset();
    });
  }
}

/* --------------------------------------------------------------------------
   9. Quick Pre-Order from Menu Cards
   -------------------------------------------------------------------------- */
function initQuickOrder() {
  const quickOrderBtns = document.querySelectorAll('.btn-order-quick');
  const reserveNotes = document.getElementById('reserve-notes');
  const modal = document.getElementById('reservation-modal');

  quickOrderBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const card = btn.closest('.menu-item-card');
      const itemName = card ? card.querySelector('h4').textContent : 'Selected item';
      if (reserveNotes) {
        reserveNotes.value = `Pre-order item: ${itemName}`;
      }
      if (modal) {
        modal.classList.add('active');
      }
    });
  });
}

/* --------------------------------------------------------------------------
   10. Mobile Menu Navigation
   -------------------------------------------------------------------------- */
function initMobileMenu() {
  const menuBtn = document.querySelector('.mobile-menu-btn');
  const navLinks = document.querySelector('.nav-links');

  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => {
      const isVisible = navLinks.style.display === 'flex';
      navLinks.style.display = isVisible ? 'none' : 'flex';
      navLinks.style.position = 'absolute';
      navLinks.style.top = '100%';
      navLinks.style.left = '0';
      navLinks.style.width = '100%';
      navLinks.style.flexDirection = 'column';
      navLinks.style.background = 'rgba(252, 249, 245, 0.98)';
      navLinks.style.padding = '1.5rem';
      navLinks.style.boxShadow = 'var(--shadow-md)';
    });
  }
}

/* --------------------------------------------------------------------------
   11. Realistic Cafe Tour Video Engine (60fps Canvas Ken-Burns & Chapter Walkthrough)
   -------------------------------------------------------------------------- */
class CafeTourVideoEngine {
  constructor() {
    this.heroCanvas = document.getElementById('hero-tour-canvas');
    this.cinemaCanvas = document.getElementById('cinema-tour-canvas');
    this.cinemaModal = document.getElementById('cinema-tour-modal');

    this.scenes = [
      {
        id: 1,
        title: "Street Entrance & Laneway",
        subtitle: "320 Little Lonsdale Street",
        desc: "Step through the sleek charcoal facade into Melbourne’s quiet coffee sanctuary. Soft morning light reflects off clean glass and timber.",
        imgSrc: "assets/images/overlay-front.png",
        duration: 10,
        panStart: { x: 0.48, y: 0.48, zoom: 1.0 },
        panEnd: { x: 0.52, y: 0.52, zoom: 1.12 }
      },
      {
        id: 2,
        title: "Espresso Bar & Extraction",
        subtitle: "Precision Engineering",
        desc: "Custom matte white espresso machine calibrated to exacting pressure profiles, extracting signature single origins and house blends.",
        imgSrc: "assets/images/overlay-interior.png",
        duration: 10,
        panStart: { x: 0.4, y: 0.55, zoom: 1.05 },
        panEnd: { x: 0.35, y: 0.45, zoom: 1.15 }
      },
      {
        id: 3,
        title: "Roastery & Coffee Prep",
        subtitle: "Slow Brew Ritual",
        desc: "Dedicated pour-over station with Hario V60 drippers, mineral-balanced brew water, and single-origin micro-lots.",
        imgSrc: "assets/images/pourover-prep.jpg",
        duration: 10,
        panStart: { x: 0.5, y: 0.45, zoom: 1.0 },
        panEnd: { x: 0.52, y: 0.55, zoom: 1.14 }
      },
      {
        id: 4,
        title: "Architectural Interior & Canopy",
        subtitle: "Minimalist Stillness",
        desc: "The signature suspended ceiling canopy casts a soft diffused warm glow over minimalist bench seating and clean white surfaces.",
        imgSrc: "assets/images/overlay-interior.png",
        duration: 10,
        panStart: { x: 0.55, y: 0.4, zoom: 1.02 },
        panEnd: { x: 0.48, y: 0.52, zoom: 1.12 }
      },
      {
        id: 5,
        title: "Pastry Counter & Canelés",
        subtitle: "Artisan Bakery",
        desc: "Crisp caramelized Bordeaux Canelés, Basque burnt cheesecake, and delicate pastries baked fresh daily to pair with coffee.",
        imgSrc: "assets/images/overlay-counter.png",
        duration: 10,
        panStart: { x: 0.45, y: 0.52, zoom: 1.04 },
        panEnd: { x: 0.55, y: 0.48, zoom: 1.16 }
      },
      {
        id: 6,
        title: "Sunlit Laneway Courtyard",
        subtitle: "Melbourne Open-Air Vibe",
        desc: "Dappled sunlight through the laneway canopy, green potted foliage, and relaxed outdoor seating for leisurely mornings.",
        imgSrc: "assets/images/courtyard.jpg",
        duration: 10,
        panStart: { x: 0.52, y: 0.5, zoom: 1.0 },
        panEnd: { x: 0.48, y: 0.45, zoom: 1.12 }
      },
      {
        id: 7,
        title: "Barista Latte Art Pour",
        subtitle: "Silky Velvet Texture",
        desc: "Micro-foamed textured milk poured with delicate control into golden rich espresso crema, crafting signature tulip motifs.",
        imgSrc: "assets/images/latte-pour.jpg",
        duration: 10,
        panStart: { x: 0.48, y: 0.5, zoom: 1.0 },
        panEnd: { x: 0.52, y: 0.52, zoom: 1.18 }
      },
      {
        id: 8,
        title: "Roasted Single Origin Beans",
        subtitle: "Terroir & Roast Character",
        desc: "High-altitude Ethiopian and Colombian heirloom beans, roasted lightly to preserve vibrant floral aromas and fruity sweetness.",
        imgSrc: "assets/images/coffee-beans.jpg",
        duration: 10,
        panStart: { x: 0.5, y: 0.5, zoom: 1.02 },
        panEnd: { x: 0.53, y: 0.47, zoom: 1.15 }
      }
    ];

    this.totalDuration = this.scenes.reduce((acc, s) => acc + s.duration, 0); // 80s
    this.currentTime = 0;
    this.isPlaying = true;
    this.speed = 1.0;
    this.loadedImages = {};
    this.currentSceneIdx = 0;
    this.lastTime = performance.now();

    this.initImages();
    this.initControls();
    this.animate();
  }

  initImages() {
    this.scenes.forEach(scene => {
      const img = new Image();
      img.src = scene.imgSrc;
      this.loadedImages[scene.imgSrc] = img;
    });
  }

  initControls() {
    const heroPlayBtn = document.getElementById('hero-video-play-btn');
    const heroOverlay = document.getElementById('hero-video-overlay');
    const heroExpandBtn = document.getElementById('hero-video-expand-btn');
    const btnHeroVideoTour = document.getElementById('btn-hero-video-tour');

    const cinemaModal = document.getElementById('cinema-tour-modal');
    const cinemaClose = document.getElementById('cinema-modal-close');
    const cinemaPlayToggle = document.getElementById('cinema-play-toggle');
    const cinemaBigPlay = document.getElementById('cinema-big-play-btn');
    const cinemaCenterTrigger = document.getElementById('cinema-center-trigger');
    const cinemaPrev = document.getElementById('cinema-prev-stop');
    const cinemaNext = document.getElementById('cinema-next-stop');
    const cinemaSpeedBtn = document.getElementById('cinema-speed-btn');
    const cinemaAudioBtn = document.getElementById('cinema-audio-btn');
    const cinemaJump3d = document.getElementById('cinema-jump-3d-btn');
    const cinemaChapters = document.querySelectorAll('.cinema-chapter-btn');
    const cinemaScrubber = document.getElementById('cinema-scrubber-track');
    const cinemaThemes = document.querySelectorAll('.cinema-theme-btn');

    // Hero Play Toggle
    if (heroPlayBtn) {
      heroPlayBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.togglePlay();
      });
    }

    // Hero preview click to expand
    if (heroOverlay) {
      heroOverlay.addEventListener('click', () => {
        this.openCinemaModal();
      });
    }

    if (heroExpandBtn) {
      heroExpandBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.openCinemaModal();
      });
    }

    if (btnHeroVideoTour) {
      btnHeroVideoTour.addEventListener('click', () => {
        this.openCinemaModal();
        this.play();
      });
    }

    // Cinema Modal Controls
    if (cinemaClose && cinemaModal) {
      cinemaClose.addEventListener('click', () => {
        cinemaModal.classList.remove('active');
      });
      cinemaModal.addEventListener('click', (e) => {
        if (e.target === cinemaModal) cinemaModal.classList.remove('active');
      });
    }

    if (cinemaPlayToggle) {
      cinemaPlayToggle.addEventListener('click', () => this.togglePlay());
    }

    if (cinemaBigPlay) {
      cinemaBigPlay.addEventListener('click', () => this.togglePlay());
    }

    if (cinemaCenterTrigger) {
      cinemaCenterTrigger.addEventListener('click', () => this.togglePlay());
    }

    if (cinemaPrev) {
      cinemaPrev.addEventListener('click', () => this.prevScene());
    }

    if (cinemaNext) {
      cinemaNext.addEventListener('click', () => this.nextScene());
    }

    // Speed toggle (1.0x -> 1.5x -> 2.0x -> 1.0x)
    if (cinemaSpeedBtn) {
      cinemaSpeedBtn.addEventListener('click', () => {
        if (this.speed === 1.0) this.speed = 1.5;
        else if (this.speed === 1.5) this.speed = 2.0;
        else this.speed = 1.0;
        cinemaSpeedBtn.textContent = `${this.speed.toFixed(1)}x`;
      });
    }

    // Audio toggle
    if (cinemaAudioBtn) {
      cinemaAudioBtn.addEventListener('click', () => {
        if (window.CafeAudio) {
          const isPlaying = window.CafeAudio.toggle();
          cinemaAudioBtn.style.color = isPlaying ? 'var(--accent-gold)' : '';
        }
      });
    }

    // Jump to 3D Viewport
    if (cinemaJump3d) {
      cinemaJump3d.addEventListener('click', () => {
        if (cinemaModal) cinemaModal.classList.remove('active');
        const tourEl = document.getElementById('tour');
        if (tourEl) {
          tourEl.scrollIntoView({ behavior: 'smooth' });
        }
        if (window.Overlay3D) {
          window.Overlay3D.jumpToStop(this.currentSceneIdx);
        }
      });
    }

    // Chapter Buttons
    cinemaChapters.forEach(btn => {
      btn.addEventListener('click', () => {
        const stopIdx = parseInt(btn.getAttribute('data-stop'), 10);
        this.jumpToScene(stopIdx);
      });
    });

    // Scrubber click/drag
    if (cinemaScrubber) {
      cinemaScrubber.addEventListener('click', (e) => {
        const rect = cinemaScrubber.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const progress = Math.max(0, Math.min(1, clickX / rect.width));
        this.seek(progress);
      });
    }

    // Theme selector inside cinema
    cinemaThemes.forEach(btn => {
      btn.addEventListener('click', () => {
        cinemaThemes.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const theme = btn.getAttribute('data-theme');
        if (window.Overlay3D) {
          window.Overlay3D.setLightingTheme(theme);
        }
      });
    });

    // Keyboard Shortcuts
    window.addEventListener('keydown', (e) => {
      if (cinemaModal && cinemaModal.classList.contains('active')) {
        if (e.code === 'Space') {
          e.preventDefault();
          this.togglePlay();
        } else if (e.code === 'ArrowRight') {
          e.preventDefault();
          this.nextScene();
        } else if (e.code === 'ArrowLeft') {
          e.preventDefault();
          this.prevScene();
        } else if (e.code === 'Escape') {
          cinemaModal.classList.remove('active');
        }
      }
    });
  }

  openCinemaModal() {
    if (this.cinemaModal) {
      this.cinemaModal.classList.add('active');
      this.play();
    }
  }

  play() {
    this.isPlaying = true;
    this.updatePlayIcons();
  }

  pause() {
    this.isPlaying = false;
    this.updatePlayIcons();
  }

  togglePlay() {
    this.isPlaying = !this.isPlaying;
    this.updatePlayIcons();
  }

  updatePlayIcons() {
    const heroBtn = document.getElementById('hero-video-play-btn');
    const cinemaToggleIcon = document.getElementById('cinema-play-icon');
    const cinemaCenterTrigger = document.getElementById('cinema-center-trigger');

    if (heroBtn) {
      heroBtn.innerHTML = this.isPlaying
        ? '<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>'
        : '<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>';
    }

    if (cinemaToggleIcon) {
      cinemaToggleIcon.innerHTML = this.isPlaying
        ? '<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>'
        : '<path d="M8 5v14l11-7z"/>';
    }

    if (cinemaCenterTrigger) {
      cinemaCenterTrigger.classList.toggle('paused', !this.isPlaying);
    }
  }

  seek(progress) {
    this.currentTime = progress * this.totalDuration;
  }

  jumpToScene(idx) {
    if (idx < 0 || idx >= this.scenes.length) return;
    let accumulatedTime = 0;
    for (let i = 0; i < idx; i++) {
      accumulatedTime += this.scenes[i].duration;
    }
    this.currentTime = accumulatedTime + 0.05;
    this.play();
  }

  nextScene() {
    const nextIdx = (this.currentSceneIdx + 1) % this.scenes.length;
    this.jumpToScene(nextIdx);
  }

  prevScene() {
    const prevIdx = (this.currentSceneIdx - 1 + this.scenes.length) % this.scenes.length;
    this.jumpToScene(prevIdx);
  }

  formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  }

  renderCanvas(canvas, currentScene, nextScene, sceneProgress, crossFadeT) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;

    ctx.clearRect(0, 0, w, h);

    const drawFrame = (scene, localProgress, alpha = 1.0) => {
      const img = this.loadedImages[scene.imgSrc];
      if (!img || !img.complete || img.naturalWidth === 0) return;

      const pStart = scene.panStart;
      const pEnd = scene.panEnd;

      const curX = pStart.x + (pEnd.x - pStart.x) * localProgress;
      const curY = pStart.y + (pEnd.y - pStart.y) * localProgress;
      const curZoom = pStart.zoom + (pEnd.zoom - pStart.zoom) * localProgress;

      ctx.save();
      ctx.globalAlpha = alpha;

      // Center and scale with Ken-Burns pan/zoom
      ctx.translate(w / 2, h / 2);
      ctx.scale(curZoom, curZoom);
      ctx.translate(-w * curX, -h * curY);

      // Draw aspect-covered image
      const imgRatio = img.naturalWidth / img.naturalHeight;
      const canvasRatio = w / h;
      let drawW, drawH, drawX, drawY;

      if (imgRatio > canvasRatio) {
        drawH = h;
        drawW = h * imgRatio;
        drawX = (w - drawW) / 2;
        drawY = 0;
      } else {
        drawW = w;
        drawH = w / imgRatio;
        drawX = 0;
        drawY = (h - drawH) / 2;
      }

      ctx.drawImage(img, drawX, drawY, drawW, drawH);
      ctx.restore();
    };

    // 1. Draw Current Scene
    drawFrame(currentScene, sceneProgress, 1.0);

    // 2. Cross-fade Next Scene if transitioning
    if (crossFadeT > 0 && nextScene) {
      drawFrame(nextScene, 0.05, crossFadeT);
    }

    // 3. Cinematic Warm Sunlight Flare & Soft Vignette
    ctx.save();
    const grad = ctx.createRadialGradient(w * 0.7, h * 0.3, 10, w * 0.5, h * 0.5, w * 0.85);
    grad.addColorStop(0, 'rgba(255, 235, 200, 0.18)');
    grad.addColorStop(0.5, 'rgba(196, 122, 71, 0.05)');
    grad.addColorStop(1, 'rgba(20, 16, 14, 0.35)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
    ctx.restore();
  }

  updateHUD(currentScene, globalProgress) {
    const timeStr = `${this.formatTime(this.currentTime)} / ${this.formatTime(this.totalDuration)}`;

    // 1. Hero HUD
    const heroTime = document.getElementById('hero-video-timecode');
    const heroStopPill = document.getElementById('hero-video-stop-pill');
    const heroStopName = document.getElementById('hero-video-stop-name');
    const heroProgFill = document.getElementById('hero-video-progress-fill');

    if (heroTime) heroTime.textContent = timeStr;
    if (heroStopPill) heroStopPill.textContent = `Stop 0${currentScene.id}`;
    if (heroStopName) heroStopName.textContent = currentScene.title;
    if (heroProgFill) heroProgFill.style.width = `${globalProgress * 100}%`;

    // 2. Cinema Modal HUD
    const cinemaHeading = document.getElementById('cinema-stop-heading');
    const cinemaTimeDisplay = document.getElementById('cinema-time-display');
    const cinemaScrubFill = document.getElementById('cinema-scrubber-fill');
    const cinemaScrubHandle = document.getElementById('cinema-scrubber-handle');
    const cinemaCapTag = document.getElementById('cinema-caption-tag');
    const cinemaCapText = document.getElementById('cinema-caption-text');
    const cinemaChapterBtns = document.querySelectorAll('.cinema-chapter-btn');

    if (cinemaHeading) cinemaHeading.textContent = `0${currentScene.id}. ${currentScene.title}`;
    if (cinemaTimeDisplay) cinemaTimeDisplay.textContent = timeStr;
    if (cinemaScrubFill) cinemaScrubFill.style.width = `${globalProgress * 100}%`;
    if (cinemaScrubHandle) cinemaScrubHandle.style.left = `${globalProgress * 100}%`;

    if (cinemaCapTag) cinemaCapTag.textContent = currentScene.subtitle;
    if (cinemaCapText) cinemaCapText.textContent = currentScene.desc;

    // Update active chapter button
    cinemaChapterBtns.forEach((btn, idx) => {
      if (idx === this.currentSceneIdx) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });
  }

  animate() {
    requestAnimationFrame(() => this.animate());

    const now = performance.now();
    const dt = (now - this.lastTime) / 1000;
    this.lastTime = now;

    if (this.isPlaying) {
      this.currentTime += dt * this.speed;
      if (this.currentTime >= this.totalDuration) {
        this.currentTime = 0;
      }
    }

    // Calculate current scene index & local time
    let accumulated = 0;
    let currentScene = this.scenes[0];
    let nextScene = this.scenes[1];
    let localTime = 0;
    let sceneIdx = 0;

    for (let i = 0; i < this.scenes.length; i++) {
      const s = this.scenes[i];
      if (this.currentTime >= accumulated && this.currentTime < accumulated + s.duration) {
        currentScene = s;
        nextScene = this.scenes[(i + 1) % this.scenes.length];
        localTime = this.currentTime - accumulated;
        sceneIdx = i;
        break;
      }
      accumulated += s.duration;
    }

    this.currentSceneIdx = sceneIdx;
    const sceneProgress = localTime / currentScene.duration;
    const globalProgress = this.currentTime / this.totalDuration;

    // Cross-fade in last 1.4 seconds of scene
    const crossFadeDuration = 1.4;
    const timeRemaining = currentScene.duration - localTime;
    const crossFadeT = timeRemaining < crossFadeDuration
      ? (1 - timeRemaining / crossFadeDuration)
      : 0;

    // Render Canvas
    this.renderCanvas(this.heroCanvas, currentScene, nextScene, sceneProgress, crossFadeT);
    if (this.cinemaModal && this.cinemaModal.classList.contains('active')) {
      this.renderCanvas(this.cinemaCanvas, currentScene, nextScene, sceneProgress, crossFadeT);
    }

    // Update HUD Text & Timelines
    this.updateHUD(currentScene, globalProgress);
  }
}

function initTourVideoEngine() {
  window.CafeVideoTour = new CafeTourVideoEngine();
}

/* --------------------------------------------------------------------------
   Toast Notification Helper
   -------------------------------------------------------------------------- */
function showToast(message) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 4000);
}