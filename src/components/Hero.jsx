import React, { useState, useEffect, useRef } from 'react';
import { TOUR_STOPS } from '../data/tourData.js';

export const Hero = ({ onOpenCinema, onJumpToTour }) => {
  const [melbTime, setMelbTime] = useState('');
  const [isOpen, setIsOpen] = useState(true);
  const [isClosingSoon, setIsClosingSoon] = useState(false);
  const [heroPlaying, setHeroPlaying] = useState(true);
  const [currentSceneIdx, setCurrentSceneIdx] = useState(0);
  const [timecodeStr, setTimecodeStr] = useState('0:00 / 0:30');
  const [progressPct, setProgressPct] = useState(0);
  const [hasScrolled, setHasScrolled] = useState(false);

  const canvasRef = useRef(null);
  const animRef = useRef(null);
  const imagesRef = useRef({});

  // 1. Scroll listener for disappearing scroll indicator
  useEffect(() => {
    const handleScroll = () => {
      setHasScrolled(window.scrollY > 25);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 2. Live Melbourne Time & Status
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const timeStr = now.toLocaleTimeString('en-AU', {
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

      const open = totalMinutes >= openMin && totalMinutes < closeMin;
      const closing = totalMinutes >= (closeMin - 45) && totalMinutes < closeMin;

      setMelbTime(`${timeStr} • Melbourne`);
      setIsOpen(open);
      setIsClosingSoon(closing);
    };

    updateTime();
    const interval = setInterval(updateTime, 15000);
    return () => clearInterval(interval);
  }, []);

  // 2. Preload Images for Hero Canvas
  useEffect(() => {
    TOUR_STOPS.forEach(stop => {
      const img = new Image();
      img.src = stop.img;
      imagesRef.current[stop.img] = img;
    });
  }, []);

  // 3. Hero Video Canvas Animation Loop (Starting strictly at Stop 01 / Frame 1 with 3D flight camera)
  useEffect(() => {
    let currentTime = 0;
    const totalDuration = TOUR_STOPS.reduce((acc, s) => acc + s.duration, 0); // 80s
    let lastTime = performance.now();

    const render = () => {
      animRef.current = requestAnimationFrame(render);
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      const w = canvas.width;
      const h = canvas.height;

      const now = performance.now();
      const dt = (now - lastTime) / 1000;
      lastTime = now;

      if (heroPlaying) {
        currentTime += dt;
        if (currentTime >= totalDuration) currentTime = 0;
      }

      // Calculate current stop
      let accumulated = 0;
      let curScene = TOUR_STOPS[0];
      let nextScene = TOUR_STOPS[1];
      let localTime = 0;
      let sIdx = 0;

      for (let i = 0; i < TOUR_STOPS.length; i++) {
        const s = TOUR_STOPS[i];
        if (currentTime >= accumulated && currentTime < accumulated + s.duration) {
          curScene = s;
          nextScene = TOUR_STOPS[(i + 1) % TOUR_STOPS.length];
          localTime = currentTime - accumulated;
          sIdx = i;
          break;
        }
        accumulated += s.duration;
      }

      setCurrentSceneIdx(sIdx);
      const sceneProg = localTime / curScene.duration;
      const globalProg = currentTime / totalDuration;
      setProgressPct(globalProg * 100);

      const mins = Math.floor(currentTime / 60);
      const secs = Math.floor(currentTime % 60);
      setTimecodeStr(`${mins}:${secs < 10 ? '0' : ''}${secs} / 0:30`);

      const time = now * 0.001;
      ctx.clearRect(0, 0, w, h);

      // Render 3D Flight Camera for Hero preview
      const drawFlight = (scene, p, alpha, mode, flightVec) => {
        const img = imagesRef.current[scene.img];
        if (!img || !img.complete || img.naturalWidth === 0) return;

        const driftX = Math.sin(time * 0.6 + scene.id) * 0.008;
        const driftY = Math.cos(time * 0.5 + scene.id) * 0.006;
        const driftRot = Math.sin(time * 0.4 + scene.id) * 0.005;

        const basePX = scene.panStart.x + (scene.panEnd.x - scene.panStart.x) * p + driftX;
        const basePY = scene.panStart.y + (scene.panEnd.y - scene.panStart.y) * p + driftY;
        const baseZoom = scene.panStart.zoom + (scene.panEnd.zoom - scene.panStart.zoom) * p;

        let scale = baseZoom * 1.06;
        let transX = 0;
        let transY = 0;
        let rot = driftRot;

        if (mode === 'outgoing') {
          const easeOut = Math.pow(p, 2.0);
          scale *= (1.0 + easeOut * (flightVec.dz || 0.32));
          transX = (flightVec.dx || 0) * w * easeOut;
          transY = (flightVec.dy || 0) * h * easeOut;
          rot += (flightVec.rotZ || 0) * easeOut;
        } else if (mode === 'incoming') {
          const easeIn = 1.0 - Math.pow(1.0 - p, 2.2);
          const startScale = 0.88;
          scale *= (startScale + (1.0 - startScale) * easeIn);
          transX = -(flightVec.dx || 0) * w * (1.0 - easeIn) * 0.8;
          transY = -(flightVec.dy || 0) * h * (1.0 - easeIn) * 0.8;
          rot -= (flightVec.rotZ || 0) * (1.0 - easeIn);
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
        ctx.translate(w / 2 + transX, h / 2 + transY);
        ctx.rotate(rot);
        ctx.scale(scale, scale);
        ctx.translate(-w * basePX, -h * basePY);

        const imgRatio = img.naturalWidth / img.naturalHeight;
        const canvasRatio = w / h;
        let dW, dH, dX, dY;
        if (imgRatio > canvasRatio) {
          dH = h; dW = h * imgRatio; dX = (w - dW) / 2; dY = 0;
        } else {
          dW = w; dH = w / imgRatio; dX = 0; dY = (h - dH) / 2;
        }
        ctx.drawImage(img, dX, dY, dW, dH);
        ctx.restore();
      };

      const curFlight = curScene.flightVector || { dx: 0, dy: 0, dz: 0.3, rotZ: 0 };
      drawFlight(curScene, sceneProg, 1.0, 'outgoing', curFlight);

      // Cross-glide transition in last 1.8s
      const crossFadeDuration = 1.8;
      const remaining = curScene.duration - localTime;
      if (remaining < crossFadeDuration) {
        const transT = 1.0 - (remaining / crossFadeDuration);
        const nextFlight = nextScene.flightVector || { dx: 0, dy: 0, dz: 0.3, rotZ: 0 };
        const smoothAlpha = Math.pow(transT, 1.2);
        drawFlight(nextScene, transT * 0.15, smoothAlpha, 'incoming', nextFlight);
      }

      // Warm subtle flare & soft vignette
      if (curScene.flare) {
        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        const fx = curScene.flare.x * w;
        const fy = curScene.flare.y * h;
        const fSize = Math.min(w, h) * 0.85;
        const flareGrad = ctx.createRadialGradient(fx, fy, 10, fx, fy, fSize);
        flareGrad.addColorStop(0, curScene.flare.color);
        flareGrad.addColorStop(0.4, 'rgba(255, 210, 140, 0.14)');
        flareGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = flareGrad;
        ctx.fillRect(0, 0, w, h);
        ctx.restore();
      }

      ctx.save();
      const grad = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.35, w / 2, h / 2, Math.max(w, h) * 0.75);
      grad.addColorStop(0, 'rgba(0, 0, 0, 0)');
      grad.addColorStop(1, 'rgba(20, 16, 14, 0.45)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
      ctx.restore();
    };

    render();
    return () => cancelAnimationFrame(animRef.current);
  }, [heroPlaying]);

  const activeStopData = TOUR_STOPS[currentSceneIdx] || TOUR_STOPS[0];

  return (
    <section className="hero-section" id="hero">
      <div className="container">
        <div className="hero-grid">
          
          {/* Hero Left Content */}
          <div className="hero-text-content">
            <div className="hero-pill">
              <span 
                className="status-dot" 
                style={{ 
                  background: isOpen ? (isClosingSoon ? '#f59e0b' : '#10b981') : '#ef4444',
                  boxShadow: isOpen ? (isClosingSoon ? '0 0 10px #f59e0b' : '0 0 10px #10b981') : '0 0 10px #ef4444'
                }} 
              />
              <span className="hero-pill-status">
                {isOpen 
                  ? (isClosingSoon ? 'Closing Soon (4:00 PM)' : 'Open Today • Until 4:00 PM')
                  : 'Closed • Opens 7:00 AM'
                }
              </span>
              <span className="hero-pill-divider">|</span>
              <span className="hero-pill-time">{melbTime}</span>
            </div>

            <h1 className="hero-title">
              Where Coffee Meets <em>Architectural Stillness.</em>
            </h1>

            <p className="hero-subtitle">
              A serene sanctuary tucked into Little Lonsdale Street. Discover precision-extracted single origins, slow-poured filter rituals, and handcrafted Canelés de Bordeaux in a warm minimalist setting.
            </p>

            <div className="hero-cta-group">
              <button className="btn-primary btn-launch-video-tour" onClick={onOpenCinema}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                Watch Realistic Tour Video
              </button>
              <a href="#tour" className="btn-secondary" onClick={onJumpToTour}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14M19 12l-7 7-7-7"/></svg>
                3D Cafe Tour
              </a>
              <a href="#menu" className="btn-secondary">
                Seasonal Menu
              </a>
            </div>

            <div className="hero-stats">
              <div className="stat-item">
                <h4>320</h4>
                <p>Little Lonsdale St</p>
              </div>
              <div className="stat-item">
                <h4>88+</h4>
                <p>SCA Single Origins</p>
              </div>
              <div className="stat-item">
                <h4>7D</h4>
                <p>Mon–Sun 7am–4pm</p>
              </div>
            </div>
          </div>

          {/* Hero Right: Interactive 4K Tour Preview Player */}
          <div className="hero-card-preview" id="hero-tour-preview-card">
            <div className="hero-card-video-wrap" onClick={onOpenCinema}>
              <canvas id="hero-tour-canvas" ref={canvasRef} width="600" height="360" />
              
              <div className="hero-video-overlay">
                <div className="hero-video-top-bar">
                  <span className="video-live-badge">
                    <span className="live-dot" /> 4K Ultra HD Tour
                  </span>
                  <span className="video-timecode">{timecodeStr}</span>
                </div>

                <button 
                  className="hero-video-play-btn" 
                  onClick={(e) => {
                    e.stopPropagation();
                    setHeroPlaying(!heroPlaying);
                  }}
                  aria-label="Play Tour Video"
                >
                  {heroPlaying ? (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>
                  ) : (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                  )}
                </button>

                <div className="hero-video-bottom-bar">
                  <div className="hero-video-title-wrap">
                    <span className="hero-video-stop-pill">Stop 0{activeStopData.id}</span>
                    <span className="hero-video-stop-name">{activeStopData.title}</span>
                  </div>
                  <button 
                    className="hero-video-expand-btn" 
                    title="Expand Fullscreen Tour"
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenCinema();
                    }}
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>
                  </button>
                </div>

                <div className="hero-video-progress-bar">
                  <div className="hero-video-progress-fill" style={{ width: `${progressPct}%` }} />
                </div>
              </div>
            </div>

            <div className="hero-card-meta">
              <span className="badge-tag">Melbourne CBD</span>
              <span className="hero-card-subtitle">
                Shop 1 • Interactive Walkthrough
              </span>
            </div>
            <div className="hero-card-address">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent-gold)" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
              320 Little Lonsdale St, Melbourne VIC 3000
            </div>
          </div>

        </div>

        <div className={`scroll-indicator ${hasScrolled ? 'hidden' : ''}`} onClick={onJumpToTour}>
          <div className="mouse-icon">
            <div className="wheel" />
          </div>
          <span>Scroll or click to explore tour</span>
        </div>
      </div>
    </section>
  );
};
