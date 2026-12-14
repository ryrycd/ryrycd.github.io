/* 02 · Who I am: a punch press stamps RYAN out of a ticket, Mr. Cancella gets a GOAT stamp,
   "asked last night", then DO · ASK · AI tags flip in. */
(() => {
  const css = `
  .s02{position:absolute;inset:0}
  .s02-tw{position:absolute;will-change:transform;filter:drop-shadow(0 30px 40px rgba(60,40,10,.2)) drop-shadow(0 4px 6px rgba(60,40,10,.12))}
  .s02-face{position:absolute;inset:0;border-radius:20px;background:linear-gradient(165deg,#fdf9f0,#f8f0de);
    -webkit-mask:radial-gradient(circle at var(--px) 0,#0000 26px,#000 26.5px),radial-gradient(circle at var(--px) 100%,#0000 26px,#000 26.5px);
    -webkit-mask-composite:source-in;mask-composite:intersect}
  .s02-perf{position:absolute;top:44px;bottom:44px;border-left:5px dotted #d6cbb4}
  .s02-hole{position:absolute;width:34px;height:34px;border-radius:50%;background:#B8301F;
    box-shadow:inset 0 6px 7px rgba(50,8,2,.6),inset 0 -1px 0 rgba(255,220,200,.25);transform:scale(0)}
  .s02-die{position:absolute;left:0;top:0;width:238px;height:326px;border-radius:24px;will-change:transform;
    background:linear-gradient(145deg,#6a635a,#38332d 45%,#1f1c18);
    box-shadow:inset 0 3px 0 rgba(255,255,255,.2),inset 0 -6px 0 rgba(0,0,0,.45),0 50px 60px rgba(30,20,5,.38),0 8px 12px rgba(30,20,5,.3)}
  .s02-die i{position:absolute;width:30px;height:30px;border-radius:50%;
    background:radial-gradient(circle at 38% 32%,#e9e4da,#8d867b 60%,#4b463f);box-shadow:0 3px 4px rgba(0,0,0,.5)}
  .s02-die:after{content:"";position:absolute;inset:10px;border-radius:16px;border:2px solid rgba(255,255,255,.07)}
  .s02-chads{position:absolute;inset:0;z-index:40;pointer-events:none;filter:drop-shadow(0 3px 2px rgba(70,50,20,.25))}
  .s02-chad{position:absolute;left:0;top:0;width:34px;height:34px;border-radius:50%;will-change:transform;
    background:radial-gradient(circle at 40% 34%,#fffdf6,#f3ead6 62%,#e0d3b6)}
  .s02-big{position:absolute;font-family:Archivo;font-weight:900;font-stretch:72%;line-height:.86;letter-spacing:.01em;white-space:nowrap}
  .s02-ser{position:absolute;font-family:Fraunces;font-variation-settings:"opsz" 144;line-height:.9;letter-spacing:-.035em;white-space:nowrap}
  .s02-lab{position:absolute;font:600 19px Inter;letter-spacing:.26em;text-transform:uppercase;color:var(--mute);white-space:nowrap}
  .s02-clock{position:absolute;width:520px;height:572px;will-change:transform;filter:drop-shadow(0 30px 40px rgba(60,40,10,.22)) drop-shadow(0 4px 6px rgba(60,40,10,.14))}
  .s02-note{position:absolute;width:760px;height:470px;border-radius:16px;background:linear-gradient(170deg,#fdf9f0,#f7efdc);
    box-shadow:0 30px 50px rgba(60,40,10,.2),0 4px 8px rgba(60,40,10,.12)}
  .s02-note:before{content:"";position:absolute;left:0;right:0;top:0;height:70px;border-radius:16px 16px 0 0;background:var(--red)}
  .s02-tagw{position:absolute;top:-40px;width:420px;transform-origin:50% 0;will-change:transform}
  .s02-tag{position:absolute;left:0;width:420px;height:520px;transform-origin:50% 0;
    filter:drop-shadow(0 30px 34px rgba(60,40,10,.22)) drop-shadow(0 3px 5px rgba(60,40,10,.14))}
  .s02-tag .b{position:absolute;inset:0;background:linear-gradient(170deg,#fdf9f0,#f6eedb);
    clip-path:polygon(22% 0,78% 0,100% 15%,100% 100%,0 100%,0 15%)}
  .s02-tag.red .b{background:linear-gradient(170deg,#dc4537,#c5301f)}
  .s02-tag .hole{position:absolute;left:186px;top:30px;width:48px;height:48px;border-radius:50%;background:#EFE7D6;
    box-shadow:inset 0 4px 5px rgba(60,40,10,.35),0 0 0 9px rgba(28,26,22,.12)}
  .s02-tag.red .hole{box-shadow:inset 0 4px 5px rgba(60,10,5,.45),0 0 0 9px rgba(255,240,225,.28)}
  .s02-tag .w{position:absolute;left:0;right:0;top:150px;text-align:center;font-family:Archivo;font-weight:900;font-stretch:72%;font-size:210px;line-height:.86;color:var(--ink)}
  .s02-tag.red .w{color:var(--stock)}
  .s02-tag .n{position:absolute;left:0;right:0;bottom:44px;text-align:center;font:600 18px Inter;letter-spacing:.3em;color:var(--mute)}
  .s02-tag.red .n{color:rgba(255,240,225,.75)}
  .s02-str{position:absolute;left:208px;top:0;width:4px;background:linear-gradient(#5a5248,#2a2520);border-radius:2px}
  `;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  /* 5x7 dot-matrix letters */
  const FONT = {
    R: ['11110', '10001', '10001', '11110', '10100', '10010', '10001'],
    Y: ['10001', '10001', '01010', '00100', '00100', '00100', '00100'],
    A: ['01110', '10001', '10001', '11111', '10001', '10001', '10001'],
    N: ['10001', '11001', '11001', '10101', '10011', '10011', '10001'],
  };
  const DOT = 34, PITCH = 44, LSTEP = 264;

  DECK.addScene('Who I am', c => {
    const { el, R } = c;
    const root = el('div', 's02', c.world);
    const done = tl => { if (tl) tl.progress(1); };

    /* ---------- physics for the punched-out paper dots ---------- */
    const { Engine, Bodies, Composite, Body } = Matter;
    const eng = Engine.create({ enableSleeping: true });
    eng.gravity.y = 1.1;
    Composite.add(eng.world, [
      Bodies.rectangle(960, 1080 + 50, 3000, 100, { isStatic: true, friction: 0.8 }),
      Bodies.rectangle(-50, 540, 100, 3000, { isStatic: true }),
      Bodies.rectangle(1970, 540, 100, 3000, { isStatic: true }),
    ]);
    const chadLayer = el('div', 's02-chads', root);
    const chads = [];
    let alive = true, last = 0, acc = 0;
    c.onClear(() => { alive = false; Engine.clear(eng); });
    function loop(now) {
      if (!alive) return;
      acc += Math.min(50, now - (last || now)); last = now;
      let k = 0; while (acc >= 16.667 && k++ < 3) { Engine.update(eng, 16.667); acc -= 16.667; }
      if (k >= 3) acc = 0;
      for (const ch of chads) {
        const b = ch.b;
        if (b.isSleeping && ch.slept) continue;
        ch.d.style.transform = `translate(${b.position.x - 17}px,${b.position.y - 17}px) rotate(${b.angle}rad) scaleY(.86)`;
        ch.slept = b.isSleeping;
      }
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
    function chad(x, y) {
      const b = Bodies.circle(x, y, 17, { restitution: 0.35, friction: 0.5, frictionAir: 0.012, density: 0.001 });
      Body.setVelocity(b, { x: R(-4, 4), y: R(-9, -3) });
      Body.setAngularVelocity(b, R(-0.3, 0.3));
      Composite.add(eng.world, b);
      const d = el('div', 's02-chad', chadLayer);
      d.style.transform = `translate(${x - 17}px,${y - 17}px)`;
      chads.push({ b, d });
    }

    /* ---------- ticket 1: RYAN ---------- */
    const T1 = { x: 210, y: 190, w: 1500, h: 600, px: 1170 };
    const t1 = el('div', 's02-tw', root, '', `left:${T1.x}px;top:${T1.y}px;width:${T1.w}px;height:${T1.h}px;z-index:20`);
    const f1 = el('div', 's02-face', t1, '', `--px:${T1.px}px`);
    el('div', 's02-perf', f1, '', `left:${T1.px - 2}px`);
    el('div', 's02-lab', f1, 'Hello, my name is', 'left:84px;top:46px;color:var(--red)');
    el('div', 's02-lab', f1, 'Admit one', `left:${T1.px + 60}px;top:46px`);
    el('div', 's02-lab', f1, 'Class of', `left:${T1.px + 60}px;top:226px`);
    el('div', 's02-ser', f1, '’27', `left:${T1.px + 48}px;top:262px;font-size:170px;font-weight:400`);
    const word = 'RYAN', L0 = (T1.px - (3 * LSTEP + 4 * PITCH + DOT)) / 2, TOP0 = 92;
    const letters = [...word].map((ch, li) => {
      const holes = [];
      FONT[ch].forEach((row, r) => [...row].forEach((v, col) => {
        if (v === '1') {
          const hx = L0 + li * LSTEP + col * PITCH, hy = TOP0 + r * PITCH;
          holes.push({ el: el('div', 's02-hole', f1, '', `left:${hx}px;top:${hy}px`), x: hx, y: hy });
        }
      }));
      return { ch, holes, x: L0 + li * LSTEP, y: TOP0 };
    });
    const babson = el('div', 's02-big', f1, 'BABSON COLLEGE', `left:${L0 - 4}px;top:430px;font-size:104px;color:var(--ink)`);
    const sub = el('div', 's02-lab', f1, 'Just outside Boston', `left:${T1.px + 60}px;top:470px;display:none`);
    gsap.set(babson, { clipPath: 'inset(0 100% 0 0)' });
    gsap.set(sub, { opacity: 0 });

    // the punch die (shows the pins of the current letter)
    const die = el('div', 's02-die', root, '', 'z-index:30;opacity:0');
    function diePins(li) {
      die.querySelectorAll('i').forEach(i => i.remove());
      letters[li].holes.forEach(hh => el('i', '', die, '', `left:${hh.x - letters[li].x + 14 + 2}px;top:${hh.y - letters[li].y + 14 + 2}px`));
    }
    const dieAt = li => ({ x: T1.x + letters[li].x - 14, y: T1.y + letters[li].y - 14 });

    let tl0, tl1, tl2, tl3, t2, clock, note, tags = [];

    function step0() {
      tl0 = gsap.timeline();
      tl0.fromTo(t1, { y: 900, rotation: 7 }, { y: 0, rotation: -1.2, duration: 0.85, ease: 'power3.out' }, 0.1)
        .add(() => c.shake(10), 0.75);
      letters.forEach((L, li) => {
        const at = 1.15 + li * 0.52, p = dieAt(li);
        tl0.add(() => diePins(li), at - 0.01);
        if (li === 0) tl0.fromTo(die, { x: p.x, y: p.y - 80, scale: 1.5, opacity: 0, rotation: -4 }, { y: p.y - 30, scale: 1.2, opacity: 1, rotation: 0, duration: 0.3, ease: 'power3.out' }, at - 0.32);
        else tl0.to(die, { x: p.x, y: p.y - 30, scale: 1.2, duration: 0.2, ease: 'power2.inOut' }, at - 0.22);
        tl0.to(die, { y: p.y, scale: 1, duration: 0.09, ease: 'power4.in' }, at)
          .add(() => {
            c.shake(9);
            L.holes.forEach(hh => { gsap.set(hh.el, { scale: 1 }); chad(T1.x + hh.x + 17, T1.y + hh.y + 17); });
            gsap.fromTo(t1, { scaleY: 0.992 }, { scaleY: 1, duration: 0.25, ease: 'elastic.out(1,.4)' });
          }, at + 0.09)
          .to(die, { y: p.y - 30, scale: 1.2, duration: 0.16, ease: 'power2.out' }, at + 0.14);
      });
      const end = 1.15 + 3 * 0.52 + 0.3;
      tl0.fromTo(c.camF, { x: 0, y: 0, scale: 1 }, { x: 185, y: 122, scale: 1.12, duration: 2.0, ease: 'power2.inOut' }, 0.9)
        .to(c.camF, { x: 0, y: 0, scale: 1, duration: 1.1, ease: 'power3.inOut' }, end + 0.05);
      tl0.to(die, { y: '-=900', rotation: 8, duration: 0.5, ease: 'power3.in' }, end)
        .to(babson, { clipPath: 'inset(0 0% 0 0)', duration: 0.7, ease: 'steps(14)' }, end + 0.3)
        .to(sub, { opacity: 1, duration: 0.5 }, end + 0.9)
        .add(() => c.stamp('#1 FOR ENTREPRENEURSHIP', { parent: t1, x: 760, y: 548, size: 74, rot: -4, quiet: true }), end + 2.4);
    }

    /* ---------- ticket 2: Mr. Cancella ---------- */
    function step1() {
      done(tl0);
      gsap.killTweensOf(die); gsap.set(die, { opacity: 0 });
      const T2 = { w: 1500, h: 600, px: 1170 };
      t2 = el('div', 's02-tw', root, '', `left:210px;top:220px;width:${T2.w}px;height:${T2.h}px;z-index:22`);
      const f2 = el('div', 's02-face', t2, '', `--px:${T2.px}px`);
      el('div', 's02-perf', f2, '', `left:${T2.px - 2}px`);
      el('div', 's02-lab', f2, 'Entrepreneurship · High school', 'left:90px;top:56px;color:var(--red)');
      el('div', 's02-ser', f2, 'Mr. Cancella', 'left:82px;top:140px;font-size:200px;font-weight:350');
      el('div', 's02-big', f2, 'TOKYO', 'left:90px;top:400px;font-size:118px;color:var(--ink)');
      el('div', 's02-ser', f2, '東京', `left:${T2.px + 60}px;top:190px;font-size:150px;font-family:"Hiragino Mincho ProN",serif;letter-spacing:0;line-height:1.05;writing-mode:vertical-rl`);
      el('div', 's02-lab', f2, 'My teacher', `left:${T2.px + 60}px;top:56px`);
      tl1 = gsap.timeline();
      tl1.to(t1, { x: -1900, y: -120, rotation: -24, duration: 0.75, ease: 'power3.in' }, 0)
        .fromTo(t2, { x: 1900, y: 60, rotation: 14 }, { x: 0, y: 0, rotation: 1.4, duration: 0.8, ease: 'power3.out' }, 0.2)
        .add(() => c.shake(8), 0.9)
        .add(() => c.stamp('GOAT', { parent: t2, x: 830, y: 330, size: 330, rot: -13, big: true, quiet: true }), 1.35);
    }

    /* ---------- "Asked: last night." ---------- */
    function step2() {
      done(tl0); done(tl1);
      clock = el('div', 's02-clock', root, `<svg width="520" height="572" viewBox="0 0 520 572">
        <g fill="#2a2520"><rect x="120" y="470" width="34" height="86" rx="14" transform="rotate(28 137 470)"/><rect x="366" y="470" width="34" height="86" rx="14" transform="rotate(-28 383 470)"/></g>
        <g class="bl"><circle cx="128" cy="118" r="78" fill="#B8301F"/><path d="M60 118 A68 68 0 0 1 196 118" fill="#c93a2a"/></g>
        <g class="br"><circle cx="392" cy="118" r="78" fill="#B8301F"/><path d="M324 118 A68 68 0 0 1 460 118" fill="#c93a2a"/></g>
        <rect x="246" y="58" width="28" height="60" rx="8" fill="#2a2520"/>
        <circle cx="260" cy="306" r="222" fill="#D33A2C"/>
        <circle cx="260" cy="306" r="222" fill="none" stroke="rgba(0,0,0,.12)" stroke-width="6"/>
        <circle cx="260" cy="306" r="184" fill="#FBF6EA"/>
        <g stroke="#1C1A16" stroke-linecap="round">${[...Array(12)].map((_, i) => `<line x1="260" y1="${i % 3 ? 140 : 132}" x2="260" y2="${i % 3 ? 158 : 168}" stroke-width="${i % 3 ? 5 : 9}" transform="rotate(${i * 30} 260 306)"/>`).join('')}</g>
        <g class="hr"><line x1="260" y1="306" x2="260" y2="214" stroke="#1C1A16" stroke-width="16" stroke-linecap="round"/></g>
        <g class="mn"><line x1="260" y1="306" x2="260" y2="160" stroke="#1C1A16" stroke-width="10" stroke-linecap="round"/></g>
        <circle cx="260" cy="306" r="16" fill="#D33A2C"/>
        <g class="rings" stroke="#1C1A16" stroke-width="7" stroke-linecap="round" fill="none" opacity="0">
          <path d="M30 60 L0 34"/><path d="M22 110 L-14 106"/><path d="M60 22 L44 -10"/>
          <path d="M490 60 L520 34"/><path d="M498 110 L534 106"/><path d="M460 22 L476 -10"/></g>
      </svg>`, 'left:250px;top:250px;z-index:24');
      note = el('div', 's02-note', root, `
        <div class="s02-lab" style="left:46px;top:25px;color:var(--stock)">Speaker request</div>
        <div class="s02-lab" style="left:52px;top:150px">Asked</div>
        <div class="s02-ser" style="left:44px;top:200px;font-size:150px;font-style:italic;font-weight:300">last night.</div>
        <div style="position:absolute;left:52px;right:52px;top:372px;border-top:3px solid #d6cbb4"></div>`,
        'left:930px;top:300px;z-index:25');
      const svg = clock.querySelector('svg');
      const hr = svg.querySelector('.hr'), mn = svg.querySelector('.mn'), rings = svg.querySelector('.rings');
      tl2 = gsap.timeline();
      if (t2) tl2.to(t2, { x: 1700, y: -500, rotation: 30, duration: 0.7, ease: 'power3.in' }, 0);
      tl2.to(t1, { opacity: 0, duration: 0.2 }, 0)
        .fromTo(clock, { y: -1100, rotation: -20 }, { y: 0, rotation: -4, duration: 0.7, ease: 'power3.in' }, 0.25)
        .add(() => c.shake(26), 0.95)
        .fromTo(clock, { scaleY: 0.86, scaleX: 1.08, transformOrigin: '50% 100%' }, { scaleY: 1, scaleX: 1, duration: 0.6, ease: 'elastic.out(1,.35)' }, 0.95)
        .fromTo(hr, { rotation: -360 * 2, svgOrigin: '260 306' }, { rotation: 353, svgOrigin: '260 306', duration: 1.4, ease: 'power3.out' }, 0.95)
        .fromTo(mn, { rotation: -360 * 6, svgOrigin: '260 306' }, { rotation: 282, svgOrigin: '260 306', duration: 1.4, ease: 'power3.out' }, 0.95)
        .to(rings, { opacity: 1, duration: 0.05 }, 1.4)
        .fromTo(clock, { rotation: -7 }, { rotation: 3, duration: 0.05, repeat: 23, yoyo: true, ease: 'none' }, 1.4)
        .to(rings, { opacity: 0, duration: 0.05, repeat: 11, yoyo: true }, 1.45)
        .to(clock, { rotation: -4, duration: 0.3, ease: 'power2.out' }, 2.62)
        .to(rings, { opacity: 0, duration: 0.1 }, 2.62)
        .fromTo(note, { x: 1300, rotation: 16 }, { x: 0, rotation: 2.5, duration: 0.7, ease: 'power3.out' }, 1.05)
        .add(() => c.stamp('SUBSTITUTE', { parent: note, x: 470, y: 412, size: 66, rot: -7, quiet: true }), 2.9);
    }

    /* ---------- DO · ASK · AI ---------- */
    function step3() {
      done(tl0); done(tl1); done(tl2);
      tl3 = gsap.timeline();
      if (clock) tl3.to(clock, { y: 1300, rotation: -40, duration: 0.7, ease: 'power3.in' }, 0);
      if (note) tl3.to(note, { y: 1300, rotation: 30, duration: 0.75, ease: 'power3.in' }, 0.06);
      if (t2) tl3.set(t2, { opacity: 0 }, 0);
      const defs = [
        { w: 'DO', n: '01', x: 470, top: 240, at: 0.35 },
        { w: 'ASK', n: '02', x: 960, top: 290, at: 1.45 },
        { w: 'AI', n: '03', x: 1450, top: 260, at: 3.0, red: true },
      ];
      tags = defs.map(d => {
        const wrap = el('div', 's02-tagw', root, '', `left:${d.x - 210}px;height:${d.top + 40}px;z-index:26`);
        el('div', 's02-str', wrap, '', `height:${d.top + 40 + 54}px`);
        const tag = el('div', 's02-tag' + (d.red ? ' red' : ''), wrap, `<div class="b"></div><div class="hole"></div><div class="w">${d.w}</div><div class="n">${d.n}</div>`, `top:${d.top + 40}px`);
        gsap.set(wrap, { y: -(d.top + 600) });
        gsap.set(tag, { transformPerspective: 1400, rotationY: -110 });
        tl3.to(wrap, { y: 0, duration: 0.55, ease: 'power3.out' }, d.at)
          .to(tag, { rotationY: 0, duration: 1.1, ease: 'back.out(1.6)' }, d.at + 0.05)
          .fromTo(wrap, { rotation: d.red ? -9 : 7 }, { rotation: 0, duration: 2.6, ease: 'elastic.out(1,.25)' }, d.at + 0.2);
        if (d.red) tl3.add(() => c.shake(6), d.at + 0.5);
        return wrap;
      });
    }

    return [
      { cue: 'Hey everybody!', hold: 9, run: step0 },
      { cue: 'Mr. Cancella', hold: 6, run: step1 },
      { cue: 'I only found out I was doing this last night', hold: 6, run: step2 },
      { cue: 'start doing things, start asking for things', hold: 6, run: step3 },
    ];
  });
})();
