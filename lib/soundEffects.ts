// Client-side Web Audio API synthesizer for authentic bronze bell chimes and ambient soundscape

type Listener = () => void;

class SoundSynthesizer {
  private audioCtx: AudioContext | null = null;
  private droneGainNode: GainNode | null = null;
  private isDroneActive = false;
  private isMuted = false;
  private listeners: Set<Listener> = new Set();

  public subscribe = (listener: Listener) => {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  };

  private notify() {
    this.listeners.forEach((l) => l());
  }

  public getSnapshot = () => {
    return this.isMuted;
  };

  private getContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.audioCtx) {
      const AudioCtxClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtxClass) {
        this.audioCtx = new AudioCtxClass();
      }
    }
    if (this.audioCtx && this.audioCtx.state === "suspended") {
      this.audioCtx.resume();
    }
    return this.audioCtx;
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted;
    ambiencePlayer.setMuted(muted);
    this.notify();
    if (muted && this.droneGainNode && this.audioCtx) {
      this.droneGainNode.gain.setTargetAtTime(0, this.audioCtx.currentTime, 0.2);
    } else if (!muted && this.isDroneActive && this.droneGainNode && this.audioCtx) {
      this.droneGainNode.gain.setTargetAtTime(0.04, this.audioCtx.currentTime, 0.5);
    }
  }

  public getIsMuted(): boolean {
    return this.isMuted;
  }

  // Play a resonant Tibetan/Indian Bronze singing bowl chime
  public playBronzeChime(frequency: number = 320) {
    if (this.isMuted) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    // Harmonic partials typical of cast bell bronze
    const partials = [1, 2.02, 3.01, 4.15];
    const gains = [0.12, 0.06, 0.03, 0.015];

    partials.forEach((multiplier, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(frequency * multiplier, now);

      gain.gain.setValueAtTime(gains[i], now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 3.5);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 3.6);
    });
  }

  // Soft tactile museum click tick
  public playClick() {
    if (this.isMuted) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(880, now);
    osc.frequency.exponentialRampToValueAtTime(440, now + 0.05);

    gain.gain.setValueAtTime(0.04, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.06);
  }

  // Soft ambient meditative temple tanpura drone
  public toggleDrone(): boolean {
    if (this.isDroneActive) {
      this.stopDrone();
      return false;
    } else {
      this.startDrone();
      return true;
    }
  }

  public startDrone() {
    if (this.isDroneActive) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0, now);
    masterGain.gain.setTargetAtTime(this.isMuted ? 0 : 0.035, now, 2.0);
    masterGain.connect(ctx.destination);
    this.droneGainNode = masterGain;

    // Frequencies for a contemplative D-minor tanpura-like base: D2 (73.4Hz), A2 (110Hz), D3 (146.8Hz)
    const freqs = [73.42, 110.0, 146.83, 220.0];
    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const panner = ctx.createStereoPanner ? ctx.createStereoPanner() : null;

      osc.type = idx % 2 === 0 ? "sine" : "triangle";
      osc.frequency.setValueAtTime(f, now);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(380, now);

      osc.connect(filter);
      if (panner) {
        panner.pan.setValueAtTime(idx % 2 === 0 ? -0.3 : 0.3, now);
        filter.connect(panner);
        panner.connect(masterGain);
      } else {
        filter.connect(masterGain);
      }

      osc.start(now);
    });

    this.isDroneActive = true;
  }

  public stopDrone() {
    if (!this.isDroneActive || !this.droneGainNode || !this.audioCtx) return;
    const now = this.audioCtx.currentTime;
    this.droneGainNode.gain.setTargetAtTime(0, now, 1.0);
    this.isDroneActive = false;
  }
}

export const soundSynth = new SoundSynthesizer();

// Persistent HTMLAudioElement singleton for background museum ambience (/audio/ambience.mp3)
class AmbiencePlayer {
  private audio: HTMLAudioElement | null = null;
  private isPlaying = false;
  private volume = 0.2;
  private isMuted = false;
  private listeners: Set<Listener> = new Set();

  public subscribe = (listener: Listener) => {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  };

  private notify() {
    this.listeners.forEach((l) => l());
  }

  public getSnapshot = () => {
    return this.isPlaying;
  };

  private getAudio(): HTMLAudioElement | null {
    if (typeof window === "undefined") return null;
    if (!this.audio) {
      this.audio = new Audio("/audio/ambience.mp3");
      this.audio.loop = true;
      this.audio.volume = this.volume;
      this.audio.preload = "auto";

      this.audio.addEventListener("ended", () => {
        // Fallback in case loop fails in some browser modes
        if (this.isPlaying && this.audio) {
          this.audio.currentTime = 0;
          this.audio.play().catch(() => {});
        }
      });
    }
    return this.audio;
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }

  public async play(): Promise<boolean> {
    const audio = this.getAudio();
    if (!audio) return false;

    audio.volume = this.isMuted ? 0 : this.volume;
    try {
      await audio.play();
      this.isPlaying = true;
      this.notify();
      try {
        sessionStorage.setItem("museum_ambience_pref", "on");
      } catch {
        // Ignore private browsing storage errors
      }
      return true;
    } catch (err) {
      console.warn("Ambience audio playback prevented by browser:", err);
      this.isPlaying = false;
      this.notify();
      return false;
    }
  }

  public stop(): void {
    if (!this.audio) {
      this.isPlaying = false;
      this.notify();
      return;
    }
    try {
      this.audio.pause();
      this.audio.currentTime = 0;
    } catch (err) {
      console.warn("Ambience pause failed:", err);
    }
    this.isPlaying = false;
    this.notify();
    try {
      sessionStorage.setItem("museum_ambience_pref", "off");
    } catch {
      // Ignore storage errors
    }
  }

  public async toggle(): Promise<boolean> {
    if (this.isPlaying) {
      this.stop();
      return false;
    } else {
      return await this.play();
    }
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted;
    if (this.audio) {
      this.audio.muted = muted;
      this.audio.volume = muted ? 0 : this.volume;
    }
  }

  public getMuted(): boolean {
    return this.isMuted;
  }

  public cleanup(): void {
    if (this.audio) {
      try {
        this.audio.pause();
        this.audio.currentTime = 0;
        this.audio.src = "";
      } catch {}
      this.audio = null;
      this.isPlaying = false;
      this.notify();
    }
  }
}

export const ambiencePlayer = new AmbiencePlayer();
