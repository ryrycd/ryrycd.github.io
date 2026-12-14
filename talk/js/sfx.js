/* =============================================================================
 * sfx.js — procedural "paper world" sound effects for the deck.
 *
 * Everything is synthesized live with the Web Audio API: no audio files, no
 * libraries, no network. Plain script; exposes a single global:
 *
 *   SFX.unlock()                 create/resume the AudioContext (call on first click;
 *                                the first pointer/key press also unlocks automatically)
 *   SFX.play(name, opts)         opts.vol   0..1   (default 1)
 *                                opts.rate  pitch/speed multiplier (default 1)
 *                                opts.delay seconds from now (default 0)
 *                                opts.dur   length for rip/flutter/whoosh/pour/printer/riser/peel
 *                                opts.pan   -1..1 (optional; whoosh also takes opts.dir = -1 for R->L)
 *                                -> returns a handle { stop(fadeSeconds?) }
 *   SFX.setMaster(v)             master volume 0..1
 *
 * Sounds: stamp bigstamp rip flutter whoosh slam drop pour printer kaching
 *         pop peel fold riser boom tick
 *
 * Signal flow:  voice -> master gain -> 35 Hz highpass -> DynamicsCompressor -> safety soft-clip -> speakers
 *                  \-> (optional send) -> shared room reverb (ConvolverNode) -> master
 *
 * Design notes
 *  - Classroom TV speakers barely reproduce < 120 Hz, so every low "thump" is
 *    driven into a soft saturator (adds 2nd/3rd harmonics the ear reads as weight)
 *    and paired with a 150-250 Hz body layer and a mid-band noise slap.
 *  - Every envelope starts and ends at EPS (-80 dB) with ramps: no clicks.
 *  - Each call gets a little random pitch/filter/timing variation.
 *  - Each call builds a small "Voice": all its nodes are tracked and disconnected
 *    when its last source ends, so hundreds of calls don't leak.
 *  - Noise (white/pink/brown), a pre-rendered paper-crackle texture and the reverb
 *    impulse are generated once on unlock and shared by every voice.
 * ========================================================================== */
