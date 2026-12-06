/**
 * Pure Web Audio API French Bistrot Piano & Upright Bass Synthesizer.
 * Generates a warm, intimate, looping late-evening jazz piano chordal piece
 * with zero external audio dependencies.
 */

interface ChordStep {
  bass: number;
  voicing: number[];
  melodyPool: number[];
}

// Relaxed Fmaj9 -> Dm9 -> Gm9 -> C13 progression (frequencies in Hz)
const CHORD_PROGRESSION: ChordStep[] = [
  {
    bass: 87.31, // F2
    voicing: [174.61, 220.0, 261.63, 329.63, 392.0], // F3, A3, C4, E4, G4
    melodyPool: [523.25, 587.33, 659.25, 783.99, 880.0],
  },
  {
    bass: 73.42, // D2
    voicing: [174.61, 207.65, 261.63, 329.63, 392.0], // F3, Ab/A3 colour -> D9sus feel: A3=220
    melodyPool: [523.25, 587.33, 659.25, 698.46, 880.0],
  },
  {
    bass: 98.0, // G2
    voicing: [174.61, 233.08, 293.66, 349.23, 440.0], // F3, Bb3, D4, F4, A4 (Gm9)
    melodyPool: [587.33, 659.25, 698.46, 783.99, 880.0],
  },
  {
    bass: 65.41, // C2
    voicing: [164.81, 233.08, 293.66, 329.63, 440.0], // E3, Bb3, D4, E4, A4 (C13)
    melodyPool: [523.25, 587.33, 659.25, 783.99, 932.33],
  },
];

// Clean D minor 9 correction for step 1 so harmony is lush
CHORD_PROGRESSION[1].voicing = [174.61, 220.0, 261.63, 329.63, 392.0];

class BistrotJazzEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private filterNode: BiquadFilterNode | null = null;
  private delayNode: DelayNode | null = null;
  private isPlaying = false;
  private timerId: number | null = null;
  private stepIndex = 0;
  private barIndex = 0;

  private ensureContext() {
    if (this.ctx) return;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    this.ctx = new AudioCtx();

    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = 0.0001;

    this.filterNode = this.ctx.createBiquadFilter();
    this.filterNode.type = 'lowpass';
    this.filterNode.frequency.value = 1450;
    this.filterNode.Q.value = 0.7;

    // Gentle room echo for intimate piano warmth
    this.delayNode = this.ctx.createDelay(1.0);
    this.delayNode.delayTime.value = 0.34;
    const delayFeedback = this.ctx.createGain();
    delayFeedback.gain.value = 0.28;
    const delayWet = this.ctx.createGain();
    delayWet.gain.value = 0.22;

    this.filterNode.connect(this.masterGain);
    this.filterNode.connect(this.delayNode);
    this.delayNode.connect(delayFeedback);
    delayFeedback.connect(this.delayNode);
    this.delayNode.connect(delayWet);
    delayWet.connect(this.masterGain);

    this.masterGain.connect(this.ctx.destination);
  }

  private playFeltPianoNote(freq: number, startTime: number, duration: number, peakGain: number) {
    if (!this.ctx || !this.filterNode) return;

    const oscMain = this.ctx.createOscillator();
    const oscWarm = this.ctx.createOscillator();
    const noteGain = this.ctx.createGain();

    oscMain.type = 'sine';
    oscMain.frequency.setValueAtTime(freq, startTime);

    oscWarm.type = 'triangle';
    oscWarm.frequency.setValueAtTime(freq * 2, startTime);

    const warmGain = this.ctx.createGain();
    warmGain.gain.setValueAtTime(0.14, startTime);
    warmGain.gain.exponentialRampToValueAtTime(0.01, startTime + Math.min(duration * 0.5, 0.9));

    noteGain.gain.setValueAtTime(0.0001, startTime);
    noteGain.gain.linearRampToValueAtTime(peakGain, startTime + 0.028);
    noteGain.gain.exponentialRampToValueAtTime(peakGain * 0.42, startTime + 0.38);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    oscMain.connect(noteGain);
    oscWarm.connect(warmGain);
    warmGain.connect(noteGain);
    noteGain.connect(this.filterNode);

    oscMain.start(startTime);
    oscWarm.start(startTime);
    oscMain.stop(startTime + duration + 0.05);
    oscWarm.stop(startTime + duration + 0.05);
  }

  private playUprightBass(freq: number, startTime: number, duration: number) {
    if (!this.ctx || !this.filterNode) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(0.13, startTime + 0.045);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(gain);
    gain.connect(this.filterNode);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.05);
  }

  private scheduleBeat = () => {
    if (!this.isPlaying || !this.ctx) return;

    const now = this.ctx.currentTime + 0.04;
    const chord = CHORD_PROGRESSION[this.barIndex % CHORD_PROGRESSION.length];
    const beatInBar = this.stepIndex % 4;

    if (beatInBar === 0) {
      // Soft bass root & rolled left/right hand jazz voicing
      this.playUprightBass(chord.bass, now, 2.7);
      chord.voicing.forEach((freq, idx) => {
        this.playFeltPianoNote(freq, now + idx * 0.055, 2.8, 0.048);
      });
    }

    if (beatInBar === 1) {
      // Gentle upper melody touch
      const note = chord.melodyPool[(this.barIndex + 1) % chord.melodyPool.length];
      this.playFeltPianoNote(note, now + 0.08, 1.8, 0.042);
    }

    if (beatInBar === 2) {
      // Subtle fifth in bass & warm upper chord brush
      this.playUprightBass(chord.bass * 1.498, now, 1.3);
      const m1 = chord.melodyPool[(this.barIndex + 2) % chord.melodyPool.length];
      this.playFeltPianoNote(m1, now + 0.02, 1.5, 0.036);
      if (this.barIndex % 2 === 1) {
        const m2 = chord.melodyPool[(this.barIndex + 3) % chord.melodyPool.length];
        this.playFeltPianoNote(m2, now + 0.44, 1.3, 0.034);
      }
    }

    if (beatInBar === 3) {
      // Delicate pickup note into next chord
      const pickup = chord.melodyPool[this.barIndex % chord.melodyPool.length];
      this.playFeltPianoNote(pickup, now + 0.25, 1.1, 0.03);
      this.barIndex = (this.barIndex + 1) % CHORD_PROGRESSION.length;
    }

    this.stepIndex = (this.stepIndex + 1) % 4;
    this.timerId = window.setTimeout(this.scheduleBeat, 860);
  };

  public async start(): Promise<void> {
    this.ensureContext();
    if (!this.ctx || !this.masterGain) return;

    if (this.ctx.state === 'suspended') {
      await this.ctx.resume();
    }

    if (this.isPlaying) return;
    this.isPlaying = true;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
    this.masterGain.gain.linearRampToValueAtTime(0.65, now + 1.1);

    this.scheduleBeat();
  }

  public stop(): void {
    if (!this.isPlaying) return;
    this.isPlaying = false;
    if (this.timerId !== null) {
      clearTimeout(this.timerId);
      this.timerId = null;
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.45);
    }
  }

  public async toggle(): Promise<boolean> {
    if (this.isPlaying) {
      this.stop();
      return false;
    } else {
      await this.start();
      return true;
    }
  }
}

export const bistrotJazzAudio = new BistrotJazzEngine();
