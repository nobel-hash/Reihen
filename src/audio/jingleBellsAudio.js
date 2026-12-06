/**
 * Self-contained Web Audio API holiday music box synthesizer playing "Jingle Bells"
 * in a gentle, warm celesta + soft bass harmony loop. Works 100% offline inside Moodle SCORM.
 */

const NOTE_FREQS = {
  C3: 130.81,
  D3: 146.83,
  E3: 164.81,
  F3: 174.61,
  G3: 196.0,
  A3: 220.0,
  B3: 246.94,
  C4: 261.63,
  D4: 293.66,
  E4: 329.63,
  F4: 349.23,
  G4: 392.0,
  A4: 440.0,
  B4: 493.88,
  C5: 523.25,
  D5: 587.33,
  E5: 659.25,
  F5: 698.46,
  G5: 783.99,
  A5: 880.0
};

// Classic "Jingle Bells" Chorus + Verse in C Major (beats at ~128 BPM)
// Format: [melodyNote, durationBeats, optionalBassNote]
const JINGLE_BELLS_SCORE = [
  // Chorus part 1: "Jingle bells, jingle bells, jingle all the way"
  ['E5', 1, 'C3'], ['E5', 1, null], ['E5', 2, 'G3'],
  ['E5', 1, 'C3'], ['E5', 1, null], ['E5', 2, 'G3'],
  ['E5', 1, 'C3'], ['G5', 1, null], ['C5', 1.5, 'E3'], ['D5', 0.5, null],
  ['E5', 4, 'C3'],

  // "Oh what fun it is to ride in a one-horse open sleigh"
  ['F5', 1, 'F3'], ['F5', 1, null], ['F5', 1.5, 'C3'], ['F5', 0.5, null],
  ['F5', 1, 'C3'], ['E5', 1, null], ['E5', 1, 'G3'], ['E5', 0.5, null], ['E5', 0.5, null],
  ['E5', 1, 'D3'], ['D5', 1, null], ['D5', 1, 'G3'], ['E5', 1, null],
  ['D5', 2, 'G3'], ['G5', 2, 'G3'],

  // Chorus part 2: "Jingle bells, jingle bells, jingle all the way"
  ['E5', 1, 'C3'], ['E5', 1, null], ['E5', 2, 'G3'],
  ['E5', 1, 'C3'], ['E5', 1, null], ['E5', 2, 'G3'],
  ['E5', 1, 'C3'], ['G5', 1, null], ['C5', 1.5, 'E3'], ['D5', 0.5, null],
  ['E5', 4, 'C3'],

  // "Oh what fun it is to ride in a one-horse open sleigh"
  ['F5', 1, 'F3'], ['F5', 1, null], ['F5', 1.5, 'C3'], ['F5', 0.5, null],
  ['F5', 1, 'C3'], ['E5', 1, null], ['E5', 1, 'G3'], ['E5', 0.5, null], ['E5', 0.5, null],
  ['G5', 1, 'G3'], ['G5', 1, null], ['F5', 1, 'G3'], ['D5', 1, null],
  ['C5', 3.5, 'C3'], [null, 0.5, null],

  // Verse: "Dashing through the snow, in a one-horse open sleigh"
  ['G4', 1, 'C3'], ['E5', 1, null], ['D5', 1, 'G3'], ['C5', 1, null],
  ['G4', 3, 'C3'], ['G4', 0.5, null], ['G4', 0.5, null],
  ['G4', 1, 'C3'], ['E5', 1, null], ['D5', 1, 'G3'], ['C5', 1, null],
  ['A4', 4, 'F3'],

  // "O'er the fields we go, laughing all the way"
  ['A4', 1, 'F3'], ['F5', 1, null], ['E5', 1, 'C3'], ['D5', 1, null],
  ['B4', 4, 'G3'],
  ['G5', 1, 'G3'], ['G5', 1, null], ['F5', 1, 'D3'], ['D5', 1, null],
  ['E5', 4, 'C3'],

  // "Bells on bobtails ring, making spirits bright"
  ['G4', 1, 'C3'], ['E5', 1, null], ['D5', 1, 'G3'], ['C5', 1, null],
  ['G4', 4, 'C3'],
  ['G4', 1, 'C3'], ['E5', 1, null], ['D5', 1, 'G3'], ['C5', 1, null],
  ['A4', 3, 'F3'], ['A4', 1, null],

  // "What fun it is to ride and sing a sleighing song tonight!"
  ['A4', 1, 'F3'], ['F5', 1, null], ['E5', 1, 'C3'], ['D5', 1, null],
  ['G5', 1, 'G3'], ['G5', 1, null], ['G5', 1, 'D3'], ['G5', 1, null],
  ['A5', 1, 'F3'], ['G5', 1, 'G3'], ['F5', 1, 'G3'], ['D5', 1, null],
  ['C5', 3.5, 'C3'], [null, 0.5, null]
];

