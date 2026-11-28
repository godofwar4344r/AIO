"use client";

/* Exact port of Hyperiux Vault's WebAudio engine (chunk 45830). */

type GainNodeMap = { g: GainNode; f: BiquadFilterNode };

const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));
const mtof = (m: number) => 440 * Math.pow(2, (m - 69) / 12);

const CHORDS = [
  [41, 53, 57, 60, 64, 67],
  [40, 52, 55, 59, 62, 66],
  [38, 50, 53, 57, 60, 64],
  [36, 48, 52, 55, 59, 62],
];

const PENTA = [72, 74, 77, 79, 81, 84, 86, 89];

export type SoundKind = "" | "nav" | "primary" | "secondary" | "card" | "link";

export class VaultSound {
  ctx: AudioContext | null = null;
  private bus: GainNode | null = null; // pad / music bus
  private fx: GainNode | null = null; // sfx bus
  private master: GainNode | null = null;
  private noise: AudioBuffer | null = null;
  private enabled = false;
  private chordTimer: ReturnType<typeof setInterval> | null = null;
  private sparkleTimer: ReturnType<typeof setTimeout> | null = null;
  private chordIndex = 0;
  private lastHover = 0;
  private flowNoise: GainNodeMap | null = null;
  private hold: { s: AudioBufferSourceNode; g: GainNode; o: OscillatorNode; og: GainNode } | null = null;
  private thereminNode: {
    o: OscillatorNode;
    o2: OscillatorNode;
    vg: GainNode;
    f: BiquadFilterNode;
    g: GainNode;
  } | null = null;
  private shimmer: { g: GainNode; hp: BiquadFilterNode } | null = null;
  private pulses = new Set<(v: number) => void>();

  get on() {
    return this.enabled;
  }

  private panner(pan = 0) {
    const ctx = this.ctx!;
    if (ctx.createStereoPanner) {
      const p = ctx.createStereoPanner();
      p.pan.value = clamp(pan, -1, 1);
      return p;
    }
    return ctx.createGain();
  }

  private resume() {
    if (this.ctx && this.enabled && !document.hidden && this.ctx.state !== "running" && this.ctx.state !== "closed") {
      this.ctx.resume().catch(() => {});
    }
  }

  private visibility = () => {
    if (!this.ctx) return;
    if (document.hidden) this.ctx.suspend();
    else this.resume();
  };

  private statechange = () => {
    if (this.ctx && this.ctx.state !== "running") setTimeout(() => this.resume(), 250);
  };

  private gestures = ["pointerdown", "keydown", "touchend"];
  private gesture = () => this.resume();

  /** FM pluck with a short bell-like body. */
  private noteFM(note: number, at: number, gain: number, out: AudioNode, pan = 0, len = 5) {
    const ctx = this.ctx!;
    const freq = mtof(note);
    const carrier = ctx.createOscillator();
    const mod = ctx.createOscillator();
    const modGain = ctx.createGain();
    const amp = ctx.createGain();
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();

    carrier.frequency.value = freq;
    mod.frequency.value = freq;
    modGain.gain.setValueAtTime(2.2 * freq, at);
    modGain.gain.exponentialRampToValueAtTime(0.25 * freq, at + 1.2);
    mod.connect(modGain);
    modGain.connect(carrier.frequency);

    lfo.frequency.value = 4.2;
    lfoGain.gain.value = 0.18 * gain;
    lfo.connect(lfoGain);
    lfoGain.connect(amp.gain);

    amp.gain.setValueAtTime(0, at);
    amp.gain.linearRampToValueAtTime(gain, at + 0.012);
    amp.gain.exponentialRampToValueAtTime(0.35 * gain, at + 1.4);
    amp.gain.exponentialRampToValueAtTime(1e-4, at + len);

    const p = this.panner(pan);
    carrier.connect(amp);
    amp.connect(p);
    p.connect(out);
    [carrier, mod, lfo].forEach((o) => {
      o.start(at);
      o.stop(at + len + 0.1);
    });
  }

