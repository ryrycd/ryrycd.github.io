/* 13 THE ALLIGATOR: breakfast in Florida (animated), "very illegal", the Claude prompt,
   then the sealed envelope rips open and the full real videos play with sound. */
(() => {
  const R = gsap.utils.random;
  DECK.addScene('The alligator', c => {
    const fresh = () => { if (typeof cur13 !== 'undefined' && cur13) { cur13.kill(); cur13 = null; } gsap.globalTimeline.getChildren(false, true, true).forEach(t => t.kill()); c.world.innerHTML = ''; c.stage.style.background = ''; gsap.set(c.camF, { x: 0, y: 0, scale: 1, rotation: 0 }); };
    const cast = {
      ryan: { name: 'Ryan', x: 420, color: '#8E1A22', dark: '#6E1218', face: 'img/faces/ryan.png', hairStyle: 'short', hair: '#2B211B', skin: '#D19C72' },
      t1: { name: 'Team 10', x: 900, color: '#D33A2C', hairStyle: 'long', hair: '#3b2b22', skin: '#F2CFAE' },
      t2: { x: 1240, color: '#2F4B8C', hairStyle: 'cap', capColor: '#1C1A16', skin: '#A8714B' },
      t3: { x: 1560, color: '#7A4E8C', hairStyle: 'bun', hair: '#1a1410', skin: '#E8B98F' },
    };
    const gatorSVG = (w) => `<svg width="${w}" height="${w * 0.42}" viewBox="0 0 500 210"><path d="M20 120 C 60 80, 140 70, 230 80 L 330 70 C 380 66, 450 80, 490 100 C 450 104, 420 110, 380 112 L 330 118 C 290 140, 240 150, 190 146 L 120 150 C 80 150, 40 140, 20 120Z" fill="#4F7A3E"/>
      <g fill="#3E6431">${[0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M${90 + i * 30} 84 l12 -16 l12 16z"/>`).join('')}</g>
      <path d="M120 146 l-10 40 h26 l6 -36z M250 144 l-6 42 h26 l4 -40z" fill="#3E6431"/><circle cx="352" cy="82" r="9" fill="#FBF6EA"/><circle cx="355" cy="82" r="5" fill="#1C1A16"/>
      <path d="M380 100 l10 8 l10 -8 l10 8 l10 -8 l10 8 l10 -8" stroke="#FBF6EA" stroke-width="4" fill="none"/></svg>`;
    let cur13 = null;
    function xrayBag() {
      const ribs = [...Array(11)].map((_, i) => { const x = 330 + i * 46, h = 70 - Math.abs(i - 5) * 4; return `<path class="gt" d="M${x} ${300 - h} Q${x + 14} 300 ${x} ${300 + h}" stroke="#7CF6FF" stroke-width="9" fill="none" opacity="0"/>`; }).join('');
      return `<svg width="1200" height="640" viewBox="0 0 1200 640">
        <rect x="380" y="20" width="440" height="80" rx="26" fill="none" stroke="#5BA8FF" stroke-width="22" opacity=".8"/>
        <rect x="60" y="80" width="1080" height="520" rx="60" fill="rgba(70,140,255,.18)" stroke="#5BA8FF" stroke-width="14"/>
        <rect x="80" y="100" width="1040" height="480" rx="48" fill="none" stroke="rgba(91,168,255,.35)" stroke-width="4" stroke-dasharray="14 12"/>
        <ellipse cx="260" cy="470" rx="150" ry="70" fill="rgba(255,150,40,.55)"/><ellipse cx="930" cy="200" rx="170" ry="60" fill="rgba(255,150,40,.45)"/>
        <rect x="800" y="400" width="240" height="130" rx="20" fill="rgba(80,220,120,.45)"/>
        <path class="gt" d="M190 300 C 260 270, 330 270, 400 290 L 860 300 C 920 302, 980 300, 1060 280" stroke="#7CF6FF" stroke-width="16" fill="none" opacity="0" stroke-linecap="round"/>
        ${ribs}
        <g class="gt" opacity="0"><path d="M90 300 L 200 262 L 240 300 L 200 338 Z" fill="none" stroke="#7CF6FF" stroke-width="12" stroke-linejoin="round"/>
          <path d="M100 300 L 210 300" stroke="#7CF6FF" stroke-width="6"/>${[0,1,2,3,4].map(i => `<path d="M${110 + i * 22} 292 l8 -16 l8 16" stroke="#fff" stroke-width="5" fill="none"/>`).join('')}
          <circle cx="205" cy="282" r="12" fill="#fff"/></g>
        <g class="gt" opacity="0">${[[420, 330], [520, 340], [760, 340], [860, 330]].map(([x, y]) => `<path d="M${x} ${y} l-30 90 l-30 10" stroke="#7CF6FF" stroke-width="12" fill="none" stroke-linecap="round"/>`).join('')}</g>
      </svg>`;
    }
    if (!document.getElementById('s13-css')) {
      const st = document.createElement('style'); st.id = 's13-css';
      st.textContent = `
      .s13-hw{position:absolute;left:460px;top:70px;width:1000px;height:330px;z-index:5;transform-origin:50% 0}
      .s13-hw .in{position:absolute;inset:0;background:#0E6B3A;border-radius:28px;border:10px solid #FBF6EA;box-shadow:0 0 0 6px #0E6B3A,0 40px 60px rgba(0,0,0,.5);
        display:flex;flex-direction:column;align-items:center;justify-content:center;color:#FBF6EA;z-index:2}
      .s13-hw small{font:800 64px/1 Archivo;font-stretch:80%;letter-spacing:.06em}
      .s13-hw b{font:900 132px/1.05 Archivo;font-stretch:70%;letter-spacing:.01em}
      .s13-hw .p1,.s13-hw .p2{position:absolute;top:-900px;width:26px;height:920px;background:linear-gradient(90deg,#6d6a63,#b9b5ab,#6d6a63)}
      .s13-hw .p1{left:200px}.s13-hw .p2{right:200px}
      .s13-no{position:absolute;left:660px;top:430px;width:600px;height:600px;z-index:6;filter:drop-shadow(0 40px 50px rgba(0,0,0,.55))}
      .s13-xr{position:absolute;inset:0;z-index:10;background:#060a14;overflow:hidden}
      .s13-xr:before{content:"";position:absolute;inset:0;background:repeating-linear-gradient(0deg,rgba(120,200,255,.05) 0 2px,transparent 2px 5px)}
      .s13-xr .belt{position:absolute;left:0;right:0;top:880px;height:90px;background:repeating-linear-gradient(90deg,#1b2740 0 70px,#0f1726 70px 80px);opacity:.9}
      .s13-xr .bag{position:absolute;left:360px;top:230px;width:1200px;height:640px;filter:drop-shadow(0 0 18px rgba(91,168,255,.55))}
      .s13-xr .scan{position:absolute;top:0;bottom:0;left:0;width:160px;background:linear-gradient(90deg,transparent,rgba(124,246,255,.22),transparent)}
      .s13-xr .frame{position:absolute;inset:0;box-shadow:inset 0 0 0 30px #D33A2C,inset 0 0 220px rgba(211,58,44,.8);opacity:0}`;
      document.head.appendChild(st);
    }
    let E, A, B, C, flash, black;

    function buildPayoff() {
      black = c.el('div', 'abs', c.world, '', 'inset:0;background:#000');
      C = c.video('media/gator-tail-grab-10s.mp4', {});
      B = c.video('media/gator-handler-enters-13s.mp4', { poster: 'img/gator-handler-poster.jpg' });
      A = c.video('media/gator-on-carpet-6s.mp4', { poster: 'img/gator-freeze.jpg' });
      gsap.set([B.box, C.box], { opacity: 0 });
      [A, B, C].forEach(x => { x.v.volume = 1; });
      flash = c.el('div', 'abs', c.world, '', 'inset:0;background:#fff;opacity:0;pointer-events:none;z-index:70');
      E = c.envelope();
      gsap.set(E.sticker, { rotation: -8 });
      const park = () => { try { A.v.currentTime = 2.2; } catch (e) { } };
      if (A.v.readyState >= 1) park(); else A.v.addEventListener('loadedmetadata', park, { once: true });
      const play = v => { const p = v.play(); if (p && p.catch) p.catch(() => { v.muted = true; v.play(); }); };
      const chain = (from, to) => from.v.addEventListener('ended', () => {
        to.v.currentTime = 0; play(to.v);
        gsap.to(from.box, { opacity: 0, duration: 0.35 });
        gsap.fromTo(to.box, { opacity: 0, scale: 1.06 }, { opacity: 1, scale: 1, duration: 0.5, ease: 'power2.out' });
      });
      chain(A, B); chain(B, C);
      return play;
    }
    let play, wob;

    return [
      { cue: 'At breakfast in Florida', hold: 7, run() {
          fresh();
          const d = DECK.dialogue(c, cast); d.set('diner');
          ['t1', 't2', 't3'].forEach((k, i) => d.enter(k, { delay: 0.1 + i * 0.12, from: 'right' }));
          d.enter('ryan', { delay: 0.2, from: 'left' });
          // the diner table in front of everyone
          const tb = c.el('div', 'abs', c.world, `<svg width="1920" height="200" viewBox="0 0 1920 200"><rect x="160" y="40" width="1600" height="60" rx="14" fill="#E9D2B4"/><rect x="160" y="80" width="1600" height="30" fill="#CDB18C"/>
            ${[520, 900, 1240, 1560].map(x => `<ellipse cx="${x}" cy="44" rx="90" ry="20" fill="#fff"/><circle cx="${x - 20}" cy="38" r="18" fill="#F6C04A"/><rect x="${x + 10}" y="30" width="50" height="14" rx="7" fill="#B5643A"/>`).join('')}</svg>`, 'left:0;top:840px;width:1920px;height:200px;z-index:8');
          gsap.from(tb, { y: 300, duration: 0.6, ease: 'power3.out', delay: 0.3 });
          c.at(1.0, () => d.say('ryan', 'What if an alligator walked into class?', { cam: false, react: { t1: 'question', t2: 'question', t3: 'question' } }));
          c.at(4.0, () => d.say('t1', 'Alright Ryan, this is where you’ve really lost it.', { cam: false, react: { t2: 'laugh', t3: 'laugh' } }));
        } },
      { cue: 'you can\'t even legally own an alligator in Massachusetts', hold: 12, run() {
          fresh();
          c.stage.style.background = '#14110E';
          const bg = c.el('div', 'abs', c.world, '', 'inset:0;background:radial-gradient(ellipse at 50% 45%,#2a2420,#0d0b09 75%)');
          /* 1. the green highway sign swings down, the NO ALLIGATORS sign slams on top */
          const sign = c.el('div', 's13-hw', c.world, '<div class="in"><small>WELCOME TO</small><b>MASSACHUSETTS</b></div><i class="p1"></i><i class="p2"></i>');
          const no = c.el('div', 's13-no', c.world, `<svg viewBox="0 0 600 600" width="600" height="600"><circle cx="300" cy="300" r="270" fill="#FBF6EA"/>
              <g transform="translate(70 215) scale(.92)">${gatorSVG(500).replace(/<svg[^>]*>|<\/svg>/g, '')}</g>
              <circle cx="300" cy="300" r="255" fill="none" stroke="#D33A2C" stroke-width="58"/><path d="M120 120 L480 480" stroke="#D33A2C" stroke-width="58"/></svg>`);
          const tl = gsap.timeline();
          tl.fromTo(sign, { y: -700, rotation: -9 }, { y: 0, rotation: 0, duration: 0.9, ease: 'elastic.out(1,.55)' }, 0.05)
            .fromTo(no, { scale: 3.2, rotation: -40, opacity: 0 }, { scale: 1, rotation: -6, opacity: 1, duration: 0.32, ease: 'power4.in' }, 0.9)
            .add(() => { c.shake(40); }, 1.22)
            .to(no, { rotation: 4, duration: 2.6, ease: 'sine.inOut', yoyo: true, repeat: 1 }, 1.3)
            .fromTo(c.camF, { scale: 1 }, { scale: 1.06, duration: 5, ease: 'sine.inOut' }, 0.3);
          /* 2. "my checked bag": the airport X-ray finds it */
          c.at(4.6, () => {
            const xr = c.el('div', 's13-xr', c.world, `<div class="belt"></div><div class="scan"></div>
              <div class="bag">${xrayBag()}</div><div class="frame"></div>`);
            const bag = xr.querySelector('.bag'), frame = xr.querySelector('.frame'), scan = xr.querySelector('.scan');
            gsap.timeline()
              .to([sign, no], { opacity: 0, scale: 0.85, duration: 0.35, ease: 'power2.in' }, 0)
              .set(c.camF, { scale: 1 }, 0.3)
              .fromTo(xr, { clipPath: 'inset(50% 0 50% 0)' }, { clipPath: 'inset(0% 0 0% 0)', duration: 0.5, ease: 'power4.out' }, 0.25)
              .fromTo(bag, { x: -1500 }, { x: 0, duration: 2.6, ease: 'power2.out' }, 0.5)
              .fromTo(scan, { x: -200 }, { x: 2000, duration: 1.6, ease: 'none', repeat: -1 }, 0.5)
              .to(bag.querySelectorAll('.gt'), { opacity: 1, duration: 0.25, stagger: 0.05 }, 2.2)
              .add(() => { c.shake(18); }, 2.9)
              .to(frame, { opacity: 1, duration: 0.12, repeat: 11, yoyo: true, ease: 'steps(1)' }, 2.9)
              .fromTo(c.camF, { scale: 1 }, { scale: 1.1, duration: 4, ease: 'power2.out' }, 2.9);
          });
          c.at(9.2, () => { const s = c.stamp('VERY ILLEGAL', { x: 960, y: 850, size: 190, rot: -6, big: true, color: '#FF4A3D' }); s.style.zIndex = 80; s.style.mixBlendMode = 'normal'; s.style.textShadow = '0 0 40px rgba(255,60,40,.6)'; });
        } },
      { cue: 'So instead, I asked Claude', hold: 9, run() {
          fresh();
          c.stage.style.background = '#E9E2D3';
          const cw = DECK.claudeWindow(c, { greeting: 'Good morning, Ryan', w: 1700, h: 940 });
          const tl = gsap.timeline();
          tl.add(cw.enter('swing'), 0)
            .fromTo(c.camF, { scale: 1.12, rotation: -1.5 }, { scale: 1, rotation: 0, duration: 1.3, ease: 'power3.out' }, 0)
            .add(cw.typePrompt('Find me a free alligator that can come to my classroom in three days.', { dur: 3.0 }), 1.0)
            .to(c.camF, { scale: 1.07, y: 30, duration: 8, ease: 'sine.inOut' }, 1.3);
          c.at(4.6, () => { cw.send(); c.at(0.8, () => { const th = cw.think('Thinking');
            c.at(1.8, () => { th.stop(); const t = cw.tool('Searching the web', [], { query: 'alligator visit for a classroom near Boston' });
              c.at(1.2, () => t.chips(['Reptile shows', 'Wildlife educators', 'Nature centers'])); }); }); });
          cur13 = cw;
        } },
      { cue: '…come to my classroom in three days.” (the envelope returns)', hold: 3, run() {
          fresh();
          play = buildPayoff();
          gsap.from(E.env, { scale: 1.06, duration: 1.2, ease: 'power2.out' });
          wob = gsap.to(E.sticker, { rotation: -2, scale: 1.04, duration: 0.5, yoyo: true, repeat: -1, ease: 'sine.inOut', delay: 1.2 });
        } },
      { cue: '(tap) rip it open: the videos play. Say nothing.', hold: 30, run() {
          if (!E) { play = buildPayoff(); }
          wob && wob.kill();
          gsap.timeline()
            .to(E.sticker, { rotation: -46, x: 60, y: -50, scale: 1.08, duration: 0.45, ease: 'power2.out' })
            .to(E.sticker, { x: 1400, y: -900, rotation: 220, duration: 0.7, ease: 'power2.in' })
            .to(E.env, { scale: 1.035, duration: 1.2, ease: 'power2.in' }, '<')
            .add(() => {
              E.sticker.remove();
              c.tear(E.env, { a: 0.64, b: 0.36, jag: 44, fly: 1.4, dur: 1.0, nScraps: 70, onRip: () => {
                play(A.v);
                c.shake(50);
                gsap.fromTo(flash, { opacity: 0.7 }, { opacity: 0, duration: 0.5 });
                gsap.fromTo(A.box, { scale: 1.18 }, { scale: 1, duration: 0.9, ease: 'power3.out' });
              } });
            });
        } },
    ];
  });
})();
