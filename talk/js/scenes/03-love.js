/* 03 · What do you love?  (live: every answer Ryan repeats types onto a ticket and drops onto a physics pile) */
DECK.addScene('What do you love?', ctx => {
  const { el, R, world, later } = ctx;
  const { Engine, Bodies, Composite, Body } = Matter;
  const D = window.DECK;
  const S = D.state || (D.state = {});
  if (!Array.isArray(S.loves)) S.loves = [];

  if (!document.getElementById('s03-style')) {
    const st = document.createElement('style'); st.id = 's03-style';
    st.textContent = `
.s03-q{position:absolute;left:0;top:0;width:1920px;text-align:center;font-family:Fraunces,serif;font-variation-settings:"opsz" 144,"SOFT" 40;
  font-weight:380;font-size:200px;line-height:1;letter-spacing:-.045em;color:var(--ink);white-space:nowrap;transform-origin:50% 50%}
.s03-q span{display:inline-block;margin:0 .12em;will-change:transform}
.s03-q span.r{color:var(--red);font-style:italic}
.s03-pile{position:absolute;inset:0;filter:drop-shadow(0 4px 5px rgba(70,50,20,.22))}
.s03-b{position:absolute;left:0;top:0;will-change:transform}
.s03-t{position:absolute;left:0;top:0;background:var(--stock);border-radius:8px;transform-origin:50% 50%;
  -webkit-mask:radial-gradient(circle at calc(100% - 84px) 0,#0000 11px,#000 11.5px),radial-gradient(circle at calc(100% - 84px) 100%,#0000 11px,#000 11.5px);
  -webkit-mask-composite:source-in;mask-composite:intersect;box-shadow:inset 0 -3px 0 rgba(120,100,70,.1)}
.s03-t:after{content:"";position:absolute;right:84px;top:12px;bottom:12px;border-left:2px dotted #cdbfa3}
.s03-t .lab{position:absolute;left:26px;top:12px;font:700 12px Inter;letter-spacing:.26em;color:var(--red)}
.s03-t .w{position:absolute;left:24px;bottom:12px;font-family:Fraunces,serif;font-variation-settings:"opsz" 144;font-weight:420;letter-spacing:-.025em;
  color:var(--ink);white-space:nowrap;line-height:1}
.s03-t .w i{display:inline-block;width:3px;height:.8em;background:var(--red);margin-left:3px;vertical-align:-.05em;animation:s03blink .7s steps(1) infinite}
.s03-t .no{position:absolute;right:0;width:84px;top:0;bottom:0;display:flex;align-items:center;justify-content:center;font:600 15px ui-monospace,Menlo,monospace;
  color:var(--mute);writing-mode:vertical-rl;letter-spacing:.12em}
.s03-t .ink{position:absolute;right:104px;top:50%;font-family:Archivo;font-stretch:72%;font-weight:900;font-size:26px;line-height:1;color:var(--red);
  border:3px solid currentColor;border-radius:4px;padding:3px 7px 1px;transform:translateY(-50%) rotate(-9deg);mix-blend-mode:multiply;opacity:0}
@keyframes s03blink{50%{opacity:0}}
.s03-env{position:absolute;left:470px;top:440px;width:980px;height:590px}
.s03-env .bk{position:absolute;inset:0;background:linear-gradient(#e9dfc8,#f1e8d5);border-radius:10px;box-shadow:inset 0 0 40px rgba(110,85,50,.18)}
.s03-env .tix{position:absolute;inset:0}
.s03-env .fr{position:absolute;inset:0;filter:drop-shadow(0 -2px 3px rgba(90,70,40,.12))}
.s03-env .flw{position:absolute;left:0;top:0;width:980px;height:0;perspective:2200px}
.s03-env .fl{position:absolute;left:0;top:0;width:980px;height:380px;transform-origin:50% 0;background:linear-gradient(#f7f0e1,#fbf6ea);
  clip-path:polygon(0 0,100% 0,52% 100%,48% 100%);backface-visibility:visible}
.s03-env .shadow{position:absolute;left:30px;right:30px;bottom:-40px;height:60px;border-radius:50%;background:rgba(70,50,20,.28);filter:blur(22px)}
.s03-stk{position:absolute;left:400px;top:290px;width:180px;height:180px;border-radius:50%;
  background:radial-gradient(circle at 38% 32%,#e5584a,#c4301f 70%);box-shadow:0 10px 18px rgba(90,20,10,.35),inset 0 2px 0 rgba(255,255,255,.25);
  display:flex;align-items:center;justify-content:center;color:#fff7ec;font-family:Archivo;font-stretch:72%;font-weight:900;font-size:50px;letter-spacing:.04em}
`;
    document.head.appendChild(st);
  }

  /* ---------- physics ---------- */
  const eng = Engine.create({ enableSleeping: false });
  eng.gravity.y = 1.25;
  const floor = Bodies.rectangle(960, 1080 + 60, 3000, 120, { isStatic: true, friction: 0.9 });
  Composite.add(eng.world, [floor,
    Bodies.rectangle(-60, 0, 120, 6000, { isStatic: true }),
    Bodies.rectangle(1980, 0, 120, 6000, { isStatic: true })]);
  const pile = el('div', 's03-pile', world);
  const items = [];
  let physics = true, last = 0, acc = 0;
  function loop(now) {
    if (!physics) return;
    acc += Math.min(50, now - (last || now)); last = now;
    let k = 0; while (acc >= 16.667 && k++ < 3) { Engine.update(eng, 16.667); acc -= 16.667; }
    if (k >= 3) acc = 0;
    for (const it of items) {
      if (!it.b) continue;
      const b = it.b;
      it.d.style.transform = `translate(${b.position.x - it.w / 2}px,${b.position.y - it.h / 2}px) rotate(${b.angle}rad)`;
    }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
  ctx.onClear(() => { physics = false; try { Engine.clear(eng); } catch (e) { } });

  /* ---------- ticket ---------- */
  const meas = document.createElement('canvas').getContext('2d');
  const cap = w => String(w).replace(/^\s*\w/, c => c.toUpperCase());
  function ticketSize(word) {
    let fs = 50;
    meas.font = `420 ${fs}px Fraunces`;
    let tw = meas.measureText(word).width;
    if (tw > 420) { fs = Math.max(30, fs * 420 / tw); meas.font = `420 ${fs}px Fraunces`; tw = meas.measureText(word).width; }
    return { w: Math.round(Math.max(300, tw + 24 + 26 + 104 + 84 + 16)), h: 104, fs };
  }
  function makeTicket(word, n) {
    const z = ticketSize(word);
    const d = el('div', 's03-b', pile, '', `width:${z.w}px;height:${z.h}px`);
    const t = el('div', 's03-t', d,
      `<div class="lab">I LOVE</div><div class="w" style="font-size:${z.fs}px"></div><div class="no">№ ${String(n).padStart(2, '0')}</div><div class="ink">YES</div>`,
      `width:${z.w}px;height:${z.h}px`);
    return { d, t, w: z.w, h: z.h, word, wEl: t.querySelector('.w'), ink: t.querySelector('.ink') };
  }
  function drop(it, x, y, vy = 2) {
    it.b = Bodies.rectangle(x, y, it.w, it.h, { chamfer: { radius: 10 }, restitution: 0.18, friction: 0.7, frictionAir: 0.014, density: 0.0022, angle: R(-0.18, 0.18) });
    Body.setVelocity(it.b, { x: R(-2.5, 2.5), y: vy });
    Body.setAngularVelocity(it.b, R(-0.03, 0.03));
    Composite.add(eng.world, it.b);
  }

  /* ---------- the question ---------- */
  const q = el('div', 's03-q', world, ['What', 'do', 'you', 'love?'].map((w, i) => `<span class="${i === 3 ? 'r' : ''}">${w}</span>`).join(''), 'top:430px');
  const words = q.querySelectorAll('span');
  gsap.set(words, { y: -900, rotation: () => R(-25, 25), opacity: 1 });

  /* ---------- queue of words ---------- */
  const queue = [];
  // armed: mic words count. Starts on (so a quick 'football' mic check works), switches off while Ryan is talking
  // (his own examples 'football, music, drawing...'), and back on at 'shout it out' / 'anything' / after 18 s.
  let busy = false, sealed = false, armed = true, triggered = false, presenting = null;
  const have = () => items.map(i => i.word.toLowerCase());
  function addWord(text) {
    let w = String(text || '').replace(/\s+/g, ' ').trim();
    if (!w || sealed) return;
    if (w.length > 28) w = w.slice(0, 28);
    w = cap(w);
    const lc = w.toLowerCase();
    if (have().includes(lc) || queue.some(x => x.toLowerCase() === lc)) {   // said twice: bump the one we have
      const it = items.find(i => i.word.toLowerCase() === lc);
      if (it && it.b) { Body.setVelocity(it.b, { x: R(-3, 3), y: -16 }); Body.setAngularVelocity(it.b, R(-0.2, 0.2)); }
      return;
    }
    queue.push(w);
    if (!busy) present();
  }
  function present() {
    if (!queue.length || sealed) { busy = false; return; }
    busy = true;
    const word = queue.shift();
    if (!S.loves.some(x => String(x).toLowerCase() === word.toLowerCase())) S.loves.push(word);
    const it = makeTicket(word, items.length + 1);
    items.push(it);
    presenting = it;
    const hurry = queue.length > 1;
    const cx = 960 + R(-60, 60), cy = 560;
    const big = 1.75;
    gsap.set(it.d, { x: cx - it.w / 2, y: cy - it.h / 2 });
    const tl = gsap.timeline({ onComplete: () => { presenting = null; release(it, cx, cy); present(); } });
    it.tl = tl;
    tl.fromTo(it.t, { scale: 0.2, rotation: R(-30, 30), y: 260, opacity: 0 },
      { scale: big, rotation: R(-4, 4), y: 0, opacity: 1, duration: hurry ? 0.28 : 0.42, ease: 'back.out(1.6)' });
    // typewriter
    const chars = [...word];
    const per = hurry ? 0.03 : 0.055;
    chars.forEach((c, i) => tl.add(() => { it.wEl.innerHTML = chars.slice(0, i + 1).join('').replace(/&/g, '&amp;').replace(/</g, '&lt;') + '<i></i>'; }, (hurry ? 0.2 : 0.32) + i * per));
    tl.add(() => { it.wEl.textContent = word; }, '+=0.08');
    // thunk: squash + a little red ink mark
    tl.to(it.t, { scaleY: big * 0.86, scaleX: big * 1.06, duration: 0.07, ease: 'power2.in' })
      .add(() => ctx.shake(7))
      .fromTo(it.ink, { opacity: 0, scale: 2.2 }, { opacity: 0.9, scale: 1, duration: 0.12, ease: 'power4.in' }, '<')
      .to(it.t, { scaleY: big, scaleX: big, duration: 0.35, ease: 'elastic.out(1,.45)' })
      .to({}, { duration: hurry ? 0.05 : 0.25 });
  }
  function release(it, cx, cy) {
    if (it.b) return;
    gsap.to(it.t, { scale: 1, rotation: 0, duration: 0.45, ease: 'power2.in' });
    drop(it, cx, cy, -7);
    // toss it toward the emptier side of the pile so it spreads out instead of stacking
    const xs = items.filter(o => o.b && o !== it).map(o => o.b.position.x);
    const lc = xs.filter(x => x < 960).length, rc = xs.length - lc;
    const dir = lc === rc ? (Math.random() < 0.5 ? -1 : 1) : (lc < rc ? -1 : 1);
    Body.setVelocity(it.b, { x: dir * R(3, 10), y: -5 });
    Body.setAngularVelocity(it.b, dir * R(0.005, 0.03));
  }
  // fast-forward a word that is mid-print (used when Ryan taps on)
  function flushPresenting() {
    if (presenting && presenting.tl) { const it = presenting; it.tl.progress(1); }
  }

  /* ---------- listening hooks ---------- */
  const offs = [];
  const sub = (n, f) => { if (D && typeof D.on === 'function') { const off = D.on(n, f); if (typeof off === 'function') offs.push(off); } };
  ctx.onClear(() => { offs.forEach(f => { try { f(); } catch (e) { } }); try { window.LISTEN && LISTEN.mode === 'words' && LISTEN.stop(); } catch (e) { } });
  sub('love', d => {
    const text = d && (d.text || d.word || d);
    if (d && d.src === 'mic' && !armed) return;   // Ryan's own examples ("football, music...") before he asks the room
    addWord(text);
  });
  sub('heard', d => {
    const t = (d && d.text) || '';
    if (/shout it|hear it|can hear|repeat it|repeat them|repeat each|anything/i.test(t)) { armed = true; triggered = true; return; }
    if (!triggered && !items.length && t.trim().split(/\s+/).length >= 5) armed = false;   // Ryan is talking
  });
  sub('reset', () => { items.length = 0; });

  /* ---------- envelope ---------- */
  function envelope() {
    const env = el('div', 's03-env', world);
    el('div', 'shadow', env);
    el('div', 'bk', env);
    const flw = el('div', 'flw', env);
    const fl = el('div', 'fl', flw);
    const tix = el('div', 'tix', env);
    const fr = el('div', 'fr', env, `<svg width="980" height="590" viewBox="0 0 980 590" style="position:absolute;inset:0;overflow:visible">
      <defs><linearGradient id="s03L" x1="0" x2="1"><stop offset="0" stop-color="#ece2cd"/><stop offset="1" stop-color="#f6efe0"/></linearGradient>
            <linearGradient id="s03R" x1="1" x2="0"><stop offset="0" stop-color="#ece2cd"/><stop offset="1" stop-color="#f6efe0"/></linearGradient>
            <linearGradient id="s03B" y1="1" y2="0" x1="0" x2="0"><stop offset="0" stop-color="#f3ead9"/><stop offset="1" stop-color="#fbf6ea"/></linearGradient></defs>
      <path d="M0 10 Q0 0 10 0 L490 330 L10 590 Q0 590 0 580Z" fill="url(#s03L)"/>
      <path d="M980 10 Q980 0 970 0 L490 330 L970 590 Q980 590 980 580Z" fill="url(#s03R)"/>
      <path d="M0 580 L490 300 L980 580 Q980 590 970 590 L10 590 Q0 590 0 580Z" fill="url(#s03B)"/>
      <polyline points="0,586 490,300 980,586" fill="none" stroke="rgba(110,90,60,.25)" stroke-width="2.5"/>
      <polyline points="4,4 490,330" fill="none" stroke="rgba(110,90,60,.13)" stroke-width="2"/>
      <polyline points="976,4 490,330" fill="none" stroke="rgba(110,90,60,.13)" stroke-width="2"/></svg>`);
    const stk = el('div', 's03-stk', env, 'LATER');
    gsap.set(fl, { rotationX: 178, zIndex: 0 });
    gsap.set(flw, { zIndex: 0 });
    gsap.set(tix, { zIndex: 2 }); gsap.set(fr, { zIndex: 3 }); gsap.set(stk, { zIndex: 6, opacity: 0 });
    return { env, fl, flw, tix, fr, stk };
  }

  let sealTl = null;
  function seal() {
    sealed = true;
    queue.length = 0;
    flushPresenting();
    items.forEach(it => { if (!it.b) { gsap.killTweensOf(it.t); gsap.set(it.t, { scale: 1, rotation: 0 }); } });
    try { window.LISTEN && LISTEN.stop(); } catch (e) { }
    const E = envelope();
    gsap.set(E.env, { y: 900, rotation: -4 });
    // stop physics, take every ticket where it is
    physics = false;
    const tl = gsap.timeline();
    sealTl = tl;
    tl.to(q, { opacity: 0, y: '-=80', duration: 0.5, ease: 'power2.in' }, 0);
    const list = items.slice(-28);
    items.filter(it => !list.includes(it)).forEach(it => gsap.to(it.d, { opacity: 0, duration: 0.3 }));
    list.forEach((it, i) => {
      const b = it.b || { position: { x: 960, y: 560 }, angle: 0 };
      const x0 = b.position.x, y0 = b.position.y, a0 = b.angle * 57.2958;
      gsap.set(it.d, { x: x0 - it.w / 2, y: y0 - it.h / 2, rotation: a0, transformOrigin: '50% 50%' });
      it.d.style.transform = '';
      gsap.set(it.d, { x: x0 - it.w / 2, y: y0 - it.h / 2, rotation: a0 });
      // lift: float up off the pile, hovering above where the envelope will be
      const hx = 960 + R(-520, 520), hy = R(110, 330);
      tl.to(it.d, { x: hx - it.w / 2, y: hy - it.h / 2, rotation: R(-35, 35), duration: R(0.9, 1.3), ease: 'power3.inOut' }, 0.05 + i * 0.035);
      tl.to(it.t, { scale: 0.62, duration: 1.0, ease: 'power2.inOut' }, 0.05 + i * 0.035);
    });
    // envelope rises in under them
    tl.to(E.env, { y: 0, rotation: 0, duration: 0.9, ease: 'power3.out' }, 0.5);
    // tickets dive into the mouth, one after another (they move into the envelope's ticket layer)
    const t1 = 1.55;
    list.forEach((it, i) => {
      const at = t1 + i * 0.07;
      tl.add(() => {
        // re-parent into the envelope's ticket layer, keeping the on-screen spot
        const ex = 470, ey = 440;
        const gx = gsap.getProperty(it.d, 'x'), gy = gsap.getProperty(it.d, 'y');
        E.tix.appendChild(it.d);
        gsap.set(it.d, { x: gx - ex, y: gy - ey });
        gsap.timeline()
          .to(it.d, { x: 490 - it.w / 2 + R(-170, 170), y: 150 - it.h / 2 + R(-30, 10), rotation: R(-12, 12), duration: 0.32, ease: 'power2.in' })
          .to(it.d, { y: '+=' + R(170, 240), duration: 0.28, ease: 'power2.in' })
          .add(() => ctx.shake(2));
        gsap.to(it.t, { scale: 0.42, duration: 0.5, ease: 'power2.in' });
      }, at);
    });
    const tEnd = t1 + list.length * 0.07 + 0.75;
    // flap closes: behind the tickets while open, on top once it passes vertical
    tl.to(E.fl, { rotationX: 90, duration: 0.28, ease: 'power2.in' }, tEnd)
      .add(() => { gsap.set(E.flw, { zIndex: 5 }); })
      .to(E.fl, { rotationX: 0, duration: 0.24, ease: 'power3.in' })
      .add(() => ctx.shake(12))
      .to(E.env, { scaleY: 0.97, scaleX: 1.01, duration: 0.06, yoyo: true, repeat: 1, ease: 'power1.out', transformOrigin: '50% 100%' }, '<')
      .fromTo(E.stk, { opacity: 0, scale: 2.8, rotation: 50 }, { opacity: 1, scale: 1, rotation: -10, duration: 0.22, ease: 'power4.in' }, '+=0.25')
      .add(() => ctx.shake(16))
      .to(E.stk, { scale: 1.06, duration: 0.06, yoyo: true, repeat: 1 })
      .to(E.env, { y: -20, duration: 2.4, ease: 'sine.inOut', yoyo: true, repeat: -1 }, '+=0.3');
  }

  function placeholders() {
    const ph = ['Football', 'Music', 'Drawing', 'Gaming', 'Cooking', 'Dance'];
    ph.forEach((w, i) => {
      if (!S.loves.some(x => String(x).toLowerCase() === w.toLowerCase())) S.loves.push(w);
      const it = makeTicket(w, items.length + 1);
      it.wEl.textContent = w; gsap.set(it.ink, { opacity: 0.9 });
      items.push(it);
      drop(it, 300 + i * 260 + R(-40, 40), -120 - i * 60, 6);
    });
  }

  return [
    {
      cue: 'But before I tell you about me', hold: 10, run() {
        const tl = gsap.timeline();
        tl.to(words, { y: 0, rotation: () => R(-3, 3), duration: 0.75, ease: 'power4.out', stagger: 0.11 })
          .add(() => ctx.shake(10), 0.45)
          .to(words, { rotation: 0, duration: 0.6, ease: 'elastic.out(1,.5)' }, '-=0.2')
          .to(q, { y: -370, scale: 0.42, duration: 1.0, ease: 'power3.inOut' }, '+=0.9');
        try { window.LISTEN && LISTEN.start('words'); } catch (e) { }
        later(18, () => { armed = true; triggered = true; });
        // existing words (e.g. typed on the remote before the scene) come back onto the pile
        S.loves.slice(0, 24).forEach((w, i) => {
          const it = makeTicket(w, items.length + 1);
          it.wEl.textContent = w; gsap.set(it.ink, { opacity: 0.9 });
          items.push(it);
          drop(it, R(300, 1620), -150 - i * 90, 5);
        });
      }
    },
    {
      cue: 'Okay, hold on to those', hold: 6, run() {
        try { window.LISTEN && LISTEN.stop(); } catch (e) { }
        gsap.killTweensOf(words); gsap.set(q, { y: -370, scale: 0.42 }); gsap.set(words, { y: 0, rotation: 0 });
        if (!items.length && !queue.length) { placeholders(); later(1.6, seal); }
        else if (queue.length) { flushPresenting(); queue.splice(0).forEach(w => { const it = makeTicket(w, items.length + 1); it.wEl.textContent = w; items.push(it); drop(it, R(400, 1500), -150, 6); if (!S.loves.includes(w)) S.loves.push(w); }); later(1.2, seal); }
        else { flushPresenting(); later(0.5, seal); }
      }
    }
  ];
});