  private chord() {
    const ctx = this.ctx!;
    if (!this.enabled || ctx.state !== "running") return;
    const at = ctx.currentTime + 0.05;
    const notes = CHORDS[this.chordIndex++ % CHORDS.length];
    this.pulses.forEach((fn) => {
      try {
        fn(1);
      } catch {}
    });
    notes.forEach((n, i) =>
      this.noteFM(
        n,
        at + 0.09 * i + 0.03 * Math.random(),
        i === 0 ? 0.05 : 0.028,
        this.bus!,
        (i / (notes.length - 1) - 0.5) * 0.8,
        7
      )
    );
    const sub = ctx.createOscillator();
    const subGain = ctx.createGain();
    sub.frequency.value = mtof(notes[0] - 12);
    subGain.gain.setValueAtTime(0, at);
    subGain.gain.linearRampToValueAtTime(0.05, at + 2);
    subGain.gain.linearRampToValueAtTime(0, at + 8);
    sub.connect(subGain);
    subGain.connect(this.bus!);
    sub.start(at);
    sub.stop(at + 8.2);
  }

  /** Additive bell. */
  private bell(note: number, at: number, gain: number, out: AudioNode, pan = 0) {
    const ctx = this.ctx!;
    const freq = mtof(note);
    (
      [
        [1, 1, 0.9],
        [2.99, 0.28, 0.25],
        [5.4, 0.1, 0.12],
      ] as const
    ).forEach(([mult, amp, len]) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      const p = this.panner(pan);
      o.frequency.value = freq * mult;
      g.gain.setValueAtTime(0, at);
      g.gain.linearRampToValueAtTime(gain * amp, at + 0.004);
      g.gain.exponentialRampToValueAtTime(1e-4, at + 2.2 * len);
      o.connect(g);
      g.connect(p);
      p.connect(out);
      o.start(at);
      o.stop(at + 2.2 * len + 0.05);
    });
  }

  /** Sine pluck with a pitch drop. */
  private pluck(note: number, gain: number, out: AudioNode, pan = 0, at?: number) {
    const ctx = this.ctx!;
    const t = at ?? ctx.currentTime;
    const freq = mtof(note);
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = "sine";
    o.frequency.setValueAtTime(0.62 * freq, t);
    o.frequency.exponentialRampToValueAtTime(freq, t + 0.045);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(gain, t + 0.006);
    g.gain.exponentialRampToValueAtTime(1e-4, t + 0.32);
    const p = this.panner(pan);
    o.connect(g);
    g.connect(p);
    p.connect(out);
    o.start(t);
    o.stop(t + 0.36);
  }

  private sparkleTick() {
    if (!this.enabled || !this.ctx) return;
    if (this.ctx.state !== "running") {
      this.sparkleTimer = setTimeout(() => this.sparkleTick(), 3500);
      return;
    }
    const note = PENTA[(Math.random() * PENTA.length) | 0];
    this.pulses.forEach((fn) => {
      try {
        fn(0.4);
      } catch {}
    });
    this.pluck(note + 12, 0.02, this.fx!, (Math.random() - 0.5) * 1.6);
    if (Math.random() < 0.4) {
      this.pluck(note + 7 + 12, 0.014, this.fx!, (Math.random() - 0.5) * 1.6, this.ctx.currentTime + 0.18);
    }
    this.sparkleTimer = setTimeout(() => this.sparkleTick(), 3500 + 6000 * Math.random());
  }

  set(on: boolean): boolean {
    if (on && !this.ctx) {
      const Ctor = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctor) return false;
      try {
        this.ctx = new Ctor();
      } catch {
        return false;
      }
      const ctx = this.ctx;
      const compressor = ctx.createDynamicsCompressor();
      compressor.threshold.value = -20;
      compressor.ratio.value = 2.5;
      compressor.connect(ctx.destination);

      const master = ctx.createGain();
      master.gain.value = 0.8;
      master.connect(compressor);
      this.master = master;

      const convolver = ctx.createConvolver();
      const rate = ctx.sampleRate;
      const len = Math.floor(6.5 * rate);
      const ir = ctx.createBuffer(2, len, rate);
      for (let ch = 0; ch < 2; ch++) {
        const data = ir.getChannelData(ch);
        for (let i = 0; i < len; i++) {
          data[i] = (2 * Math.random() - 1) * Math.pow(1 - i / len, 2.2);
        }
      }
      convolver.buffer = ir;
      const wet = ctx.createGain();
      wet.gain.value = 0.7;
      convolver.connect(wet);
      wet.connect(master);

      const bus = ctx.createGain();
      bus.gain.value = 0;
      bus.connect(master);
      this.bus = bus;
      const busSend = ctx.createGain();
      busSend.gain.value = 0.6;
      bus.connect(busSend);
      busSend.connect(convolver);

      const fx = ctx.createGain();
      fx.gain.value = 0;
      fx.connect(master);
      this.fx = fx;
      const fxSend = ctx.createGain();
      fxSend.gain.value = 0.45;
      fx.connect(fxSend);
      fxSend.connect(convolver);

      const noise = ctx.createBuffer(2, 4 * rate, rate);
      for (let ch = 0; ch < 2; ch++) {
        const data = noise.getChannelData(ch);
        let last = 0;
        for (let i = 0; i < data.length; i++) {
          last = (last + 0.02 * (2 * Math.random() - 1)) / 1.02;
          data[i] = 3.2 * last;
        }
      }
      this.noise = noise;

      (
        [
          [-0.6, 0.083],
          [0.6, 0.061],
        ] as const
      ).forEach(([pan, lfoRate]) => {
        const src = ctx.createBufferSource();
        src.buffer = noise;
        src.loop = true;
        const lp = ctx.createBiquadFilter();
        lp.type = "lowpass";
        lp.frequency.value = 500;
        lp.Q.value = 0.3;
        const g = ctx.createGain();
        g.gain.value = 0.035;
        const lfo = ctx.createOscillator();
        lfo.frequency.value = lfoRate;
        const lfoGain = ctx.createGain();
        lfoGain.gain.value = 0.03;
        lfo.connect(lfoGain);
        lfoGain.connect(g.gain);
        const mod = ctx.createOscillator();
        mod.frequency.value = lfoRate;
        const modGain = ctx.createGain();
        modGain.gain.value = 420;
        mod.connect(modGain);
        modGain.connect(lp.frequency);
        const p = this.panner(pan);
        src.connect(lp);
        lp.connect(g);
        g.connect(p);
        p.connect(bus);
        src.start(0, 3 * Math.random());
        lfo.start();
        mod.start();
      });

      const flowSrc = ctx.createBufferSource();
      flowSrc.buffer = noise;
      flowSrc.loop = true;
      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.Q.value = 1.1;
      bp.frequency.value = 600;
      const flowGain = ctx.createGain();
      flowGain.gain.value = 0;
      flowSrc.connect(bp);
      bp.connect(flowGain);
      flowGain.connect(fx);
      flowSrc.start();
      this.flowNoise = { g: flowGain, f: bp };

      document.addEventListener("visibilitychange", this.visibility);
      ctx.addEventListener("statechange", this.statechange);
      this.gestures.forEach((ev) => window.addEventListener(ev, this.gesture, { capture: true, passive: true }));
    }

    if (on && !this.ctx) return false;
    this.enabled = on;
    if (!this.ctx) return this.enabled;

    const ctx = this.ctx;
    const now = ctx.currentTime;
    const bus = this.bus!;
    bus.gain.cancelScheduledValues(now);
    bus.gain.setValueAtTime(bus.gain.value, now);
    if (on) {
      if (ctx.state !== "running") ctx.resume().catch(() => {});
      bus.gain.linearRampToValueAtTime(0.8, now + 4);
      this.fx!.gain.setValueAtTime(1, now);
      if (this.chordTimer) clearInterval(this.chordTimer);
      if (this.sparkleTimer) clearTimeout(this.sparkleTimer);
      this.chord();
      this.chordTimer = setInterval(() => this.chord(), 8000);
      this.sparkleTimer = setTimeout(() => this.sparkleTick(), 3000);
    } else {
      bus.gain.linearRampToValueAtTime(0, now + 1.5);
      this.fx!.gain.setValueAtTime(0, now + 0.05);
      if (this.chordTimer) clearInterval(this.chordTimer);
      if (this.sparkleTimer) clearTimeout(this.sparkleTimer);
      this.chordTimer = null;
      this.sparkleTimer = null;
    }
    return on;
  }

  onPulse(fn: (v: number) => void) {
    this.pulses.add(fn);
    return () => this.pulses.delete(fn);
  }

  hover(position = 0.5, kind: SoundKind | string = "") {
    if (!this.enabled || !this.ctx) return;
    const now = performance.now();
    if (now - this.lastHover < 80) return;
    this.lastHover = now;
    const i = clamp(Math.floor(position * PENTA.length), 0, PENTA.length - 1);
    const note = PENTA[i];
    const pan = clamp(2 * position - 1, -0.8, 0.8);
    const t = this.ctx.currentTime;
    if (kind === "nav") {
      if (!this.noise) return;
      const src = this.ctx.createBufferSource();
      const bp = this.ctx.createBiquadFilter();
      const g = this.ctx.createGain();
      src.buffer = this.noise;
      bp.type = "bandpass";
      bp.frequency.value = 1800 + 120 * i;
      bp.Q.value = 6;
      g.gain.setValueAtTime(0.2, t);
      g.gain.exponentialRampToValueAtTime(1e-4, t + 0.06);
      src.connect(bp);
      bp.connect(g);
      g.connect(this.fx!);
      src.start(t, 3 * Math.random());
      src.stop(t + 0.08);
      this.bell(note - 12, t, 0.04, this.fx!, pan);
    } else if (kind === "primary") {
      const freq = mtof(note);
      (
        [
          [1, 1],
          [2.756, 0.3],
          [5.404, 0.1],
        ] as const
      ).forEach(([mult, amp]) => {
        const o = this.ctx!.createOscillator();
        const g = this.ctx!.createGain();
        const p = this.panner(pan);
        o.frequency.value = freq * mult;
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(0.04 * amp, t + 0.003);
        g.gain.exponentialRampToValueAtTime(1e-4, t + 1.4 / Math.sqrt(mult));
        o.connect(g);
        g.connect(p);
        p.connect(this.fx!);
        o.start(t);
        o.stop(t + 1.5);
      });
    } else if (kind === "secondary") {
      this.bell(note, t, 0.04, this.fx!, pan);
    } else if (kind === "card") {
      this.bell(note - 12, t, 0.045, this.fx!, pan);
      this.bell(note - 5, t + 0.07, 0.02, this.fx!, pan);
    } else if (kind === "link") {
      this.pluck(note + 12, 0.025, this.fx!, pan);
    } else {
      this.pluck(note, 0.045, this.fx!, pan);
    }
  }

  click() {
    if (!this.enabled || !this.ctx) return;
    const t = this.ctx.currentTime;
    this.pluck(62, 0.07, this.fx!, 0);
    this.noteFM(74, t + 0.02, 0.03, this.fx!, 0, 2.5);
  }

  key() {
    if (!this.enabled || !this.ctx || !this.noise) return;
    const t = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noise;
    const hp = this.ctx.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.value = 3500;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.025, t);
    g.gain.exponentialRampToValueAtTime(1e-4, t + 0.03);
    src.connect(hp);
    hp.connect(g);
    g.connect(this.fx!);
    src.start(t, 3 * Math.random());
    src.stop(t + 0.04);
  }

  flow(amount: number) {
    if (!this.enabled || !this.flowNoise || !this.ctx) return;
    const t = this.ctx.currentTime;
    const a = clamp(amount, 0, 1);
    this.flowNoise.g.gain.setTargetAtTime(0.07 * a, t, 0.12);
    this.flowNoise.f.frequency.setTargetAtTime(380 + 1400 * a, t, 0.15);
  }

  ready() {
    if (!this.enabled || !this.ctx) return;
    const t = this.ctx.currentTime;
    this.pluck(84, 0.04, this.fx!, -0.2);
    this.pluck(91, 0.03, this.fx!, 0.2, t + 0.06);
  }

  holdStart() {
    if (!this.enabled || !this.ctx || !this.noise) return;
    const t = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noise;
    src.loop = true;
    const bp = this.ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.Q.value = 3;
    bp.frequency.setValueAtTime(250, t);
    bp.frequency.exponentialRampToValueAtTime(2200, t + 1.4);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.12, t + 1.3);
    src.connect(bp);
    bp.connect(g);
    g.connect(this.fx!);
    src.start(t);
    const o = this.ctx.createOscillator();
    const og = this.ctx.createGain();
    o.frequency.setValueAtTime(mtof(50), t);
    o.frequency.exponentialRampToValueAtTime(mtof(62), t + 1.4);
    og.gain.setValueAtTime(0, t);
    og.gain.linearRampToValueAtTime(0.05, t + 1.2);
    o.connect(og);
    og.connect(this.fx!);
    o.start(t);
    this.hold = { s: src, g, o, og };
  }

  holdEnd(quiet = false) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    if (this.hold) {
      const h = this.hold;
      h.g.gain.cancelScheduledValues(t);
      h.g.gain.setValueAtTime(h.g.gain.value, t);
      h.g.gain.exponentialRampToValueAtTime(1e-4, t + 0.6);
      h.og.gain.cancelScheduledValues(t);
      h.og.gain.setValueAtTime(h.og.gain.value, t);
      h.og.gain.exponentialRampToValueAtTime(1e-4, t + 0.8);
      h.s.stop(t + 0.7);
      h.o.stop(t + 0.9);
      this.hold = null;
      if (this.enabled && !quiet) this.pluck(67, 0.05, this.fx!, 0);
    }
  }

  sparkle(amount = 0.5, extra = 0) {
    if (!this.enabled || !this.ctx) return;
    const t = this.ctx.currentTime;
    if (!this.shimmer) {
      if (!this.noise) return;
      const src = this.ctx.createBufferSource();
      src.buffer = this.noise;
      src.loop = true;
      const bp = this.ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.value = 6500;
      bp.Q.value = 0.8;
      const g = this.ctx.createGain();
      g.gain.value = 0;
      src.connect(bp);
      bp.connect(g);
      g.connect(this.fx!);
      src.start();
      this.shimmer = { g, hp: bp };
    }
    this.shimmer.g.gain.setTargetAtTime(Math.min(0.05, 0.05 * amount), t, 0.12);
    this.shimmer.hp.frequency.setTargetAtTime(5000 + 3000 * amount, t, 0.2);
    if (Math.random() < 0.55 * amount) {
      const note = PENTA[(Math.random() * PENTA.length) | 0] + 24 + extra;
      const o = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      const dur = 0.05 + 0.12 * Math.random();
      o.frequency.value = mtof(note);
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.012 + 0.012 * amount, t + 0.003);
      g.gain.exponentialRampToValueAtTime(1e-4, t + dur);
      const p = this.panner(2 * (amount || 0.5) - 1 + (Math.random() - 0.5) * 0.6);
      o.connect(g);
      g.connect(p);
      p.connect(this.fx!);
      o.start(t);
      o.stop(t + dur + 0.02);
    }
  }

  crowdTap() {
    if (!this.enabled || !this.ctx) return;
    const t = this.ctx.currentTime;
    this.pluck(74, 0.05, this.fx!, 0);
    this.noteFM(62, t + 0.02, 0.03, this.fx!, 0, 3);
    this.noteFM(69, t + 0.08, 0.018, this.fx!, 0.2, 3);
  }

  tap() {
    if (!this.enabled || !this.ctx) return;
    const t = this.ctx.currentTime;
    this.pluck(79, 0.06, this.fx!, 0);
    this.pluck(86, 0.03, this.fx!, 0.3, t + 0.07);
    this.noteFM(67, t + 0.02, 0.025, this.fx!, 0, 2.2);
  }

  release(style = "") {
    if (!this.enabled || !this.ctx) return;
    const t = this.ctx.currentTime;
    const o = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    o.frequency.setValueAtTime(90, t);
    o.frequency.exponentialRampToValueAtTime(28, t + 1.4);
    g.gain.setValueAtTime(0.42, t);
    g.gain.exponentialRampToValueAtTime(1e-4, t + 1.6);
    o.connect(g);
    g.connect(this.fx!);
    o.start(t);
    o.stop(t + 1.7);

    if (!this.noise) return;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noise;
    const lp = this.ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.setValueAtTime(3000, t);
    lp.frequency.exponentialRampToValueAtTime(200, t + 0.9);
    const ng = this.ctx.createGain();
    ng.gain.setValueAtTime(0.3, t);
    ng.gain.exponentialRampToValueAtTime(1e-4, t + 1);
    src.connect(lp);
    lp.connect(ng);
    ng.connect(this.fx!);
    src.start(t);
    src.stop(t + 1.1);

    if (style === "signal") {
      [0, 0.55, 1.1].forEach((delay, i) => {
        const osc = this.ctx!.createOscillator();
        const og = this.ctx!.createGain();
        osc.frequency.value = mtof(81 - 5 * i);
        og.gain.setValueAtTime(0, t + delay);
        og.gain.linearRampToValueAtTime(0.07, t + delay + 0.01);
        og.gain.exponentialRampToValueAtTime(1e-4, t + delay + 2.2);
        const p = this.panner((i - 1) * 0.6);
        osc.connect(og);
        og.connect(p);
        p.connect(this.fx!);
        osc.start(t + delay);
        osc.stop(t + delay + 2.3);
      });
    } else {
      for (let i = 0; i < 34; i++) {
        this.pluck(
          PENTA[(Math.random() * PENTA.length) | 0] + 12 * (Math.random() < 0.5 ? 1 : 2),
          0.012 + 0.02 * Math.random(),
          this.fx!,
          (Math.random() - 0.5) * 1.8,
          t + 0.03 + 1.1 * Math.pow(Math.random(), 1.6)
        );
      }
    }

    const swell = this.ctx.createBufferSource();
    swell.buffer = this.noise;
    swell.loop = true;
    const bp = this.ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.Q.value = 1.6;
    bp.frequency.setValueAtTime(260, t + 1.6);
    bp.frequency.exponentialRampToValueAtTime(2600, t + 3.3);
    const sg = this.ctx.createGain();
    sg.gain.setValueAtTime(0, t + 1.6);
    sg.gain.linearRampToValueAtTime(0.09, t + 3.2);
    sg.gain.linearRampToValueAtTime(0, t + 3.45);
    swell.connect(bp);
    bp.connect(sg);
    sg.connect(this.fx!);
    swell.start(t + 1.6);
    swell.stop(t + 3.6);

    [53, 60, 64, 67, 69, 72, 76].forEach((n, i) =>
      this.noteFM(n, t + 3.4 + 0.06 * i, i === 0 ? 0.06 : 0.035, this.fx!, (i / 6 - 0.5) * 0.9, 7)
    );
    [84, 88, 91, 96].forEach((n, i) => this.pluck(n, 0.025, this.fx!, (i - 1.5) * 0.4, t + 3.55 + 0.12 * i));
  }

  reform() {
    if (!this.enabled || !this.ctx) return;
    const t = this.ctx.currentTime;
    [64, 69, 71, 76].forEach((n, i) => this.noteFM(n, t + 0.12 * i, 0.03, this.fx!, (i - 1.5) * 0.3, 4));
    this.pluck(88, 0.025, this.fx!, 0, t + 0.5);
  }

  pillar(v: number, high = 0) {
    if (!this.enabled || !this.ctx) return;
    const scale = [57, 60, 62, 64, 67, 69, 72, 74, 76, 79, 81, 84];
    const note = scale[Math.min(scale.length - 1, Math.floor(v * scale.length))] + 12 * (high > 0.6 ? 1 : 0);
    const t = this.ctx.currentTime;
    const f = mtof(note);
    (
      [
        [1, 0.05, 0.9],
        [4, 0.012, 0.18],
        [10, 0.004, 0.06],
      ] as const
    ).forEach(([mult, gain, len]) => {
      const o = this.ctx!.createOscillator();
      const g = this.ctx!.createGain();
      o.frequency.value = f * mult;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(gain, t + 0.004);
      g.gain.exponentialRampToValueAtTime(1e-4, t + len);
      const p = this.panner(1.6 * v - 0.8);
      o.connect(g);
      g.connect(p);
      p.connect(this.fx!);
      o.start(t);
      o.stop(t + len + 0.05);
    });
  }

  theremin(amount: number, y = 0.5, cutoff = 0) {
    if (!this.ctx || !this.fx) return;
    const t = this.ctx.currentTime;
    if (!this.thereminNode) {
      const o = this.ctx.createOscillator();
      const o2 = this.ctx.createOscillator();
      const lfo = this.ctx.createOscillator();
      const vg = this.ctx.createGain();
      const f = this.ctx.createBiquadFilter();
      const g = this.ctx.createGain();
      const sub = this.ctx.createGain();
      o.type = "sine";
      o2.type = "triangle";
      sub.gain.value = 0.25;
      lfo.frequency.value = 5.2;
      vg.gain.value = 0;
      lfo.connect(vg);
      vg.connect(o.frequency);
      vg.connect(o2.frequency);
      o.connect(f);
      o2.connect(sub);
      sub.connect(f);
      f.type = "lowpass";
      f.frequency.value = 1600;
      g.gain.value = 0;
      f.connect(g);
      g.connect(this.fx);
      [o, o2, lfo].forEach((x) => x.start());
      this.thereminNode = { o, o2, vg, f, g };
    }
    const scale = [57, 60, 62, 64, 67, 69, 72, 74, 76, 79, 81];
    const freq = mtof(
      scale[clamp(Math.round((1 - (y ?? 0.5)) * (scale.length - 1)), 0, scale.length - 1)] - 3
    );
    const th = this.thereminNode;
    th.o.frequency.setTargetAtTime(freq, t, 0.06);
    th.o2.frequency.setTargetAtTime(freq, t, 0.06);
    th.vg.gain.setTargetAtTime(0.012 * freq * Math.min(1, 2 * amount), t, 0.3);
    th.g.gain.setTargetAtTime(this.enabled ? 0.06 * clamp(amount, 0, 1) : 0, t, 0.12);
    th.f.frequency.setTargetAtTime(900 + 2400 * (cutoff || 0), t, 0.2);
  }

  pluckString(amount = 1, mult = 1) {
    if (!this.enabled || !this.ctx) return;
    const t = this.ctx.currentTime;
    const scale = [57, 60, 62, 64, 67, 69, 72, 74, 76];
    const note =
      scale[clamp(Math.round((1 - (amount ?? 0.5)) * (scale.length - 1)), 0, scale.length - 1)] - 3;
    this.noteFM(note, t, 0.04 * mult, this.fx!, 0, 3);
    this.bell(note + 12, t, 0.02 * mult, this.fx!, 0);
  }

  whoosh() {
    if (!this.enabled || !this.ctx || !this.noise) return;
    const t = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noise;
    const lp = this.ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.setValueAtTime(300, t);
    lp.frequency.exponentialRampToValueAtTime(1800, t + 0.8);
    lp.frequency.exponentialRampToValueAtTime(300, t + 1.8);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.12, t + 0.7);
    g.gain.exponentialRampToValueAtTime(1e-4, t + 2);
    src.connect(lp);
    lp.connect(g);
    g.connect(this.fx!);
    src.start(t);
    src.stop(t + 2.1);
  }

  destroy() {
    this.set(false);
    if (this.chordTimer) clearInterval(this.chordTimer);
    if (this.sparkleTimer) clearTimeout(this.sparkleTimer);
    this.pulses.clear();
    document.removeEventListener("visibilitychange", this.visibility);
    this.gestures.forEach((ev) => window.removeEventListener(ev, this.gesture, { capture: true }));
    if (this.ctx) {
      this.ctx.removeEventListener("statechange", this.statechange);
      this.ctx.close().catch(() => {});
    }
    this.shimmer = null;
    this.thereminNode = null;
    this.ctx = null;
  }
}

