/* 02 · Who I am (v2): HEY EVERYBODY slams in on a red field that collapses into a band, a punch press stamps RYAN
   out of a ticket and Ryan's real photo pops out of the stub; Mr. Cancella's real photo bursts out of his ticket
   (GOAT); a taped photo of his parents for "Yes, those ones."; night falls for "last night" (ringing clock, SUBSTITUTE); morning: DO · ASK · AI tags drop and sway. */
(() => {
  const css = `
  .s02{position:absolute;inset:0}
  .s02-panel{position:absolute;inset:0;background:#D33A2C;z-index:2;will-change:clip-path}
  .s02-hey{position:absolute;left:0;right:0;text-align:center;font-family:Archivo;font-weight:900;font-stretch:62%;line-height:.8;
    color:#FBF6EA;white-space:nowrap;letter-spacing:-.01em}
  .s02-hey span{display:inline-block;will-change:transform}
  .s02-tw{position:absolute;will-change:transform;filter:drop-shadow(0 34px 44px rgba(40,20,5,.3)) drop-shadow(0 4px 6px rgba(40,20,5,.16))}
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
  .s02-chads{position:absolute;inset:0;z-index:40;pointer-events:none;filter:drop-shadow(0 3px 2px rgba(70,50,20,.25))}
  .s02-chad{position:absolute;left:0;top:0;width:34px;height:34px;border-radius:50%;will-change:transform;
    background:radial-gradient(circle at 40% 34%,#fffdf6,#f3ead6 62%,#e0d3b6)}
  .s02-big{position:absolute;font-family:Archivo;font-weight:900;font-stretch:66%;line-height:.86;letter-spacing:.01em;white-space:nowrap}
  .s02-ser{position:absolute;font-family:'Bodoni Moda',Fraunces,serif;line-height:.9;letter-spacing:-.02em;white-space:nowrap}
  .s02-pop{position:absolute;display:block;transform-origin:50% 100%;will-change:transform;
    filter:drop-shadow(5px 0 0 #fffdf6) drop-shadow(-5px 0 0 #fffdf6) drop-shadow(0 -5px 0 #fffdf6) drop-shadow(0 24px 24px rgba(40,20,5,.28))}
  .s02-clock{position:absolute;width:520px;height:572px;will-change:transform;filter:drop-shadow(0 30px 40px rgba(0,0,0,.45))}
  .s02-note{position:absolute;width:900px;height:520px;border-radius:16px;background:linear-gradient(170deg,#fdf9f0,#f7efdc);
    box-shadow:0 40px 60px rgba(0,0,0,.45),0 4px 8px rgba(0,0,0,.2)}
  .s02-note:before{content:"";position:absolute;left:0;right:0;top:0;height:64px;border-radius:16px 16px 0 0;background:var(--red)}
  .s02-goat{position:absolute;width:330px;height:330px;margin:-165px 0 0 -165px;border-radius:50%;background:radial-gradient(circle at 38% 30%,#e5584a,#c4301f 70%);
    box-shadow:0 0 0 12px #FBF6EA,0 26px 40px rgba(40,10,5,.45);display:flex;align-items:center;justify-content:center}
  .s02-goat b{font-family:Archivo;font-weight:900;font-stretch:62%;font-size:150px;line-height:1;color:#FBF6EA;letter-spacing:.01em}
  .s02-star{position:absolute;width:10px;height:10px;border-radius:50%;background:#FBF6EA}
  .s02-moon{position:absolute;width:230px;height:230px;border-radius:50%;box-shadow:inset -46px 18px 0 0 #FBF6EA;transform:rotate(-20deg)}
  .s02-tagw{position:absolute;top:-40px;width:460px;transform-origin:50% 0;will-change:transform}
  .s02-tag{position:absolute;left:0;width:460px;height:580px;transform-origin:50% 0;
    filter:drop-shadow(0 34px 38px rgba(60,40,10,.25)) drop-shadow(0 3px 5px rgba(60,40,10,.14))}
  .s02-tag .b{position:absolute;inset:0;background:linear-gradient(170deg,#fdf9f0,#f6eedb);
    clip-path:polygon(22% 0,78% 0,100% 15%,100% 100%,0 100%,0 15%)}
  .s02-tag.red .b{background:linear-gradient(170deg,#dc4537,#c5301f)}
  .s02-tag.ink .b{background:linear-gradient(170deg,#2a2622,#141210)}
  .s02-tag .hole{position:absolute;left:206px;top:32px;width:48px;height:48px;border-radius:50%;background:#EFE7D6;
    box-shadow:inset 0 4px 5px rgba(60,40,10,.35),0 0 0 9px rgba(28,26,22,.12)}
  .s02-tag.red .hole,.s02-tag.ink .hole{box-shadow:inset 0 4px 5px rgba(0,0,0,.45),0 0 0 9px rgba(255,240,225,.28)}
  .s02-tag .w{position:absolute;left:0;right:0;top:170px;text-align:center;font-family:Archivo;font-weight:900;font-stretch:66%;font-size:250px;line-height:.86;color:var(--ink)}
  .s02-tag.red .w,.s02-tag.ink .w{color:var(--stock)}
  .s02-pol{position:absolute;padding:24px 24px 0;width:800px;background:linear-gradient(170deg,#fffdf7,#f6efde);will-change:transform;
    box-shadow:0 44px 60px rgba(40,20,5,.38),0 6px 10px rgba(40,20,5,.2)}
  .s02-pol img{display:block;width:800px;height:600px;object-fit:cover}
  .s02-pol .cap{height:124px;display:flex;align-items:center;justify-content:center;font-family:Archivo;font-weight:900;font-stretch:66%;
    font-size:86px;letter-spacing:.01em;color:var(--ink);white-space:nowrap}
  .s02-pol .tape{position:absolute;top:-26px;left:320px;width:200px;height:60px;background:rgba(240,226,190,.82);transform:rotate(-3deg);
    box-shadow:0 2px 3px rgba(60,40,10,.15)}
  .s02-str{position:absolute;left:228px;top:0;width:4px;background:linear-gradient(#5a5248,#2a2520);border-radius:2px}
  `;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  ['img/faces/ryan.png', 'img/faces/cancella.png', 'img/faces/parents.jpg'].forEach(src => { const i = new Image(); i.src = src; });

  /* 5x7 dot-matrix letters */
  const FONT = {
    R: ['11110', '10001', '10001', '11110', '10100', '10010', '10001'],
    Y: ['10001', '10001', '01010', '00100', '00100', '00100', '00100'],
    A: ['01110', '10001', '10001', '11111', '10001', '10001', '10001'],
    N: ['10001', '11001', '11001', '10101', '10011', '10011', '10001'],
  };
  const DOT = 34, PITCH = 44, LSTEP = 264;
  const FULL = 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)';
  const BAND = 'polygon(0% 62%, 100% 42%, 100% 76%, 0% 96%)';
  const GONE = 'polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)';

  DECK.addScene('Who I am', c => {
    const { el, R } = c;
    const root = el('div', 's02', c.world);
    let live = [];
    const track = t => { live.push(t); return t; };
    const finish = () => { live.forEach(t => { try { t.progress(1); } catch (e) { } }); live = []; };
    const drift = [];   // endless secondary motion, killed between steps
    const loop = t => { drift.push(t); return t; };
    const stopDrift = () => { drift.splice(0).forEach(t => t.kill()); gsap.killTweensOf(c.camF); };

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
    function frame(now) {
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
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
    function chad(x, y) {
      const b = Bodies.circle(x, y, 17, { restitution: 0.35, friction: 0.5, frictionAir: 0.012, density: 0.001 });
      Body.setVelocity(b, { x: R(-4, 4), y: R(-9, -3) });
      Body.setAngularVelocity(b, R(-0.3, 0.3));
      Composite.add(eng.world, b);
      const d = el('div', 's02-chad', chadLayer);
      d.style.transform = `translate(${x - 17}px,${y - 17}px)`;
      chads.push({ b, d });
    }

    /* ---------- the red field: HEY EVERYBODY!, then it collapses into a band ---------- */
    const panel = el('div', 's02-panel', root, '', `clip-path:${FULL}`);
    const hey1 = el('div', 's02-hey', panel, [...'HEY'].map(ch => `<span>${ch}</span>`).join(''), 'top:70px;font-size:560px');
    const hey2 = el('div', 's02-hey', panel, [...'EVERYBODY!'].map(ch => `<span>${ch}</span>`).join(''), 'top:560px;font-size:300px;color:#1C1A16');
    const heyL = [...hey1.children], heyL2 = [...hey2.children];

    /* ---------- ticket 1: RYAN ---------- */
    const T1 = { x: 210, y: 215, w: 1500, h: 600, px: 1170 };
    const t1 = el('div', 's02-tw', root, '', `left:${T1.x}px;top:${T1.y}px;width:${T1.w}px;height:${T1.h}px;z-index:20`);
    const f1 = el('div', 's02-face', t1, '', `--px:${T1.px}px`);
    el('div', 's02-perf', f1, '', `left:${T1.px - 2}px`);
    const word = 'RYAN', L0 = (T1.px - (3 * LSTEP + 4 * PITCH + DOT)) / 2, TOP0 = 70;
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
    const babson = el('div', 's02-big', f1, 'BABSON COLLEGE', `left:${L0 - 4}px;top:410px;font-size:132px;color:var(--ink)`);
    gsap.set(babson, { clipPath: 'inset(0 100% 0 0)' });
    // Ryan's real photo pops out of the stub
    const ryanImg = el('img', 's02-pop', t1, '', `left:${T1.px - 125}px;top:-70px;height:670px;width:auto;z-index:3;opacity:0`);
    ryanImg.src = 'img/faces/ryan.png';
    gsap.set(t1, { y: 1100 });

    // the punch die (shows the pins of the current letter)
    const die = el('div', 's02-die', root, '', 'z-index:30;opacity:0');
    function diePins(li) {
      die.querySelectorAll('i').forEach(i => i.remove());
      letters[li].holes.forEach(hh => el('i', '', die, '', `left:${hh.x - letters[li].x + 16}px;top:${hh.y - letters[li].y + 16}px`));
    }
    const dieAt = li => ({ x: T1.x + letters[li].x - 14, y: T1.y + letters[li].y - 14 });

    let t2, cImg, night, clock, note, goatEl, goatDone = false, par;

    /* ================= step 0: Hey everybody! ================= */
    function step0() {
      const tl = track(gsap.timeline());
      gsap.set([...heyL, ...heyL2], { opacity: 0 });
      heyL.forEach((s, i) => tl.fromTo(s, { opacity: 0, scale: 2.6, y: -60, rotation: R(-14, 14) },
        { opacity: 1, scale: 1, y: 0, rotation: 0, duration: 0.2, ease: 'power4.in' }, 0.05 + i * 0.13).add(() => c.shake(14), 0.25 + i * 0.13));
      tl.fromTo(heyL2, { opacity: 0, yPercent: 110 }, { opacity: 1, yPercent: 0, duration: 0.42, ease: 'power4.out', stagger: 0.035 }, 0.5)
        .fromTo(panel, { scale: 1.06 }, { scale: 1, duration: 1.4, ease: 'power2.out' }, 0)
        // the red field collapses into a diagonal band, letters fly off
        .to(heyL, { yPercent: -140, rotation: () => R(-20, 20), opacity: 0, duration: 0.45, ease: 'power3.in', stagger: 0.05 }, 1.55)
        .to(heyL2, { yPercent: 160, opacity: 0, duration: 0.4, ease: 'power3.in', stagger: 0.02 }, 1.55)
        .to(panel, { clipPath: BAND, duration: 0.85, ease: 'power4.inOut' }, 1.7)
        .fromTo(t1, { y: 1100, rotation: 9 }, { y: 0, rotation: -1.2, duration: 0.8, ease: 'power3.out' }, 1.95)
        .add(() => c.shake(12), 2.6);
      const P0 = 2.75;
      letters.forEach((L, li) => {
        const at = P0 + li * 0.46, p = dieAt(li);
        tl.add(() => diePins(li), at - 0.3);
        if (li === 0) tl.fromTo(die, { x: p.x, y: p.y - 80, scale: 1.5, opacity: 0, rotation: -4 }, { y: p.y - 30, scale: 1.2, opacity: 1, rotation: 0, duration: 0.28, ease: 'power3.out' }, at - 0.3);
        else tl.to(die, { x: p.x, y: p.y - 30, scale: 1.2, duration: 0.18, ease: 'power2.inOut' }, at - 0.2);
        tl.to(die, { y: p.y, scale: 1, duration: 0.08, ease: 'power4.in' }, at)
          .add(() => {
            c.shake(10);
            L.holes.forEach(hh => { gsap.set(hh.el, { scale: 1 }); chad(T1.x + hh.x + 17, T1.y + hh.y + 17); });
            gsap.fromTo(t1, { scaleY: 0.99 }, { scaleY: 1, duration: 0.25, ease: 'elastic.out(1,.4)' });
          }, at + 0.08)
          .to(die, { y: p.y - 30, scale: 1.2, duration: 0.14, ease: 'power2.out' }, at + 0.12);
      });
      const end = P0 + 3 * 0.46 + 0.25;
      tl.fromTo(c.camF, { x: 0, y: 0, scale: 1 }, { x: 240, y: 150, scale: 1.14, duration: 1.4, ease: 'power2.inOut' }, P0 - 0.6)
        .to(c.camF, { x: 0, y: 0, scale: 1, duration: 1.0, ease: 'power3.inOut' }, end + 0.05)
        .to(die, { y: '-=1000', rotation: 8, duration: 0.5, ease: 'power3.in' }, end)
        .to(babson, { clipPath: 'inset(0 0% 0 0)', duration: 0.6, ease: 'steps(14)' }, end + 0.35)
        .fromTo(ryanImg, { opacity: 0, scale: 0.1, y: 120, rotation: -14 }, { opacity: 1, scale: 1, y: 0, rotation: 2, duration: 0.75, ease: 'back.out(1.9)' }, end + 0.55)
        .add(() => c.shake(8), end + 0.8);
      // "the number one school in the world for entrepreneurship"
      c.at(8.2, () => c.stamp('#1 FOR ENTREPRENEURSHIP', { parent: t1, x: 560, y: 552, size: 70, rot: -4, quiet: true }));
      // never still: Ryan bobs, camera breathes
      c.at(end + 1.4, () => {
        loop(gsap.to(ryanImg, { rotation: -2, y: -8, duration: 2.2, ease: 'sine.inOut', yoyo: true, repeat: -1 }));
        loop(gsap.to(c.camF, { scale: 1.045, x: -30, y: -12, duration: 14, ease: 'sine.inOut', yoyo: true, repeat: -1 }));
      });
    }

    /* ================= step 0b: "Yes, those ones." (Mr. & Mrs. Cokerdem) ================= */
    let parStamps = [];
    const pStamp = (t, o) => { const e = c.stamp(t, o); e.style.zIndex = 28; e.style.mixBlendMode = 'normal'; e.style.filter = 'none'; parStamps.push(e); };
    function stepParents() {
      finish(); stopDrift();
      par = el('div', 's02-pol', root, '<div class="tape"></div><img src="img/faces/parents.jpg" alt=""><div class="cap">MR. &amp; MRS. COKERDEM</div>',
        'left:170px;top:150px;z-index:26');
      const tl = track(gsap.timeline());
      tl.to(t1, { x: 2300, y: 120, rotation: 14, duration: 0.6, ease: 'power3.in' }, 0)
        .to(panel, { clipPath: FULL, duration: 0.7, ease: 'power4.inOut' }, 0.05)
        .to(c.camF, { x: 0, y: 0, scale: 1, duration: 0.8, ease: 'power3.out' }, 0)
        .fromTo(par, { x: -1400, y: 240, rotation: -26 }, { x: 0, y: 0, rotation: -4, duration: 0.8, ease: 'power3.out' }, 0.3)
        .add(() => c.shake(12), 1.05)
        .add(() => pStamp('YES,<br>THOSE ONES.', { parent: root, x: 1480, y: 450, size: 120, rot: -8, color: '#FBF6EA' }), 1.4);
      // "Please go easy on them."
      c.at(3.4, () => { if (par && par.isConnected) pStamp('GO EASY ON THEM', { parent: root, x: 1480, y: 780, size: 66, rot: 5, color: '#FBF6EA', quiet: true }); });
      c.at(2.2, () => { if (par && par.isConnected) loop(gsap.to(par, { rotation: -3, y: -10, duration: 2.6, ease: 'sine.inOut', yoyo: true, repeat: -1 })); });
    }

    /* ================= step 1: Mr. Cancella ================= */
    function step1() {
      finish(); stopDrift();
      if (par) {
        gsap.set(t1, { autoAlpha: 0 });
        gsap.killTweensOf(par); gsap.to(par, { x: -2200, y: -260, rotation: -34, duration: 0.65, ease: 'power3.in' });
        parStamps.splice(0).forEach(e => gsap.to(e, { opacity: 0, duration: 0.25, onComplete: () => e.remove() }));
      }
      gsap.killTweensOf(die); gsap.set(die, { opacity: 0 });
      t2 = el('div', 's02-tw', root, '', 'left:150px;top:250px;width:1620px;height:640px;z-index:22');
      const f2 = el('div', 's02-face', t2, '', '--px:1000px');
      el('div', 's02-perf', f2, '', 'left:998px');
      const mr = el('div', 's02-ser', f2, 'Mr.', 'left:92px;top:66px;font-size:140px;font-weight:600;color:var(--red)');
      const nm = el('div', 's02-ser', f2, 'Cancella', 'left:80px;top:205px;font-size:230px;font-weight:600');
      const tk = el('div', 's02-big', f2, 'TOKYO <span style="font-family:\'Hiragino Mincho ProN\',serif;font-stretch:100%;font-weight:600;color:var(--red)">東京</span>', 'left:92px;top:470px;font-size:120px;color:var(--ink)');
      cImg = el('img', 's02-pop', t2, '', 'left:930px;top:-230px;height:870px;width:auto;z-index:3');
      cImg.src = 'img/faces/cancella.png';
      gsap.set(tk, { clipPath: 'inset(0 100% 0 0)' });
      const tl = track(gsap.timeline());
      tl.to(t1, { x: -2100, y: -160, rotation: -26, duration: 0.7, ease: 'power3.in' }, 0)
        .to(panel, { clipPath: FULL, duration: 0.7, ease: 'power4.inOut' }, 0.05)
        .fromTo(t2, { x: 2000, y: 80, rotation: 16 }, { x: 0, y: 0, rotation: 1.2, duration: 0.8, ease: 'power3.out' }, 0.3)
        .add(() => c.shake(10), 1.0)
        .fromTo([mr, nm], { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.5, ease: 'power3.out', stagger: 0.1 }, 0.75)
        .fromTo(cImg, { scale: 0.05, y: 200, rotation: 18 }, { scale: 1, y: 0, rotation: -2, duration: 0.8, ease: 'back.out(1.7)' }, 1.05)
        .add(() => c.shake(9), 1.4)
        .fromTo(c.camF, { scale: 1.12, x: -120, y: 40 }, { scale: 1, x: 0, y: 0, duration: 1.6, ease: 'power3.out' }, 0.3);
      // "back when I lived in Tokyo"
      c.at(4.2, () => track(gsap.to(tk, { clipPath: 'inset(0 0% 0 0)', duration: 0.55, ease: 'steps(9)' })));
      c.at(2.4, () => {
        loop(gsap.to(cImg, { rotation: 1.5, y: -10, duration: 2.4, ease: 'sine.inOut', yoyo: true, repeat: -1 }));
        loop(gsap.to(c.camF, { scale: 1.05, x: 40, y: 10, duration: 12, ease: 'sine.inOut', yoyo: true, repeat: -1 }));
      });
      c.at(11.5, goat);
    }
    function goat() {
      if (goatDone || !t2) return; goatDone = true;
      const s = el('div', 's02-goat', root, '<b>GOAT</b>', 'left:1135px;top:835px;z-index:30');
      gsap.fromTo(s, { scale: 3.2, rotation: 40, opacity: 0 }, { scale: 1, rotation: -12, opacity: 1, duration: 0.24, ease: 'power4.in', onComplete: () => c.shake(36) });
      loop(gsap.to(s, { rotation: -8, scale: 1.04, duration: 1.4, yoyo: true, repeat: -1, ease: 'sine.inOut', delay: 0.6 }));
      goatEl = s;
      c.scraps({ pts: [[1440, 700], [1200, 640]], n: 30, color: '#FBF6EA', power: 1.2 });
      gsap.fromTo(cImg, { scale: 1.12 }, { scale: 1, duration: 0.6, ease: 'elastic.out(1,.4)' });
    }

    /* ================= step 2: last night ================= */
    function step2() {
      finish(); stopDrift();
      let lag = 0;
      if (t2 && !goatDone) { goat(); lag = 1.1; }    // he said GOAT before the timer: slam it on the tap, then move on
      night = el('div', 'abs', root, '', 'inset:0;background:#15120F;z-index:21;clip-path:inset(0 0 100% 0)');
      const stars = [...Array(34)].map(() => el('div', 's02-star', night, '', `left:${R(40, 1880)}px;top:${R(30, 1040)}px;transform:scale(${R(0.4, 1.3)})`));
      const moon = el('div', 's02-moon', night, '', 'left:1560px;top:60px');
      clock = el('div', 's02-clock', root, `<svg width="520" height="572" viewBox="0 0 520 572">
        <g fill="#0d0b09"><rect x="120" y="470" width="34" height="86" rx="14" transform="rotate(28 137 470)"/><rect x="366" y="470" width="34" height="86" rx="14" transform="rotate(-28 383 470)"/></g>
        <g><circle cx="128" cy="118" r="78" fill="#B8301F"/><path d="M60 118 A68 68 0 0 1 196 118" fill="#c93a2a"/></g>
        <g><circle cx="392" cy="118" r="78" fill="#B8301F"/><path d="M324 118 A68 68 0 0 1 460 118" fill="#c93a2a"/></g>
        <rect x="246" y="58" width="28" height="60" rx="8" fill="#0d0b09"/>
        <circle cx="260" cy="306" r="222" fill="#D33A2C"/>
        <circle cx="260" cy="306" r="222" fill="none" stroke="rgba(0,0,0,.12)" stroke-width="6"/>
        <circle cx="260" cy="306" r="184" fill="#FBF6EA"/>
        <g stroke="#1C1A16" stroke-linecap="round">${[...Array(12)].map((_, i) => `<line x1="260" y1="${i % 3 ? 140 : 132}" x2="260" y2="${i % 3 ? 158 : 168}" stroke-width="${i % 3 ? 5 : 9}" transform="rotate(${i * 30} 260 306)"/>`).join('')}</g>
        <g class="hr"><line x1="260" y1="306" x2="260" y2="214" stroke="#1C1A16" stroke-width="16" stroke-linecap="round"/></g>
        <g class="mn"><line x1="260" y1="306" x2="260" y2="160" stroke="#1C1A16" stroke-width="10" stroke-linecap="round"/></g>
        <g class="sc"><line x1="260" y1="330" x2="260" y2="146" stroke="#D33A2C" stroke-width="4" stroke-linecap="round"/></g>
        <circle cx="260" cy="306" r="16" fill="#D33A2C"/>
        <g class="rings" stroke="#FBF6EA" stroke-width="8" stroke-linecap="round" fill="none" opacity="0">
          <path d="M30 60 L0 34"/><path d="M22 110 L-14 106"/><path d="M60 22 L44 -10"/>
          <path d="M490 60 L520 34"/><path d="M498 110 L534 106"/><path d="M460 22 L476 -10"/></g>
      </svg>`, 'left:170px;top:230px;z-index:24;transform-origin:50% 100%');
      note = el('div', 's02-note', root, `
        <div class="s02-ser" style="left:60px;top:100px;font-size:180px;font-style:italic;font-weight:400">last</div>
        <div class="s02-ser" style="left:330px;top:235px;font-size:180px;font-style:italic;font-weight:400">night.</div>`,
        'left:860px;top:250px;z-index:25');
      const svg = clock.querySelector('svg');
      const hr = svg.querySelector('.hr'), mn = svg.querySelector('.mn'), sc = svg.querySelector('.sc'), rings = svg.querySelector('.rings');
      gsap.set(clock, { y: -1300 }); gsap.set(note, { x: 1400 });
      const tl = track(gsap.timeline({ delay: lag }));
      if (t2) tl.to(t2, { x: 1800, y: -600, rotation: 32, duration: 0.7, ease: 'power3.in' }, 0);
      if (goatEl) tl.to(goatEl, { x: 1600, y: -700, rotation: 60, duration: 0.7, ease: 'power3.in' }, 0.04);
      tl.to(night, { clipPath: 'inset(0 0 0% 0)', duration: 0.75, ease: 'power3.inOut' }, 0.15)
        .fromTo(stars, { opacity: 0 }, { opacity: 0.9, duration: 0.3, stagger: 0.015 }, 0.6)
        .fromTo(moon, { y: 300, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, ease: 'power3.out' }, 0.6)
        .fromTo(clock, { y: -1300, rotation: -20 }, { y: 0, rotation: -4, duration: 0.65, ease: 'power3.in' }, 0.45)
        .add(() => c.shake(28), 1.1)
        .fromTo(clock, { scaleY: 0.84, scaleX: 1.1 }, { scaleY: 1, scaleX: 1, duration: 0.6, ease: 'elastic.out(1,.35)' }, 1.1)
        .fromTo(hr, { rotation: -720, svgOrigin: '260 306' }, { rotation: 353, svgOrigin: '260 306', duration: 1.4, ease: 'power3.out' }, 1.1)
        .fromTo(mn, { rotation: -2160, svgOrigin: '260 306' }, { rotation: 282, svgOrigin: '260 306', duration: 1.4, ease: 'power3.out' }, 1.1)
        .to(rings, { opacity: 1, duration: 0.05 }, 1.5)
        .fromTo(clock, { rotation: -7 }, { rotation: 3, duration: 0.05, repeat: 23, yoyo: true, ease: 'none' }, 1.5)
        .to(rings, { opacity: 0, duration: 0.05, repeat: 11, yoyo: true }, 1.55)
        .to(clock, { rotation: -4, duration: 0.3, ease: 'power2.out' }, 2.72)
        .to(rings, { opacity: 0, duration: 0.1 }, 2.72)
        .fromTo(note, { x: 1400, rotation: 18 }, { x: 0, rotation: 2.5, duration: 0.7, ease: 'power3.out' }, 1.25)
        .add(() => c.shake(8), 1.8)
        // "when a spot opened up on today's schedule"
        .add(() => c.stamp('LAST MINUTE', { parent: note, x: 450, y: 452, size: 92, rot: -6, quiet: true }), 3.4);
      loop(gsap.fromTo(sc, { rotation: 0, svgOrigin: '260 306' }, { rotation: 360, svgOrigin: '260 306', duration: 60, ease: 'steps(60)', repeat: -1 }));
      c.at(lag + 3, () => {
        stars.forEach(s => loop(gsap.to(s, { opacity: R(0.15, 0.5), duration: R(0.6, 1.8), yoyo: true, repeat: -1, ease: 'sine.inOut', delay: R(0, 2) })));
        loop(gsap.to(moon, { y: -14, duration: 3, yoyo: true, repeat: -1, ease: 'sine.inOut' }));
        loop(gsap.to(note, { rotation: 1, y: -10, duration: 3.4, yoyo: true, repeat: -1, ease: 'sine.inOut' }));
        loop(gsap.to(c.camF, { scale: 1.04, x: 20, duration: 12, yoyo: true, repeat: -1, ease: 'sine.inOut' }));
      });
      // "I didn't really sleep": the alarm goes off again
      [7.5, 14].forEach(t => c.at(lag + t, () => {
        if (!clock.isConnected) return;
        const r = gsap.timeline();
        r.to(rings, { opacity: 1, duration: 0.05 }).fromTo(clock, { rotation: -7 }, { rotation: 3, duration: 0.05, repeat: 15, yoyo: true, ease: 'none' }, 0)
          .to(rings, { opacity: 0, duration: 0.05, repeat: 7, yoyo: true }, 0.05).to(clock, { rotation: -4, duration: 0.3 }).to(rings, { opacity: 0, duration: 0.1 }, '<');
        loop(r); c.shake(6);
      }));
    }

    /* ================= step 3: DO · ASK · AI ================= */
    function step3() {
      finish(); stopDrift();
      const tl = track(gsap.timeline());
      if (clock) tl.to(clock, { y: 1400, rotation: -40, duration: 0.7, ease: 'power3.in' }, 0);
      if (note) tl.to(note, { y: 1400, rotation: 30, duration: 0.75, ease: 'power3.in' }, 0.06);
      if (night) tl.to(night, { clipPath: 'inset(100% 0 0% 0)', duration: 0.8, ease: 'power3.inOut' }, 0.15);
      if (t2) tl.set(t2, { opacity: 0 }, 0);
      tl.set(t1, { opacity: 0 }, 0).to(panel, { clipPath: GONE, duration: 0.7, ease: 'power3.inOut' }, 0.1)
        .to(c.camF, { scale: 1, x: 0, y: 0, duration: 0.6 }, 0);
      const defs = [
        { w: 'DO', x: 450, top: 210, at: 0.3 },
        { w: 'ASK', x: 960, top: 260, at: 1.35, ink: true },
        { w: 'AI', x: 1470, top: 230, at: 2.9, red: true },
      ];
      const wraps = defs.map(d => {
        const wrap = el('div', 's02-tagw', root, '', `left:${d.x - 230}px;height:${d.top + 40}px;z-index:26`);
        el('div', 's02-str', wrap, '', `height:${d.top + 40 + 58}px`);
        const tag = el('div', 's02-tag' + (d.red ? ' red' : d.ink ? ' ink' : ''), wrap, `<div class="b"></div><div class="hole"></div><div class="w">${d.w}</div>`, `top:${d.top + 40}px`);
        gsap.set(wrap, { y: -(d.top + 700) });
        gsap.set(tag, { transformPerspective: 1400, rotationY: -110 });
        tl.to(wrap, { y: 0, duration: 0.5, ease: 'power3.out' }, d.at)
          .to(tag, { rotationY: 0, duration: 1.1, ease: 'back.out(1.6)' }, d.at + 0.05)
          .fromTo(wrap, { rotation: d.red ? -10 : 8 }, { rotation: 0, duration: 2.4, ease: 'elastic.out(1,.25)' }, d.at + 0.2)
          .add(() => c.shake(d.red ? 12 : 6), d.at + 0.45);
        return wrap;
      });
      c.at(5.5, () => {
        wraps.forEach((w, i) => loop(gsap.to(w, { rotation: i % 2 ? -2.2 : 2.2, duration: 1.8 + i * 0.3, yoyo: true, repeat: -1, ease: 'sine.inOut' })));
        loop(gsap.to(c.camF, { scale: 1.04, y: 10, duration: 10, yoyo: true, repeat: -1, ease: 'sine.inOut' }));
      });
    }

    return [
      { cue: 'Hey everybody!', hold: 10, run: step0 },
      { cue: 'Yes, those ones', hold: 5, run: stepParents },
      { cue: 'Mr. Cancella', hold: 13, run: step1 },
      { cue: 'I only found out I was doing this last night', hold: 7, run: step2 },
      { cue: 'start doing things, start asking for things', hold: 7, run: step3 },
    ];
  });
})();
