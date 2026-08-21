/**
 * Overlay Coffee — Cozy Ambient Audio Engine (Web Audio API Synthesizer)
 * Generates relaxing cafe lo-fi atmosphere and warm vinyl ambiance.
 */

export class CafeAtmosphereEngine {
  constructor() {
    this.ctx = null;
    this.isPlaying = false;
    this.masterGain = null;
    this.chordsInterval = null;
    this.noiseNode = null;
    this.chordIndex = 0;
    this.chords = [
      [329.63, 493.88, 622.25, 739.99], // Emaj9
      [207.65, 311.13, 415.30, 493.88], // G#m7
      [277.18, 329.63, 415.30, 554.37], // C#m7
      [220.00, 277.18, 329.63, 440.00]  // Aadd9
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
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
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
    if (this.chordsInterval) {
      clearInterval(this.chordsInterval);
      this.chordsInterval = null;
    }
    if (this.noiseNode) {
      try { this.noiseNode.stop(); } catch (e) {}
      this.noiseNode = null;
    }
    if (this.ctx && this.ctx.state === 'running') {
      this.ctx.suspend();
    }
    return false;
  }

  toggle() {
    return this.isPlaying ? this.stop() : this.start();
  }
}

export const globalAudioEngine = new CafeAtmosphereEngine();
