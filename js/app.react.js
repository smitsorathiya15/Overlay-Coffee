/**
 * Overlay Coffee Melbourne — Production React 18 Application Bundle
 * Ultra-High-Definition 8K Photorealistic 3D Spatial Steadicam Flight Engine
 */

(function () {
  const { useState, useEffect, useRef, useCallback, createElement: h } = React;

  // =========================================================================
  // 1. DATA DEFINITIONS WITH 3D FLIGHT TRAJECTORIES & LENS FLARES
  // =========================================================================
  const TOUR_STOPS = [
    {
      id: 1,
      title: "Street Entrance & Laneway",
      subtitle: "320 Little Lonsdale Street",
      desc: "Step through the sleek charcoal facade into Melbourne’s quiet coffee sanctuary. Soft morning light reflects off clean glass and timber.",
      features: ["Charcoal Steel Framing", "Illuminated Signage", "Melbourne Laneway Vibe"],
      img: "assets/images/overlay-front.png",
      duration: 3.75,
      panStart: { x: 0.50, y: 0.50, zoom: 1.00 },
      panEnd: { x: 0.50, y: 0.48, zoom: 1.08 },
      flightVector: { dx: -0.12, dy: -0.04, dz: 0.22, rotZ: -0.012 },
      flare: { x: 0.72, y: 0.22, color: 'rgba(255, 235, 190, 0.25)' }
    },
    {
      id: 2,
      title: "Espresso Bar & Extraction",
      subtitle: "Precision Engineering",
      desc: "Custom matte white espresso machine calibrated to exacting pressure profiles, extracting signature single origins and house blends.",
      features: ["La Marzocco Silhouette", "Steam Infusion", "Acmecups Ceramic"],
      img: "assets/images/overlay-interior.png",
      duration: 3.75,
      panStart: { x: 0.42, y: 0.54, zoom: 1.02 },
      panEnd: { x: 0.48, y: 0.48, zoom: 1.10 },
      flightVector: { dx: 0.18, dy: 0.04, dz: 0.20, rotZ: 0.014 },
      flare: { x: 0.45, y: 0.30, color: 'rgba(255, 200, 120, 0.25)' }
    },
    {
      id: 3,
      title: "Roastery & Coffee Prep",
      subtitle: "Slow Brew Ritual",
      desc: "Dedicated pour-over station with Hario V60 drippers, mineral-balanced brew water, and single-origin micro-lots.",
      features: ["Hario V60 Cones", "Acaia Precision Scale", "Single Origin Showcase"],
      img: "assets/images/pourover-prep.jpg",
      duration: 3.75,
      panStart: { x: 0.48, y: 0.44, zoom: 1.00 },
      panEnd: { x: 0.52, y: 0.52, zoom: 1.08 },
      flightVector: { dx: -0.08, dy: -0.12, dz: 0.20, rotZ: -0.010 },
      flare: { x: 0.65, y: 0.20, color: 'rgba(255, 215, 140, 0.24)' }
    },
    {
      id: 4,
      title: "Lightbox Canopy & Seating",
      subtitle: "Minimalist Stillness",
      desc: "The signature suspended ceiling canopy casts a soft diffused warm glow over minimalist bench seating and clean white surfaces.",
      features: ["Floating Lightbox Canopy", "Travertine & Timber", "Acoustic Warmth"],
      img: "assets/images/overlay-interior.png",
      duration: 3.75,
      panStart: { x: 0.54, y: 0.40, zoom: 1.02 },
      panEnd: { x: 0.48, y: 0.52, zoom: 1.10 },
      flightVector: { dx: 0.12, dy: 0.08, dz: 0.18, rotZ: 0.012 },
      flare: { x: 0.50, y: 0.15, color: 'rgba(255, 245, 220, 0.28)' }
    },
    {
      id: 5,
      title: "Pastry Counter & Canelés",
      subtitle: "Artisan Bakery",
      desc: "Crisp caramelized Bordeaux Canelés, Basque burnt cheesecake, and delicate pastries baked fresh daily to pair with coffee.",
      features: ["Bordeaux Canelés", "Basque Molten Cake", "Marble Display Plinths"],
      img: "assets/images/overlay-counter.png",
      duration: 3.75,
      panStart: { x: 0.46, y: 0.52, zoom: 1.02 },
      panEnd: { x: 0.54, y: 0.46, zoom: 1.10 },
      flightVector: { dx: 0.15, dy: -0.08, dz: 0.22, rotZ: -0.012 },
      flare: { x: 0.35, y: 0.35, color: 'rgba(245, 180, 100, 0.24)' }
    },
    {
      id: 6,
      title: "Sunlit Laneway Courtyard",
      subtitle: "Melbourne Open-Air Vibe",
      desc: "Dappled sunlight through the laneway canopy, green potted foliage, and relaxed outdoor seating for leisurely mornings.",
      features: ["Bluestone Pavers", "Lush Greenery", "Open Sky Sunlight"],
      img: "assets/images/courtyard.jpg",
      duration: 3.75,
      panStart: { x: 0.52, y: 0.50, zoom: 1.00 },
      panEnd: { x: 0.48, y: 0.46, zoom: 1.08 },
      flightVector: { dx: -0.14, dy: 0.06, dz: 0.22, rotZ: 0.010 },
      flare: { x: 0.80, y: 0.18, color: 'rgba(255, 235, 180, 0.25)' }
    },
    {
      id: 7,
      title: "Barista Latte Art Pour",
      subtitle: "Silky Velvet Texture",
      desc: "Micro-foamed textured milk poured with delicate control into golden rich espresso crema, crafting signature tulip motifs.",
      features: ["Velvety Microfoam", "Tulip & Rosetta Art", "Stoneware Cup"],
      img: "assets/images/latte-pour.jpg",
      duration: 3.75,
      panStart: { x: 0.48, y: 0.48, zoom: 1.00 },
      panEnd: { x: 0.52, y: 0.52, zoom: 1.12 },
      flightVector: { dx: 0.04, dy: 0.12, dz: 0.25, rotZ: -0.014 },
      flare: { x: 0.55, y: 0.28, color: 'rgba(255, 210, 130, 0.28)' }
    },
    {
      id: 8,
      title: "Single Origin Micro-Lots",
      subtitle: "Terroir & Roast Character",
      desc: "High-altitude Ethiopian and Colombian heirloom beans, roasted lightly to preserve vibrant floral aromas and fruity sweetness.",
      features: ["Washed & Natural Lots", "Light Omni Roast", "Direct Trade Sourcing"],
      img: "assets/images/coffee-beans.jpg",
      duration: 3.75,
      panStart: { x: 0.50, y: 0.50, zoom: 1.02 },
      panEnd: { x: 0.54, y: 0.48, zoom: 1.12 },
      flightVector: { dx: -0.12, dy: -0.06, dz: 0.20, rotZ: 0.012 },
      flare: { x: 0.40, y: 0.40, color: 'rgba(230, 140, 70, 0.25)' }
    }
  ];

  const MENU_ITEMS = [
    {
      id: 1,
      name: "Ethiopia Yirgacheffe G1",
      price: "$8.50",
      category: "filter",
      isSignature: true,
      desc: "Washed heirloom variety. Delicate floral jasmine aroma, bergamot tea notes, and a silky white peach finish.",
      tags: ["V60 Pour-Over", "Washed"]
    },
    {
      id: 2,
      name: "Canelé de Bordeaux",
      price: "$6.00",
      category: "bakery",
      isSignature: true,
      desc: "Baked daily in copper molds with beeswax. Deep caramelized crackling crust with a soft, custardy vanilla rum center.",
      tags: ["House Specialty", "Fresh Daily"]
    },
    {
      id: 3,
      name: "Overlay Signature Flat White",
      price: "$5.20",
      category: "espresso",
      isSignature: false,
      desc: "Double ristretto extracted over textured organic Jersey milk. Tasting notes of hazelnut praline, cocoa, and brown sugar.",
      tags: ["House Blend", "Milk Bar"]
    },
    {
      id: 4,
      name: "Uji Matcha Einspänner",
      price: "$8.00",
      category: "signature",
      isSignature: true,
      desc: "First-harvest ceremonial grade Uji matcha whisked fresh, topped with chilled vanilla bean sweet cream and matcha dust.",
      tags: ["Kyoto Matcha", "Cold Whisk"]
    },
    {
      id: 5,
      name: "Basque Burnt Cheesecake",
      price: "$9.00",
      category: "bakery",
      isSignature: false,
      desc: "Caramelized blistered crust with a luscious, velvety molten cheese center. Served at cellar temperature.",
      tags: ["Gluten Free", "Artisan"]
    },
    {
      id: 6,
      name: "Colombia Geisha Anaerobic",
      price: "$12.00",
      category: "filter",
      isSignature: false,
      desc: "72-hour anaerobic fermentation. Intensely aromatic with passionfruit nectar, elderflower, and honeydew sweetness.",
      tags: ["Rare Micro-lot", "V60 / Cold Drip"]
    },
    {
      id: 7,
      name: "Single Origin Long Black",
      price: "$5.00",
      category: "espresso",
      isSignature: false,
      desc: "Extracted with 93°C temperature profiling over filtered hot water, preserving bright acidity and golden crema.",
      tags: ["Rotating Origin", "Black Coffee"]
    },
    {
      id: 8,
      name: "Yuzu Cascara Cold Brew Tonic",
      price: "$7.50",
      category: "signature",
      isSignature: false,
      desc: "Dried coffee cherry cascara tea steeped cold for 18 hours, layered with Japanese yuzu juice and artisanal botanical tonic.",
      tags: ["Refreshing", "Cascara Tea"]
    }
  ];

  // =========================================================================
  // 2. AUDIO SYNTHESIZER
  // =========================================================================
  class CafeAtmosphereEngine {
    constructor() {
      this.ctx = null;
      this.isPlaying = false;
      this.masterGain = null;
      this.chordsInterval = null;
      this.noiseNode = null;
      this.chordIndex = 0;
      this.chords = [
        [329.63, 493.88, 622.25, 739.99],
        [207.65, 311.13, 415.30, 493.88],
        [277.18, 329.63, 415.30, 554.37],
        [220.00, 277.18, 329.63, 440.00]
      ];
    }
    init() {
      if (this.ctx) return;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.12, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
    }
    createNoise() {
      if (!this.ctx) return;
      const bufferSize = this.ctx.sampleRate * 2;
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      let lastOut = 0.0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        data[i] = (lastOut + (0.02 * white)) / 1.02;
        lastOut = data[i];
        data[i] *= 3.5;
      }
      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;
      noise.loop = true;
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(650, this.ctx.currentTime);
      const noiseGain = this.ctx.createGain();
      noiseGain.gain.setValueAtTime(0.04, this.ctx.currentTime);
      noise.connect(filter);
      filter.connect(noiseGain);
      noiseGain.connect(this.masterGain);
      noise.start();
      this.noiseNode = noise;
    }
    playChord(notes, time) {
      if (!this.isPlaying || !this.ctx) return;
      notes.forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        const filter = this.ctx.createBiquadFilter();
        osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, time);
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(800 + Math.random() * 200, time);
        gain.gain.setValueAtTime(0, time);
        gain.gain.linearRampToValueAtTime(0.035, time + 1.5);
        gain.gain.exponentialRampToValueAtTime(0.0001, time + 6.0);
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(this.masterGain);
        osc.start(time);
        osc.stop(time + 6.5);
      });
    }
    start() {
      this.init();
      if (!this.ctx) return false;
      if (this.ctx.state === 'suspended') this.ctx.resume();
      this.isPlaying = true;
      this.createNoise();
      this.playChord(this.chords[0], this.ctx.currentTime);
      this.chordIndex = 1;
      this.chordsInterval = setInterval(() => {
        if (!this.isPlaying || !this.ctx) return;
        const chord = this.chords[this.chordIndex];
        this.playChord(chord, this.ctx.currentTime);
        this.chordIndex = (this.chordIndex + 1) % this.chords.length;
      }, 4500);
      return true;
    }
    stop() {
      this.isPlaying = false;
      if (this.chordsInterval) { clearInterval(this.chordsInterval); this.chordsInterval = null; }
      if (this.noiseNode) { try { this.noiseNode.stop(); } catch(e){} this.noiseNode = null; }
      if (this.ctx && this.ctx.state === 'running') this.ctx.suspend();
      return false;
    }
    toggle() {
      return this.isPlaying ? this.stop() : this.start();
    }
  }

  const globalAudio = new CafeAtmosphereEngine();

  // =========================================================================
  // 3. PHOTOREALISTIC 8K 3D SPATIAL STEADICAM FLIGHT ENGINE
  // =========================================================================
  function TourBackground({ theme = 'morning', onStopChange }) {
    const canvasRef = useRef(null);
    const engineRef = useRef(null);
    const imagesRef = useRef({});

    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d', { alpha: false });

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';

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
        if (!tourEl) { state.targetProgress = 0; return; }
        const rect = tourEl.getBoundingClientRect();
        const tourTop = rect.top + window.scrollY;
        const tourHeight = tourEl.scrollHeight - window.innerHeight;

        if (window.scrollY < tourTop) {
          state.targetProgress = 0;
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

      const renderFlightLayer = (scene, progress, alpha, depthMode, flightVec, time, mouse, w, h) => {
        const img = imagesRef.current[scene.img];
        if (!img || !img.complete || img.naturalWidth === 0) return;

        const driftX = Math.sin(time * 0.6 + scene.id) * 0.005;
        const driftY = Math.cos(time * 0.4 + scene.id) * 0.004;
        const driftRot = Math.sin(time * 0.3 + scene.id) * 0.003;

        const basePX = scene.panStart.x + (scene.panEnd.x - scene.panStart.x) * progress + driftX;
        const basePY = scene.panStart.y + (scene.panEnd.y - scene.panStart.y) * progress + driftY;
        const baseZoom = scene.panStart.zoom + (scene.panEnd.zoom - scene.panStart.zoom) * progress;

        let scale = baseZoom * 1.02;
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

      const drawCinematicFX = (w, h, themeType, time, mouse, activeStopData) => {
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

        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        state.particles.forEach(p => {
          p.x += p.speedX; p.y += p.speedY;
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

    return h('div', { id: 'webgl-container' },
      h('canvas', { id: 'webgl-canvas', ref: canvasRef }),
      h('div', { className: 'light-vignette' })
    );
  }

  // =========================================================================
  // 4. NAVBAR COMPONENT
  // =========================================================================
  function Navbar({ onOpenReserve, isAudioPlaying, onToggleAudio }) {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
      const handleScroll = () => setIsScrolled(window.scrollY > 40);
      window.addEventListener('scroll', handleScroll, { passive: true });
      return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return h('header', { className: `header ${isScrolled ? 'scrolled' : ''}` },
      h('div', { className: 'container nav-content' },
        h('a', { href: '#hero', className: 'logo' },
          'Overlay.',
          h('span', { className: 'logo-badge' }, 'Melb CBD')
        ),
        h('ul', { className: 'nav-links', style: { display: mobileMenuOpen ? 'flex' : undefined } },
          h('li', null, h('a', { href: '#tour', className: 'nav-link', onClick: () => setMobileMenuOpen(false) }, '3D Cafe Tour')),
          h('li', null, h('a', { href: '#story', className: 'nav-link', onClick: () => setMobileMenuOpen(false) }, 'Our Story')),
          h('li', null, h('a', { href: '#menu', className: 'nav-link', onClick: () => setMobileMenuOpen(false) }, 'Curated Menu')),
          h('li', null, h('a', { href: '#gallery', className: 'nav-link', onClick: () => setMobileMenuOpen(false) }, 'Gallery')),
          h('li', null, h('a', { href: '#location', className: 'nav-link', onClick: () => setMobileMenuOpen(false) }, 'Location & Hours'))
        ),
        h('div', { className: 'nav-actions' },
          h('button', {
            className: `btn-audio ${isAudioPlaying ? 'playing' : ''}`,
            onClick: onToggleAudio,
            title: isAudioPlaying ? "Mute Ambient Atmosphere" : "Play Ambient Cafe Atmosphere"
          }, h('div', { className: 'audio-bars' }, h('span'), h('span'), h('span'), h('span'))),
          h('button', { className: 'btn-primary btn-open-reserve', onClick: onOpenReserve }, 'Reserve / Order'),
          h('button', {
            className: 'mobile-menu-btn',
            'aria-label': 'Toggle Menu',
            onClick: () => setMobileMenuOpen(!mobileMenuOpen)
          }, mobileMenuOpen ? '✕' : '☰')
        )
      )
    );
  }

  // =========================================================================
  // 5. HERO COMPONENT (3D Steadicam Canvas & Controls)
  // =========================================================================
  function Hero({ onOpenCinema, onJumpToTour }) {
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

    useEffect(() => {
      const handleScroll = () => {
        setHasScrolled(window.scrollY > 25);
      };
      window.addEventListener('scroll', handleScroll, { passive: true });
      handleScroll();
      return () => window.removeEventListener('scroll', handleScroll);
    }, []);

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

    useEffect(() => {
      TOUR_STOPS.forEach(stop => {
        const img = new Image();
        img.src = stop.img;
        imagesRef.current[stop.img] = img;
      });
    }, []);

    useEffect(() => {
      let currentTime = 0;
      const totalDuration = TOUR_STOPS.reduce((acc, s) => acc + s.duration, 0);
      let lastTime = performance.now();

      const render = () => {
        animRef.current = requestAnimationFrame(render);
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        const w = canvas.width;
        const h = canvas.height;

        const now = performance.now();
        const dt = (now - lastTime) / 1000;
        lastTime = now;

        if (heroPlaying) {
          currentTime += dt;
          if (currentTime >= totalDuration) currentTime = 0;
        }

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

        const drawFlight = (scene, p, alpha, mode, flightVec) => {
          const img = imagesRef.current[scene.img];
          if (!img || !img.complete || img.naturalWidth === 0) return;

          const driftX = Math.sin(time * 0.6 + scene.id) * 0.005;
          const driftY = Math.cos(time * 0.4 + scene.id) * 0.004;
          const driftRot = Math.sin(time * 0.3 + scene.id) * 0.003;

          const basePX = scene.panStart.x + (scene.panEnd.x - scene.panStart.x) * p + driftX;
          const basePY = scene.panStart.y + (scene.panEnd.y - scene.panStart.y) * p + driftY;
          const baseZoom = scene.panStart.zoom + (scene.panEnd.zoom - scene.panStart.zoom) * p;

          let scale = baseZoom * 1.02;
          let transX = 0;
          let transY = 0;
          let rot = driftRot;

          if (mode === 'outgoing') {
            const easeOut = Math.pow(p, 2.0);
            scale *= (1.0 + easeOut * (flightVec.dz || 0.22));
            transX = (flightVec.dx || 0) * w * easeOut;
            transY = (flightVec.dy || 0) * h * easeOut;
            rot += (flightVec.rotZ || 0) * easeOut;
          } else if (mode === 'incoming') {
            const easeIn = 1.0 - Math.pow(1.0 - p, 2.2);
            const startScale = 0.92;
            scale *= (startScale + (1.0 - startScale) * easeIn);
            transX = -(flightVec.dx || 0) * w * (1.0 - easeIn) * 0.8;
            transY = -(flightVec.dy || 0) * h * (1.0 - easeIn) * 0.8;
            rot -= (flightVec.rotZ || 0) * (1.0 - easeIn);
          }

          ctx.save();
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = 'high';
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

        const curFlight = curScene.flightVector || { dx: 0, dy: 0, dz: 0.22, rotZ: 0 };
        drawFlight(curScene, sceneProg, 1.0, 'outgoing', curFlight);

        const crossFadeDuration = 1.8;
        const remaining = curScene.duration - localTime;
        if (remaining < crossFadeDuration) {
          const transT = 1.0 - (remaining / crossFadeDuration);
          const nextFlight = nextScene.flightVector || { dx: 0, dy: 0, dz: 0.22, rotZ: 0 };
          const smoothAlpha = Math.pow(transT, 1.2);
          drawFlight(nextScene, transT * 0.15, smoothAlpha, 'incoming', nextFlight);
        }

        if (curScene.flare) {
          ctx.save();
          ctx.globalCompositeOperation = 'screen';
          const fx = curScene.flare.x * w;
          const fy = curScene.flare.y * h;
          const fSize = Math.min(w, h) * 0.65;
          const flareGrad = ctx.createRadialGradient(fx, fy, 10, fx, fy, fSize);
          flareGrad.addColorStop(0, curScene.flare.color);
          flareGrad.addColorStop(0.4, 'rgba(255, 210, 140, 0.08)');
          flareGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
          ctx.fillStyle = flareGrad;
          ctx.fillRect(0, 0, w, h);
          ctx.restore();
        }

        ctx.save();
        const grad = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.42, w / 2, h / 2, Math.max(w, h) * 0.85);
        grad.addColorStop(0, 'rgba(0, 0, 0, 0)');
        grad.addColorStop(1, 'rgba(20, 16, 14, 0.35)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
        ctx.restore();
      };

      render();
      return () => cancelAnimationFrame(animRef.current);
    }, [heroPlaying]);

    const activeStopData = TOUR_STOPS[currentSceneIdx] || TOUR_STOPS[0];

    return h('section', { className: 'hero-section', id: 'hero' },
      h('div', { className: 'container' },
        h('div', { className: 'hero-grid' },
          h('div', { className: 'hero-text-content' },
            h('div', { className: 'hero-pill' },
              h('span', {
                className: 'status-dot',
                style: {
                  background: isOpen ? (isClosingSoon ? '#f59e0b' : '#10b981') : '#ef4444',
                  boxShadow: isOpen ? (isClosingSoon ? '0 0 10px #f59e0b' : '0 0 10px #10b981') : '0 0 10px #ef4444'
                }
              }),
              h('span', { className: 'hero-pill-status' }, isOpen ? (isClosingSoon ? 'Closing Soon (4:00 PM)' : 'Open Today • Until 4:00 PM') : 'Closed • Opens 7:00 AM'),
              h('span', { className: 'hero-pill-divider' }, '|'),
              h('span', { className: 'hero-pill-time' }, melbTime)
            ),
            h('h1', { className: 'hero-title' },
              'Where Coffee Meets ',
              h('em', null, 'Architectural Stillness.')
            ),
            h('p', { className: 'hero-subtitle' },
              'A serene sanctuary tucked into Little Lonsdale Street. Discover precision-extracted single origins, slow-poured filter rituals, and handcrafted Canelés de Bordeaux in a warm minimalist setting.'
            ),
            h('div', { className: 'hero-cta-group' },
              h('button', { className: 'btn-primary btn-launch-video-tour', onClick: onOpenCinema },
                h('svg', { width: 18, height: 18, viewBox: '0 0 24 24', fill: 'currentColor' }, h('path', { d: 'M8 5v14l11-7z' })),
                ' Watch Realistic Tour Video'
              ),
              h('a', { href: '#tour', className: 'btn-secondary', onClick: onJumpToTour },
                h('svg', { width: 18, height: 18, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: '2' }, h('path', { d: 'M12 5v14M19 12l-7 7-7-7' })),
                ' 3D Cafe Tour'
              ),
              h('a', { href: '#menu', className: 'btn-secondary' }, 'Seasonal Menu')
            ),
            h('div', { className: 'hero-stats' },
              h('div', { className: 'stat-item' }, h('h4', null, '320'), h('p', null, 'Little Lonsdale St')),
              h('div', { className: 'stat-item' }, h('h4', null, '88+'), h('p', null, 'SCA Single Origins')),
              h('div', { className: 'stat-item' }, h('h4', null, '7D'), h('p', null, 'Mon–Sun 7am–4pm'))
            )
          ),
          h('div', { className: 'hero-card-preview', id: 'hero-tour-preview-card' },
            h('div', { className: 'hero-card-video-wrap', onClick: onOpenCinema },
              h('canvas', { id: 'hero-tour-canvas', ref: canvasRef, width: 600, height: 360 }),
              h('div', { className: 'hero-video-overlay' },
                h('div', { className: 'hero-video-top-bar' },
                  h('span', { className: 'video-live-badge' }, h('span', { className: 'live-dot' }), ' 4K Ultra HD Tour'),
                  h('span', { className: 'video-timecode' }, timecodeStr)
                ),
                h('button', {
                  className: 'hero-video-play-btn',
                  onClick: (e) => { e.stopPropagation(); setHeroPlaying(!heroPlaying); },
                  'aria-label': 'Play Tour Video'
                }, heroPlaying
                  ? h('svg', { width: 24, height: 24, viewBox: '0 0 24 24', fill: 'currentColor' }, h('rect', { x: 6, y: 4, width: 4, height: 16 }), h('rect', { x: 14, y: 4, width: 4, height: 16 }))
                  : h('svg', { width: 24, height: 24, viewBox: '0 0 24 24', fill: 'currentColor' }, h('path', { d: 'M8 5v14l11-7z' }))
                ),
                h('div', { className: 'hero-video-bottom-bar' },
                  h('div', { className: 'hero-video-title-wrap' },
                    h('span', { className: 'hero-video-stop-pill' }, `Stop 0${activeStopData.id}`),
                    h('span', { className: 'hero-video-stop-name' }, activeStopData.title)
                  ),
                  h('button', {
                    className: 'hero-video-expand-btn',
                    title: 'Expand Fullscreen Tour',
                    onClick: (e) => { e.stopPropagation(); onOpenCinema(); }
                  }, h('svg', { width: 18, height: 18, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: '2' }, h('path', { d: 'M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7' })))
                ),
                h('div', { className: 'hero-video-progress-bar' },
                  h('div', { className: 'hero-video-progress-fill', style: { width: `${progressPct}%` } })
                )
              )
            ),
            h('div', { className: 'hero-card-meta' },
              h('span', { className: 'badge-tag' }, 'Melbourne CBD'),
              h('span', { className: 'hero-card-subtitle' }, 'Shop 1 • Interactive Walkthrough')
            ),
            h('div', { className: 'hero-card-address' },
              h('svg', { width: 16, height: 16, viewBox: '0 0 24 24', fill: 'none', stroke: 'var(--accent-gold)', strokeWidth: '2' }, h('path', { d: 'M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z' }), h('circle', { cx: 12, cy: 10, r: 3 })),
              ' 320 Little Lonsdale St, Melbourne VIC 3000'
            )
          )
        ),
        h('div', { className: `scroll-indicator ${hasScrolled ? 'hidden' : ''}`, onClick: onJumpToTour },
          h('div', { className: 'mouse-icon' }, h('div', { className: 'wheel' })),
          h('span', null, 'Scroll or click to explore tour')
        )
      )
    );
  }

  // =========================================================================
  // 6. TOUR CINEMA MODAL (4K Tour Player)
  // =========================================================================
  function TourCinemaModal({ isOpen, onClose, onJump3D, currentTheme, onSetTheme, onToggleAudio }) {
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
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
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

        const drawFlight = (scene, p, alpha, mode, flightVec) => {
          const img = imagesRef.current[scene.img];
          if (!img || !img.complete || img.naturalWidth === 0) return;

          const driftX = Math.sin(time * 0.6 + scene.id) * 0.005;
          const driftY = Math.cos(time * 0.4 + scene.id) * 0.004;
          const driftRot = Math.sin(time * 0.3 + scene.id) * 0.003;

          const basePX = scene.panStart.x + (scene.panEnd.x - scene.panStart.x) * p + driftX;
          const basePY = scene.panStart.y + (scene.panEnd.y - scene.panStart.y) * p + driftY;
          const baseZoom = scene.panStart.zoom + (scene.panEnd.zoom - scene.panStart.zoom) * p;

          let scale = baseZoom * 1.02;
          let transX = 0;
          let transY = 0;
          let rot = driftRot;

          if (mode === 'outgoing') {
            const easeOut = Math.pow(p, 2.0);
            scale *= (1.0 + easeOut * (flightVec.dz || 0.22));
            transX = (flightVec.dx || 0) * w * easeOut;
            transY = (flightVec.dy || 0) * h * easeOut;
            rot += (flightVec.rotZ || 0) * easeOut;
          } else if (mode === 'incoming') {
            const easeIn = 1.0 - Math.pow(1.0 - p, 2.2);
            const startScale = 0.92;
            scale *= (startScale + (1.0 - startScale) * easeIn);
            transX = -(flightVec.dx || 0) * w * (1.0 - easeIn) * 0.8;
            transY = -(flightVec.dy || 0) * h * (1.0 - easeIn) * 0.8;
            rot -= (flightVec.rotZ || 0) * (1.0 - easeIn);
          }

          ctx.save();
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = 'high';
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

        const curFlight = curScene.flightVector || { dx: 0, dy: 0, dz: 0.22, rotZ: 0 };
        drawFlight(curScene, sceneProg, 1.0, 'outgoing', curFlight);

        const crossFadeDuration = 1.8;
        const remaining = curScene.duration - localTime;
        if (remaining < crossFadeDuration) {
          const transT = 1.0 - (remaining / crossFadeDuration);
          const nextFlight = nextScene.flightVector || { dx: 0, dy: 0, dz: 0.22, rotZ: 0 };
          const smoothAlpha = Math.pow(transT, 1.2);
          drawFlight(nextScene, transT * 0.15, smoothAlpha, 'incoming', nextFlight);
        }

        if (curScene.flare) {
          ctx.save();
          ctx.globalCompositeOperation = 'screen';
          const fx = curScene.flare.x * w;
          const fy = curScene.flare.y * h;
          const fSize = Math.min(w, h) * 0.65;
          const flareGrad = ctx.createRadialGradient(fx, fy, 10, fx, fy, fSize);
          flareGrad.addColorStop(0, curScene.flare.color);
          flareGrad.addColorStop(0.4, 'rgba(255, 210, 140, 0.08)');
          flareGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
          ctx.fillStyle = flareGrad;
          ctx.fillRect(0, 0, w, h);
          ctx.restore();
        }

        ctx.save();
        const vignette = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.42, w / 2, h / 2, Math.max(w, h) * 0.85);
        vignette.addColorStop(0, 'rgba(0, 0, 0, 0)');
        vignette.addColorStop(1, 'rgba(12, 10, 9, 0.45)');
        ctx.fillStyle = vignette;
        ctx.fillRect(0, 0, w, h);
        ctx.restore();
      };

      render();
      return () => cancelAnimationFrame(animRef.current);
    }, [isOpen, isPlaying, speed, currentTime, totalDuration]);

    const jumpToStop = (idx) => {
      let accumulated = 0;
      for (let i = 0; i < idx; i++) accumulated += TOUR_STOPS[i].duration;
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

    return h('div', { className: `modal-overlay cinema-modal-overlay ${isOpen ? 'active' : ''}` },
      h('div', { className: 'cinema-modal-container' },
        h('div', { className: 'cinema-top-bar' },
          h('div', { className: 'cinema-title-wrap' },
            h('span', { className: 'cinema-badge' }, '4K Ultra HD • 3D Steadicam Tour'),
            h('h3', null, `0${activeStop.id}. ${activeStop.title}`)
          ),
          h('div', { className: 'cinema-top-actions' },
            h('button', { className: 'cinema-close-btn', onClick: onClose, 'aria-label': 'Close Video Tour' }, '✕')
          )
        ),
        h('div', { className: 'cinema-viewport' },
          h('canvas', { id: 'cinema-tour-canvas', ref: canvasRef, width: 1280, height: 720 }),
          h('div', { className: 'cinema-lens-flare' }),
          h('div', { className: `cinema-center-trigger ${!isPlaying ? 'paused' : ''}`, onClick: () => setIsPlaying(!isPlaying) },
            h('button', { className: 'cinema-big-play-btn', 'aria-label': 'Toggle Play' },
              isPlaying
                ? h('svg', { width: 36, height: 36, viewBox: '0 0 24 24', fill: 'currentColor' }, h('rect', { x: 6, y: 4, width: 4, height: 16 }), h('rect', { x: 14, y: 4, width: 4, height: 16 }))
                : h('svg', { width: 36, height: 36, viewBox: '0 0 24 24', fill: 'currentColor' }, h('path', { d: 'M8 5v14l11-7z' }))
            )
          ),
          h('div', { className: 'cinema-caption-box' },
            h('div', { className: 'cinema-caption-tag' }, activeStop.subtitle),
            h('p', null, activeStop.desc)
          )
        ),
        h('div', { className: 'cinema-chapters-bar' },
          TOUR_STOPS.map((stop, idx) =>
            h('button', {
              key: stop.id,
              className: `cinema-chapter-btn ${idx === currentStopIdx ? 'active' : ''}`,
              onClick: () => jumpToStop(idx)
            }, h('span', null, `0${stop.id}`), ` ${stop.title.split(' ')[0]}`)
          )
        ),
        h('div', { className: 'cinema-controls-bar' },
          h('div', { className: 'cinema-scrubber-track', ref: scrubberRef, onClick: handleScrubberClick },
            h('div', { className: 'cinema-scrubber-fill', style: { width: `${progressRatio * 100}%` } }),
            h('div', { className: 'cinema-scrubber-handle', style: { left: `${progressRatio * 100}%` } })
          ),
          h('div', { className: 'cinema-controls-row' },
            h('div', { className: 'cinema-ctrl-left' },
              h('button', { className: 'cinema-ctrl-btn', onClick: () => setIsPlaying(!isPlaying), title: 'Play / Pause (Space)' },
                isPlaying
                  ? h('svg', { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'currentColor' }, h('rect', { x: 6, y: 4, width: 4, height: 16 }), h('rect', { x: 14, y: 4, width: 4, height: 16 }))
                  : h('svg', { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'currentColor' }, h('path', { d: 'M8 5v14l11-7z' }))
              ),
              h('button', { className: 'cinema-ctrl-btn', onClick: () => jumpToStop((currentStopIdx - 1 + TOUR_STOPS.length) % TOUR_STOPS.length), title: 'Previous Scene' },
                h('svg', { width: 18, height: 18, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: '2' }, h('path', { d: 'M19 20L9 12l10-8v16zM5 19V5' }))
              ),
              h('button', { className: 'cinema-ctrl-btn', onClick: () => jumpToStop((currentStopIdx + 1) % TOUR_STOPS.length), title: 'Next Scene' },
                h('svg', { width: 18, height: 18, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: '2' }, h('path', { d: 'M5 4l10 8-10 8V4zM19 5v14' }))
              ),
              h('div', { className: 'cinema-time-display' }, timeStr)
            ),
            h('div', { className: 'cinema-ctrl-right' },
              h('button', { className: 'cinema-ctrl-btn', onClick: toggleSpeed, title: 'Playback Speed' }, `${speed.toFixed(1)}x`),
              h('button', { className: 'cinema-ctrl-btn', onClick: onToggleAudio, title: 'Toggle Ambient Audio' },
                h('svg', { width: 18, height: 18, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: '2' }, h('polygon', { points: '11 5 6 9 2 9 2 15 6 15 11 19 11 5' }), h('path', { d: 'M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07' }))
              ),
              h('button', { className: 'cinema-action-pill', onClick: () => { onClose(); onJump3D(currentStopIdx); } },
                h('svg', { width: 14, height: 14, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: '2' }, h('path', { d: 'M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z' })),
                ' Explore in 3D'
              )
            )
          )
        )
      )
    );
  }

  // =========================================================================
  // 7. TOUR TRACK 3D HUD COMPONENT
  // =========================================================================
  function TourTrack({ activeStopIdx = 0, onSelectStop, currentTheme = 'morning', onSetTheme, onOpenReserve }) {
    const currentStop = TOUR_STOPS[activeStopIdx] || TOUR_STOPS[0];

    return h('section', { className: 'tour-track-container', id: 'tour' },
      h('div', { className: 'tour-sticky-hud' },
        h('div', { className: 'hud-top-bar' },
          h('div', { className: 'tour-progress-box' },
            h('div', { className: 'tour-stop-num' }, `0${currentStop.id}`),
            h('div', { className: 'tour-stop-title-wrap' },
              h('h3', null, currentStop.title),
              h('p', null, currentStop.subtitle)
            )
          ),
          h('div', { className: 'lighting-controller' },
            h('button', {
              className: `light-btn ${currentTheme === 'morning' ? 'active' : ''}`,
              onClick: () => onSetTheme('morning'),
              title: 'Morning Crisp Light'
            },
              h('svg', { width: 14, height: 14, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: '2' }, h('circle', { cx: 12, cy: 12, r: 5 }), h('path', { d: 'M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42' })),
              ' Morning'
            ),
            h('button', {
              className: `light-btn ${currentTheme === 'golden' ? 'active' : ''}`,
              onClick: () => onSetTheme('golden'),
              title: 'Golden Hour Warm Light'
            },
              h('svg', { width: 14, height: 14, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: '2' }, h('circle', { cx: 12, cy: 12, r: 4 }), h('path', { d: 'M12 2v2M12 20v2M2 12h2M20 12h2' })),
              ' Golden'
            ),
            h('button', {
              className: `light-btn ${currentTheme === 'night' ? 'active' : ''}`,
              onClick: () => onSetTheme('night'),
              title: 'Moody Evening Ambience'
            },
              h('svg', { width: 14, height: 14, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: '2' }, h('path', { d: 'M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z' })),
              ' Night'
            )
          )
        ),
        h('div', { className: 'tour-center-hud' },
          h('div', { className: 'stop-detail-card' },
            h('div', { className: 'stop-card-header' },
              h('span', { className: 'stop-badge' }, 'Interactive 3D Stop'),
              h('span', { style: { fontSize: '0.75rem', color: 'var(--text-light)', fontFamily: 'var(--font-mono)' } }, 'Scroll to advance')
            ),
            h('h2', null, currentStop.title),
            h('p', null, currentStop.desc),
            h('div', { className: 'stop-features-list' },
              currentStop.features.map((feat, idx) =>
                h('span', { key: idx, className: 'stop-feat-tag' },
                  h('svg', { width: 12, height: 12, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: '2.5' }, h('path', { d: 'M20 6L9 17l-5-5' })),
                  ` ${feat}`
                )
              )
            ),
            h('div', { className: 'stop-card-actions' },
              h('button', { className: 'btn-primary', onClick: onOpenReserve }, 'Pre-Order / Reserve'),
              h('a', { href: '#menu', className: 'btn-secondary' }, 'Explore Menu')
            )
          ),
          h('div', { className: 'stop-thumb-preview' },
            h('img', { src: currentStop.img, alt: currentStop.title }),
            h('div', { className: 'stop-thumb-overlay' }, h('span', null, `0${currentStop.id} • Live View`))
          )
        ),
        h('div', { className: 'hud-bottom-bar' },
          h('div', { className: 'tour-timeline-nav' },
            TOUR_STOPS.map((stop, idx) =>
              h('div', {
                key: stop.id,
                className: `timeline-step ${idx === activeStopIdx ? 'active' : ''}`,
                onClick: () => onSelectStop(idx),
                title: `${stop.id}. ${stop.title}`
              },
                h('div', { className: 'step-dot' }),
                h('span', { className: 'step-name' }, `${stop.id}. ${stop.title.split(' ')[0]}`)
              )
            )
          )
        )
      )
    );
  }

  // =========================================================================
  // 8. STORY COMPONENT
  // =========================================================================
  function Story() {
    return h('section', { className: 'section-padding', id: 'story' },
      h('div', { className: 'container' },
        h('div', { className: 'story-grid' },
          h('div', { className: 'story-text' },
            h('div', { className: 'section-subtitle' }, 'The Melbourne Ritual'),
            h('h2', { className: 'section-title' }, 'A Sanctuary of Stillness on Little Lonsdale.'),
            h('p', null, 'Born in Melbourne’s vibrant CBD coffee landscape, Overlay Coffee was envisioned as an antidote to the rush of daily city life. We merge minimalist Japanese aesthetics with Scandinavian warmth and Australia’s legendary specialty coffee precision.'),
            h('p', null, 'Every surface—from the suspended architectural light canopy to the custom travertine pastry plinths—is calibrated to evoke calm. Here, coffee is not just fuel; it is a contemplative morning ritual.'),
            h('div', { className: 'story-pillars' },
              h('div', { className: 'pillar-card' },
                h('div', { className: 'pillar-icon' },
                  h('svg', { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: '2' }, h('path', { d: 'M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6' }))
                ),
                h('h4', null, 'Micro-Lot Terroir'),
                h('p', null, 'Ethically sourced single origins scored 88+ points, roasted lightly to preserve floral & fruity terroir.')
              ),
              h('div', { className: 'pillar-card' },
                h('div', { className: 'pillar-icon' },
                  h('svg', { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: '2' }, h('circle', { cx: 12, cy: 12, r: 10 }), h('path', { d: 'M12 6v6l4 2' }))
                ),
                h('h4', null, 'Precision Extraction'),
                h('p', null, 'Custom water mineral profiles and temperature-stable brewing for sublime flavor clarity.')
              )
            )
          ),
          h('div', { className: 'story-image-stack' },
            h('div', { className: 'story-img-main' },
              h('img', { src: 'assets/images/overlay-interior.png', alt: 'Overlay Coffee Architecture & Bar' })
            ),
            h('div', { className: 'story-floating-quote' },
              h('p', null, '"Simplicity is the ultimate sophistication in both coffee brewing and spatial design."'),
              h('span', null, '— Overlay Coffee Melbourne')
            )
          )
        )
      )
    );
  }

  // =========================================================================
  // 9. MENU COMPONENT
  // =========================================================================
  function Menu({ onQuickPreorder }) {
    const [activeFilter, setActiveFilter] = useState('all');
    const filteredItems = activeFilter === 'all'
      ? MENU_ITEMS
      : MENU_ITEMS.filter(item => item.category === activeFilter);

    return h('section', { className: 'section-padding menu-section', id: 'menu' },
      h('div', { className: 'container' },
        h('div', { className: 'section-header' },
          h('div', { className: 'section-subtitle' }, 'Craft & Flavor'),
          h('h2', { className: 'section-title' }, 'Curated Seasonal Offerings'),
          h('p', { className: 'section-desc' }, 'Explore our daily rotated specialty filter coffees, espresso concoctions, and freshly baked French patisserie.')
        ),
        h('div', { className: 'menu-filter-bar' },
          h('button', { className: `menu-filter-btn ${activeFilter === 'all' ? 'active' : ''}`, onClick: () => setActiveFilter('all') }, 'All Offerings'),
          h('button', { className: `menu-filter-btn ${activeFilter === 'filter' ? 'active' : ''}`, onClick: () => setActiveFilter('filter') }, 'Filter & Single Origin'),
          h('button', { className: `menu-filter-btn ${activeFilter === 'espresso' ? 'active' : ''}`, onClick: () => setActiveFilter('espresso') }, 'Espresso & Milk'),
          h('button', { className: `menu-filter-btn ${activeFilter === 'signature' ? 'active' : ''}`, onClick: () => setActiveFilter('signature') }, 'Signatures & Matcha'),
          h('button', { className: `menu-filter-btn ${activeFilter === 'bakery' ? 'active' : ''}`, onClick: () => setActiveFilter('bakery') }, 'Artisan Pastries')
        ),
        h('div', { className: 'menu-grid' },
          filteredItems.map(item =>
            h('div', { key: item.id, className: `menu-item-card ${item.isSignature ? 'signature' : ''}` },
              h('div', null,
                h('div', { className: 'menu-card-header' },
                  h('h4', null, item.name),
                  h('div', { className: 'menu-price' }, item.price)
                ),
                h('p', { className: 'menu-notes' }, item.desc)
              ),
              h('div', { className: 'menu-card-footer' },
                h('div', { className: 'menu-tags' },
                  item.tags.map((tag, idx) => h('span', { key: idx, className: 'menu-tag' }, tag))
                ),
                h('button', { className: 'btn-order-quick', onClick: () => onQuickPreorder(item.name) }, '+ Pre-order')
              )
            )
          )
        )
      )
    );
  }

  // =========================================================================
  // 10. GALLERY COMPONENT
  // =========================================================================
  const GALLERY_ITEMS = [
    { img: "assets/images/overlay-front.png", title: "Storefront & Laneway", subtitle: "Shop 1, 320 Little Lonsdale Street", className: "col-2 row-2" },
    { img: "assets/images/overlay-counter.png", title: "Pastry Counter & Barista", subtitle: "Fresh Canelés & Espresso Station" },
    { img: "assets/images/latte-pour.jpg", title: "Tulip Latte Art", subtitle: "Textured Microfoam Craft" },
    { img: "assets/images/overlay-interior.png", title: "Interior Lightbox Canopy", subtitle: "Suspended Ceiling & Service Bar", className: "col-2" },
    { img: "assets/images/pourover-prep.jpg", title: "V60 Slow Brew Ritual", subtitle: "Single Origin Extraction" },
    { img: "assets/images/coffee-beans.jpg", title: "Roasted Micro-lots", subtitle: "Direct Trade Ethiopian Heirloom" },
    { img: "assets/images/courtyard.jpg", title: "Laneway Atmosphere", subtitle: "Melbourne Sunlit Morning", className: "col-2" },
    { img: "assets/images/overlay-front.png", title: "Architectural Identity", subtitle: "Minimalist Signage & Glass Reflection", className: "col-2" }
  ];

  function Gallery({ onOpenLightbox }) {
    return h('section', { className: 'section-padding', id: 'gallery' },
      h('div', { className: 'container' },
        h('div', { className: 'section-header' },
          h('div', { className: 'section-subtitle' }, 'Visual Experience'),
          h('h2', { className: 'section-title' }, 'The Overlay Aesthetic'),
          h('p', { className: 'section-desc' }, 'A glimpse inside our Melbourne space, from the morning barista calibration to fresh canelé batches and sunlight through the glass.')
        ),
        h('div', { className: 'gallery-grid' },
          GALLERY_ITEMS.map((item, idx) =>
            h('div', {
              key: idx,
              className: `gallery-item ${item.className || ''}`,
              onClick: () => onOpenLightbox(item.img, item.title)
            },
              h('img', { src: item.img, alt: item.title }),
              h('div', { className: 'gallery-hover-overlay' },
                h('h5', null, item.title),
                h('p', null, item.subtitle)
              )
            )
          )
        )
      )
    );
  }

  // =========================================================================
  // 11. LOCATION & HOURS COMPONENT
  // =========================================================================
  const HOURS = [
    { day: 'Monday', time: '7:00 AM – 4:00 PM', key: 1 },
    { day: 'Tuesday', time: '7:00 AM – 4:00 PM', key: 2 },
    { day: 'Wednesday', time: '7:00 AM – 4:00 PM', key: 3 },
    { day: 'Thursday', time: '7:00 AM – 4:00 PM', key: 4 },
    { day: 'Friday', time: '7:00 AM – 4:00 PM', key: 5 },
    { day: 'Saturday', time: '8:00 AM – 4:00 PM', key: 6 },
    { day: 'Sunday', time: '8:00 AM – 4:00 PM', key: 0 }
  ];

  function Location({ onOpenReserve }) {
    const currentDay = new Date().getDay();

    return h('section', { className: 'section-padding', id: 'location', style: { background: 'var(--bg-secondary)' } },
      h('div', { className: 'container' },
        h('div', { className: 'location-grid' },
          h('div', { className: 'location-info-card' },
            h('div', { className: 'section-subtitle' }, 'Visit Us'),
            h('h3', { style: { fontSize: '2.2rem', marginBottom: '1.5rem' } }, 'Melbourne CBD'),
            h('table', { className: 'hours-table' },
              h('tbody', null,
                HOURS.map(hItem =>
                  h('tr', { key: hItem.day, className: hItem.key === currentDay ? 'current-day' : '' },
                    h('td', null, hItem.day),
                    h('td', null, hItem.time)
                  )
                )
              )
            ),
            h('div', { className: 'transit-list' },
              h('div', { className: 'transit-item' },
                h('div', { className: 'transit-icon' },
                  h('svg', { width: 18, height: 18, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: '2' }, h('path', { d: 'M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z' }), h('circle', { cx: 12, cy: 10, r: 3 }))
                ),
                h('span', null, 'Shop 1, 320 Little Lonsdale Street, Melbourne VIC 3000')
              ),
              h('div', { className: 'transit-item' },
                h('div', { className: 'transit-icon' },
                  h('svg', { width: 18, height: 18, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: '2' }, h('rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }), h('path', { d: 'M7 17l5-5 5 5M7 7l5 5 5-5' }))
                ),
                h('span', null, '2 min walk from Melbourne Central Station & Swanston St Trams')
              )
            ),
            h('div', { style: { display: 'flex', gap: '1rem', flexWrap: 'wrap' } },
              h('a', {
                href: 'https://maps.google.com/?q=Overlay+Coffee+Melbourne+320+Little+Lonsdale+St',
                target: '_blank',
                rel: 'noopener noreferrer',
                className: 'btn-primary'
              }, 'Open in Google Maps'),
              h('button', { className: 'btn-secondary', onClick: onOpenReserve }, 'Book Tasting Table')
            )
          ),
          h('div', { className: 'map-card-container' },
            h('iframe', {
              className: 'map-embed-view',
              src: 'https://maps.google.com/maps?q=320%20Little%20Lonsdale%20St,%20Melbourne%20VIC%203000&t=&z=16&ie=UTF8&iwloc=&output=embed',
              loading: 'lazy',
              title: 'Overlay Coffee Melbourne Location Map'
            }),
            h('div', { className: 'map-overlay-badge' },
              h('h5', null, 'Overlay Coffee'),
              h('p', null, 'Shop 1, 320 Little Lonsdale St')
            )
          )
        )
      )
    );
  }

  // =========================================================================
  // 12. RESERVATION MODAL
  // =========================================================================
  function ReservationModal({ isOpen, onClose, initialNotes = '', onSubmitSuccess }) {
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [date, setDate] = useState('');
    const [time, setTime] = useState('11:00');
    const [type, setType] = useState('table');
    const [notes, setNotes] = useState(initialNotes);

    useEffect(() => {
      if (initialNotes) setNotes(initialNotes);
    }, [initialNotes]);

    useEffect(() => {
      if (isOpen && !date) {
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        setDate(tomorrow.toISOString().split('T')[0]);
      }
    }, [isOpen, date]);

    const handleSubmit = (e) => {
      e.preventDefault();
      onClose();
      if (onSubmitSuccess) {
        onSubmitSuccess(`☕ Reservation confirmed for ${name || 'Guest'} on ${date} at ${time}!`);
      }
      setName('');
      setPhone('');
      setNotes('');
    };

    return h('div', {
      className: `modal-overlay ${isOpen ? 'active' : ''}`,
      onClick: (e) => { if (e.target === e.currentTarget) onClose(); }
    },
      h('div', { className: 'modal-card' },
        h('div', { className: 'modal-header' },
          h('div', null,
            h('h3', null, 'Reserve / Pre-Order'),
            h('p', null, 'Book a tasting table or pre-order fresh canelés & whole beans.')
          ),
          h('button', { className: 'modal-close-btn', onClick: onClose, 'aria-label': 'Close' }, '✕')
        ),
        h('div', { className: 'modal-body' },
          h('form', { onSubmit: handleSubmit },
            h('div', { className: 'form-row' },
              h('div', { className: 'form-group' },
                h('label', { className: 'form-label', htmlFor: 'reserve-name' }, 'Full Name'),
                h('input', {
                  type: 'text',
                  id: 'reserve-name',
                  className: 'form-input',
                  placeholder: 'e.g. Alex Smith',
                  value: name,
                  onChange: (e) => setName(e.target.value),
                  required: true
                })
              ),
              h('div', { className: 'form-group' },
                h('label', { className: 'form-label', htmlFor: 'reserve-phone' }, 'Mobile / Contact'),
                h('input', {
                  type: 'tel',
                  id: 'reserve-phone',
                  className: 'form-input',
                  placeholder: '+61 400 000 000',
                  value: phone,
                  onChange: (e) => setPhone(e.target.value),
                  required: true
                })
              )
            ),
            h('div', { className: 'form-row' },
              h('div', { className: 'form-group' },
                h('label', { className: 'form-label', htmlFor: 'reserve-date' }, 'Date'),
                h('input', {
                  type: 'date',
                  id: 'reserve-date',
                  className: 'form-input',
                  value: date,
                  onChange: (e) => setDate(e.target.value),
                  required: true
                })
              ),
              h('div', { className: 'form-group' },
                h('label', { className: 'form-label', htmlFor: 'reserve-time' }, 'Time Slot'),
                h('select', {
                  id: 'reserve-time',
                  className: 'form-select',
                  value: time,
                  onChange: (e) => setTime(e.target.value)
                },
                  h('option', { value: '08:00' }, '08:00 AM — Morning Ritual'),
                  h('option', { value: '09:30' }, '09:30 AM — Peak Brew'),
                  h('option', { value: '11:00' }, '11:00 AM — Coffee & Pastry'),
                  h('option', { value: '13:00' }, '01:00 PM — Afternoon Filter'),
                  h('option', { value: '14:30' }, '02:30 PM — Quiet Interlude')
                )
              )
            ),
            h('div', { className: 'form-group' },
              h('label', { className: 'form-label', htmlFor: 'reserve-type' }, 'Experience Type'),
              h('select', {
                id: 'reserve-type',
                className: 'form-select',
                value: type,
                onChange: (e) => setType(e.target.value)
              },
                h('option', { value: 'table' }, 'Tasting Table for 2–4 Guests'),
                h('option', { value: 'pourover' }, 'Single Origin Pour-Over Experience'),
                h('option', { value: 'pickup' }, 'Pre-Order Pastries / Beans Pick-Up')
              )
            ),
            h('div', { className: 'form-group' },
              h('label', { className: 'form-label', htmlFor: 'reserve-notes' }, 'Special Requests / Pre-order Items'),
              h('textarea', {
                id: 'reserve-notes',
                className: 'form-textarea',
                rows: 2,
                placeholder: 'e.g. 2x Canelés de Bordeaux, Oat milk preference...',
                value: notes,
                onChange: (e) => setNotes(e.target.value)
              })
            ),
            h('button', {
              type: 'submit',
              className: 'btn-primary',
              style: { width: '100%', padding: '0.85rem', fontSize: '1rem' }
            }, 'Confirm Reservation & Pre-Order')
          )
        )
      )
    );
  }

  // =========================================================================
  // 13. LIGHTBOX MODAL
  // =========================================================================
  function LightboxModal({ isOpen, imageSrc, imageTitle, onClose }) {
    return h('div', {
      className: `modal-overlay ${isOpen ? 'active' : ''}`,
      onClick: (e) => { if (e.target === e.currentTarget) onClose(); }
    },
      h('div', { className: 'lightbox-content' },
        h('button', { className: 'lightbox-close', onClick: onClose, 'aria-label': 'Close' }, '✕'),
        imageSrc && h('img', { src: imageSrc, alt: imageTitle || "Overlay Coffee Photo" }),
        imageTitle && h('div', { className: 'lightbox-caption' }, imageTitle)
      )
    );
  }

  // =========================================================================
  // 14. FOOTER COMPONENT
  // =========================================================================
  function Footer() {
    const [email, setEmail] = useState('');
    const [subscribed, setSubscribed] = useState(false);

    const handleSubscribe = (e) => {
      e.preventDefault();
      if (email.trim()) {
        setSubscribed(true);
        setTimeout(() => {
          setEmail('');
          setSubscribed(false);
        }, 4000);
      }
    };

    const scrollToTop = () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return h('footer', { className: 'footer', id: 'footer' },
      h('div', { className: 'container' },
        
        // Newsletter banner
        h('div', { className: 'footer-newsletter-banner' },
          h('div', { className: 'footer-newsletter-text' },
            h('span', { className: 'footer-badge' }, '✦ The Melbourne Coffee Journal'),
            h('h3', null, 'Receive Single-Origin Micro-Lot Harvest Releases'),
            h('p', null, 'Subscribe for weekly cupping session invitations, seasonal roast drops, and architectural notes from our Little Lonsdale Street sanctuary.')
          ),
          h('form', { className: 'footer-newsletter-form', onSubmit: handleSubscribe },
            subscribed
              ? h('div', { className: 'footer-subscribed-msg' }, '✓ Welcome to the Overlay Coffee Journal. Check your inbox soon.')
              : [
                  h('input', {
                    key: 'email-input',
                    type: 'email',
                    className: 'footer-newsletter-input',
                    placeholder: 'Enter your email address...',
                    value: email,
                    onChange: (e) => setEmail(e.target.value),
                    required: true
                  }),
                  h('button', {
                    key: 'submit-btn',
                    type: 'submit',
                    className: 'btn-primary',
                    style: { padding: '0.75rem 1.5rem', whiteSpace: 'nowrap' }
                  }, 'Subscribe')
                ]
          )
        ),

        // 4-Column Grid
        h('div', { className: 'footer-grid' },
          
          // Col 1: Brand & Identity
          h('div', { className: 'footer-col footer-brand' },
            h('a', { href: '#hero', className: 'logo', onClick: scrollToTop },
              'OVERLAY',
              h('span', { className: 'logo-badge' }, 'MELBOURNE CBD')
            ),
            h('p', null, 'A serene sanctuary of precision single-origin espresso extraction, slow-poured filter rituals, French Canelés de Bordeaux, and spatial stillness in the heart of Melbourne.'),
            h('div', { className: 'footer-badge' }, '✦ SCA Single Origins 88+ • Melbourne Specialty Guild'),
            h('div', { className: 'footer-social-row' },
              h('a', {
                href: 'https://instagram.com',
                target: '_blank',
                rel: 'noopener noreferrer',
                className: 'footer-social-btn',
                title: 'Instagram @overlaycoffee',
                'aria-label': 'Instagram'
              }, h('svg', { width: 18, height: 18, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: '2' }, h('rect', { x: 2, y: 2, width: 20, height: 20, rx: 5, ry: 5 }), h('path', { d: 'M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z' }), h('line', { x1: '17.5', y1: '6.5', x2: '17.51', y2: '6.5' }))),
              h('a', {
                href: 'mailto:hello@overlaycoffee.melbourne',
                className: 'footer-social-btn',
                title: 'Email hello@overlaycoffee.melbourne',
                'aria-label': 'Email'
              }, h('svg', { width: 18, height: 18, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: '2' }, h('path', { d: 'M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z' }), h('polyline', { points: '22,6 12,13 2,6' }))),
              h('a', {
                href: 'https://maps.google.com/?q=Overlay+Coffee+Melbourne+320+Little+Lonsdale+St',
                target: '_blank',
                rel: 'noopener noreferrer',
                className: 'footer-social-btn',
                title: 'Google Maps Directions',
                'aria-label': 'Directions'
              }, h('svg', { width: 18, height: 18, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: '2' }, h('path', { d: 'M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z' }), h('circle', { cx: 12, cy: 10, r: 3 })))
            )
          ),

          // Col 2: Navigation Links
          h('div', { className: 'footer-col' },
            h('h4', null, 'Explore Sanctuary'),
            h('ul', { className: 'footer-links' },
              h('li', null, h('a', { href: '#tour' }, h('span', null, '→'), ' 3D Virtual Tour & Flight')),
              h('li', null, h('a', { href: '#story' }, h('span', null, '→'), ' The Melbourne Ritual')),
              h('li', null, h('a', { href: '#menu' }, h('span', null, '→'), ' Seasonal Specialty Menu')),
              h('li', null, h('a', { href: '#gallery' }, h('span', null, '→'), ' Spatial Visual Gallery')),
              h('li', null, h('a', { href: '#location' }, h('span', null, '→'), ' Little Lonsdale St & Hours'))
            )
          ),

          // Col 3: Hours & Service Rituals
          h('div', { className: 'footer-col' },
            h('h4', null, 'Hours & Rituals'),
            h('ul', { className: 'footer-info-list' },
              h('li', null, h('span', { className: 'footer-info-highlight' }, 'Monday – Friday: '), '7:00 AM – 4:00 PM'),
              h('li', null, h('span', { className: 'footer-info-highlight' }, 'Saturday – Sunday: '), '8:00 AM – 4:00 PM'),
              h('li', null, h('span', null, '✦ '), 'Fresh Canelés de Bordeaux baked daily at 7:00 AM'),
              h('li', null, h('span', null, '✦ '), 'Single-Origin Whole Beans & Pour-Over Rituals'),
              h('li', null, h('span', { className: 'footer-info-highlight' }, 'Service: '), 'Dine-In • Takeaway • Retail')
            )
          ),

          // Col 4: Location & Direct Contact
          h('div', { className: 'footer-col' },
            h('h4', null, 'Visit Melbourne CBD'),
            h('ul', { className: 'footer-info-list' },
              h('li', null,
                h('svg', { width: 16, height: 16, viewBox: '0 0 24 24', fill: 'none', stroke: 'var(--accent-gold)', strokeWidth: '2', style: { flexShrink: 0, marginTop: '3px' } }, h('path', { d: 'M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z' }), h('circle', { cx: 12, cy: 10, r: 3 })),
                h('span', null, 'Shop 1, 320 Little Lonsdale St, Melbourne VIC 3000')
              ),
              h('li', null,
                h('svg', { width: 16, height: 16, viewBox: '0 0 24 24', fill: 'none', stroke: 'var(--accent-gold)', strokeWidth: '2', style: { flexShrink: 0, marginTop: '3px' } }, h('path', { d: 'M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z' }), h('polyline', { points: '22,6 12,13 2,6' })),
                h('a', { href: 'mailto:hello@overlaycoffee.melbourne', style: { color: '#d6cec7' } }, 'hello@overlaycoffee.melbourne')
              ),
              h('li', null,
                h('svg', { width: 16, height: 16, viewBox: '0 0 24 24', fill: 'none', stroke: 'var(--accent-gold)', strokeWidth: '2', style: { flexShrink: 0, marginTop: '3px' } }, h('circle', { cx: 12, cy: 12, r: 10 }), h('polyline', { points: '12 6 12 12 16 14' })),
                h('span', null, 'Walking distance from Melbourne Central Station')
              )
            )
          )
        ),

        // Footer Bottom
        h('div', { className: 'footer-bottom' },
          h('p', null, `© ${new Date().getFullYear()} Overlay Coffee Melbourne. All rights reserved. Crafted with architectural stillness.`),
          h('div', { className: 'footer-bottom-meta' },
            h('span', null, 'Shop 1, 320 Little Lonsdale St • Melbourne VIC 3000'),
            h('button', { className: 'btn-back-to-top', onClick: scrollToTop, 'aria-label': 'Back to Top' }, 'Back to Top ↑')
          )
        )

      )
    );
  }

  // =========================================================================
  // 15. ROOT APPLICATION COMPONENT
  // =========================================================================
  function App() {
    const [theme, setTheme] = useState('morning');
    const [activeStopIdx, setActiveStopIdx] = useState(0);
    const [isCinemaOpen, setIsCinemaOpen] = useState(false);
    const [isReserveOpen, setIsReserveOpen] = useState(false);
    const [reserveNotes, setReserveNotes] = useState('');
    const [lightbox, setLightbox] = useState({ isOpen: false, src: '', title: '' });
    const [isAudioPlaying, setIsAudioPlaying] = useState(false);
    const [toastMsg, setToastMsg] = useState('');

    useEffect(() => {
      document.body.className = `light-theme-${theme}`;
    }, [theme]);

    const showToast = useCallback((msg) => {
      setToastMsg(msg);
      setTimeout(() => setToastMsg(''), 4000);
    }, []);

    const handleToggleAudio = useCallback(() => {
      const playing = globalAudio.toggle();
      setIsAudioPlaying(playing);
      showToast(playing ? "🎵 Ambient cafe lo-fi atmosphere enabled" : "🔇 Ambient atmosphere muted");
    }, [showToast]);

    const handleSelectStop = useCallback((idx) => {
      setActiveStopIdx(idx);
      if (window.OverlayReact3D && window.OverlayReact3D.jumpToStop) {
        window.OverlayReact3D.jumpToStop(idx);
      }
    }, []);

    const handleJumpTo3D = useCallback((stopIdx) => {
      handleSelectStop(stopIdx);
      const el = document.getElementById('tour');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, [handleSelectStop]);

    const handleQuickPreorder = useCallback((itemName) => {
      setReserveNotes(`Pre-order item: ${itemName}`);
      setIsReserveOpen(true);
    }, []);

    const handleOpenLightbox = useCallback((src, title) => {
      setLightbox({ isOpen: true, src, title });
    }, []);

    return h('div', { className: `app-root theme-${theme}` },
      h(TourBackground, {
        theme: theme,
        activeStop: activeStopIdx,
        onStopChange: setActiveStopIdx
      }),
      h(Navbar, {
        onOpenReserve: () => { setReserveNotes(''); setIsReserveOpen(true); },
        isAudioPlaying: isAudioPlaying,
        onToggleAudio: handleToggleAudio
      }),
      h('main', null,
        h(Hero, {
          onOpenCinema: () => setIsCinemaOpen(true),
          onJumpToTour: () => handleSelectStop(0)
        }),
        h(TourTrack, {
          activeStopIdx: activeStopIdx,
          onSelectStop: handleSelectStop,
          currentTheme: theme,
          onSetTheme: setTheme,
          onOpenReserve: () => { setReserveNotes(''); setIsReserveOpen(true); }
        }),
        h('div', { className: 'content-wrapper' },
          h(Story),
          h(Menu, { onQuickPreorder: handleQuickPreorder }),
          h(Gallery, { onOpenLightbox: handleOpenLightbox }),
          h(Location, { onOpenReserve: () => { setReserveNotes(''); setIsReserveOpen(true); } })
        )
      ),
      h(Footer),
      h(TourCinemaModal, {
        isOpen: isCinemaOpen,
        onClose: () => setIsCinemaOpen(false),
        onJump3D: handleJumpTo3D,
        currentTheme: theme,
        onSetTheme: setTheme,
        onToggleAudio: handleToggleAudio
      }),
      h(ReservationModal, {
        isOpen: isReserveOpen,
        onClose: () => setIsReserveOpen(false),
        initialNotes: reserveNotes,
        onSubmitSuccess: showToast
      }),
      h(LightboxModal, {
        isOpen: lightbox.isOpen,
        imageSrc: lightbox.src,
        imageTitle: lightbox.title,
        onClose: () => setLightbox({ isOpen: false, src: '', title: '' })
      }),
      toastMsg && h('div', { className: 'toast-notification active', style: { display: 'block' } }, toastMsg)
    );
  }

  const rootEl = document.getElementById('root');
  if (rootEl && window.ReactDOM) {
    const root = ReactDOM.createRoot(rootEl);
    root.render(h(App));
  }
})();
