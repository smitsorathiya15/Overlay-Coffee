import React, { useState, useEffect, useRef } from 'react';
import { TOUR_STOPS } from '../data/tourData.js';

export const TourCinemaModal = ({ isOpen, onClose, onJump3D, currentTheme, onSetTheme, onToggleAudio }) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [speed, setSpeed] = useState(1.0);
  const [currentTime, setCurrentTime] = useState(0);
  const [currentStopIdx, setCurrentStopIdx] = useState(0);

  const canvasRef = useRef(null);
  const animRef = useRef(null);
  const imagesRef = useRef({});
  const scrubberRef = useRef(null);
  const totalDuration = TOUR_STOPS.reduce((acc, s) => acc + s.duration, 0);

  useEffect(() => {
    TOUR_STOPS.forEach(stop => {
      const img = new Image();
      img.src = stop.img;
      imagesRef.current[stop.img] = img;
    });
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    setIsPlaying(true);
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

      setCurrentTime((prev) => {
        if (!isPlaying) return prev;
        let next = prev + dt * speed;
        if (next >= totalDuration) next = 0;
        return next;
      });

      // Find active scene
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

      setCurrentStopIdx(sIdx);
      const sceneProg = localTime / curScene.duration;
      const time = now * 0.001;

      ctx.clearRect(0, 0, w, h);

      // Render 3D Flight Camera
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

      // Draw outgoing scene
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

      // Dynamic Sun Flare & Bloom
      if (curScene.flare) {
        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        const fx = curScene.flare.x * w;
        const fy = curScene.flare.y * h;
        const fSize = Math.min(w, h) * 0.75;
        const flareGrad = ctx.createRadialGradient(fx, fy, 10, fx, fy, fSize);
        flareGrad.addColorStop(0, curScene.flare.color);
        flareGrad.addColorStop(0.4, 'rgba(255, 210, 140, 0.14)');
        flareGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = flareGrad;
        ctx.fillRect(0, 0, w, h);
        ctx.restore();
      }

      // Vignette
      ctx.save();
      const vignette = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.35, w / 2, h / 2, Math.max(w, h) * 0.75);
      vignette.addColorStop(0, 'rgba(0, 0, 0, 0)');
      vignette.addColorStop(1, 'rgba(12, 10, 9, 0.55)');
      ctx.fillStyle = vignette;
      ctx.fillRect(0, 0, w, h);
      ctx.restore();
    };

    render();
    return () => cancelAnimationFrame(animRef.current);
  }, [isOpen, isPlaying, speed, currentTime, totalDuration]);

  // Keyboard controls
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.code === 'Space') {
        e.preventDefault();
        setIsPlaying(!isPlaying);
      } else if (e.code === 'ArrowRight') {
        e.preventDefault();
        jumpToStop((currentStopIdx + 1) % TOUR_STOPS.length);
      } else if (e.code === 'ArrowLeft') {
        e.preventDefault();
        jumpToStop((currentStopIdx - 1 + TOUR_STOPS.length) % TOUR_STOPS.length);
      } else if (e.code === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, isPlaying, currentStopIdx]);

  const jumpToStop = (idx) => {
    let accumulated = 0;
    for (let i = 0; i < idx; i++) {
      accumulated += TOUR_STOPS[i].duration;
    }
    setCurrentTime(accumulated + 0.05);
    setIsPlaying(true);
  };

  const handleScrubberClick = (e) => {
    if (!scrubberRef.current) return;
    const rect = scrubberRef.current.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const ratio = Math.max(0, Math.min(1, clickX / rect.width));
    setCurrentTime(ratio * totalDuration);
  };

  const toggleSpeed = () => {
    if (speed === 1.0) setSpeed(1.5);
    else if (speed === 1.5) setSpeed(2.0);
    else setSpeed(1.0);
  };

  const activeStop = TOUR_STOPS[currentStopIdx] || TOUR_STOPS[0];
  const progressRatio = currentTime / totalDuration;
  const mins = Math.floor(currentTime / 60);
  const secs = Math.floor(currentTime % 60);
  const timeStr = `${mins < 10 ? '0' : ''}${mins}:${secs < 10 ? '0' : ''}${secs} / 00:30`;

  return (
    <div className={`modal-overlay cinema-modal-overlay ${isOpen ? 'active' : ''}`}>
      <div className="cinema-modal-container">
        
        {/* Top Header */}
        <div className="cinema-top-bar">
          <div className="cinema-title-wrap">
            <span className="cinema-badge">4K Ultra HD • 3D Steadicam Tour</span>
            <h3 id="cinema-stop-heading">0{activeStop.id}. {activeStop.title}</h3>
          </div>

          <div className="cinema-top-actions">
            <button className="cinema-close-btn" onClick={onClose} aria-label="Close Video Tour">✕</button>
          </div>
        </div>

        {/* Video Canvas Viewport */}
        <div className="cinema-viewport">
          <canvas id="cinema-tour-canvas" ref={canvasRef} width="1280" height="720" />
          <div className="cinema-lens-flare" />

          <div className={`cinema-center-trigger ${!isPlaying ? 'paused' : ''}`} onClick={() => setIsPlaying(!isPlaying)}>
            <button className="cinema-big-play-btn" aria-label="Toggle Play">
              {isPlaying ? (
                <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>
              ) : (
                <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
              )}
            </button>
          </div>

          {/* Subtitle Caption */}
          <div className="cinema-caption-box">
            <div className="cinema-caption-tag">{activeStop.subtitle}</div>
            <p>{activeStop.desc}</p>
          </div>
        </div>

        {/* Chapter Timeline Pills */}
        <div className="cinema-chapters-bar">
          {TOUR_STOPS.map((stop, idx) => (
            <button
              key={stop.id}
              className={`cinema-chapter-btn ${idx === currentStopIdx ? 'active' : ''}`}
              onClick={() => jumpToStop(idx)}
            >
              <span>0{stop.id}</span> {stop.title.split(' ')[0]}
            </button>
          ))}
        </div>

        {/* Scrubber & Controls */}
        <div className="cinema-controls-bar">
          <div className="cinema-scrubber-track" ref={scrubberRef} onClick={handleScrubberClick}>
            <div className="cinema-scrubber-fill" style={{ width: `${progressRatio * 100}%` }} />
            <div className="cinema-scrubber-handle" style={{ left: `${progressRatio * 100}%` }} />
          </div>

          <div className="cinema-controls-row">
            <div className="cinema-ctrl-left">
              <button className="cinema-ctrl-btn" onClick={() => setIsPlaying(!isPlaying)} title="Play / Pause (Space)">
                {isPlaying ? (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>
                ) : (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                )}
              </button>
              <button className="cinema-ctrl-btn" onClick={() => jumpToStop((currentStopIdx - 1 + TOUR_STOPS.length) % TOUR_STOPS.length)} title="Previous Scene">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 20L9 12l10-8v16zM5 19V5"/></svg>
              </button>
              <button className="cinema-ctrl-btn" onClick={() => jumpToStop((currentStopIdx + 1) % TOUR_STOPS.length)} title="Next Scene">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 4l10 8-10 8V4zM19 5v14"/></svg>
              </button>
              <div className="cinema-time-display">{timeStr}</div>
            </div>

            <div className="cinema-ctrl-right">
              <button className="cinema-ctrl-btn" onClick={toggleSpeed} title="Playback Speed">
                {speed.toFixed(1)}x
              </button>
              <button className="cinema-ctrl-btn" onClick={onToggleAudio} title="Toggle Ambient Audio">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
              </button>
              <button className="cinema-action-pill" onClick={() => { onClose(); onJump3D(currentStopIdx); }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>
                Explore in 3D
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
