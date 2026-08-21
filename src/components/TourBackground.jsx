import React, { useEffect, useRef } from 'react';
import { TOUR_STOPS } from '../data/tourData.js';

export const TourBackground = ({ theme = 'morning', activeStop = 0, onStopChange }) => {
  const canvasRef = useRef(null);
  const engineRef = useRef(null);
  const imagesRef = useRef({});

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });

    // Enable high-definition crisp image smoothing
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    // Preload images
    TOUR_STOPS.forEach(stop => {
      if (!imagesRef.current[stop.img]) {
        const img = new Image();
        img.src = stop.img;
        imagesRef.current[stop.img] = img;
      }
    });

    const state = {
      scrollProgress: 0,
      targetProgress: 0,
      mouse: { x: 0, y: 0, targetX: 0, targetY: 0 },
      time: 0,
      animId: null,
      theme: theme,
      particles: Array.from({ length: 45 }, (_, i) => ({
        x: Math.random(),
        y: Math.random(),
        layer: (i % 3) + 1,
        size: (i % 3 === 2 ? 2.0 : (i % 3 === 1 ? 1.2 : 0.7)) + Math.random() * 0.8,
        speedX: (Math.random() - 0.5) * 0.00025 * ((i % 3) + 1),
        speedY: (-0.0001 - Math.random() * 0.00025) * ((i % 3) + 1),
        alpha: 0.12 + Math.random() * 0.35,
        pulse: Math.random() * Math.PI * 2
      }))
    };

    const handleResize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
    };
    handleResize();

    const handleMouseMove = (e) => {
      state.mouse.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      state.mouse.targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const handleScroll = () => {
      const tourEl = document.getElementById('tour');
      if (!tourEl) {
        state.targetProgress = 0;
        return;
      }
      const rect = tourEl.getBoundingClientRect();
      const tourTop = rect.top + window.scrollY;
      const tourHeight = tourEl.scrollHeight - window.innerHeight;

      if (window.scrollY < tourTop) {
        state.targetProgress = 0; // Strictly Stop 1 in Hero section
      } else if (window.scrollY > tourTop + tourHeight) {
        state.targetProgress = 1;
      } else {
        state.targetProgress = Math.min(Math.max((window.scrollY - tourTop) / Math.max(tourHeight, 1), 0), 1);
      }

      const containerEl = document.getElementById('webgl-container');
      if (containerEl) {
        if (window.scrollY > tourTop + tourHeight + 150) {
          containerEl.style.opacity = '0';
        } else {
          containerEl.style.opacity = '1';
        }
      }
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Render razor-sharp 3D camera flight layer
    const renderFlightLayer = (scene, progress, alpha, depthMode, flightVec, time, mouse, w, h) => {
      const img = imagesRef.current[scene.img];
      if (!img || !img.complete || img.naturalWidth === 0) return;

      const driftX = Math.sin(time * 0.6 + scene.id) * 0.005;
      const driftY = Math.cos(time * 0.4 + scene.id) * 0.004;
      const driftRot = Math.sin(time * 0.3 + scene.id) * 0.003;

      const basePX = scene.panStart.x + (scene.panEnd.x - scene.panStart.x) * progress + driftX;
      const basePY = scene.panStart.y + (scene.panEnd.y - scene.panStart.y) * progress + driftY;
      const baseZoom = scene.panStart.zoom + (scene.panEnd.zoom - scene.panStart.zoom) * progress;

      let scale = baseZoom * 1.02; // Keep crisp 1:1 scaling
      let transX = 0;
      let transY = 0;
      let rot = driftRot;

      if (depthMode === 'outgoing') {
        const easeOut = Math.pow(progress, 1.8);
        scale *= (1.0 + easeOut * (flightVec.dz || 0.22));
        transX = (flightVec.dx || 0) * w * easeOut;
        transY = (flightVec.dy || 0) * h * easeOut;
        rot += (flightVec.rotZ || 0) * easeOut;
      } else if (depthMode === 'incoming') {
        const easeIn = 1.0 - Math.pow(1.0 - progress, 2.2);
        const startScale = 0.92;
        scale *= (startScale + (1.0 - startScale) * easeIn);
        transX = -(flightVec.dx || 0) * w * (1.0 - easeIn) * 0.8;
        transY = -(flightVec.dy || 0) * h * (1.0 - easeIn) * 0.8;
        rot -= (flightVec.rotZ || 0) * (1.0 - easeIn);
      }

      const mouseParallaxX = mouse.x * 25;
      const mouseParallaxY = mouse.y * 16;

      ctx.save();
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.globalAlpha = Math.max(0, Math.min(1, alpha));

      ctx.translate(w / 2 + mouseParallaxX + transX, h / 2 + mouseParallaxY + transY);
      ctx.rotate(rot);
      ctx.scale(scale, scale);
      ctx.translate(-w * basePX, -h * basePY);

      // Fit image cover with pristine sharpness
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

    // Draw Cinematic Lighting, Sun Flaring & Depth Particles
    const drawCinematicFX = (w, h, themeType, time, mouse, activeStopData) => {
      // 1. Dynamic Sun Flare Sweeping Across Camera
      if (activeStopData && activeStopData.flare) {
        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        const fx = activeStopData.flare.x * w + mouse.x * 40;
        const fy = activeStopData.flare.y * h + mouse.y * 25;
        const fSize = Math.min(w, h) * 0.55;

        const flareGrad = ctx.createRadialGradient(fx, fy, 10, fx, fy, fSize);
        flareGrad.addColorStop(0, activeStopData.flare.color);
        flareGrad.addColorStop(0.35, 'rgba(255, 210, 140, 0.08)');
        flareGrad.addColorStop(0.7, 'rgba(196, 122, 71, 0.02)');
        flareGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = flareGrad;
        ctx.fillRect(0, 0, w, h);
        ctx.restore();
      }

      // 2. Crisp 3D Depth Dust Motes
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      state.particles.forEach(p => {
        p.x += p.speedX;
        p.y += p.speedY;
        if (p.y < 0) p.y = 1;
        if (p.x < 0) p.x = 1;
        if (p.x > 1) p.x = 0;

        const px = p.x * w + mouse.x * (p.layer * 10);
        const py = p.y * h + mouse.y * (p.layer * 8);
        const currentAlpha = p.alpha * (0.6 + 0.4 * Math.sin(time * 2 + p.pulse));

        ctx.fillStyle = themeType === 'golden'
          ? `rgba(255, 215, 150, ${currentAlpha})`
          : (themeType === 'night' ? `rgba(240, 170, 100, ${currentAlpha * 0.6})` : `rgba(255, 250, 235, ${currentAlpha})`);

        ctx.beginPath();
        ctx.arc(px, py, p.size, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.restore();

      // 3. Crisp Light Contrast Vignette
      ctx.save();
      const vignette = ctx.createRadialGradient(
        w / 2, h / 2, Math.min(w, h) * 0.42,
        w / 2, h / 2, Math.max(w, h) * 0.85
      );
      if (themeType === 'night') {
        vignette.addColorStop(0, 'rgba(25, 20, 18, 0.0)');
        vignette.addColorStop(1, 'rgba(10, 8, 7, 0.55)');
      } else if (themeType === 'golden') {
        vignette.addColorStop(0, 'rgba(30, 20, 15, 0.0)');
        vignette.addColorStop(1, 'rgba(18, 12, 9, 0.32)');
      } else {
        vignette.addColorStop(0, 'rgba(25, 22, 20, 0.0)');
        vignette.addColorStop(1, 'rgba(18, 15, 12, 0.22)');
      }
      ctx.fillStyle = vignette;
      ctx.fillRect(0, 0, w, h);
      ctx.restore();
    };

    // Main 60FPS Render Loop
    const animate = () => {
      state.animId = requestAnimationFrame(animate);
      state.time += 0.016;

      state.scrollProgress += (state.targetProgress - state.scrollProgress) * 0.075;
      state.mouse.x += (state.mouse.targetX - state.mouse.x) * 0.045;
      state.mouse.y += (state.mouse.targetY - state.mouse.y) * 0.045;

      const w = canvas.width;
      const h = canvas.height;

      const totalStops = TOUR_STOPS.length;
      const rawIndex = state.scrollProgress * (totalStops - 1);
      const currIndex = Math.min(Math.floor(rawIndex), totalStops - 2);
      const localT = rawIndex - currIndex;

      const stopA = TOUR_STOPS[currIndex];
      const stopB = TOUR_STOPS[currIndex + 1];

      ctx.clearRect(0, 0, w, h);

      if (stopA) {
        const flightVec = stopA.flightVector || { dx: 0, dy: 0, dz: 0.22, rotZ: 0 };
        renderFlightLayer(stopA, localT, 1.0, 'outgoing', flightVec, state.time, state.mouse, w, h);
      }

      if (stopB && localT > 0.001) {
        const flightVec = stopB.flightVector || { dx: 0, dy: 0, dz: 0.22, rotZ: 0 };
        const smoothAlpha = Math.min(1.0, Math.pow(localT, 1.25) * 1.35);
        renderFlightLayer(stopB, localT, smoothAlpha, 'incoming', flightVec, state.time, state.mouse, w, h);
      }

      drawCinematicFX(w, h, state.theme, state.time, state.mouse, stopA);

      const activeIdx = Math.round(rawIndex);
      if (onStopChange) onStopChange(activeIdx);
    };

    animate();

    engineRef.current = {
      jumpToStop: (stopIdx) => {
        const tourEl = document.getElementById('tour');
        if (tourEl) {
          const rect = tourEl.getBoundingClientRect();
          const tourTop = rect.top + window.scrollY;
          const tourHeight = tourEl.scrollHeight - window.innerHeight;
          const targetY = tourTop + (stopIdx / (TOUR_STOPS.length - 1)) * Math.max(tourHeight, 1);
          window.scrollTo({ top: targetY, behavior: 'smooth' });
        }
      },
      setTheme: (t) => {
        state.theme = t;
      }
    };
    window.OverlayReact3D = engineRef.current;

    return () => {
      cancelAnimationFrame(state.animId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    if (engineRef.current && engineRef.current.setTheme) {
      engineRef.current.setTheme(theme);
    }
  }, [theme]);

  return (
    <div id="webgl-container">
      <canvas id="webgl-canvas" ref={canvasRef} />
      <div className="light-vignette" />
    </div>
  );
};