const BEAT_SECONDS = 0.44; // Gentle festive tempo (~136 BPM)
const MASTER_VOLUME = 0.14;

class JingleBellsPlayer {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.isPlaying = false;
    this.userMuted = false;
    this.noteIndex = 0;
    this.nextNoteTime = 0;
    this.schedulerTimer = null;
    this.listeners = new Set();
    this.unlockBound = false;
    this.handleUserGesture = this.handleUserGesture.bind(this);
  }

  subscribe(listener) {
    this.listeners.add(listener);
    listener(this.getState());
    return () => {
      this.listeners.delete(listener);
    };
  }

  emit() {
    const state = this.getState();
    this.listeners.forEach((fn) => fn(state));
  }

  getState() {
    return {
      isPlaying: this.isPlaying && !this.userMuted,
      userMuted: this.userMuted
    };
  }

  ensureContext() {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = MASTER_VOLUME;
      this.masterGain.connect(this.ctx.destination);
    }
    return this.ctx;
  }

  scheduleCelestaNote(freq, startTime, durationSec, volume = 0.28) {
    if (!this.ctx || !this.masterGain || !freq) return;

    // Warm fundamental (sine)
    const oscMain = this.ctx.createOscillator();
    const gainMain = this.ctx.createGain();
    oscMain.type = 'sine';
    oscMain.frequency.setValueAtTime(freq, startTime);

    gainMain.gain.setValueAtTime(0.0001, startTime);
    gainMain.gain.exponentialRampToValueAtTime(volume, startTime + 0.018);
    gainMain.gain.exponentialRampToValueAtTime(0.0001, startTime + Math.max(0.18, durationSec * 1.15));

    oscMain.connect(gainMain);
    gainMain.connect(this.masterGain);
    oscMain.start(startTime);
    oscMain.stop(startTime + Math.max(0.22, durationSec * 1.25));

    // Delicate music-box octave sparkle overtone (triangle)
    const oscSparkle = this.ctx.createOscillator();
    const gainSparkle = this.ctx.createGain();
    oscSparkle.type = 'triangle';
    oscSparkle.frequency.setValueAtTime(freq * 2, startTime);

    gainSparkle.gain.setValueAtTime(0.0001, startTime);
    gainSparkle.gain.exponentialRampToValueAtTime(volume * 0.16, startTime + 0.01);
    gainSparkle.gain.exponentialRampToValueAtTime(0.0001, startTime + Math.min(0.32, durationSec * 0.65));

    oscSparkle.connect(gainSparkle);
    gainSparkle.connect(this.masterGain);
    oscSparkle.start(startTime);
    oscSparkle.stop(startTime + Math.min(0.38, durationSec * 0.72));
  }

  scheduleBassPad(freq, startTime, durationSec) {
    if (!this.ctx || !this.masterGain || !freq) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, startTime);

    const hold = Math.max(0.45, durationSec * 1.4);
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.exponentialRampToValueAtTime(0.13, startTime + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + hold);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(startTime);
    osc.stop(startTime + hold + 0.05);
  }

  runScheduler() {
    if (!this.ctx || !this.isPlaying || this.userMuted) return;
    const lookAheadSec = 0.25;

    while (this.nextNoteTime < this.ctx.currentTime + lookAheadSec) {
      const [melodyKey, beats, bassKey] = JINGLE_BELLS_SCORE[this.noteIndex];
      const noteDuration = beats * BEAT_SECONDS;

      if (melodyKey && NOTE_FREQS[melodyKey]) {
        this.scheduleCelestaNote(NOTE_FREQS[melodyKey], this.nextNoteTime, noteDuration, 0.3);
      }
      if (bassKey && NOTE_FREQS[bassKey]) {
        this.scheduleBassPad(NOTE_FREQS[bassKey], this.nextNoteTime, noteDuration);
      }

      this.nextNoteTime += noteDuration;
      this.noteIndex = (this.noteIndex + 1) % JINGLE_BELLS_SCORE.length;
    }
  }

  startLoop() {
    if (!this.ctx || this.userMuted) return;
    if (this.isPlaying && this.schedulerTimer) return;

    this.isPlaying = true;
    this.nextNoteTime = this.ctx.currentTime + 0.08;
    this.schedulerTimer = window.setInterval(() => this.runScheduler(), 90);
    this.runScheduler();
    this.emit();
  }

  stopLoop() {
    this.isPlaying = false;
    if (this.schedulerTimer) {
      window.clearInterval(this.schedulerTimer);
      this.schedulerTimer = null;
    }
    this.emit();
  }

  bindGestureUnlock() {
    if (this.unlockBound || typeof window === 'undefined') return;
    this.unlockBound = true;
    window.addEventListener('pointerdown', this.handleUserGesture, { passive: true });
    window.addEventListener('keydown', this.handleUserGesture, { passive: true });
  }

  unbindGestureUnlock() {
    if (!this.unlockBound || typeof window === 'undefined') return;
    this.unlockBound = false;
    window.removeEventListener('pointerdown', this.handleUserGesture);
    window.removeEventListener('keydown', this.handleUserGesture);
  }

  async handleUserGesture() {
    if (this.userMuted) {
      this.unbindGestureUnlock();
      return;
    }
    const ctx = this.ensureContext();
    if (!ctx) return;
    try {
      if (ctx.state === 'suspended') {
        await ctx.resume();
      }
      if (ctx.state === 'running') {
        this.unbindGestureUnlock();
        this.startLoop();
      }
    } catch {
      // Retry on next gesture
    }
  }

  /**
   * Attempts immediate autoplay; if blocked by browser policy, starts seamlessly
   * on the first user click/tap/keypress.
   */
  async initAutoplay() {
    if (this.userMuted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    this.bindGestureUnlock();

    try {
      if (ctx.state === 'suspended') {
        await ctx.resume();
      }
      if (ctx.state === 'running') {
        this.unbindGestureUnlock();
        this.startLoop();
      }
    } catch {
      // Browser requires user gesture; unlock listener will start immediately on first interaction
    }
  }

  async toggleMute() {
    if (this.isPlaying && !this.userMuted) {
      this.userMuted = true;
      this.stopLoop();
      if (this.ctx && this.ctx.state === 'running') {
        try {
          await this.ctx.suspend();
        } catch {
          // Ignore suspend failures
        }
      }
      this.emit();
      return false;
    }

    this.userMuted = false;
    const ctx = this.ensureContext();
    if (!ctx) return false;

    try {
      if (ctx.state === 'suspended') {
        await ctx.resume();
      }
      this.unbindGestureUnlock();
      this.startLoop();
      return true;
    } catch {
      this.bindGestureUnlock();
      this.emit();
      return false;
    }
  }
}

export const jingleBellsPlayer = new JingleBellsPlayer();
