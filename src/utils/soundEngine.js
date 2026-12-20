/**
 * SOUND EFFECTS ENGINE (NO BACKGROUND MUSIC)
 * -----------------------------------------------------------------------------
 * Pure Web Audio API procedural environmental sound effects and subtle UI/story
 * SFX: gentle wind, birds chirping, leaves rustling, footsteps, message chimes,
 * magical transition chimes, candle lighting/extinguishing, confetti pops, and
 * soft night insects/firefly ambience.
 *
 * Strictly respects browser autoplay restrictions — activates only after a
 * user interaction.
 */

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.enabled = false;
    this.unlocked = false;
    this.mood = 'day';
    this.ambientNodes = null;
    this.timers = [];
  }

  init() {
    if (this.ctx) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    this.ctx = new AudioCtx();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = 0.45;
    this.masterGain.connect(this.ctx.destination);
  }

  unlock() {
    this.init();
    if (!this.ctx) return;
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    this.unlocked = true;
  }

  setEnabled(on) {
    this.enabled = on;
    if (on) {
      this.unlock();
      if (this.masterGain && this.ctx) {
        this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
        this.masterGain.gain.setTargetAtTime(0.45, this.ctx.currentTime, 0.12);
      }
      this.startAmbience(this.mood);
    } else {
      this.stopAmbience();
      if (this.masterGain && this.ctx) {
        this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
        this.masterGain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.08);
      }
    }
  }

  setMood(mood) {
    this.mood = mood;
    if (this.enabled && this.unlocked) {
      this.startAmbience(mood);
    }
  }

  clearTimers() {
    this.timers.forEach((id) => clearTimeout(id));
    this.timers = [];
  }

  stopAmbience() {
    this.clearTimers();
    if (this.ambientNodes) {
      try {
        this.ambientNodes.windGain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.2);
        this.ambientNodes.cricketGain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.2);
      } catch {
        // Ignore stopped nodes
      }
    }
  }

  ensureAmbientBed() {
    if (!this.ctx || this.ambientNodes) return;

    // Gentle filtered noise for breeze & leaves
    const bufferSize = this.ctx.sampleRate * 2;
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      data[i] = (lastOut + 0.02 * white) / 1.02;
      lastOut = data[i];
      data[i] *= 2.5;
    }

    const windSource = this.ctx.createBufferSource();
    windSource.buffer = noiseBuffer;
    windSource.loop = true;

    const windFilter = this.ctx.createBiquadFilter();
    windFilter.type = 'bandpass';
    windFilter.frequency.value = 340;
    windFilter.Q.value = 0.9;

    const windGain = this.ctx.createGain();
    windGain.gain.value = 0.0001;

    windSource.connect(windFilter);
    windFilter.connect(windGain);
    windGain.connect(this.masterGain);
    windSource.start();

    // Very soft night insect / cricket harmonic shimmer
    const cricketOsc = this.ctx.createOscillator();
    cricketOsc.type = 'sine';
    cricketOsc.frequency.value = 4150;

    const cricketLfo = this.ctx.createOscillator();
    cricketLfo.type = 'sine';
    cricketLfo.frequency.value = 5.5;

    const lfoGain = this.ctx.createGain();
    lfoGain.gain.value = 0.006;

    const cricketGain = this.ctx.createGain();
    cricketGain.gain.value = 0.0001;

    cricketLfo.connect(lfoGain);
    lfoGain.connect(cricketGain.gain);
    cricketOsc.connect(cricketGain);
    cricketGain.connect(this.masterGain);
    cricketOsc.start();
    cricketLfo.start();

    this.ambientNodes = { windGain, windFilter, cricketGain };
  }

  startAmbience(mood) {
    if (!this.ctx || !this.enabled) return;
    this.clearTimers();
    this.ensureAmbientBed();

    const now = this.ctx.currentTime;
    const isNight = mood === 'night';
    const isDay = mood === 'day' || mood === 'sunset';

    this.ambientNodes.windGain.gain.cancelScheduledValues(now);
    this.ambientNodes.windGain.gain.setTargetAtTime(isNight ? 0.06 : 0.09, now, 0.8);
    this.ambientNodes.windFilter.frequency.setTargetAtTime(isNight ? 240 : 380, now, 0.8);

    this.ambientNodes.cricketGain.gain.cancelScheduledValues(now);
    this.ambientNodes.cricketGain.gain.setTargetAtTime(isNight ? 0.008 : 0.0001, now, 0.9);

    if (isDay) {
      const scheduleBird = () => {
        if (!this.enabled || this.mood === 'night') return;
        this.playBirdChirp();
        const nextMs = 3800 + Math.random() * 5200;
        const id = setTimeout(scheduleBird, nextMs);
        this.timers.push(id);
      };
      this.timers.push(setTimeout(scheduleBird, 900));
    }

    const scheduleLeaf = () => {
      if (!this.enabled) return;
      this.playLeafRustle();
      const nextMs = 7000 + Math.random() * 8000;
      const id = setTimeout(scheduleLeaf, nextMs);
      this.timers.push(id);
    };
    this.timers.push(setTimeout(scheduleLeaf, 3500));
  }

  playBirdChirp() {
    if (!this.ctx || !this.enabled) return;
    const now = this.ctx.currentTime;
    const baseFreq = 2100 + Math.random() * 900;
    const notes = Math.random() > 0.5 ? 2 : 3;
    for (let i = 0; i < notes; i++) {
      const t = now + i * 0.14;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(baseFreq, t);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.38, t + 0.055);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.05, t + 0.11);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.032, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
      osc.connect(g);
      g.connect(this.masterGain);
      osc.start(t);
      osc.stop(t + 0.13);
    }
  }

  playLeafRustle() {
    if (!this.ctx || !this.enabled) return;
    const now = this.ctx.currentTime;
    const duration = 0.65;
    const buf = this.ctx.createBuffer(1, Math.floor(this.ctx.sampleRate * duration), this.ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < data.length; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.sin((i / data.length) * Math.PI);
    }
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = 1800;
    const g = this.ctx.createGain();
    g.gain.value = 0.02;
    src.connect(filter);
    filter.connect(g);
    g.connect(this.masterGain);
    src.start(now);
  }

  playTap() {
    if (!this.ctx || !this.enabled) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(660, now);
    osc.frequency.exponentialRampToValueAtTime(990, now + 0.08);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.08, now + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
    osc.connect(g);
    g.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.2);
  }

  playFootstep() {
    if (!this.ctx || !this.enabled) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.exponentialRampToValueAtTime(55, now + 0.06);
    g.gain.setValueAtTime(0.06, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.07);
    osc.connect(g);
    g.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.08);
  }

  playMessageNotification() {
    if (!this.ctx || !this.enabled) return;
    const now = this.ctx.currentTime;
    const freqs = [880, 1174.66];
    freqs.forEach((f, i) => {
      const t = now + i * 0.1;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, t);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.11, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.34);
      osc.connect(g);
      g.connect(this.masterGain);
      osc.start(t);
      osc.stop(t + 0.36);
    });
  }

  playTransitionChime() {
    if (!this.ctx || !this.enabled) return;
    const now = this.ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((f, i) => {
      const t = now + i * 0.09;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, t);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.065, t + 0.03);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.9);
      osc.connect(g);
      g.connect(this.masterGain);
      osc.start(t);
      osc.stop(t + 0.95);
    });
  }

  playCandleLight() {
    if (!this.ctx || !this.enabled) return;
    const now = this.ctx.currentTime;
    // Soft match flare noise
    const dur = 0.25;
    const buf = this.ctx.createBuffer(1, Math.floor(this.ctx.sampleRate * dur), this.ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) {
      d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 1.8);
    }
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1200;
    const g = this.ctx.createGain();
    g.gain.value = 0.12;
    src.connect(filter);
    filter.connect(g);
    g.connect(this.masterGain);
    src.start(now);
  }

  playCandleBlow() {
    if (!this.ctx || !this.enabled) return;
    const now = this.ctx.currentTime;
    const dur = 0.45;
    const buf = this.ctx.createBuffer(1, Math.floor(this.ctx.sampleRate * dur), this.ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) {
      d[i] = (Math.random() * 2 - 1) * Math.sin((i / d.length) * Math.PI);
    }
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(900, now);
    filter.frequency.exponentialRampToValueAtTime(220, now + dur);
    const g = this.ctx.createGain();
    g.gain.value = 0.16;
    src.connect(filter);
    filter.connect(g);
    g.connect(this.masterGain);
    src.start(now);
  }

  playCelebration() {
    if (!this.ctx || !this.enabled) return;
    const now = this.ctx.currentTime;
    // Gentle confetti pop + sparkle arpeggio
    const pop = this.ctx.createOscillator();
    const popG = this.ctx.createGain();
    pop.type = 'triangle';
    pop.frequency.setValueAtTime(220, now);
    pop.frequency.exponentialRampToValueAtTime(60, now + 0.12);
    popG.gain.setValueAtTime(0.22, now);
    popG.gain.exponentialRampToValueAtTime(0.0001, now + 0.15);
    pop.connect(popG);
    popG.connect(this.masterGain);
    pop.start(now);
    pop.stop(now + 0.16);

    const sparkles = [587.33, 783.99, 987.77, 1174.66, 1567.98];
    sparkles.forEach((f, i) => {
      const t = now + 0.08 + i * 0.08;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, t);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.075, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.85);
      osc.connect(g);
      g.connect(this.masterGain);
      osc.start(t);
      osc.stop(t + 0.9);
    });
  }

  playProposalGlow() {
    if (!this.ctx || !this.enabled) return;
    const now = this.ctx.currentTime;
    const chord = [440, 554.37, 659.25, 880];
    chord.forEach((f, i) => {
      const t = now + i * 0.14;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, t);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.05, t + 0.18);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 1.8);
      osc.connect(g);
      g.connect(this.masterGain);
      osc.start(t);
      osc.stop(t + 1.9);
    });
  }
}

export const soundEngine = new SoundEngine();