(function () {
  'use strict';

  var AC = window.AudioContext || window.webkitAudioContext;

  var EPS = 0.0001;         // "silence" for exponential ramps (-80 dB)
  var LOOKAHEAD = 0.01;     // schedule 10 ms ahead so envelopes never start in the past
  var MAX_LOOP = 120;       // continuous sounds auto-stop after this many seconds (safety)
  var MAX_VOICES = 200;     // hard cap on simultaneously alive voices
  var SOFT_VOICES = 120;    // above this, low-priority sounds are skipped
  var LOW_PRIORITY = { drop: 1, tick: 1 };
  // Max calls per name inside a 100 ms window (extra calls are silently skipped).
  var LIMITS = { drop: 25, tick: 20, pour: 4, printer: 4, riser: 4 };
  var DEFAULT_LIMIT = 10;

  var ctx = null, master = null, bus = null, verbIn = null;
  var masterVol = 0.85;
  var unlocked = false;
  var active = 0;           // alive voices
  var building = null;      // voice currently being built (for error cleanup)
  var buf = {};             // shared buffers: white, pink, brown, crackle
  var curves = {};          // cached saturation curves
  var recent = {};          // throttle timestamps per sound name
  var S = {};               // sound recipes
  var NOOP = { stop: function () {} };

  /* ---------------------------------------------------------------- helpers */
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function vary(amt) { return 1 + (Math.random() * 2 - 1) * amt; }
  function clamp(x, a, b) { return Math.min(b, Math.max(a, x)); }
  function now() { return (window.performance && performance.now) ? performance.now() : Date.now(); }

  // connect(a, b, c, ...) in series; returns the last node
  function chain() {
    for (var i = 0; i < arguments.length - 1; i++) arguments[i].connect(arguments[i + 1]);
    return arguments[arguments.length - 1];
  }

  // xr(param, t0, v0, dt1, v1, dt2, v2, ...): set v0 at t0, then exponential ramps
  // to each value at t0 + dt.
  function xr(param, t0, v0) {
    param.setValueAtTime(v0, t0);
    for (var i = 3; i < arguments.length; i += 2) {
      param.exponentialRampToValueAtTime(Math.max(EPS, arguments[i + 1]), t0 + arguments[i]);
    }
  }

  // Smooth random contour in 0..1 (n segments, cosine interpolation) — used for
  // the slowly-changing "speed" of a tear.
  function macro(n) {
    var pts = [];
    for (var i = 0; i <= n; i++) pts.push(Math.random());
    return function (u) {
      var x = clamp(u, 0, 1) * n, i = Math.min(n - 1, Math.floor(x));
      var s = (1 - Math.cos((x - i) * Math.PI)) / 2;
      return pts[i] * (1 - s) + pts[i + 1] * s;
    };
  }

  // Train of micro-bursts on a gain AudioParam: snap up (~0.7 ms), fall
  // exponentially over dmin..dmax, hold a low "floor", short gap, repeat.
  // This is what makes tearing/peeling sound fibrous instead of like hiss.
  //   shape(u) : overall level at normalised time u (0..1)
  //   gap(u)   : mean silence after each burst, seconds
  // Returns the time of the final event (envelope is back at EPS).
  function bursts(param, t, dur, shape, gap, o) {
    var peak = o.peak || 1, atk = o.atk || 0.0007;
    var dmin = o.dmin || 0.002, dmax = o.dmax || 0.01, floor = o.floor || 0.08;
    var hold = EPS, x = 0, lastT = t;
    param.setValueAtTime(EPS, t);
    while (x < dur - 0.003) {
      var u = x / dur;
      var lvl = Math.max(0.001, peak * shape(u) * (Math.random() < 0.18 ? rnd(0.8, 1) : rnd(0.2, 0.65)));
      var dec = rnd(dmin, dmax), t1 = t + x;
      param.linearRampToValueAtTime(hold, t1);          // flat hold through the gap
      param.linearRampToValueAtTime(lvl, t1 + atk);     // snap up
      hold = Math.max(EPS, lvl * floor);
      param.exponentialRampToValueAtTime(hold, t1 + atk + dec);
      lastT = t1 + atk + dec;
      x += atk + dec + Math.max(0, gap(u) * rnd(0.1, 1.8));
    }
    var end = Math.max(t + dur, lastT + 0.004);
    param.exponentialRampToValueAtTime(EPS, end);
    return end;
  }

  /* ------------------------------------------------------- buffer synthesis */
  function normalize(d, peak) {
    var i, mean = 0, m = 0;
    for (i = 0; i < d.length; i++) mean += d[i];
    mean /= d.length;
    for (i = 0; i < d.length; i++) { d[i] -= mean; m = Math.max(m, Math.abs(d[i])); }
    var s = peak / (m || 1);
    for (i = 0; i < d.length; i++) d[i] *= s;
  }

  // Fill a mono buffer from a sample generator, crossfading the tail into the
  // head so the buffer loops seamlessly (important for pink/brown noise).
  function loopBuffer(seconds, gen, peak) {
    var sr = ctx.sampleRate, N = Math.floor(sr * seconds), M = Math.floor(sr * 0.05);
    var tmp = new Float32Array(N + M), i;
    for (i = 0; i < N + M; i++) tmp[i] = gen();
    var b = ctx.createBuffer(1, N, sr), d = b.getChannelData(0);
    for (i = M; i < N; i++) d[i] = tmp[i];
    for (i = 0; i < M; i++) { var f = i / M; d[i] = tmp[i] * f + tmp[N + i] * (1 - f); }
    normalize(d, peak);
    return b;
  }

  // Dense texture of tiny paper ticks: Poisson-spaced micro-clicks of random
  // length/colour/loudness (mostly small, a few loud), clustered like real
  // crumpling. Pitched up/down via playbackRate it becomes crackle, rain of
  // tickets, or soft "flumps".
  function makeCrackle(seconds) {
    var sr = ctx.sampleRate, N = Math.floor(sr * seconds);
    var b = ctx.createBuffer(1, N, sr), d = b.getChannelData(0);
    var end = N - Math.floor(sr * 0.02), i = Math.floor(sr * 0.002), cluster = 0.5;
    while (i < end) {
      var L = Math.floor(sr * rnd(0.0008, 0.006));
      var amp = 0.12 + 0.88 * Math.pow(Math.random(), 3);
      var a = Math.random() < 0.5 ? rnd(0, 0.5) : rnd(0.6, 0.9);   // one-pole colour
      var hp = Math.random() < 0.6, y = 0;
      for (var n = 0; n < L && i + n < end; n++) {
        var x = Math.random() * 2 - 1;
        y = a * y + (1 - a) * x;
        var s = hp ? x - y : y;
        var env = Math.exp(-5 * n / L) * (n < 6 ? n / 6 : 1);
        d[i + n] += s * env * amp;
      }
      cluster = clamp(cluster + rnd(-0.12, 0.12), 0.1, 1);          // drifting density
      var rate = 60 + 260 * cluster;                                 // ticks per second
      i += Math.floor(sr * (-Math.log(1 - Math.random()) / rate)) + 1;
    }
    normalize(d, 0.95);
    return b;
  }

  // Room impulse: stereo decorrelated noise, exponential decay, darkening over
  // time (air absorption), short pre-delay and a few early reflections.
  function makeIR(seconds, rt60) {
    var sr = ctx.sampleRate, N = Math.floor(sr * seconds), pre = Math.floor(sr * 0.012);
    var ir = ctx.createBuffer(2, N, sr);
    for (var ch = 0; ch < 2; ch++) {
      var d = ir.getChannelData(ch), y = 0;
      for (var i = pre; i < N; i++) {
        var t = (i - pre) / sr;
        var env = Math.exp(-6.91 * t / rt60) * Math.min(1, t / 0.006);
        var a = 0.1 + 0.8 * Math.min(1, t / seconds);
        y = a * y + (1 - a) * (Math.random() * 2 - 1);
        d[i] = y * env;
      }
      for (var k = 0; k < 8; k++) {
        var idx = pre + Math.floor(sr * rnd(0.004, 0.07));
        d[idx] += rnd(-0.5, 0.5) * (1 - k / 10);
      }
      var fade = Math.floor(sr * 0.05);                              // tail to exact zero
      for (var j = 0; j < fade; j++) d[N - 1 - j] *= j / fade;
    }
    return ir;
  }

  // Normalised tanh saturation: adds harmonics so sub thumps read on small speakers.
  function satCurve(k) {
    if (curves[k]) return curves[k];
    var n = 2048, c = new Float32Array(n), norm = Math.tanh(k);
    for (var i = 0; i < n; i++) { var x = i / (n - 1) * 2 - 1; c[i] = Math.tanh(k * x) / norm; }
    return (curves[k] = c);
  }

  // Output safety: transparent below 0.8, soft-knee above, never exceeds ~0.95.
  function safetyCurve() {
    var n = 4096, c = new Float32Array(n), th = 0.8;
    for (var i = 0; i < n; i++) {
      var x = i / (n - 1) * 2 - 1, ax = Math.abs(x);
      c[i] = ax < th ? x : (x < 0 ? -1 : 1) * (th + (1 - th) * Math.tanh((ax - th) / (1 - th)));
    }
    return c;
  }

  /* --------------------------------------------------------------- engine */
  function init() {
    if (ctx) return true;
    if (!AC) return false;
    try { ctx = new AC({ latencyHint: 'interactive' }); }
    catch (e) { try { ctx = new AC(); } catch (e2) { ctx = null; return false; } }

    master = ctx.createGain();
    master.gain.value = masterVol;
    // infrasonic trim: < 35 Hz is inaudible on TV speakers but would eat compressor headroom
    var hpf = ctx.createBiquadFilter();
    hpf.type = 'highpass';
    hpf.frequency.value = 35;
    hpf.Q.value = 0.7;
    var comp = ctx.createDynamicsCompressor();          // gentle glue, catches stacks of hits
    comp.threshold.value = -12;
    comp.knee.value = 8;
    comp.ratio.value = 3;
    comp.attack.value = 0.003;
    comp.release.value = 0.2;
    var clip = ctx.createWaveShaper();
    clip.curve = safetyCurve();
    clip.oversample = 'none';
    chain(master, hpf, comp, clip, ctx.destination);
    bus = master;

    // shared noise + texture buffers (built once, reused by every voice)
    var b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0, br = 0;
    buf.white = loopBuffer(2.5, function () { return Math.random() * 2 - 1; }, 1);
    buf.pink = loopBuffer(2.5, function () {                // Paul Kellet's pink filter
      var x = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + x * 0.0555179; b1 = 0.99332 * b1 + x * 0.0750759;
      b2 = 0.96900 * b2 + x * 0.1538520; b3 = 0.86650 * b3 + x * 0.3104856;
      b4 = 0.55000 * b4 + x * 0.5329522; b5 = -0.7616 * b5 - x * 0.0168980;
      var o = b0 + b1 + b2 + b3 + b4 + b5 + b6 + x * 0.5362;
      b6 = x * 0.115926;
      return o;
    }, 0.95);
    buf.brown = loopBuffer(2.5, function () {               // leaky-integrated white
      br = (br + 0.02 * (Math.random() * 2 - 1)) / 1.02;
      return br;
    }, 0.95);
    buf.crackle = makeCrackle(4);

    // shared room reverb (one convolver for everything — cheap)
    var conv = ctx.createConvolver();
    conv.buffer = makeIR(2.6, 1.7);
    verbIn = ctx.createGain();
    var vHP = ctx.createBiquadFilter();                     // keep subs out of the room: no mud
    vHP.type = 'highpass';
    vHP.frequency.value = 180;
    var verbOut = ctx.createGain();
    verbOut.gain.value = 0.6;
    chain(verbIn, vHP, conv, verbOut, master);
    return true;
  }

  /* A Voice owns every node of one play() call and cleans them all up. */
  function Voice(o, baseVol) {
    building = this;
    this.t = ctx.currentTime + LOOKAHEAD + Math.max(0, +o.delay || 0);
    this.p = clamp(+o.rate || 1, 0.25, 4);   // caller's pitch/speed multiplier
    this.ts = 1 / this.p;                     // matching time scale
    this.nodes = [];
    this.srcs = [];
    this.end = this.t;
    this.last = null;
    this.dead = false;
    this.fade = 0.06;                         // default fade for handle.stop()
    var vol = clamp(o.vol == null ? 1 : +o.vol, 0, 2) * baseVol;
    this.out = this.g(vol);
    if (o.pan != null && ctx.createStereoPanner) {
      var pn = this.n(ctx.createStereoPanner());
      pn.pan.value = clamp(+o.pan || 0, -1, 1);
      chain(this.out, pn, bus);
    } else {
      this.out.connect(bus);
    }
    active++;
  }
  Voice.prototype.n = function (node) { this.nodes.push(node); return node; };
  // fixed gain
  Voice.prototype.g = function (v) { var g = ctx.createGain(); g.gain.value = v; return this.n(g); };
  // attack/decay envelope gain: EPS -> peak over a, exponential decay to EPS over d
  Voice.prototype.ad = function (t, peak, a, d) {
    var g = this.g(0);
    g.gain.setValueAtTime(EPS, t);
    g.gain.exponentialRampToValueAtTime(peak, t + a);
    g.gain.exponentialRampToValueAtTime(EPS, t + a + d);
    return g;
  };
  Voice.prototype.filter = function (type, f, q) {
    var b = ctx.createBiquadFilter();
    b.type = type;
    b.frequency.value = Math.min(f, ctx.sampleRate * 0.45);
    if (q != null) b.Q.value = q;
    return this.n(b);
  };
  Voice.prototype.shaper = function (k) {
    var s = ctx.createWaveShaper();
    s.curve = satCurve(k);
    return this.n(s);
  };
  Voice.prototype.pan = function (x) {
    if (!ctx.createStereoPanner) return this.g(1);
    var pn = ctx.createStereoPanner();
    pn.pan.value = x;
    return this.n(pn);
  };
  // reverb send (post-volume, so handle.stop() also silences what goes to the room)
  Voice.prototype.send = function (amt) {
    var s = this.g(amt);
    chain(this.out, s, verbIn);
    return s;
  };
  Voice.prototype.src = function (s, start, stop, offset) {
    if (offset != null) s.start(start, offset); else s.start(start);
    s.stop(stop);
    s._stopAt = stop;
    this.n(s);
    this.srcs.push(s);
    if (stop >= this.end) { this.end = stop; this.last = s; }
    return s;
  };
  Voice.prototype.osc = function (type, f, start, stop) {
    var o = ctx.createOscillator();
    o.type = type;
    o.frequency.value = f;
    return this.src(o, start, stop);
  };
  // looping noise from a random point of a shared buffer (every call sounds different)
  Voice.prototype.noise = function (kind, start, stop, rate) {
    var s = ctx.createBufferSource();
    s.buffer = buf[kind];
    s.loop = true;
    s.playbackRate.value = rate || 1;
    return this.src(s, start, stop, Math.random() * s.buffer.duration * 0.95);
  };
  Voice.prototype.done = function () {
    var self = this;
    building = null;
    if (this.last) this.last.onended = function () { self.cleanup(); };
    else this.cleanup();
    return { stop: function (fade) { self.stop(fade); } };
  };
  Voice.prototype.cleanup = function () {
    if (this.dead) return;
    this.dead = true;
    active--;
    for (var i = 0; i < this.nodes.length; i++) { try { this.nodes[i].disconnect(); } catch (e) {} }
    if (this.last) this.last.onended = null;
    this.nodes = this.srcs = null;
    this.last = null;
  };
  // Fade the whole voice out (default 60 ms) and stop its sources.
  Voice.prototype.stop = function (fade) {
    if (this.dead || this.stopped) return;
    this.stopped = true;
    fade = fade == null ? this.fade : Math.max(0.005, +fade || 0);
    var t = ctx.currentTime, g = this.out.gain, end = t + fade + 0.05, self = this;
    g.cancelScheduledValues(t);
    g.setValueAtTime(g.value, t);
    g.setTargetAtTime(0, t, fade / 4);        // ~-35 dB at t+fade, ~-60 dB at end
    for (var i = 0; i < this.srcs.length; i++) {
      var s = this.srcs[i];
      if (s._stopAt > end) { try { s.stop(end); s._stopAt = end; } catch (e) {} }
    }
    setTimeout(function () { self.cleanup(); }, (end - t + 0.3) * 1000);
  };

  /* ================================================================ SOUNDS */

  // stamp — heavy rubber stamp on a desk. The signature sound.
  S.stamp = function (o) {
    var v = new Voice(o, 1.0), t = v.t, p = v.p * vary(0.06), ts = v.ts;
    v.send(0.07);
    // 1. low thump: falling sine, saturated so TV speakers hear its harmonics
    var th = v.osc('sine', 190 * p, t, t + 0.4 * ts);
    xr(th.frequency, t, 190 * p, 0.03 * ts, 84 * p, 0.32 * ts, 58 * p);
    var thG = v.g(0);
    xr(thG.gain, t, EPS, 0.002, 1, 0.07 * ts, 0.45, 0.34 * ts, EPS);
    chain(th, thG, v.shaper(2.2), v.g(0.3), v.out);
    // 2. body "tock" ~200 Hz: the weight small speakers can actually play
    var bd = v.osc('triangle', 230 * p, t, t + 0.18 * ts);
    xr(bd.frequency, t, 230 * p, 0.06 * ts, 150 * p);
    chain(bd, v.ad(t, 1.0, 0.002, 0.13 * ts), v.out);
    // 3. slap: rubber + paper meeting the desk (mid band noise) + crisp contact
    var w = v.noise('white', t, t + 0.15 * ts, p);
    chain(w, v.filter('bandpass', 1500 * p * vary(0.08), 0.8), v.ad(t, 3.2, 0.0012, 0.09 * ts), v.out);
    chain(w, v.filter('highpass', 3800 * p, 0.7), v.ad(t, 0.4, 0.0006, 0.016), v.out);
    // soft "pff" of air squeezed out from under the stamp
    var pk = v.noise('pink', t, t + 0.18 * ts, p);
    chain(pk, v.filter('lowpass', 650 * p, 0.8), v.ad(t, 1.8, 0.002, 0.14 * ts), v.out);
    // 4. wooden knock: a few short desk modes
    [[520, 0.33, 0.075], [1270, 0.15, 0.045], [2140, 0.07, 0.025]].forEach(function (m) {
      var k = v.osc('sine', m[0] * p * vary(0.03), t, t + m[2] * ts + 0.05);
      chain(k, v.ad(t, m[1], 0.001, m[2] * ts), v.out);
    });
    return v.done();
  };

  // bigstamp — huge cinematic stamp: sub hit, crunch, room tail.
  S.bigstamp = function (o) {
    var v = new Voice(o, 1.0), t = v.t, p = v.p * vary(0.05), ts = v.ts;
    v.send(0.45);
    // sub hit ~45 Hz (saturated for harmonics)
    var sub = v.osc('sine', 130 * p, t, t + 1.3 * ts);
    xr(sub.frequency, t, 130 * p, 0.09 * ts, 47 * p, 1.1 * ts, 38 * p);
    var sg = v.g(0);
    xr(sg.gain, t, EPS, 0.002, 1, 0.25 * ts, 0.55, 1.2 * ts, EPS);
    chain(sub, sg, v.shaper(2.6), v.g(0.4), v.out);
    // mid body
    var bd = v.osc('triangle', 170 * p, t, t + 0.5 * ts);
    xr(bd.frequency, t, 170 * p, 0.08 * ts, 82 * p);
    chain(bd, v.ad(t, 1.3, 0.002, 0.32 * ts), v.out);
    // slap + crack
    var w = v.noise('white', t, t + 0.3 * ts, p);
    chain(w, v.filter('bandpass', 1100 * p, 0.7), v.ad(t, 3.6, 0.0015, 0.18 * ts), v.out);
    chain(w, v.filter('highpass', 2600 * p, 0.7), v.ad(t, 0.7, 0.0005, 0.025), v.out);
    // crunchy grit: paper crackle burst
    var cr = v.noise('crackle', t, t + 0.4 * ts, 0.9 * p);
    chain(cr, v.filter('bandpass', 2300 * p, 0.6), v.ad(t, 3.2, 0.001, 0.18 * ts), v.out);
    // air blast
    var pk = v.noise('pink', t, t + 0.5 * ts, p);
    chain(pk, v.filter('lowpass', 900 * p, 0.7), v.ad(t, 2.2, 0.002, 0.3 * ts), v.out);
    // rumble tail
    var br = v.noise('brown', t, t + 1.3 * ts, p);
    chain(br, v.filter('lowpass', 240 * p, 0.7), v.ad(t, 0.8, 0.01, 1.1 * ts), v.out);
    // big desk knock
    [[330, 0.38, 0.12], [860, 0.18, 0.07], [1720, 0.08, 0.04]].forEach(function (m) {
      var k = v.osc('sine', m[0] * p * vary(0.03), t, t + m[2] * ts + 0.05);
      chain(k, v.ad(t, m[1], 0.001, m[2] * ts), v.out);
    });
    return v.done();
  };

  // rip — paper tearing: banded noise chopped into fibrous micro-bursts.
  S.rip = function (o) {
    var v = new Voice(o, 0.55), t = v.t, p = v.p * vary(0.08);
    var d = (o.dur > 0 ? +o.dur : rnd(0.6, 0.9)) * v.ts, stopAt = t + d + 0.1;
    // the tear: white noise in a 1.5-4 kHz band (sweeping) + a pink "body" band,
    // both gated by one jagged envelope
    var up = Math.random() < 0.75;                    // usually rises as the tear speeds up
    var w = v.noise('white', t, stopAt, p * rnd(0.9, 1.1));
    var bp = v.filter('bandpass', 1700 * p, 1.1);
    xr(bp.frequency, t, (up ? 1700 : 3300) * p, d, (up ? 3600 : 1900) * p);
    var pk = v.noise('pink', t, stopAt, p);
    var env = v.g(0);
    chain(w, bp, env);
    chain(pk, v.filter('bandpass', 800 * p, 0.9), v.g(1.2), env);
    chain(env, v.out);
    var mac = macro(5);                               // slow random "tear speed"
    bursts(env.gain, t, d,
      function (u) { return Math.min(1, u / 0.05) * Math.pow(Math.min(1, (1 - u) / 0.3), 1.3) * (0.55 + 0.45 * mac(u)); },
      function (u) { return 0.0045 * (1.3 - mac(u)); },
      { peak: 1.5, dmin: 0.0015, dmax: 0.008, floor: 0.12 });
    // fibre snaps: sparse sharp crackle riding on top
    var cr = v.noise('crackle', t, stopAt, p * rnd(1.1, 1.4));
    var cg = v.g(0);
    cg.gain.setValueAtTime(EPS, t);
    cg.gain.linearRampToValueAtTime(0.6, t + 0.03);
    cg.gain.setValueAtTime(0.6, t + d * 0.7);
    cg.gain.exponentialRampToValueAtTime(EPS, t + d);
    chain(cr, v.filter('highpass', 2200 * p, 0.7), cg, v.out);
    return v.done();
  };

  // flutter — sheets fluttering/falling away: airy noise flapping at 12-20 Hz.
  S.flutter = function (o) {
    var v = new Voice(o, 0.4), t = v.t, p = v.p * vary(0.08), ts = v.ts;
    var d = (o.dur > 0 ? +o.dur : 0.8) * ts, stopAt = t + d + 0.25;
    var sheets = [
      { kind: 'pink', f: 1400, q: 0.8, rate: rnd(12, 15), amp: 2.4 },
      { kind: 'white', f: 3000, q: 1.2, rate: rnd(16, 20), amp: 0.55 }
    ];
    sheets.forEach(function (sh) {
      var n = v.noise(sh.kind, t, stopAt, p * rnd(0.9, 1.1));
      var bp = v.filter('bandpass', sh.f * p, sh.q);
      var g = v.g(0);
      chain(n, v.filter('highpass', 300, 0.7), bp, g, v.out);
      g.gain.setValueAtTime(EPS, t);
      bp.frequency.setValueAtTime(sh.f * p, t);
      var x = rnd(0, 0.03);                         // sheets don't flap in lockstep
      while (x < d - 0.02) {
        var per = 1 / (sh.rate * rnd(0.85, 1.15)), u = x / d;
        var lvl = sh.amp * Math.min(1, 0.2 + u / 0.08) * Math.pow(1 - u, 1.6) * rnd(0.5, 1);
        g.gain.linearRampToValueAtTime(Math.max(EPS, lvl), t + x + per * 0.3);
        g.gain.linearRampToValueAtTime(Math.max(EPS, lvl * 0.1), t + x + per);
        bp.frequency.linearRampToValueAtTime(sh.f * p * rnd(0.8, 1.25), t + x + per);
        x += per;
      }
      g.gain.linearRampToValueAtTime(EPS, t + x + 0.03);
    });
    // the air the sheets push around
    var a = v.noise('pink', t, stopAt, p);
    var ag = v.g(0);
    ag.gain.setValueAtTime(EPS, t);
    ag.gain.linearRampToValueAtTime(0.9, t + 0.08 * ts);
    ag.gain.exponentialRampToValueAtTime(EPS, t + d);
    chain(a, v.filter('lowpass', 650 * p, 0.7), ag, v.out);
    return v.done();
  };

  // whoosh — air swoosh: band sweeps low->high->low, pans across the room.
  S.whoosh = function (o) {
    var v = new Voice(o, 0.35), t = v.t, p = v.p * vary(0.08), ts = v.ts;
    var d = (o.dur > 0 ? +o.dur : 0.5) * ts, tp = t + d * rnd(0.4, 0.5), stopAt = t + d + 0.05;
    var dir = o.dir < 0 ? -1 : 1;
    var env = v.g(0);
    env.gain.setValueAtTime(EPS, t);
    env.gain.exponentialRampToValueAtTime(0.2, t + (tp - t) * 0.5);
    env.gain.linearRampToValueAtTime(1, tp);
    env.gain.exponentialRampToValueAtTime(EPS, t + d);
    var pan = v.pan(-0.7 * dir);
    if (pan.pan) { pan.pan.setValueAtTime(-0.7 * dir, t); pan.pan.linearRampToValueAtTime(0.7 * dir, t + d); }
    chain(env, pan, v.out);
    // body: warm pink noise through a sweeping band
    var n = v.noise('pink', t, stopAt, p);
    var bp = v.filter('bandpass', 320 * p, 1.4);
    xr(bp.frequency, t, 320 * p, tp - t, 2400 * p, d, 480 * p);
    chain(n, bp, v.g(3.2), env);
    // edge: thin airy whistle riding above it
    var w = v.noise('white', t, stopAt, p);
    var bp2 = v.filter('bandpass', 600 * p, 4);
    xr(bp2.frequency, t, 600 * p, tp - t, 4200 * p, d, 900 * p);
    chain(w, bp2, v.g(0.45), env);
    return v.done();
  };

  // slam — two heavy sheets/cards slapped together.
  S.slam = function (o) {
    var v = new Voice(o, 1.15), t = v.t, p = v.p * vary(0.06), ts = v.ts;
    v.send(0.1);
    var w = v.noise('white', t, t + 0.4 * ts, p);
    // sharp transient
    chain(w, v.filter('highpass', 1800 * p, 0.7), v.ad(t, 1.3, 0.0004, 0.018), v.out);
    // trapped-air "whap"
    var pk = v.noise('pink', t, t + 0.2 * ts, p);
    chain(pk, v.filter('lowpass', 1000 * p, 0.9), v.ad(t, 4, 0.001, 0.09 * ts), v.out);
    // low thud (saturated)
    var th = v.osc('sine', 150 * p, t, t + 0.3 * ts);
    xr(th.frequency, t, 150 * p, 0.05 * ts, 62 * p);
    chain(th, v.ad(t, 1, 0.0015, 0.2 * ts), v.shaper(2), v.g(0.38), v.out);
    // card body
    var bd = v.osc('triangle', 280 * p, t, t + 0.12 * ts);
    xr(bd.frequency, t, 280 * p, 0.04 * ts, 190 * p);
    chain(bd, v.ad(t, 0.6, 0.001, 0.06 * ts), v.out);
    // papery rattle as the sheets settle: a few decaying flaps
    var rg = v.g(0);
    chain(w, v.filter('bandpass', 2600 * p, 1.3), rg, v.out);
    bursts(rg.gain, t + 0.012 * ts, 0.3 * ts,
      function (u) { return Math.pow(1 - u, 2.2); },
      function () { return 0.02 * ts; },
      { peak: 2.4, dmin: 0.005, dmax: 0.014, floor: 0.06 });
    return v.done();
  };

  // drop — one small paper ticket landing on a pile. Quiet, tiny, randomized.
  S.drop = function (o) {
    if (o.pan == null) { o = Object.assign({}, o); o.pan = rnd(-0.6, 0.6); }
    var v = new Voice(o, 0.5), t = v.t, p = v.p * vary(0.1), ts = v.ts;
    var w = v.noise('white', t, t + 0.12 * ts, p);
    var g = v.g(0);
    chain(w, v.filter('bandpass', rnd(2400, 5200) * p, rnd(0.8, 1.6)), g);
    chain(w, v.filter('bandpass', rnd(500, 950) * p, 1.1), v.g(rnd(0.7, 1.2)), g);
    chain(g, v.out);
    var pk = rnd(0.8, 1.2), dec = rnd(0.022, 0.04) * ts, a = 0.0012;
    g.gain.setValueAtTime(EPS, t);
    g.gain.exponentialRampToValueAtTime(pk, t + a);
    if (Math.random() < 0.4) {                        // tiny second tick as it settles
      var lo = pk * 0.04, t2 = t + a + dec + rnd(0.004, 0.012) * ts;
      g.gain.exponentialRampToValueAtTime(lo, t + a + dec);
      g.gain.linearRampToValueAtTime(lo, t2);
      g.gain.linearRampToValueAtTime(pk * rnd(0.2, 0.45), t2 + 0.0008);
      g.gain.exponentialRampToValueAtTime(EPS, t2 + 0.0008 + dec * 0.6);
    } else {
      g.gain.exponentialRampToValueAtTime(EPS, t + a + dec * 1.3);
    }
    return v.done();
  };

  // pour — continuous rain of paper: three layers of crackle texture at
  // different speeds (small tickets / sheets / soft flumps) + airy bed.
  // opts.dur default 4 s; opts.dur = 0 or Infinity -> until handle.stop().
  S.pour = function (o) {
    var v = new Voice(o, 0.34), t = v.t, p = v.p * vary(0.05);
    var dur = o.dur == null ? 4 : +o.dur;
    var cont = !(dur > 0) || !isFinite(dur);
    var d = cont ? MAX_LOOP : Math.max(0.4, dur), stopAt = t + d + 0.05;
    v.fade = 0.6;
    var env = v.g(0);
    chain(env, v.out);
    var fin = cont ? 0.4 : Math.min(0.5, d * 0.25), fout = cont ? 1 : Math.min(1.2, d * 0.35);
    env.gain.setValueAtTime(EPS, t);
    env.gain.linearRampToValueAtTime(1, t + fin);
    env.gain.setValueAtTime(1, t + d - fout);
    env.gain.exponentialRampToValueAtTime(EPS, t + d);
    function layer(rate, type, f, q, panv, amp) {
      var s = v.noise('crackle', t, stopAt, rate);
      chain(s, v.filter(type, f, q), v.g(amp), v.pan(panv), env);
    }
    layer(p * rnd(0.95, 1.1), 'highpass', 1300 * p, 0.6, -0.35, 1.5);   // small tickets
    layer(p * rnd(0.68, 0.76), 'bandpass', 1900 * p, 0.55, 0.35, 1.7);  // sheets
    layer(p * rnd(0.3, 0.36), 'lowpass', 1000 * p, 0.7, 0, 1.4);        // soft flumps on the pile
    // airy bed, slowly swelling
    var air = v.noise('pink', t, stopAt, p);
    var airG = v.g(0.55);
    var lfo = v.osc('sine', rnd(0.25, 0.45), t, stopAt);
    chain(lfo, v.g(0.2)).connect(airG.gain);
    chain(air, v.filter('bandpass', 2300 * p, 0.5), airG, env);
    return v.done();
  };

  // printer — thermal receipt printer: stepped motor buzz + paper feed hiss.
  // Runs until handle.stop() (60 ms fade) or for opts.dur seconds.
  S.printer = function (o) {
    var v = new Voice(o, 0.23), t = v.t, p = v.p * vary(0.04);
    var cont = !(o.dur > 0) || !isFinite(o.dur);
    var d = cont ? MAX_LOOP : Math.max(0.15, +o.dur), stopAt = t + d + 0.05;
    var env = v.g(0);
    chain(env, v.out);
    env.gain.setValueAtTime(EPS, t);
    env.gain.exponentialRampToValueAtTime(1, t + 0.03);
    env.gain.setValueAtTime(1, t + d - 0.06);
    env.gain.exponentialRampToValueAtTime(EPS, t + d);
    // stepper rhythm: ~35 Hz square LFO, rounded off so its edges don't click
    var lfo = v.osc('square', rnd(32, 38) * p, t, stopAt);
    var lfoLP = v.filter('lowpass', 160, 0.7);
    var step = v.g(0.55);                     // 0.55 +/- 0.42 -> deep stutter
    chain(lfo, lfoLP, v.g(0.42)).connect(step.gain);
    chain(step, env);
    // motor whine: saw + sub square, heavily low-passed, pitch nudged each step
    var f = rnd(200, 260) * p;
    var saw = v.osc('sawtooth', f, t, stopAt);
    var sq = v.osc('square', f * 0.5 * 1.003, t, stopAt);
    chain(lfoLP, v.g(f * 0.025)).connect(saw.frequency);
    var mlp = v.filter('lowpass', 1100 * p, 1.8);
    chain(saw, mlp);
    chain(sq, v.g(0.25), mlp);
    chain(mlp, v.filter('lowpass', 2400 * p, 0.7), v.g(0.5), step);
    // paper feed hiss
    var w = v.noise('white', t, stopAt, p);
    chain(w, v.filter('bandpass', 5200 * p, 0.7), v.g(0.22), step);
    // mechanical grind
    var pk = v.noise('pink', t, stopAt, p);
    chain(pk, v.filter('bandpass', 950 * p, 2.5), v.g(0.6), step);
    return v.done();
  };

  // kaching — cash register: lever clunk, latch, bright bell, coin shimmer.
  S.kaching = function (o) {
    var v = new Voice(o, 0.34), t = v.t, p = v.p * vary(0.03), ts = v.ts;
    v.send(0.25);
    // "ka": lever clunk
    var th = v.osc('sine', 160 * p, t, t + 0.15 * ts);
    xr(th.frequency, t, 160 * p, 0.04 * ts, 85 * p);
    chain(th, v.ad(t, 0.7, 0.0015, 0.08 * ts), v.out);
    var pk = v.noise('pink', t, t + 0.15 * ts, p);
    chain(pk, v.filter('lowpass', 700 * p, 0.8), v.ad(t, 1.2, 0.001, 0.06 * ts), v.out);
    var w = v.noise('white', t, t + 0.3 * ts, p);
    chain(w, v.filter('bandpass', 3400 * p, 5), v.ad(t, 2.5, 0.0005, 0.025), v.out);   // metal click
    // drawer latch, a beat later
    var t2 = t + 0.045 * ts;
    chain(w, v.filter('highpass', 2500 * p, 0.7), v.ad(t2, 0.35, 0.0005, 0.015), v.out);
    var lt = v.osc('triangle', 300 * p, t2, t2 + 0.1);
    chain(lt, v.ad(t2, 0.3, 0.001, 0.04), v.out);
    // "ching": inharmonic bell partials (2.1k pair beats slowly), long decay
    var tb = t + 0.085 * ts;
    [[2100, 0.22, 1.5], [2107, 0.14, 1.3], [3300, 0.15, 1.0], [5200, 0.08, 0.6],
     [7350, 0.03, 0.25], [1050, 0.05, 0.8]].forEach(function (m) {
      var b = v.osc('sine', m[0] * p, tb, tb + m[2] * ts + 0.05);
      chain(b, v.ad(tb, m[1], 0.0015, m[2] * ts), v.out);
    });
    chain(w, v.filter('highpass', 5000, 0.7), v.ad(tb, 0.25, 0.0004, 0.008), v.out);  // strike
    // coin shimmer: scattered tiny high pings + a breath of sparkle
    for (var i = 0; i < 7; i++) {
      var tc = tb + rnd(0.02, 0.45) * ts, dd = rnd(0.04, 0.14);
      var c = v.osc('sine', rnd(4200, 8800), tc, tc + dd + 0.05);
      chain(c, v.ad(tc, rnd(0.025, 0.06), 0.0008, dd), v.out);
    }
    var sh = v.noise('white', tb, tb + 0.6 * ts, p);
    chain(sh, v.filter('highpass', 6500, 0.7), v.ad(tb, 0.08, 0.005, 0.45 * ts), v.out);
    return v.done();
  };

  // pop — sticker/label slapped on: soft thwap with a little pop.
  S.pop = function (o) {
    var v = new Voice(o, 1.0), t = v.t, p = v.p * vary(0.08), ts = v.ts;
    var s = v.osc('sine', 380 * p, t, t + 0.15 * ts);
    xr(s.frequency, t, 380 * p, 0.02 * ts, 150 * p, 0.1 * ts, 115 * p);
    chain(s, v.ad(t, 0.9, 0.001, 0.07 * ts), v.out);
    var pk = v.noise('pink', t, t + 0.15 * ts, p);
    chain(pk, v.filter('lowpass', 1500 * p, 0.9), v.ad(t, 3.4, 0.0008, 0.055 * ts), v.out);
    var w = v.noise('white', t, t + 0.05, p);
    chain(w, v.filter('highpass', 3000 * p, 0.7), v.ad(t, 0.3, 0.0004, 0.01), v.out);
    var b = v.osc('triangle', 240 * p, t, t + 0.12 * ts);
    chain(b, v.ad(t, 0.5, 0.001, 0.06 * ts), v.out);
    return v.done();
  };

  // peel — sticker peeling off: stick-slip crackle getting faster, brighter, louder.
  S.peel = function (o) {
    var v = new Voice(o, 0.68), t = v.t, p = v.p * vary(0.07), ts = v.ts;
    var d = (o.dur > 0 ? +o.dur : 0.4) * ts, stopAt = t + d + 0.1;
    var cr = v.noise('crackle', t, stopAt, 0.7 * p);
    cr.playbackRate.setValueAtTime(0.7 * p, t);
    cr.playbackRate.linearRampToValueAtTime(1.5 * p, t + d);
    var w = v.noise('white', t, stopAt, p);
    var bp = v.filter('bandpass', 1300 * p, 1.0);
    xr(bp.frequency, t, 1300 * p, d, 4200 * p);
    var g = v.g(0);
    chain(cr, v.g(1.5), bp);
    chain(w, v.g(0.5), bp);
    chain(bp, v.filter('highpass', 600, 0.7), g, v.out);
    bursts(g.gain, t, d,
      function (u) { return (0.25 + 0.75 * Math.pow(u, 1.3)) * Math.min(1, (1 - u) / 0.06); },
      function (u) { return 0.006 * (1 - u) + 0.0008; },
      { peak: 1.6, dmin: 0.0015, dmax: 0.005, floor: 0.15 });
    // the final release snap
    var tsn = t + d - 0.005;
    chain(w, v.filter('highpass', 2800 * p, 0.7), v.ad(tsn, 0.5, 0.0005, 0.02), v.out);
    return v.done();
  };

  // fold — crisp paper crease: crinkle, snap, finger running along the fold.
  S.fold = function (o) {
    var v = new Voice(o, 0.85), t = v.t, p = v.p * vary(0.08), ts = v.ts;
    var d = 0.25 * ts, stopAt = t + d + 0.1;
    // crinkle as the sheet bends
    var cr = v.noise('crackle', t, stopAt, 1.15 * p);
    var g = v.g(0);
    chain(cr, v.filter('bandpass', 3000 * p, 0.8), v.g(2), g, v.out);
    bursts(g.gain, t, 0.15 * ts,
      function (u) { return Math.sin(Math.PI * Math.min(1, u)); },
      function () { return 0.003; },
      { peak: 1, dmin: 0.002, dmax: 0.007, floor: 0.2 });
    // crease snap
    var tc = t + 0.11 * ts;
    var w = v.noise('white', t, stopAt, p);
    chain(w, v.filter('highpass', 2400 * p, 0.7), v.ad(tc, 0.6, 0.0005, 0.014), v.out);
    var th = v.osc('sine', 210 * p, tc, tc + 0.08);
    chain(th, v.ad(tc, 0.3, 0.001, 0.04), v.out);
    // finger running along the crease
    var sw = v.filter('bandpass', 2200 * p, 1.4);
    xr(sw.frequency, tc, 2200 * p, 0.13 * ts, 900 * p);
    var sg = v.g(0);
    xr(sg.gain, tc, EPS, 0.012, 0.55, 0.13 * ts, EPS);
    chain(w, sw, sg, v.out);
    return v.done();
  };

  // riser — tension builder: sweeping noise + rising detuned saws + sub swell,
  // tremolo speeding up. opts.dur default 2.5 s. Ends with a short cut-off.
  S.riser = function (o) {
    var v = new Voice(o, 0.32), t = v.t, p = v.p * vary(0.03);
    var d = Math.max(0.3, o.dur > 0 ? +o.dur : 2.5), stopAt = t + d + 0.1;
    v.send(0.3);
    v.fade = 0.15;
    var env = v.g(0);
    xr(env.gain, t, EPS, 0.25 * d, 0.08, 0.97 * d, 1, d + 0.04, EPS);
    var trem = v.g(0.7);
    var lfo = v.osc('sine', 5, t, stopAt);
    xr(lfo.frequency, t, 5, d, 17);
    chain(lfo, v.g(0.3)).connect(trem.gain);
    chain(trem, env, v.out);
    // noise sweep 250 Hz -> 7 kHz, narrowing
    var w = v.noise('white', t, stopAt, p);
    var bp = v.filter('bandpass', 250 * p, 1.2);
    xr(bp.frequency, t, 250 * p, d, 7000 * p);
    bp.Q.setValueAtTime(1.2, t);
    bp.Q.linearRampToValueAtTime(3.5, t + d);
    chain(w, bp, v.g(1.3), trem);
    // two detuned saws rising two octaves, spread L/R
    [-1, 1].forEach(function (side) {
      var s = v.osc('sawtooth', 110 * p, t, stopAt);
      xr(s.frequency, t, 110 * p * (1 + side * 0.004), d, 440 * p * (1 + side * 0.006));
      var lp = v.filter('lowpass', 400, 2.5);
      xr(lp.frequency, t, 400, d, 5000);
      chain(s, lp, v.g(0.22), v.pan(side * 0.5), trem);
    });
    // sub swell for weight
    var sub = v.osc('sine', 55 * p, t, stopAt);
    xr(sub.frequency, t, 55 * p, d, 110 * p);
    chain(sub, v.g(0.35), trem);
    return v.done();
  };

  // boom — big cinematic reveal impact: sub drop, crack, closing noise blast, room.
  S.boom = function (o) {
    var v = new Voice(o, 0.85), t = v.t, p = v.p * vary(0.04), ts = v.ts;
    var D = 2 * ts;
    v.send(0.6);
    // sub drop (saturated so it survives small speakers)
    var sub = v.osc('sine', 100 * p, t, t + D + 0.1);
    xr(sub.frequency, t, 100 * p, 0.4 * ts, 38 * p, D, 30 * p);
    var sg = v.g(0);
    xr(sg.gain, t, EPS, 0.003, 1, 0.35 * ts, 0.55, D, EPS);
    chain(sub, sg, v.shaper(2.4), v.g(0.42), v.out);
    // harmonic body
    var bd = v.osc('triangle', 150 * p, t, t + 0.8 * ts);
    xr(bd.frequency, t, 150 * p, 0.3 * ts, 58 * p);
    chain(bd, v.ad(t, 0.7, 0.002, 0.6 * ts), v.out);
    // transient crack
    var w = v.noise('white', t, t + 0.1, p);
    chain(w, v.filter('highpass', 1800 * p, 0.7), v.ad(t, 0.7, 0.0005, 0.03), v.out);
    // crunch grit
    var cr = v.noise('crackle', t, t + 0.5 * ts, 0.8 * p);
    chain(cr, v.filter('bandpass', 1600 * p, 0.6), v.ad(t, 2.5, 0.001, 0.3 * ts), v.out);
    // noise blast with a closing lowpass
    var pk = v.noise('pink', t, t + D + 0.1, p);
    var lp = v.filter('lowpass', 5000 * p, 0.6);
    xr(lp.frequency, t, 5000 * p, 1.3 * ts, 160 * p);
    chain(pk, lp, v.ad(t, 2.0, 0.0015, 1.7 * ts), v.out);
    // rumble
    var br = v.noise('brown', t, t + D + 0.1, p);
    chain(br, v.filter('lowpass', 140 * p, 0.7), v.ad(t, 1.0, 0.02, 1.9 * ts), v.out);
    return v.done();
  };

  // tick — tiny UI/counter tick.
  S.tick = function (o) {
    var v = new Voice(o, 0.6), t = v.t, p = v.p * vary(0.05);
    var s = v.osc('sine', 3100 * p, t, t + 0.05);
    chain(s, v.ad(t, 0.4, 0.0006, 0.02), v.out);
    var b = v.osc('triangle', 1250 * p, t, t + 0.05);
    chain(b, v.ad(t, 0.3, 0.0006, 0.014), v.out);
    var w = v.noise('white', t, t + 0.03, p);
    chain(w, v.filter('highpass', 4500, 0.7), v.ad(t, 0.4, 0.0003, 0.006), v.out);
    return v.done();
  };

  /* ================================================================ API */
  function throttled(name) {
    var tnow = now(), lim = LIMITS[name] || DEFAULT_LIMIT;
    var q = recent[name] || (recent[name] = []);
    while (q.length && tnow - q[0] > 100) q.shift();
    if (q.length >= lim) return true;
    q.push(tnow);
    return false;
  }

  function unlock() {
    unlocked = true;
    if (!init()) return Promise.resolve(false);
    try {                                   // iOS/Safari: a silent blip inside the gesture
      var s = ctx.createBufferSource();
      s.buffer = ctx.createBuffer(1, 1, ctx.sampleRate);
      s.connect(ctx.destination);
      s.onended = function () { s.disconnect(); };
      s.start(0);
    } catch (e) {}
    if (ctx.state !== 'running' && ctx.resume) {
      return ctx.resume().then(function () { return true; }, function () { return false; });
    }
    return Promise.resolve(true);
  }

  function play(name, opts) {
    var o = opts || {};
    if (!unlocked) return NOOP;             // no gesture yet: don't queue sounds for later
    if (!ctx && !init()) return NOOP;
    if (ctx.state === 'closed') return NOOP;
    if (ctx.state !== 'running' && ctx.resume) ctx.resume().catch(function () {});
    var fn = S[name];
    if (!fn) { if (window.console) console.warn('[SFX] unknown sound: ' + name); return NOOP; }
    if (o.vol != null && !(+o.vol > 0)) return NOOP;
    if (throttled(name)) return NOOP;
    if (active >= MAX_VOICES || (active >= SOFT_VOICES && LOW_PRIORITY[name])) return NOOP;
    try {
      return fn(o) || NOOP;
    } catch (e) {
      if (building && !building.dead) building.cleanup();
      building = null;
      if (window.console) console.warn('[SFX] ' + name + ' failed', e);
      return NOOP;
    }
  }

  function setMaster(v) {
    masterVol = clamp(+v || 0, 0, 1);
    if (master) master.gain.setTargetAtTime(masterVol, ctx.currentTime, 0.02);
  }

  // Safety net: the first click/tap/key (e.g. a presentation clicker) unlocks audio.
  var EVTS = ['pointerdown', 'mousedown', 'touchend', 'keydown'];
  function autoUnlock() {
    unlock().then(function (ok) {
      if (ok) EVTS.forEach(function (ev) { window.removeEventListener(ev, autoUnlock, true); });
    });
  }
  EVTS.forEach(function (ev) { window.addEventListener(ev, autoUnlock, true); });

  window.SFX = {
    unlock: unlock,
    play: play,
    setMaster: setMaster,
    names: Object.keys(S),
    get context() { return ctx; },
    get activeVoices() { return active; }
  };
})();
