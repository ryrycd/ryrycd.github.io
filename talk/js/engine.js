/* PAPER deck engine: stage, camera, scenes/steps, input, and the shared paper effects. */
(() => {
  const W = 1920, H = 1080;
  const $ = id => document.getElementById(id);
  const stage = $('stage'), camF = $('camF'), camS = $('camS'), world = $('world');
  const R = gsap.utils.random;

  /* ---------- fit 1920x1080 to the window ---------- */
  function fit() {
    const s = Math.min(innerWidth / W, innerHeight / H);
    stage.style.transform = `translate(${(innerWidth - W * s) / 2}px,${(innerHeight - H * s) / 2}px) scale(${s})`;
  }
  addEventListener('resize', fit); fit();

  /* ---------- sound (safe if sfx.js is missing) ---------- */
  let muted = /mute=1/.test(location.search);
  const SFX_VOL = 0.32;
  const sfx = (n, o) => { if (muted || !o || !o.keep) return null; try { return window.SFX ? SFX.play(n, o) : null; } catch (e) { return null; } };
  function setMuted(b) { muted = !!b; try { window.SFX && SFX.setMaster(muted ? 0 : SFX_VOL); } catch (e) { } emit('muted', { muted }); }
  /* ---------- event bus + shared state (love words, volunteer) ---------- */
  const bus = {};
  function on(name, fn) { (bus[name] = bus[name] || []).push(fn); return () => { bus[name] = bus[name].filter(f => f !== fn); }; }
  function emit(name, data) { (bus[name] || []).slice().forEach(f => { try { f(data); } catch (e) { console.error(e); } }); }
  const freshState = () => ({ loves: [], volunteer: null, result: null });

  /* ---------- camera shake ---------- */
  let shakeAmp = 0;
  gsap.ticker.add(() => {
    if (shakeAmp > 0.3) {
      const a = shakeAmp;
      camS.style.transform = `translate(${R(-a, a)}px,${R(-a, a)}px) rotate(${R(-a, a) * 0.015}deg)`;
      shakeAmp *= 0.86;
    } else if (shakeAmp) { shakeAmp = 0; camS.style.transform = ''; }
  });
  const shake = a => { shakeAmp = Math.max(shakeAmp, a); };

  /* ---------- dom helper ---------- */
  function el(tag, cls, parent = world, html = '', css = '') {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html) e.innerHTML = html;
    if (css) e.style.cssText = css;
    parent.appendChild(e);
    return e;
  }

  /* ---------- rubber stamp ---------- */
  function stamp(text, o = {}) {
    const { x = 960, y = 540, size = 200, rot = -12, big = false, parent = world, color = 'var(--red)', delay = 0, rate = 1, quiet = false } = o;
    const s = el('div', 'stamp', parent, `<span>${text}</span>`, `left:${x}px;top:${y}px;font-size:${size}px;color:${color};opacity:0`);
    s.style.webkitMaskPosition = `${R(0, 400)}px ${R(0, 400)}px`;
    gsap.set(s, { xPercent: -50, yPercent: -50, rotation: rot + R(-3, 3), scale: big ? 3.4 : 2.5 });
    const tl = gsap.timeline({ delay });
    tl.to(s, { scale: 1, opacity: 0.93, duration: big ? 0.17 : 0.1, ease: 'power4.in' })
      .add(() => { if (!quiet) sfx(big ? 'bigstamp' : 'stamp', { rate }); shake(big ? 46 : size / 11); })
      .to(s, { scale: 1.025, duration: 0.05, yoyo: true, repeat: 1, ease: 'power1.out' });
    return s;
  }

  /* ---------- red ink flood (svg circle with wobbly edge) ---------- */
  function flood(o = {}) {
    const { x = 960, y = 540, color = '#D33A2C', dur = 1.0, parent = world, delay = 0 } = o;
    const id = 'ink' + Math.floor(Math.random() * 1e6);
    const svg = el('div', 'flood', parent,
      `<svg width="1920" height="1080" viewBox="0 0 1920 1080" style="position:absolute;inset:0;overflow:visible">
        <defs><filter id="${id}" x="-50%" y="-50%" width="200%" height="200%">
          <feTurbulence type="fractalNoise" baseFrequency="0.009" numOctaves="3" seed="${Math.floor(R(1, 99))}"/>
          <feDisplacementMap in="SourceGraphic" scale="90" xChannelSelector="R" yChannelSelector="G"/></filter></defs>
        <g filter="url(#${id})"><circle cx="${x}" cy="${y}" r="0" fill="${color}"/>
        ${[...Array(7)].map(() => `<circle cx="${x + R(-500, 500)}" cy="${y + R(-300, 300)}" r="0" fill="${color}"/>`).join('')}</g></svg>`);
    const circles = svg.querySelectorAll('circle');
    gsap.to(circles[0], { attr: { r: 1500 }, duration: dur, ease: 'power3.inOut', delay });
    circles.forEach((c, i) => { if (i) gsap.to(c, { attr: { r: R(60, 260) }, duration: dur * 0.5, ease: 'power2.out', delay: delay + R(0.05, 0.3) }); });
    gsap.delayedCall(delay + 0.05, () => sfx('whoosh', { rate: 0.6, vol: 0.7 }));
    return svg;
  }

  /* ---------- stage-space rect of an element ---------- */
  function rectOf(e) {
    const sr = stage.getBoundingClientRect(), k = sr.width / W, r = e.getBoundingClientRect();
    return { x: (r.left - sr.left) / k, y: (r.top - sr.top) / k, w: r.width / k, h: r.height / k };
  }

  /* ---------- paper scraps that burst out and flutter down ---------- */
  function scraps(o = {}) {
    const { pts = [[960, 540]], n = 30, color = '#FBF6EA', parent = world, power = 1 } = o;
    for (let i = 0; i < n; i++) {
      const p = pts[Math.floor(Math.random() * pts.length)];
      const s = R(18, 56);
      const poly = [...Array(6)].map((_, k) => { const a = k / 6 * 6.283 + R(-.4, .4), r = R(30, 50); return `${50 + Math.cos(a) * r}% ${50 + Math.sin(a) * r}%`; }).join(',');
      const d = el('div', 'abs', parent, '', `left:${p[0]}px;top:${p[1]}px;width:${s}px;height:${s * R(.5, 1.3)}px;background:${color};clip-path:polygon(${poly});filter:brightness(${R(.86, 1.04)});z-index:60`);
      const dx = R(-460, 460) * power, up = R(100, 460) * power;
      gsap.set(d, { rotation: R(0, 360) });
      gsap.timeline({ onComplete: () => d.remove() })
        .to(d, { x: dx * .5, y: -up, duration: R(.3, .5), ease: 'power2.out' })
        .to(d, { x: dx, y: R(900, 1400), duration: R(1.5, 2.6), ease: 'power1.in' })
        .to(d, { rotation: '+=' + R(-600, 600), rotationX: R(360, 1440), duration: 3, ease: 'none' }, 0);
    }
  }

  /* ---------- tear any element in two along a jagged line ---------- */
  // line: x(y) goes from a*w at the top to b*w at the bottom (a=b=.5 -> vertical)
  function tear(target, o = {}) {
    const { a = 0.5, b = 0.5, jag = 26, steps = 34, dur = 1.25, fly = 1, sound = true, onRip, scrapColor = '#FBF6EA', nScraps = 34 } = o;
    const tr = rectOf(target);
    const w = target.offsetWidth, h = target.offsetHeight;
    const pts = [];
    for (let i = 0; i <= steps; i++) {
      const t = i / steps, y = -20 + t * (h + 40);
      pts.push([w * (a + (b - a) * t) + (i === 0 || i === steps ? 0 : R(-jag, jag)), y]);
    }
    const halves = [0, 1].map(side => {
      const c = target.cloneNode(true);
      c.querySelectorAll('video').forEach(v => v.remove());
      const poly = side === 0
        ? [[-60, -60], ...pts, [-60, h + 60]]
        : [[w + 60, -60], ...pts, [w + 60, h + 60]];
      c.style.clipPath = `polygon(${poly.map(p => `${p[0]}px ${p[1]}px`).join(',')})`;
      // white torn fibre edge
      const edge = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      edge.setAttribute('width', w); edge.setAttribute('height', h);
      edge.style.cssText = 'position:absolute;left:0;top:0;overflow:visible;pointer-events:none;z-index:99';
      edge.innerHTML = `<polyline points="${pts.map(p => p.join(',')).join(' ')}" fill="none" stroke="#fffaf0" stroke-width="9" stroke-linejoin="round"/>
                        <polyline points="${pts.map(p => p.join(',')).join(' ')}" fill="none" stroke="rgba(120,100,70,.25)" stroke-width="2"/>`;
      c.appendChild(edge);
      target.parentNode.insertBefore(c, target.nextSibling);
      return c;
    });
    target.style.visibility = 'hidden';
    const tl = gsap.timeline();
    const ang = Math.atan2(h, (b - a) * w);
    const nx = Math.sin(ang), ny = -Math.cos(ang);
    if (sound) tl.add(() => sfx('rip', { dur: 0.75 }), 0);
    tl.to(halves[0], { x: -nx * 34, y: -ny * 34, rotation: -2.5, duration: 0.32, ease: 'power2.out' }, 0)
      .to(halves[1], { x: nx * 34, y: ny * 34, rotation: 2.5, duration: 0.32, ease: 'power2.out' }, 0)
      .add(() => { shake(10); scraps({ pts: pts.map(p => [tr.x + p[0], tr.y + p[1]]), n: nScraps, color: scrapColor, power: fly }); onRip && onRip(); }, 0.12)
      .to(halves[0], { x: -w * 0.75 * fly - 300, y: 380 * fly, rotation: -28, duration: dur, ease: 'power2.in' }, 0.34)
      .to(halves[1], { x: w * 0.75 * fly + 300, y: 460 * fly, rotation: 24, duration: dur * 1.05, ease: 'power2.in' }, 0.38)
      .add(() => sfx('flutter', { vol: 0.8 }), 0.4);
    return { halves, tl };
  }

  /* ---------- video helper: vertical phone video with blurred fill ---------- */
  function video(src, o = {}) {
    const { parent = world, poster = '', full = false, muted = false } = o;
    const box = el('div', 'vid', parent);
    if (poster) el('div', 'bg', box, '', `background-image:url(${poster})`);
    const v = el('video', full ? 'full' : '', box);
    v.src = src; v.playsInline = true; v.preload = 'auto'; v.muted = muted;
    return { box, v };
  }

  /* ---------- the envelope (used in the cold open and the payoff) ---------- */
  function envelope(parent = world) {
    const env = el('div', 'env', parent);
    const back = el('div', 'back', env);
    back.innerHTML = `<svg width="1920" height="1080" style="position:absolute;inset:0">
      <defs><linearGradient id="eL" x1="0" x2="1"><stop offset="0" stop-color="#efe6d3"/><stop offset="1" stop-color="#f7f0e1"/></linearGradient>
            <linearGradient id="eR" x1="1" x2="0"><stop offset="0" stop-color="#efe6d3"/><stop offset="1" stop-color="#f7f0e1"/></linearGradient>
            <linearGradient id="eB" y1="1" y2="0" x1="0" x2="0"><stop offset="0" stop-color="#f4ecdc"/><stop offset="1" stop-color="#fbf6ea"/></linearGradient></defs>
      <polygon points="0,0 960,600 0,1080" fill="url(#eL)"/>
      <polygon points="1920,0 960,600 1920,1080" fill="url(#eR)"/>
      <polygon points="0,1080 960,560 1920,1080" fill="url(#eB)"/>
      <polyline points="0,1080 960,560 1920,1080" fill="none" stroke="rgba(110,90,60,.22)" stroke-width="2.5"/>
      <polyline points="0,0 960,600" fill="none" stroke="rgba(110,90,60,.12)" stroke-width="2"/>
      <polyline points="1920,0 960,600" fill="none" stroke="rgba(110,90,60,.12)" stroke-width="2"/></svg>`;
    const fw = el('div', 'flapwrap', env);
    const flap = el('div', 'flap', fw);
    const sticker = el('div', 'sticker', env, '<i>Open</i><b>later.</b>', 'left:835px;top:575px');
    return { env, back, flap, fw, sticker };
  }

  /* ---------- scenes ---------- */
  const scenes = [];
  let si = -1, step = 0, steps = [], timers = [], cleanups = [], auto = /auto=1/.test(location.search), autoT = null;
  const addScene = (name, build) => scenes.push({ name, build });
  function later(sec, fn) { const t = setTimeout(fn, sec * 1000); timers.push(t); return t; }
  function clear() {
    cleanups.forEach(f => { try { f(); } catch (e) { } }); cleanups = [];
    timers.forEach(clearTimeout); timers = [];
    gsap.globalTimeline.getChildren(true, true, true).forEach(t => t.kill());
    world.querySelectorAll('video').forEach(v => { try { v.pause(); } catch (e) { } });
    world.innerHTML = '';
    gsap.set(camF, { x: 0, y: 0, scale: 1, rotation: 0 });
    shakeAmp = 0; camS.style.transform = '';
    stage.style.background = '';
  }
  // first line of every scene, so the phone shows the real words before a scene has been visited
  const firstCue = {"0": "Start: the alligator video plays and freezes", "1": "Hey everybody!", "2": "But before I tell you about me", "3": "So let's go back to Mr. Cancella's class", "4": "In that same class", "5": "Fast forward to this year at Babson", "6": "the whole class is a competition", "7": "On the second day of class, I was really thirsty", "8": "So I decided to test it. (the Taste of Asia opener plays under the kimbap story)", "9": "Okay, now this is where it gets really crazy", "10": "So now we were invited to Florida", "11": "So our flights and our house were paid for", "12": "At breakfast in Florida", "13": "Remember, Len's class is a competition", "14": "So here's the thing", "15": "Remember the things you told me you love?", "16": "Now it's your turn", "17": "Send yours tonight"};
  function enter(i) {
    clear(); si = Math.max(0, Math.min(scenes.length - 1, i));
    const ctx = { el, stamp, flood, tear, scraps, rectOf, sfx, shake, video, envelope, later, R, world, camF, stage, W, H,
      overlay: $('overlay'), on, emit, state: () => DECK.state,
      at: (sec, fn) => { const k = step, sc = si; return later(sec, () => { if (step === k && si === sc) fn(); }); },
      onClear: f => cleanups.push(f), next: () => next() };
    try { steps = scenes[si].build(ctx) || []; }
    catch (e) { console.error('scene build failed', scenes[si].name, e); steps = []; }
    if (!steps.length) steps = [{ cue: '', hold: 1, run() { } }];
    if (steps[0] && steps[0].cue) firstCue[si] = steps[0].cue;
    step = 0; run();
  }
  function cueOf(st) { return st && typeof st === 'object' ? (st.cue || '') : ''; }
  function publish() {
    const nxt = step < steps.length - 1 ? cueOf(steps[step + 1])
      : (si < scenes.length - 1 ? (firstCue[si + 1] || ('Next: ' + scenes[si + 1].name)) : 'End');
    emit('state', { scene: si, sceneName: scenes[si].name, scenes: scenes.length, step, steps: steps.length, cue: cueOf(steps[step]), nextCue: nxt });
  }
  function run() {
    const s = steps[step]; if (!s) return;
    try { (typeof s === 'function' ? s : s.run).call(s); } catch (e) { console.error('step failed', scenes[si].name, step, e); }
    hud(); publish();
    clearTimeout(autoT);
    if (auto) autoT = setTimeout(next, ((s.hold || 3) * 1000));
  }
  let standby = false;
  function next() {
    if (standby) { standby = false; enter(0); return; }
    if (step < steps.length - 1) { step++; run(); }
    else if (si < scenes.length - 1) enter(si + 1);
  }
  function prev() { if (standby) return; if (step > 0 || si === 0) enter(si); else enter(si - 1); }
  // Reset parks on a black standby screen (between sessions); the next tap starts the cold open.
  function reset() {
    DECK.state = freshState(); emit('reset', {});
    clear(); si = 0; step = 0; steps = []; standby = true;
    el('div', 'abs', world, '', 'inset:0;background:#0b0a09');
    try { window.LISTEN && LISTEN.stop && LISTEN.stop(); } catch (e) { }
    const h = $('hud'); if (h) h.textContent = 'STANDBY · next tap starts the talk';
    emit('state', { scene: 0, sceneName: 'Standby (black screen)', scenes: scenes.length, step: 0, steps: 1, cue: 'Standby', nextCue: firstCue[0] || 'Start: the alligator video plays and freezes' });
  }
  function hud() {
    const h = $('hud'); if (!h) return;
    h.textContent = `${si + 1}/${scenes.length} ${scenes[si].name} · step ${step + 1}/${steps.length}${auto ? ' · AUTO' : ''}`;
  }

  /* ---------- input ---------- */
  let started = false;
  function start() {
    if (started) return; started = true;
    try { window.SFX && (SFX.unlock(), SFX.setMaster(muted ? 0 : SFX_VOL)); } catch (e) { }
    $('start').remove();
    const q = location.search.match(/scene=(\d+)/);
    enter(q ? +q[1] - 1 : 0);
    const hint = $('hint'); if (hint) hint.style.display = 'none';   // keys are in the guide; keep the TV clean
  }
  $('start').addEventListener('click', start);
  addEventListener('keydown', e => {
    if (!started) { if (e.key === ' ' || e.key === 'Enter' || e.key === 'ArrowRight') start(); return; }
    const k = e.key;
    if (k === 'ArrowRight' || k === ' ' || k === 'PageDown' || k === 'Enter') { e.preventDefault(); next(); }
    else if (k === 'ArrowLeft' || k === 'PageUp') { e.preventDefault(); prev(); }
    else if (k === 'f' || k === 'F') { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen(); }
    else if (k === 'a' || k === 'A') { auto = !auto; hud(); if (auto) autoT = setTimeout(next, 1500); else clearTimeout(autoT); }
    else if (k === 'p' || k === 'P') { const h = $('hud'); h.style.display = h.style.display === 'block' ? 'none' : 'block'; }
    else if (k === 'm' || k === 'M') setMuted(!muted);
    else if (k === 'l' || k === 'L') { const w = prompt('Add a word they love'); if (w) emit('love', { text: w.trim() }); }
    else if (k === 'v' || k === 'V') { const a = prompt('Volunteer loves…'); const b = a && prompt('Their craziest dream…'); if (a && b) emit('volunteer', { love: a.trim(), dream: b.trim() }); }
    else if (k === 'Home') reset();
    else if (k === 'g' || k === 'G') { const n = prompt('Go to scene number (1-' + scenes.length + ')'); if (n) enter(+n - 1); }
  });
  stage.addEventListener('click', () => { if (started) next(); });
  addEventListener('contextmenu', e => { e.preventDefault(); if (started) prev(); });

  window.DECK = { addScene, enter, goto: enter, next, prev, reset, setMuted, isMuted: () => muted, on, emit, state: freshState(),
    scenes, boot() { }, current: () => ({ scene: si, step }), shake, later: (s, f) => later(s, f),
    el, stamp, flood, tear, scraps, rectOf, sfx, shake, video, envelope };
})();
