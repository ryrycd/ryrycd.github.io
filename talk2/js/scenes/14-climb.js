/* 14 · The climb (v2): the scene-07 tote board with Team 10 (Ryan's face, CEO) stuck in 11th; on the tap it rockets up,
   knocking every team above it off the board (matter.js), the rank flag counting 10th, 9th … 1st; then a stadium
   celebration: red flood, sweeping spotlights, flashing marquee bulbs, a giant Team 10 ticket, a 1ST stamp and a
   never-ending confetti storm on a canvas. */
(() => {
  /* the board builder lives in 07; load it if this scene is opened alone (?only=14-climb) */
  if (!window.S07_board) {
    try {
      const x = new XMLHttpRequest(); x.open('GET', 'js/scenes/07-competition.js', false); x.send();
      const real = DECK.addScene; DECK.addScene = () => { };
      try { (0, eval)(x.responseText); } finally { DECK.addScene = real; }
    } catch (e) { console.warn('14-climb: could not load the board builder', e); }
  }
  const css = `
  .s14-big{position:absolute;left:0;right:0;font-family:'Bodoni Moda';text-align:center;letter-spacing:-.04em;color:#1C1A16}
  .s14-party{position:absolute;inset:0;z-index:50;overflow:hidden;background:radial-gradient(circle at 50% 45%,#e5513f,#D33A2C 45%,#9e2216)}
  .s14-beam{position:absolute;bottom:-60px;width:900px;height:1700px;margin-left:-450px;transform-origin:50% 100%;
    background:linear-gradient(to top,rgba(255,244,214,.5),rgba(255,244,214,0) 85%);clip-path:polygon(44% 100%,56% 100%,100% 0,0 0)}
  .s14-hero{position:absolute;left:260px;top:430px;width:1400px;height:230px;will-change:transform;filter:drop-shadow(0 40px 40px rgba(60,5,0,.45))}
  .s14-hero .f{position:absolute;inset:0;border-radius:16px;background:linear-gradient(175deg,#fffaf0,#f3e9d3);
    -webkit-mask:radial-gradient(circle at 74% 0,#0000 22px,#000 23px),radial-gradient(circle at 74% 100%,#0000 22px,#000 23px);-webkit-mask-composite:source-in;mask-composite:intersect}
  .s14-hero .f:after{content:"";position:absolute;left:74%;top:24px;bottom:24px;border-left:5px dotted #cbbfa6}
  .s14-hero .nm{position:absolute;left:330px;top:0;line-height:230px;font:900 170px/230px Archivo;font-stretch:66%;color:#1C1A16;letter-spacing:.02em;white-space:nowrap}
  .s14-hero .nm b{font-family:Archivo;font-weight:900;font-stretch:66%;font-size:190px;color:#D33A2C;margin-left:24px;letter-spacing:0}
  .s14-hero .pt{position:absolute;left:74%;right:0;top:0;line-height:230px;text-align:center;font:900 112px/230px Archivo;font-stretch:74%;color:#1C1A16;letter-spacing:0;font-variant-numeric:lining-nums}
  .s14-hero .me{position:absolute;left:20px;bottom:-6px;width:300px;height:360px;background:url(img/faces/ryan.png) 50% 0/contain no-repeat;
    filter:drop-shadow(6px 0 0 #fffdf6) drop-shadow(-6px 0 0 #fffdf6) drop-shadow(0 -6px 0 #fffdf6) drop-shadow(0 14px 14px rgba(0,0,0,.35))}
  .s14-from{position:absolute;left:0;right:0;top:760px;text-align:center;font:italic 700 110px 'Bodoni Moda';color:#FBF6EA;letter-spacing:-.02em;white-space:nowrap}
  .s14-from s{text-decoration-thickness:10px;text-decoration-color:#1C1A16;opacity:.8}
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
      el('div', 's14-big', c.world, 'We finished <i style="color:#D33A2C">first.</i>', 'top:400px;font-size:180px');
      return [{ cue: "Remember, Len's class is a competition", hold: 4, run() { } }, { cue: 'we finished first', hold: 5, run() { c.stamp('1ST', { size: 300, big: true, quiet: true }); } }];
    }
    const order = Object.keys(SEP17).map(Number).sort((a, b) => SEP17[b] - SEP17[a]);
    const B = window.S07_board(c, { order, points: SEP17 });
    const T10 = B.T[10];
    B.red(10);
    B.badge(10);
    const tag = B.tag(10, '11th');
    gsap.set(tag, { scale: 0 });
    const done = tl => { if (tl) tl.progress(1); };
    const cam = (px, py, s, dur, ease = 'power3.inOut') => gsap.to(c.camF, { x: -(px - 960) * s, y: -(py - 540) * s, scale: s, duration: dur, ease });
    let alive = true;
    c.onClear(() => { alive = false; });

    /* ---------- physics for the knocked-off tickets ---------- */
    const { Engine, Bodies, Composite, Body } = Matter;
    const eng = Engine.create();
    eng.gravity.y = 1.5;
    const flying = [];
    let last = 0, acc = 0, looping = false;
    c.onClear(() => { Engine.clear(eng); });
    function loop(now) {
      if (!alive) return;
      acc += Math.min(50, now - (last || now)); last = now;
      let k = 0; while (acc >= 16.667 && k++ < 3) { Engine.update(eng, 16.667); acc -= 16.667; }
      if (k >= 3) acc = 0;
      for (const f of flying) {
        if (f.gone) continue;
        const p = f.b.position;
        f.w.style.transform = `translate(${p.x - B.TW / 2}px,${p.y - B.TH / 2}px) rotate(${f.b.angle}rad)`;
        if (p.y > 1600 || p.x < -1400 || p.x > 3300) { f.gone = true; f.w.style.display = 'none'; Composite.remove(eng.world, f.b); }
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
      Body.setVelocity(b, { x: side * R(24, 34), y: R(-18, -10) });
      Body.setAngularVelocity(b, side * R(0.05, 0.12));
      Composite.add(eng.world, b);
      t.w.style.zIndex = 6;
      flying.push({ w: t.w, b });
      if (!looping) { looping = true; requestAnimationFrame(loop); }
      c.shake(12);
    }

    /* ---------- confetti storm on a canvas (cheap, endless) ---------- */
    function confetti(parent) {
      const cv = el('canvas', '', parent, '', 'position:absolute;left:0;top:0;width:1920px;height:1080px;z-index:5;pointer-events:none');
      cv.width = 1920; cv.height = 1080;
      const g = cv.getContext('2d');
      const cols = ['#FBF6EA', '#FBF6EA', '#f6d89a', '#1C1A16', '#ffffff', '#f1c27d'];
      const P = [...Array(260)].map((_, i) => ({ x: R(0, 1920), y: R(-1400, -20), w: R(14, 30), h: R(8, 16), vy: R(160, 340), vx: R(-60, 60), a: R(0, 6.28), va: R(-6, 6), f: R(0, 6.28), vf: R(4, 10), c: cols[i % cols.length] }));
      let lt = performance.now();
      (function draw(now) {
        if (!alive || !cv.isConnected) return;
        const dt = Math.min(0.05, (now - lt) / 1000); lt = now;
        g.clearRect(0, 0, 1920, 1080);
        for (const p of P) {
          p.y += p.vy * dt; p.x += (p.vx + Math.sin(p.f) * 60) * dt; p.a += p.va * dt; p.f += p.vf * dt;
          if (p.y > 1110) { p.y = R(-200, -20); p.x = R(0, 1920); }
          g.save(); g.translate(p.x, p.y); g.rotate(p.a); g.scale(1, Math.cos(p.f));
          g.fillStyle = p.c; g.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); g.restore();
        }
        requestAnimationFrame(draw);
      })(lt);
      return cv;
    }

    let tl0, tl1;
    function step0() {
      tl0 = gsap.timeline();
      B.rain(tl0, 0.05, 0.06, false);
      tl0.to(tag, { scale: 1, duration: 0.7, ease: 'elastic.out(1,.45)' }, 1.5)
        .add(() => c.shake(14), 1.5)
        .add(cam(1050, B.slotY(10) - 20, 1.45, 1.6), 1.7)
        .to(T10.w, { x: B.X + 10, duration: 0.1, yoyo: true, repeat: 7, ease: 'sine.inOut' }, 3.2)
        .add(cam(1050, B.slotY(10) - 30, 1.52, 10, 'sine.inOut'), 3.3);
    }

    function step1() {
      done(tl0);
      gsap.killTweensOf(c.camF);
      gsap.set(T10.w, { x: B.X, rotation: 0 });
      T10.w.style.zIndex = 10; tag.style.zIndex = 4;
      tl1 = gsap.timeline();
      tl1.add(cam(960, 540, 1, 0.6), 0);
      const pts = { v: SEP17[10] };
      let t = 0.45;
      for (let slot = 10; slot >= 1; slot--) {
        const above = order[slot - 1], gap = Math.max(0.17, 0.5 - (10 - slot) * 0.045);
        tl1.to(T10.w, { y: B.slotY(slot - 1), duration: gap * 0.8, ease: 'power3.out' }, t)
          .add(() => { knock(above, slot - 1); tag.textContent = ord(slot); }, t + 0.03)
          .fromTo(T10.w, { scaleX: 1.04, scaleY: 0.84 }, { scaleX: 1, scaleY: 1, duration: 0.35, ease: 'elastic.out(1,.45)', immediateRender: false }, t + gap * 0.5);
        t += gap;
      }
      tl1.to(pts, { v: FINAL10, duration: t - 0.45, ease: 'power1.in', onUpdate: () => { T10.pt.textContent = fmt(pts.v); } }, 0.45);

      /* ---------- stadium celebration ---------- */
      const party = el('div', 's14-party', c.world, '', 'clip-path:circle(0% at 1050px 70px)');
      const beams = [0, 1, 2, 3].map(i => el('div', 's14-beam', party, '', `left:${[240, 760, 1160, 1680][i]}px`));
      const bulbs = el('div', 'abs', party, '', 'inset:0');
      for (let x = 32; x < 1920; x += 64) { el('div', 's07-bulb', bulbs, '', `left:${x}px;top:22px;animation:s07flash .3s steps(2) infinite;animation-delay:${(x / 64 % 2) * -0.15}s`); el('div', 's07-bulb', bulbs, '', `left:${x}px;top:1058px;animation:s07flash .3s steps(2) infinite;animation-delay:${(x / 64 % 2) * -0.15}s`); }
      for (let y = 86; y < 1040; y += 64) { el('div', 's07-bulb', bulbs, '', `left:22px;top:${y}px;animation:s07flash .3s steps(2) infinite;animation-delay:${(y / 64 % 2) * -0.15}s`); el('div', 's07-bulb', bulbs, '', `left:1898px;top:${y}px;animation:s07flash .3s steps(2) infinite;animation-delay:${(y / 64 % 2) * -0.15}s`); }
      const hero = el('div', 's14-hero', party, `<div class="f"><div class="nm">TEAM<b>10</b></div><div class="pt">${fmt(FINAL10)}</div></div><div class="me"></div>`, 'z-index:8');
      const from = el('div', 's14-from', party, 'from <s>11th</s> to first', 'z-index:8;opacity:0');
      const stampHost = el('div', 'abs', party, '', 'inset:0;z-index:9');
      tl1.add(() => {
        c.shake(30);
        B.flash(true);
        c.scraps({ pts: [[B.X + 150, B.slotY(0) + 37], [B.X + 610, B.slotY(0) + 37], [B.X + 1070, B.slotY(0) + 37]], n: 50, power: 1.4 });
      }, t + 0.1)
        .to(tag, { scale: 1.3, duration: 0.2, yoyo: true, repeat: 1 }, t + 0.1)
        .to(party, { clipPath: 'circle(150% at 1050px 70px)', duration: 0.8, ease: 'power3.in' }, t + 0.9)
        .add(() => { confetti(party); c.shake(26); }, t + 1.5)
        .fromTo(beams, { rotation: i => [-30, -12, 12, 30][i], opacity: 0 }, { rotation: i => [-8, 14, -14, 8][i], opacity: 1, duration: 1.2, ease: 'power2.out' }, t + 1.5)
        .fromTo(hero, { y: -420, scale: 0.6, rotationX: 80, transformPerspective: 1600 }, { y: 0, scale: 1, rotationX: 0, duration: 0.9, ease: 'back.out(1.5)' }, t + 1.6)
        .add(() => { const s = c.stamp('1ST', { x: 960, y: 240, size: 340, rot: -8, big: true, quiet: true, parent: stampHost, color: '#FBF6EA' }); }, t + 2.4)
        .fromTo(from, { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, t + 3.0)
        .add(() => {
          beams.forEach((b, i) => gsap.to(b, { rotation: [-34, -20, 20, 34][i], duration: R(2.2, 3.2), ease: 'sine.inOut', yoyo: true, repeat: -1 }));
          gsap.to(hero, { y: -18, rotation: -1, duration: 1.6, ease: 'sine.inOut', yoyo: true, repeat: -1 });
          gsap.fromTo(c.camF, { scale: 1 }, { scale: 1.05, duration: 2, ease: 'sine.inOut', yoyo: true, repeat: -1 });
        }, t + 2.7);
    }

    return [
      { cue: "Remember, Len's class is a competition", hold: 5, run: step0 },
      { cue: 'we finished first', hold: 9, run: step1 },
    ];
  });
})();
