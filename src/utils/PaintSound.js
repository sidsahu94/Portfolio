/*
 * Procedural bristle-on-canvas sound ported from Paint_Brush_Portfolio (js/sound.js).
 * Off until the user explicitly turns it on via the Paint Control Tray or 'M' key.
 */
class PaintSoundEngine {
  constructor() {
    this.ctx = null;
    this.gain = null;
    this.band = null;
    this.enabled = false;
  }

  init() {
    if (this.ctx) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    this.ctx = new AudioCtx();
    const len = this.ctx.sampleRate * 2;
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const data = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      last = last * 0.82 + (Math.random() * 2 - 1) * 0.18;
      data[i] = last * 3;
    }
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;

    this.band = this.ctx.createBiquadFilter();
    this.band.type = 'bandpass';
    this.band.frequency.value = 2200;
    this.band.Q.value = 0.7;

    this.gain = this.ctx.createGain();
    this.gain.gain.value = 0;

    src.connect(this.band).connect(this.gain).connect(this.ctx.destination);
    src.start();
  }

  toggle() {
    if (!this.ctx) this.init();
    if (!this.ctx) return false;
    this.enabled = !this.enabled;
    if (this.enabled && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    if (!this.enabled && this.gain) {
      this.gain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.04);
    }
    return this.enabled;
  }

  update(activity, timeSec) {
    if (!this.ctx || !this.gain || !this.band) return;
    const swish = 0.55 + 0.45 * Math.sin(timeSec * 9) * Math.sin(timeSec * 3.7 + 1);
    const target = this.enabled ? Math.min(1, activity) * swish * 0.16 : 0;
    this.gain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.05);
    this.band.frequency.setTargetAtTime(1500 + 1800 * activity * swish, this.ctx.currentTime, 0.06);
  }
}

export const paintSound = new PaintSoundEngine();
