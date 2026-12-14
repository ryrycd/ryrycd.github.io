/* 14 · The climb: the scene-07 ladder with Team 10 in 11th; on the tap it climbs, knocking every
   team above it off the ladder with matter.js, then a giant 1ST stamp, confetti, and the ticket fills the screen. */
(() => {
  /* the ladder builder lives in 07; load it if this scene is opened alone (?only=14-climb) */
  if (!window.S07_board) {
    try {
      const x = new XMLHttpRequest(); x.open('GET', 'js/scenes/07-competition.js', false); x.send();
      const real = DECK.addScene; DECK.addScene = () => { };
      try { (0, eval)(x.responseText); } finally { DECK.addScene = real; }
    } catch (e) { console.warn('14-climb: could not load the ladder builder', e); }
  }
  const css = `
  .s14-conf{position:absolute;left:0;top:0;z-index:80;will-change:transform}
  .s14-big{position:absolute;left:0;right:0;font-family:Fraunces;font-variation-settings:"opsz" 144;text-align:center;letter-spacing:-.04em;color:#1C1A16}
  `;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  /* real totals: first sheet (Sep 17) and the last one (Nov 25) */
  const SEP17 = { 1: 2935, 2: 3905, 3: 3485, 4: 2850, 5: 1940, 6: 3055, 7: 2975, 8: 3000, 9: 2735, 10: 2350, 11: 2480, 12: 4245 };
  const FINAL10 = 22540;
  const ord = n => n + ([, 'st', 'nd', 'rd'][(n % 100 >> 3 ^ 1) && n % 10] || 'th');
  const fmt = v => Math.round(v).toLocaleString('en-US');

  DECK.addScene('The climb', c => {
    const { el, R } = c;
    if (!window.S07_board) { // never leave a blank scene
      const t = el('div', 's14-big', c.world, 'We finished <i style="color:#D33A2C">first.</i>', 'top:400px;font-size:180px');
      return [{ cue: "Remember, Len's class is a competition", hold: 4, run() { } }, { cue: 'we finished first', hold: 5, run() { c.stamp('1ST', { size: 300, big: true, quiet: true }); } }];
    }
    const order = Object.keys(SEP17).map(Number).sort((a, b) => SEP17[b] - SEP17[a]);
    const B = window.S07_board(c, { order, points: SEP17 });
    const T10 = B.T[10];
    B.red(10);
    const badge = B.badge(10);
    const tag = B.tag(10, '11th');
    const done = tl => { if (tl) tl.progress(1); };
    const cam = (px, py, s, dur, ease = 'power3.inOut') => gsap.to(c.camF, { x: -(px - 960) * s, y: -(py - 540) * s, scale: s, duration: dur, ease });

    /* ---------- physics for the knocked-out tickets ---------- */
    const { Engine, Bodies, Composite, Body } = Matter;
    const eng = Engine.create();
    eng.gravity.y = 1.5;
    const flying = [];
    let alive = true, last = 0, acc = 0, looping = false;
    c.onClear(() => { alive = false; Engine.clear(eng); });
    function loop(now) {
      if (!alive) return;
      acc += Math.min(50, now - (last || now)); last = now;
      let k = 0; while (acc >= 16.667 && k++ < 3) { Engine.update(eng, 16.667); acc -= 16.667; }
      if (k >= 3) acc = 0;
      for (const f of flying) {
        if (f.gone) continue;
        const p = f.b.position;
        f.w.style.transform = `translate(${p.x - B.TW / 2}px,${p.y - B.TH / 2}px) rotate(${f.b.angle}rad)`;
        if (p.y > 1500 || p.x < -900 || p.x > 2800) { f.gone = true; f.w.style.display = 'none'; Composite.remove(eng.world, f.b); }
      }
      requestAnimationFrame(loop);
    }
    let side = 1;
    function knock(n, slot) {
      const t = B.T[n];
      gsap.killTweensOf(t.w);
      const cx = B.X + B.TW / 2, cy = B.slotY(slot) + B.TH / 2;
      const b = Bodies.rectangle(cx, cy, B.TW, B.TH, { frictionAir: 0.004, collisionFilter: { group: -1 } });
      side = -side;
      Body.setVelocity(b, { x: side * R(20, 30), y: R(-16, -9) });
      Body.setAngularVelocity(b, side * R(0.05, 0.12));
      Composite.add(eng.world, b);
      t.w.style.zIndex = 6;
      flying.push({ w: t.w, b });
      if (!looping) { looping = true; requestAnimationFrame(loop); }
      c.shake(10);
    }

    let tl0, tl1;
    function step0() {
      tl0 = gsap.timeline();
      B.rain(tl0, 0.05, 0.06, false);
      tl0.add(() => c.shake(8), 1.25)
        .fromTo(tag, { scale: 0, rotation: -30 }, { scale: 1, rotation: 0, duration: 0.7, ease: 'elastic.out(1,.45)' }, 1.3)
        .add(cam(1060, B.slotY(10) + 31, 1.2, 1.6), 1.4)
        .to(T10.w, { x: B.X + 14, duration: 0.12, yoyo: true, repeat: 5, ease: 'sine.inOut' }, 2.4);
    }

    function step1() {
      done(tl0);
      gsap.set(T10.w, { x: B.X, rotation: 0 });
      T10.w.style.zIndex = 10;
      tl1 = gsap.timeline();
      tl1.add(cam(960, 540, 1, 0.7), 0);
      const pts = { v: SEP17[10] };
      let t = 0.45;
      for (let slot = 10; slot >= 1; slot--) {
        const above = order[slot - 1], gap = Math.max(0.17, 0.5 - (10 - slot) * 0.045);
        tl1.to(T10.w, { y: B.slotY(slot - 1), duration: gap * 0.8, ease: 'power3.out' }, t)
          .add(() => { knock(above, slot - 1); tag.textContent = ord(slot); }, t + 0.03)
          .fromTo(T10.w, { scaleX: 1.04, scaleY: 0.86 }, { scaleX: 1, scaleY: 1, duration: 0.35, ease: 'elastic.out(1,.45)', immediateRender: false }, t + gap * 0.5);
        t += gap;
      }
      tl1.to(pts, { v: FINAL10, duration: t - 0.45, ease: 'power1.in', onUpdate: () => { T10.pt.textContent = fmt(pts.v); } }, 0.45);
      // number one
      tl1.add(() => {
        c.shake(24);
        c.scraps({ pts: [[B.X + 100, B.slotY(0) + 30], [B.X + 380, B.slotY(0) + 30], [B.X + 660, B.slotY(0) + 30]], n: 50, power: 1.3 });
        c.scraps({ pts: [[B.X + 380, B.slotY(0) + 30]], n: 34, color: '#D33A2C', power: 1.4 });
        confetti();
      }, t + 0.1)
        .to([B.rail, B.T[order[11]].w, tag], { opacity: 0, duration: 0.4 }, t + 0.2)
        .to(T10.w, { y: 690 - B.TH / 2, scale: 2.25, rotation: -1.5, duration: 1.0, ease: 'power3.inOut' }, t + 0.25)
        .add(() => { const s = c.stamp('1ST', { x: 960, y: 330, size: 330, rot: -9, big: true, quiet: true }); s.style.zIndex = 70; }, t + 1.3);
    }

    function confetti() {
      const cols = ['#D33A2C', '#FBF6EA', '#D33A2C', '#e9dcc0', '#1C1A16'];
      for (let i = 0; i < 90; i++) {
        const w = R(12, 26), h = R(8, 16);
        const d = el('div', 's14-conf', c.world, '', `width:${w}px;height:${h}px;background:${cols[i % cols.length]};border-radius:2px;box-shadow:0 2px 3px rgba(60,40,10,.18)`);
        const x0 = R(0, 1920);
        gsap.set(d, { x: x0, y: R(-500, -40), rotation: R(0, 360) });
        gsap.timeline({ onComplete: () => d.remove() })
          .to(d, { y: 1160, duration: R(2.2, 3.8), ease: 'power1.in', delay: R(0, 0.6) }, 0)
          .to(d, { x: x0 + R(-160, 160), rotation: '+=' + R(-720, 720), rotationX: R(360, 1080), duration: 4, ease: 'sine.inOut' }, 0);
      }
    }

    return [
      { cue: "Remember, Len's class is a competition", hold: 4, run: step0 },
      { cue: 'we finished first', hold: 7, run: step1 },
    ];
  });
})();