let instance: VaultSound | null = null;
export function getSound() {
  if (!instance) instance = new VaultSound();
  return instance;
}

/** Bind the exact global UI sound map used by the live site. */
export function bindUiSounds(sound: VaultSound) {
  const hoverSelector = "a,button,[role=tab],input[type=range],[data-sound-hover]";
  const clickSelector = "a,button,[data-sound-click]";

  const onOver = (ev: PointerEvent) => {
    const target = ev.target as HTMLElement | null;
    const el = target?.closest?.(hoverSelector) as HTMLElement | null;
    if (!el || el.contains(ev.relatedTarget as Node | null)) return;
    if (el.closest('[data-sound-hover="off"]')) return;
    const kindEl = el.closest("[data-sound-kind]") as HTMLElement | null;
    const kind = kindEl
      ? (kindEl.dataset.soundKind as SoundKind)
      : el.closest('header, nav, footer, [role=dialog][aria-label*="menu" i]')
        ? "nav"
        : el.closest("[role=tab], [role=tablist], article")
          ? "card"
          : el.closest("#faq, details")
            ? "link"
            : "";
    sound.hover(ev.clientX / window.innerWidth, kind);
  };

  const onClick = (ev: MouseEvent) => {
    const target = ev.target as HTMLElement | null;
    const el = target?.closest?.(clickSelector) as HTMLElement | null;
    if (el && !el.closest('[data-sound-click="off"]')) sound.click();
  };

  let lastX = -1;
  let lastY = -1;
  let flowRaf = 0;
  let flowAmount = 0;
  const onMove = (ev: PointerEvent) => {
    const zone = (ev.target as HTMLElement | null)?.closest?.("[data-sound-flow]") as HTMLElement | null;
    const mode = zone ? zone.dataset.soundFlow : "on";
    if (mode === "off") {
      lastX = ev.clientX;
      lastY = ev.clientY;
      return;
    }
    if (lastX >= 0) {
      flowAmount = Math.max(
        flowAmount,
        Math.hypot(ev.clientX - lastX, ev.clientY - lastY) * (mode === "soft" ? 0.35 : 1)
      );
    }
    lastX = ev.clientX;
    lastY = ev.clientY;
    if (!flowRaf && flowAmount > 0.05) flowRaf = requestAnimationFrame(tickFlow);
  };
  const tickFlow = () => {
    sound.flow(flowAmount / 55);
    flowAmount *= 0.8;
    if (flowAmount > 0.05) flowRaf = requestAnimationFrame(tickFlow);
    else {
      flowAmount = 0;
      sound.flow(0);
      flowRaf = 0;
    }
  };

  document.addEventListener("pointerover", onOver);
  document.addEventListener("click", onClick, true);
  window.addEventListener("pointermove", onMove, { passive: true });
  return () => {
    document.removeEventListener("pointerover", onOver);
    document.removeEventListener("click", onClick, true);
    window.removeEventListener("pointermove", onMove);
    cancelAnimationFrame(flowRaf);
  };
}



