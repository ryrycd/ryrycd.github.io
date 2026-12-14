/* 12 — GOFUNDME: flights + house PAID, four price tags swing, four Claudes type in sync, $713 vs $706, red flood $0, Florida photos dealt. */
(() => {
  const R = gsap.utils.random;
  const css = `
  .s12-pass{position:absolute;width:820px;height:300px;background:#FBF6EA;border-radius:16px;box-shadow:0 30px 44px rgba(60,40,10,.2),0 3px 6px rgba(60,40,10,.12);overflow:hidden}
  .s12-pass:before{content:"";position:absolute;left:0;top:0;bottom:0;width:22px;background:#D33A2C}
  .s12-pass:after{content:"";position:absolute;right:170px;top:16px;bottom:16px;border-left:3px dotted #d6cbb4}
  .s12-pass .k{position:absolute;left:62px;top:30px;font:900 52px Archivo;font-stretch:70%;letter-spacing:.04em;color:#D33A2C}
  .s12-pass .v{position:absolute;left:58px;top:110px;font:500 130px/1 Fraunces;font-variation-settings:"opsz" 144;letter-spacing:-.04em;color:#1C1A16}
  .s12-pass .s{position:absolute;right:20px;top:70px;width:140px;text-align:center;font:900 40px/1.1 Archivo;font-stretch:70%;color:#8E8574}
  .s12-tag{position:absolute;width:190px;height:250px;transform-origin:95px -120px}
  .s12-tag .str{position:absolute;left:94px;top:-120px;width:2px;height:140px;background:#8E8574}
  .s12-tag .body{position:absolute;inset:0;background:#F3E3C3;border-radius:14px 14px 18px 18px;clip-path:polygon(28% 0,72% 0,100% 18%,100% 100%,0 100%,0 18%);box-shadow:inset 0 -4px 0 rgba(120,90,40,.1)}
  .s12-tag .hole{position:absolute;left:83px;top:14px;width:24px;height:24px;border-radius:50%;background:#EFE7D6;box-shadow:inset 0 2px 3px rgba(60,40,10,.25)}
  .s12-tag .n{position:absolute;left:0;right:0;top:56px;text-align:center;font:900 40px Archivo;font-stretch:72%;letter-spacing:.06em;color:#1C1A16}
  .s12-tag .p{position:absolute;left:0;right:0;top:110px;text-align:center;font:900 110px/1 Archivo;font-stretch:70%;font-variation-settings:"opsz" 144;letter-spacing:-.05em;color:#D33A2C}
  .s12-line{position:absolute;left:1000px;right:30px;top:300px;height:3px;background:#8E8574;border-radius:2px}
  .s12-goal{position:absolute;left:160px;top:50px;width:1600px}
  .s12-goal .t{display:flex;justify-content:space-between;align-items:flex-end;margin-bottom:16px}
  .s12-goal .t b{font:400 92px/1 Fraunces;font-variation-settings:"opsz" 144;letter-spacing:-.05em;color:#1C1A16}
  .s12-goal .t span{font:800 44px Archivo;font-stretch:80%;color:#02A95C}
  .s12-goal .t i{font:italic 300 52px Fraunces;color:#8E8574;letter-spacing:-.02em}
  .s12-goal .bar{position:relative;height:54px;border-radius:30px;background:#FBF6EA;box-shadow:inset 0 0 0 4px #1C1A16,0 14px 24px rgba(60,40,10,.14);overflow:hidden}
  .s12-goal .fill{position:absolute;left:0;top:0;bottom:0;width:0;background:#02A95C;border-radius:30px 0 0 30px;box-shadow:inset 0 -6px 0 rgba(0,0,0,.12)}
  .s12-lap{position:absolute;width:400px;height:290px;filter:drop-shadow(0 22px 26px rgba(60,40,10,.2))}
  .s12-lap .lid{position:absolute;left:28px;top:0;width:344px;height:252px;background:#E3D8C2;border-radius:16px 16px 4px 4px;box-shadow:inset 0 0 0 2px rgba(110,90,60,.18)}
  .s12-lap .scr{position:absolute;left:14px;right:14px;top:18px;bottom:16px;background:#FFFDF7;border-radius:6px;overflow:hidden;padding:18px 18px}
  .s12-lap .txt{font:italic 400 23px/1.18 Fraunces;color:#1C1A16;letter-spacing:-.01em}
  .s12-lap .caret{display:inline-block;width:2px;height:22px;background:#D33A2C;vertical-align:-4px;margin-left:2px;animation:s12blink .9s steps(1) infinite}
  .s12-lap .base{position:absolute;left:0;top:250px;width:400px;height:26px;background:linear-gradient(#E9DFCA,#D2C5AB);clip-path:polygon(4% 0,96% 0,100% 70%,98% 100%,2% 100%,0 70%)}
  .s12-lap .who{position:absolute;left:0;right:0;top:300px;text-align:center;font:600 14px Inter;letter-spacing:.24em;text-transform:uppercase;color:#8E8574}
  .s12-lap .who.me{color:#D33A2C}
  @keyframes s12blink{50%{opacity:0}}
  .s12-rc{position:absolute;width:530px;background:#FFFDF7;font:600 34px ui-monospace,Menlo,monospace;color:#2a2622;padding:34px 34px 46px;
    box-shadow:0 30px 44px rgba(60,40,10,.2),0 3px 6px rgba(60,40,10,.1);
    -webkit-mask:linear-gradient(#000,#000) top/100% calc(100% - 14px) no-repeat,conic-gradient(from 135deg at 50% 0,#000 90deg,#0000 0) bottom/22px 14px repeat-x}
  .s12-rc .c{text-align:center}
  .s12-rc .h{font-weight:800;font-size:44px;letter-spacing:.02em}
  .s12-rc .sm{font-size:28px;letter-spacing:.08em;color:#8E8574;margin-top:6px}
  .s12-rc .rule{border-top:3px dashed #c9bfae;margin:22px 0}
  .s12-rc .ln{display:flex;justify-content:space-between;margin:12px 0}
  .s12-rc .tot{font:500 150px/1 'Bodoni Moda';font-variation-settings:"opsz" 144;letter-spacing:-.05em;text-align:center;margin-top:8px}
  .s12-ghost{position:absolute;width:530px;height:700px;border:4px dashed #b9ad95;border-radius:8px}
  .s12-ghost .k{position:absolute;left:20px;right:20px;top:110px;text-align:center;font:900 52px/1.05 Archivo;font-stretch:70%;color:#8E8574}
  .s12-ghost .q{position:absolute;left:0;right:0;top:300px;text-align:center;font:400 160px/1 Fraunces;font-variation-settings:"opsz" 144;color:#D33A2C;letter-spacing:-.02em}
  .s12-phone{position:absolute;background:#fff;padding:14px;border-radius:26px;box-shadow:0 30px 44px rgba(60,40,10,.22),0 3px 6px rgba(60,40,10,.12)}
  .s12-phone div{width:100%;height:100%;border-radius:16px;background:url(img/s12/gofundme-713.jpg) center top/cover}
  .s12-pol{position:absolute;background:#fff;padding:14px 14px 62px;box-shadow:0 26px 40px rgba(40,10,5,.35),0 3px 6px rgba(40,10,5,.2)}
  .s12-pol div{width:100%;height:100%;background-size:cover;background-position:center}
  .s12-pol p{position:absolute;left:0;right:0;bottom:8px;margin:0;text-align:center;font:italic 500 44px 'Bodoni Moda';color:#3b362e}
  .s12-zero{position:absolute;left:0;right:0;top:120px;text-align:center;font:400 620px/1 Fraunces;font-variation-settings:"opsz" 144;letter-spacing:-.06em;color:#FBF6EA;z-index:30}
  `;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  const TXT = "We're seven Babson students helping a Babson grad's tiki boat in Sarasota…";

  DECK.addScene('GoFundMe', c => {
    let cur = [];
    const settle = () => { const a = cur; cur = []; a.forEach(t => { try { t.progress(1); } catch (e) { } }); };
    const T = o => { const t = gsap.timeline(o); cur.push(t); return t; };
    const swings = [];
    c.onClear(() => swings.forEach(s => s.kill()));

    /* step 0: what was paid, what wasn't */
    const pass1 = c.el('div', 's12-pass', c.world, '<div class="k">FLIGHTS</div><div class="v">BOS → SRQ</div>', 'left:90px;top:150px;opacity:0');
    const pass2 = c.el('div', 's12-pass', c.world, '<div class="k">THE HOUSE</div><div class="v">Sarasota</div>', 'left:150px;top:560px;opacity:0');
    const line = c.el('div', 's12-line', c.world, '', 'opacity:0');
    const tags = ['CAR', 'GAS', 'FOOD', 'CAMERAS'].map((n, i) =>
      c.el('div', 's12-tag', c.world, `<div class="str"></div><div class="body"></div><div class="hole"></div><div class="n">${n}</div><div class="p">$?</div>`,
        `left:${1010 + i * 225}px;top:${430 + (i % 2) * 70}px;opacity:0`));

    /* step 1: four Claudes + goal bar */
    const goal = c.el('div', 's12-goal', c.world,
      `<div class="t"><div><span>GoFundMe</span><br><b class="amt">$0</b></div><i>goal $2,500</i></div><div class="bar"><div class="fill"></div></div>`, 'opacity:0');
    const amt = goal.querySelector('.amt'), fill = goal.querySelector('.fill');
    const who = ["Ryan's Claude", "Teammate's Claude", "Teammate's Claude", "Teammate's Claude"];
    const asks = ['Write our GoFundMe story', 'Who should we send it to?', 'Make it impossible to say no', 'What should our goal be?'];
    const answers = ["We're seven Babson students helping a Babson grad's tiki boat business in Sarasota, Florida…",
      'Start with family, then coaches, then every Babson alum you know. Here are 40 names…',
      'Show the boat, show the seven of you, and say exactly where every dollar goes…',
      'Aim for $2,500. A bigger ask makes more people want to help…'];
    const cwLayer = c.el('div', 'abs', c.world, '', 'inset:0;z-index:5');
    const SC = 0.4, pos = [[222, 290], [1010, 290], [222, 680], [1010, 680]];
    const cws = [], tagsC = [];
    const laps = pos.map(([x, y], i) => {
      const w = c.el('div', 'abs', cwLayer, '', `left:${x}px;top:${y}px;width:${1720 * SC}px;height:${960 * SC}px;opacity:0`);
      const cw = DECK.claudeWindow(c, { parent: w, x: 0, y: 0, w: 1720, h: 960, started: true });
      gsap.set(cw.root, { scale: SC, transformOrigin: '0 0' });
      cws.push(cw);
      tagsC.push(c.el('div', 'abs', w, who[i], `left:${i % 2 ? 'auto' : '-24px'};${i % 2 ? 'right:-24px' : ''};top:-24px;z-index:5;background:${i ? '#FBF6EA' : '#D97757'};color:${i ? '#1C1A16' : '#fff'};
        padding:10px 26px 12px;font:900 48px/1 Archivo;font-stretch:72%;box-shadow:0 10px 20px rgba(60,40,10,.25);transform:rotate(${i % 2 ? 3 : -3}deg)`));
      return w;
    });
    const lapT = [];

    /* step 2/3: receipts */
    const phone = c.el('div', 's12-phone', c.world, '<div></div>', 'left:80px;top:250px;width:390px;height:820px;opacity:0');
    const rc1 = c.el('div', 's12-rc', c.world,
      `<div class="c h">GOFUNDME</div><div class="c sm">RAISED FOR THE TRIP</div><div class="rule"></div>
       <div class="ln"><span>CLAUDES</span><span>4</span></div><div class="ln"><span>GOAL</span><span>$2,500</span></div>
       <div class="rule"></div><div class="c sm">RAISED</div><div class="tot r1">$713</div>`,
      'left:560px;top:300px;opacity:0');
    const ghost = c.el('div', 's12-ghost', c.world, '<div class="k">THE WHOLE TRIP COST</div><div class="q">$???</div>', 'left:1240px;top:300px;opacity:0');
    const rc2 = c.el('div', 's12-rc', c.world,
      `<div class="c h">THE TRIP</div><div class="c sm">SARASOTA, FLORIDA</div><div class="rule"></div>
       <div class="ln"><span>RENTAL CAR</span><span>✓</span></div><div class="ln"><span>GAS</span><span>✓</span></div>
       <div class="ln"><span>FOOD</span><span>✓</span></div><div class="ln"><span>CAMERAS</span><span>✓</span></div>
       <div class="rule"></div><div class="c sm">TOTAL</div><div class="tot r2">$706</div>`,
      'left:1240px;top:300px;opacity:0');
    const r1 = rc1.querySelector('.r1'), r2 = rc2.querySelector('.r2');

    /* step 4: flood, $0, photos */
    const zero = c.el('div', 's12-zero', c.world, '$0', 'opacity:0');
    const photos = [
      ['airport-gate-all-seven', 'The gate'], ['plane-cabin-all-seven', 'The plane'], ['sarasota-airport-sign-all-seven', 'Sarasota'],
      ['car-selfie-all-seven', 'The car'], ['tiki-dock-hero-wa', 'The boat'], ['tiki-rail-closeup', 'With Stephen'], ['tiki-dock-banner', 'Barefoot Tiki']];
    const spots = [[330, 470], [760, 440], [1190, 470], [1620, 450], [540, 820], [970, 840], [1400, 815]];
    const pols = photos.map(([f, cap], i) => c.el('div', 's12-pol', c.world, `<div style="background-image:url(img/s12/${f}.jpg)"></div><p>${cap}</p>`,
      `left:${spots[i][0] - 210}px;top:${spots[i][1] - 175}px;width:420px;height:362px;opacity:0;z-index:${40 + i}`));

    let floodEl = null;
    return [
      { cue: 'So our flights and our house were paid for', hold: 8, run() {
          settle();
          const tl = T();
          tl.fromTo(pass1, { opacity: 0, x: -900, rotation: -14 }, { opacity: 1, x: 0, rotation: -4, duration: 0.7, ease: 'power3.out' }, 0.1)
            .fromTo(pass2, { opacity: 0, x: -900, rotation: 10 }, { opacity: 1, x: 0, rotation: 3, duration: 0.7, ease: 'power3.out' }, 0.3)
            .add(() => { c.stamp('PAID', { x: 800, y: 420, size: 130, rot: -10 }).style.zIndex = 20; }, 1.2)
            .add(() => { c.stamp('PAID', { x: 860, y: 830, size: 130, rot: -6 }).style.zIndex = 20; }, 1.6)
            .fromTo(line, { opacity: 0, scaleX: 0, transformOrigin: '0 50%' }, { opacity: 1, scaleX: 1, duration: 0.6, ease: 'power3.out' }, 2.3)
            .fromTo(tags, { opacity: 0, y: -500, scale: 1.08 }, { opacity: 1, y: 0, scale: 1.08, duration: 0.6, ease: 'power3.in', stagger: 0.16 }, 2.6)
            .add(() => {
              tags.forEach((t, i) => {
                gsap.fromTo(t, { rotation: R(14, 24) * (i % 2 ? 1 : -1) }, { rotation: 0, duration: 2.6, ease: 'elastic.out(1.1,.18)' });
                swings.push(gsap.to(t, { rotation: R(1.5, 3) * (i % 2 ? -1 : 1), duration: R(1.6, 2.2), yoyo: true, repeat: -1, ease: 'sine.inOut', delay: 2.6 }));
              });
            }, 3.15);
        } },
      { cue: "three of my teammates' Claudes", hold: 9, run() {
          settle(); swings.forEach(s => s.kill());
          const tl = T();
          c.world.querySelectorAll('.stamp').forEach(s => tl.to(s, { opacity: 0, duration: 0.2, onComplete: () => s.remove() }, 0));
          tl.to([pass1, pass2], { x: -1200, rotation: -20, duration: 0.6, ease: 'power3.in', stagger: 0.06 }, 0)
            .to(tags, { y: -1400, rotation: () => R(-30, 30), duration: 0.6, ease: 'power3.in', stagger: 0.05 }, 0)
            .to(line, { opacity: 0, duration: 0.3 }, 0.3)
            .fromTo(goal, { opacity: 0, y: -60 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, 0.6)
            .fromTo(laps, { opacity: 0, y: 700, rotationX: 50, rotation: () => R(-8, 8) }, { opacity: 1, y: 0, rotationX: 0, rotation: () => R(-1.2, 1.2), duration: 0.8, ease: 'power4.out', stagger: 0.14 }, 0.7)
            .add(() => { cws.forEach((cw, i) => { if (!cw._u) { cw._u = cw.user(asks[i], { size: 76 }); } }); }, 1.1)
            .add(() => { cws.forEach((cw, i) => { if (!cw._r) { cw._r = cw.reply(answers[i], { size: 80, dur: 4.2, delay: i * 0.25 }); } }); }, 1.8)
            .to(laps, { y: -10, duration: 0.5, yoyo: true, repeat: 9, ease: 'sine.inOut', stagger: 0.12 }, 2.0)
            .to(fill, { width: '6%', duration: 4.5, ease: 'power1.inOut' }, 2.0)
            .to({ v: 0 }, { v: 150, duration: 4.5, ease: 'power1.inOut', onUpdate() { amt.textContent = '$' + Math.round(this.targets()[0].v); } }, 2.0);
        } },
      { cue: 'We raised seven hundred and thirteen dollars', hold: 9, run() {
          settle();
          c.world.querySelectorAll('.stamp').forEach(s => s.remove());
          const tl = T();
          cws.forEach(cw => cw.settle());
          tl.to(laps, { y: 1000, rotation: () => R(-12, 12), duration: 0.6, ease: 'power3.in', stagger: 0.05 }, 0)
            .to(fill, { width: '28.5%', duration: 1.3, ease: 'power3.out' }, 0.3)
            .to({ v: 150 }, { v: 713, duration: 1.3, ease: 'power3.out', onUpdate() { amt.textContent = '$' + Math.round(this.targets()[0].v); } }, 0.3)
            .fromTo(phone, { opacity: 1, y: 900, rotation: -12 }, { y: 0, rotation: -5, duration: 0.7, ease: 'power3.out' }, 0.7)
            .fromTo(rc1, { opacity: 1, y: -1100, rotation: 14 }, { y: 0, rotation: -2.5, duration: 0.5, ease: 'power3.in' }, 1.0)
            .add(() => c.shake(16), 1.5)
            .to(rc1, { scaleY: 0.97, duration: 0.07, yoyo: true, repeat: 1, transformOrigin: '50% 100%' }, 1.5)
            .to({ v: 0 }, { v: 713, duration: 0.9, ease: 'power2.out', onUpdate() { r1.textContent = '$' + Math.round(this.targets()[0].v); } }, 1.1)
            .fromTo(ghost, { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(2)' }, 2.6)
            .to(ghost.querySelector('.q'), { rotation: 4, duration: 0.25, yoyo: true, repeat: 15, ease: 'sine.inOut' }, 3.2);
        } },
      { cue: 'It cost seven hundred and six dollars', hold: 6, run() {
          settle();
          const tl = T();
          tl.fromTo(rc2, { opacity: 1, y: -1100, rotation: -16 }, { y: 0, rotation: 2.5, duration: 0.5, ease: 'power3.in' }, 0)
            .set(ghost, { opacity: 0 }, 0.5)
            .add(() => c.shake(20), 0.5)
            .to(rc2, { scaleY: 0.97, duration: 0.07, yoyo: true, repeat: 1, transformOrigin: '50% 100%' }, 0.5)
            .to({ v: 0 }, { v: 706, duration: 0.9, ease: 'power2.out', onUpdate() { r2.textContent = '$' + Math.round(this.targets()[0].v); } }, 0.1);
        } },
      { cue: "We didn't pay a single cent", hold: 9, run() {
          settle();
          const tl = T();
          tl.add(() => { floodEl = c.flood({ x: 960, y: 560, dur: 1.0 }); floodEl.style.zIndex = 25; }, 0)
            .fromTo(zero, { opacity: 0, scale: 2.4 }, { opacity: 1, scale: 1, duration: 0.32, ease: 'power4.in' }, 0.75)
            .add(() => c.shake(44), 1.07)
            .add(() => { const s = c.stamp('FROM US', { x: 1280, y: 760, size: 150, rot: -12, color: '#FBF6EA', big: true }); s.style.mixBlendMode = 'normal'; s.style.zIndex = 35; }, 1.5)
            .add(() => { c.world.querySelectorAll('.stamp').forEach(s => gsap.to(s, { x: '+=0', opacity: 0, duration: 0.3 })); }, 2.9)
            .to(zero, { y: -290, scale: 0.34, duration: 0.8, ease: 'power3.inOut' }, 2.9)
            .fromTo(pols, { opacity: 1, x: (i) => 960 - spots[i][0], y: (i) => 1350 - spots[i][1], rotation: () => R(-6, 6) },
              { x: 0, y: 0, rotation: () => R(-7, 7), duration: 0.55, ease: 'power3.out', stagger: 0.13 }, 3.1)
            .add(() => c.shake(10), 4.2);
        } },
    ];
  });
})();
