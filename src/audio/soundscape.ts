import type { TimelinePhaseId } from '../types/atlas';

/**
 * Procedural Web Audio soundscape for God Emperor Doom's Royal Atlas.
 * Zero external audio assets; muted by default; completely safe if AudioContext is blocked.
 */
class RoyalSoundscape {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private droneGain: GainNode | null = null;
  private droneNodes: AudioNode[] = [];
  private droneRunning = false;
  private enabled = false;
  private lastHoverAt = 0;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (this.ctx) {
      if (this.ctx.state === 'suspended' && this.enabled) {
        void this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    }

    try {
      const AudioCtor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtor) return null;

      const ctx = new AudioCtor();
      const master = ctx.createGain();
      master.gain.setValueAtTime(0, ctx.currentTime);
      master.connect(ctx.destination);

      this.ctx = ctx;
      this.masterGain = master;
      return ctx;
    } catch {
      return null;
    }
  }

  private startDrone(): void {
    if (this.droneRunning) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    try {
      const droneBus = ctx.createGain();
      droneBus.gain.setValueAtTime(0.0001, ctx.currentTime);

      const lowpass = ctx.createBiquadFilter();
      lowpass.type = 'lowpass';
      lowpass.frequency.setValueAtTime(240, ctx.currentTime);
      lowpass.Q.setValueAtTime(1.4, ctx.currentTime);

      // Slow breathing LFO modulating the cathedral low-pass filter
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.type = 'sine';
      lfo.frequency.setValueAtTime(0.055, ctx.currentTime);
      lfoGain.gain.setValueAtTime(70, ctx.currentTime);
      lfo.connect(lfoGain);
      lfoGain.connect(lowpass.frequency);

      // Regal D-minor cosmic organ chord (D1, A1, D2, F2)
      const voices: Array<{ freq: number; type: OscillatorType; gain: number; detune: number }> = [
        { freq: 36.71, type: 'sawtooth', gain: 0.16, detune: -4 },
        { freq: 36.71, type: 'triangle', gain: 0.22, detune: 3 },
        { freq: 55.0, type: 'triangle', gain: 0.12, detune: -2 },
        { freq: 73.42, type: 'sine', gain: 0.15, detune: 5 },
        { freq: 87.31, type: 'sine', gain: 0.055, detune: -6 },
      ];

      const created: AudioNode[] = [droneBus, lowpass, lfo, lfoGain];

      for (const v of voices) {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = v.type;
        osc.frequency.setValueAtTime(v.freq, ctx.currentTime);
        osc.detune.setValueAtTime(v.detune, ctx.currentTime);
        g.gain.setValueAtTime(v.gain, ctx.currentTime);
        osc.connect(g);
        g.connect(lowpass);
        osc.start();
        created.push(osc, g);
      }

      // Subtle high harmonic shimmer (A4 & E5)
      const shimmerFilter = ctx.createBiquadFilter();
      shimmerFilter.type = 'bandpass';
      shimmerFilter.frequency.setValueAtTime(660, ctx.currentTime);
      shimmerFilter.Q.setValueAtTime(2.6, ctx.currentTime);

      const shimmerGain = ctx.createGain();
      shimmerGain.gain.setValueAtTime(0.018, ctx.currentTime);

      const s1 = ctx.createOscillator();
      s1.type = 'sine';
      s1.frequency.setValueAtTime(440, ctx.currentTime);
      const s2 = ctx.createOscillator();
      s2.type = 'sine';
      s2.frequency.setValueAtTime(659.25, ctx.currentTime);

      s1.connect(shimmerFilter);
      s2.connect(shimmerFilter);
      shimmerFilter.connect(shimmerGain);
      shimmerGain.connect(droneBus);

      s1.start();
      s2.start();
      lfo.start();

      lowpass.connect(droneBus);
      droneBus.connect(this.masterGain);

      droneBus.gain.setTargetAtTime(0.22, ctx.currentTime, 0.9);
      this.droneGain = droneBus;
      this.droneNodes = [...created, shimmerFilter, shimmerGain, s1, s2];
      this.droneRunning = true;
    } catch {
      // Ignore blocked audio contexts cleanly
    }
  }

  public setEnabled(enabled: boolean): void {
    this.enabled = enabled;
    if (enabled) {
      const ctx = this.ensureContext();
      if (!ctx || !this.masterGain) return;
      if (ctx.state === 'suspended') {
        void ctx.resume().catch(() => {});
      }
      this.startDrone();
      try {
        this.masterGain.gain.cancelScheduledValues(ctx.currentTime);
        this.masterGain.gain.setTargetAtTime(0.55, ctx.currentTime, 0.28);
        if (this.droneGain) {
          this.droneGain.gain.setTargetAtTime(0.22, ctx.currentTime, 0.5);
        }
      } catch {
        // Safe fallback
      }
    } else if (this.ctx && this.masterGain) {
      try {
        this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
        this.masterGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.14);
      } catch {
        // Safe fallback
      }
    }
  }

  public playHoverChime(): void {
    if (!this.enabled) return;
    const nowMs = performance.now();
    if (nowMs - this.lastHoverAt < 120) return;
    this.lastHoverAt = nowMs;

    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || ctx.state !== 'running') return;

    try {
      const t = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1174.66, t); // D6
      osc.frequency.exponentialRampToValueAtTime(880, t + 0.09);

      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(0.032, t + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.14);

      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(t);
      osc.stop(t + 0.16);
    } catch {
      // Safe fallback
    }
  }

  public playSelectChime(): void {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || ctx.state !== 'running') return;

    try {
      const t = ctx.currentTime;
      const notes = [293.66, 440.0, 587.33]; // D4 - A4 - D5 royal fifth chime
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const overtone = ctx.createOscillator();
        const gain = ctx.createGain();

        const start = t + idx * 0.028;
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, start);
        overtone.type = 'sine';
        overtone.frequency.setValueAtTime(freq * 2, start);

        const overtoneGain = ctx.createGain();
        overtoneGain.gain.setValueAtTime(0.28, start);

        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.linearRampToValueAtTime(idx === 0 ? 0.07 : 0.048, start + 0.018);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.72);

        osc.connect(gain);
        overtone.connect(overtoneGain);
        overtoneGain.connect(gain);
        gain.connect(this.masterGain!);

        osc.start(start);
        overtone.start(start);
        osc.stop(start + 0.76);
        overtone.stop(start + 0.76);
      });
    } catch {
      // Safe fallback
    }
  }

  public playPhaseShift(phase?: TimelinePhaseId): void {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || ctx.state !== 'running') return;

    try {
      const t = ctx.currentTime;
      const chords: Record<TimelinePhaseId, [number, number, number]> = {
        incursion: [146.83, 207.65, 293.66], // tense tritone warning
        reign: [146.83, 220.0, 369.99], // sovereign D major
        siege: [146.83, 233.08, 349.23], // defiant D minor / Bb
      };
      const triad = chords[phase ?? 'reign'];

      // Deep resonant timpani / astrolabe shift pulse
      const sub = ctx.createOscillator();
      const subGain = ctx.createGain();
      sub.type = 'sine';
      sub.frequency.setValueAtTime(110, t);
      sub.frequency.exponentialRampToValueAtTime(46, t + 0.52);
      subGain.gain.setValueAtTime(0.0001, t);
      subGain.gain.linearRampToValueAtTime(0.16, t + 0.03);
      subGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.65);
      sub.connect(subGain);
      subGain.connect(this.masterGain);
      sub.start(t);
      sub.stop(t + 0.7);

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(280, t);
      filter.frequency.exponentialRampToValueAtTime(1200, t + 0.25);
      filter.frequency.exponentialRampToValueAtTime(320, t + 1.15);
      filter.connect(this.masterGain);

      triad.forEach((freq) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, t);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(0.045, t + 0.09);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 1.2);
        osc.connect(g);
        g.connect(filter);
        osc.start(t);
        osc.stop(t + 1.25);
      });
    } catch {
      // Safe fallback
    }
  }

  public dispose(): void {
    try {
      for (const node of this.droneNodes) {
        if ('stop' in node && typeof (node as OscillatorNode).stop === 'function') {
          try {
            (node as OscillatorNode).stop();
          } catch {
            // already stopped
          }
        }
        node.disconnect();
      }
      this.droneNodes = [];
      this.droneRunning = false;
      if (this.ctx) {
        void this.ctx.close().catch(() => {});
        this.ctx = null;
      }
    } catch {
      // Safe fallback
    }
  }
}

export const soundscape = new RoyalSoundscape();
