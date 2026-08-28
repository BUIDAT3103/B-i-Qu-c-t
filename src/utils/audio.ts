// Web Audio API Synthesizer for Royal Chimes, Gongs, Cheering, Applause, Execution Drums, and UI Sounds

class RoyalAudioSystem {
  private ctx: AudioContext | null = null;

  private initContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  // Subtle bamboo parchment / stone click
  playClick(soundEnabled: boolean = true) {
    if (!soundEnabled) return;
    try {
      this.initContext();
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(440, this.ctx.currentTime + 0.05);

      gain.gain.setValueAtTime(0.08, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.05);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + 0.05);
    } catch {
      // Audio playback failsafe
    }
  }

  // Gold Bar Reward chime (Jingle + sparkle)
  playGoldEarned(soundEnabled: boolean = true) {
    if (!soundEnabled) return;
    try {
      this.initContext();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const freqs = [1046.50, 1318.51, 1567.98, 2093.00, 2637.02]; // C6, E6, G6, C7, E7 sparkle

      freqs.forEach((freq, idx) => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.05);
        osc.frequency.exponentialRampToValueAtTime(freq * 1.05, now + idx * 0.05 + 0.15);

        gain.gain.setValueAtTime(0, now + idx * 0.05);
        gain.gain.linearRampToValueAtTime(0.14, now + idx * 0.05 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.05 + 0.6);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(now + idx * 0.05);
        osc.stop(now + idx * 0.05 + 0.6);
      });
    } catch {
      // Audio failsafe
    }
  }

  // Royal Golden Chime (Correct Answer)
  playCorrect(soundEnabled: boolean = true) {
    this.playGoldEarned(soundEnabled);
  }

  // Dark tension drone / heartbeat (Wrong answer - darkness increases)
  playDarkTension(soundEnabled: boolean = true) {
    if (!soundEnabled) return;
    try {
      this.initContext();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;

      // Low ominous thud (Heartbeat / impending doom)
      const osc1 = this.ctx.createOscillator();
      const gain1 = this.ctx.createGain();
      osc1.type = 'sawtooth';
      osc1.frequency.setValueAtTime(80, now);
      osc1.frequency.exponentialRampToValueAtTime(40, now + 0.4);

      gain1.gain.setValueAtTime(0.2, now);
      gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.45);

      osc1.connect(gain1);
      gain1.connect(this.ctx.destination);

      osc1.start(now);
      osc1.stop(now + 0.45);

      // Low dissonant minor chord
      const osc2 = this.ctx.createOscillator();
      const gain2 = this.ctx.createGain();
      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(110, now + 0.05);
      osc2.frequency.linearRampToValueAtTime(103.8, now + 0.6); // Dissonant slide

      gain2.gain.setValueAtTime(0.15, now + 0.05);
      gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.7);

      osc2.connect(gain2);
      gain2.connect(this.ctx.destination);

      osc2.start(now + 0.05);
      osc2.stop(now + 0.7);
    } catch {
      // Audio failsafe
    }
  }

  playIncorrect(soundEnabled: boolean = true) {
    this.playDarkTension(soundEnabled);
  }

  // Grand Imperial Fanfare
  playRoyalFanfare(soundEnabled: boolean = true) {
    if (!soundEnabled) return;
    try {
      this.initContext();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const notes = [523.25, 659.25, 783.99, 1046.50, 1318.51];

      notes.forEach((freq, idx) => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.08);

        gain.gain.setValueAtTime(0, now + idx * 0.08);
        gain.gain.linearRampToValueAtTime(0.15, now + idx * 0.08 + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 1.2);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(now + idx * 0.08);
        osc.stop(now + idx * 0.08 + 1.2);
      });
    } catch {
      // Audio failsafe
    }
  }

  // Cheering & Applause Sound (For Hoàng Hậu 100% & Hoàng Quý Phi 80%)
  playCheeringApplause(soundEnabled: boolean = true) {
    if (!soundEnabled) return;
    try {
      this.initContext();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;

      // 1. Royal Fanfare Chords
      const trumpetNotes = [523.25, 659.25, 783.99, 1046.50, 1318.51, 1567.98];
      trumpetNotes.forEach((freq, idx) => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + idx * 0.1);

        gain.gain.setValueAtTime(0, now + idx * 0.1);
        gain.gain.linearRampToValueAtTime(0.18, now + idx * 0.1 + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.1 + 1.5);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(now + idx * 0.1);
        osc.stop(now + idx * 0.1 + 1.5);
      });

      // 2. Synthesized Clapping / Cheering bursts
      for (let i = 0; i < 28; i++) {
        const clapTime = now + 0.2 + Math.random() * 2.2;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(300 + Math.random() * 400, clapTime);

        gain.gain.setValueAtTime(0.08 + Math.random() * 0.07, clapTime);
        gain.gain.exponentialRampToValueAtTime(0.001, clapTime + 0.06 + Math.random() * 0.04);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(clapTime);
        osc.stop(clapTime + 0.1);
      }
    } catch {
      // Audio failsafe
    }
  }

  // Execution Drums & Thunder (For Chém Đầu / Trảm Quyết <= 30%)
  playExecutionDrums(soundEnabled: boolean = true) {
    if (!soundEnabled) return;
    try {
      this.initContext();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;

      // Heavy War Drum roll (Dồn dập)
      const drumHits = [0, 0.2, 0.35, 0.48, 0.58, 0.66, 0.72, 0.77, 0.82, 0.95, 1.2, 1.6];
      drumHits.forEach((timeOffset) => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(95, now + timeOffset);
        osc.frequency.exponentialRampToValueAtTime(35, now + timeOffset + 0.25);

        gain.gain.setValueAtTime(0.3, now + timeOffset);
        gain.gain.exponentialRampToValueAtTime(0.001, now + timeOffset + 0.3);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(now + timeOffset);
        osc.stop(now + timeOffset + 0.3);
      });

      // Sharp blade swoosh and thunder crash at 1.6s
      const crashOsc = this.ctx.createOscillator();
      const crashGain = this.ctx.createGain();
      crashOsc.type = 'sawtooth';
      crashOsc.frequency.setValueAtTime(450, now + 1.6);
      crashOsc.frequency.exponentialRampToValueAtTime(50, now + 2.4);

      crashGain.gain.setValueAtTime(0.35, now + 1.6);
      crashGain.gain.exponentialRampToValueAtTime(0.001, now + 2.5);

      crashOsc.connect(crashGain);
      crashGain.connect(this.ctx.destination);

      crashOsc.start(now + 1.6);
      crashOsc.stop(now + 2.5);
    } catch {
      // Audio failsafe
    }
  }

  // Asset Confiscation (Tịch thu gia sản - Gavel strike & chains clanking)
  playConfiscationGong(soundEnabled: boolean = true) {
    if (!soundEnabled) return;
    try {
      this.initContext();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;

      // Heavy gavel strike
      const gavel = this.ctx.createOscillator();
      const gavelGain = this.ctx.createGain();
      gavel.type = 'triangle';
      gavel.frequency.setValueAtTime(140, now);
      gavel.frequency.exponentialRampToValueAtTime(45, now + 0.35);

      gavelGain.gain.setValueAtTime(0.4, now);
      gavelGain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);

      gavel.connect(gavelGain);
      gavelGain.connect(this.ctx.destination);

      gavel.start(now);
      gavel.stop(now + 0.4);

      // Metal chains clinking
      const chainFreqs = [780, 1120, 640, 930, 520];
      chainFreqs.forEach((freq, idx) => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(freq, now + 0.15 + idx * 0.08);

        gain.gain.setValueAtTime(0.12, now + 0.15 + idx * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15 + idx * 0.08 + 0.2);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(now + 0.15 + idx * 0.08);
        osc.stop(now + 0.15 + idx * 0.08 + 0.2);
      });
    } catch {
      // Audio failsafe
    }
  }
}

export const royalAudio = new RoyalAudioSystem();

