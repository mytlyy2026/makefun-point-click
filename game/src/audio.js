// audio.js — every sound in the game is synthesised with WebAudio, so the game
// ships no audio files and makes no network request. The context is created on
// the first user gesture, as browsers require.
export class SoundBoard {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  // Create (or resume) the audio context. Safe to call on every click.
  ensure() {
    try {
      if (!this.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        this.ctx = new AC();
      }
      if (this.ctx.state === 'suspended') void this.ctx.resume();
    } catch {
      this.ctx = null;
    }
  }

  // One short oscillator note with a fast decay envelope.
  tone(freq, dur, type, gain, when = 0) {
    if (!this.ctx || this.muted) return;
    const t0 = this.ctx.currentTime + when;
    const osc = this.ctx.createOscillator();
    const amp = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    amp.gain.setValueAtTime(0.0001, t0);
    amp.gain.exponentialRampToValueAtTime(gain, t0 + 0.012);
    amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(amp);
    amp.connect(this.ctx.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.05);
  }

  // A soft wooden click for ordinary taps.
  click() {
    this.tone(620, 0.07, 'triangle', 0.12);
    this.tone(310, 0.09, 'sine', 0.08, 0.01);
  }

  // Two-note chime when an item lands in the inventory.
  pickup() {
    this.tone(523.25, 0.16, 'sine', 0.14);
    this.tone(783.99, 0.22, 'sine', 0.14, 0.09);
  }

  // A low clunk when a lock gives way.
  unlock() {
    this.tone(180, 0.12, 'square', 0.07);
    this.tone(392, 0.18, 'triangle', 0.12, 0.08);
  }

  // A warm strike-and-catch when the oil lamp is lit.
  light() {
    this.tone(1800, 0.05, 'sawtooth', 0.03);
    this.tone(440, 0.3, 'sine', 0.12, 0.06);
    this.tone(659.25, 0.4, 'sine', 0.1, 0.16);
  }

  // A dull thud for "that does nothing".
  thud() {
    this.tone(140, 0.12, 'sine', 0.12);
  }

  // The little rising arpeggio when the lighthouse beam comes on.
  win() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((f, i) => this.tone(f, 0.5, 'sine', 0.13, i * 0.13));
    this.tone(1318.5, 0.9, 'sine', 0.1, 0.55);
  }

  // Short footsteps while the keeper walks: a tick per step.
  step() {
    this.tone(220, 0.05, 'sine', 0.05);
  }
}
