/* 13 THE ALLIGATOR: breakfast in Florida (animated), "very illegal", the Claude prompt,
   then the sealed envelope rips open and the full real videos play with sound. */
(() => {
  const R = gsap.utils.random;
  DECK.addScene('The alligator', c => {
    const fresh = () => { c.world.innerHTML = ''; gsap.set(c.camF, { x: 0, y: 0, scale: 1 }); };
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
      { cue: 'you can\'t even legally own an alligator in Massachusetts', hold: 6, run() {
          fresh();
          // a paper suitcase with a tail sticking out
          const suit = c.el('div', 'abs', c.world, `<svg width="900" height="620" viewBox="0 0 900 620">
              <rect x="330" y="20" width="240" height="90" rx="30" fill="none" stroke="#6B4A2B" stroke-width="28"/>
              <rect x="40" y="90" width="820" height="500" rx="46" fill="#B5643A"/><rect x="40" y="90" width="820" height="500" rx="46" fill="none" stroke="#8E4A26" stroke-width="10"/>
              <rect x="200" y="90" width="40" height="500" fill="#8E4A26"/><rect x="660" y="90" width="40" height="500" fill="#8E4A26"/>
              <rect x="560" y="430" width="180" height="70" rx="10" fill="#FBF6EA"/><text x="650" y="476" text-anchor="middle" font-family="Archivo" font-weight="800" font-size="30" fill="#1C1A16">BOS</text></svg>`, 'left:510px;top:300px;z-index:3');
          const tail = c.el('div', 'abs', c.world, `<svg width="420" height="160" viewBox="0 0 420 160"><path d="M0 70 C 120 40, 260 60, 420 90 C 260 110, 140 120, 0 110Z" fill="#4F7A3E"/><g fill="#3E6431">${[0, 1, 2, 3, 4].map(i => `<path d="M${40 + i * 60} 62 l14 -20 l14 20z"/>`).join('')}</g></svg>`, 'left:1340px;top:560px;z-index:2;transform-origin:0 50%');
          gsap.from(suit, { y: 900, rotation: -10, duration: 0.7, ease: 'back.out(1.3)' });
          gsap.fromTo(tail, { scaleX: 0 }, { scaleX: 1, duration: 0.5, delay: 0.8, ease: 'back.out(2)' });
          gsap.to(tail, { rotation: 8, duration: 0.18, yoyo: true, repeat: -1, ease: 'sine.inOut', delay: 1.3 });
          c.at(1.6, () => c.stamp('ILLEGAL', { x: 960, y: 520, size: 200, rot: -10 }));
          c.at(3.0, () => c.stamp('VERY', { x: 760, y: 330, size: 110, rot: -16 }));
        } },
      { cue: 'So instead, I asked Claude', hold: 7, run() {
          fresh();
          const lap = c.el('div', 'abs', c.world, `
            <div style="position:absolute;left:0;top:0;width:1300px;height:760px;border-radius:30px;background:#2b2a27;box-shadow:0 40px 60px rgba(0,0,0,.3)">
              <div style="position:absolute;left:30px;top:30px;right:30px;bottom:30px;border-radius:10px;background:#F7F1E4;overflow:hidden">
                <div style="position:absolute;left:60px;top:46px;font:600 20px Inter;letter-spacing:.2em;color:#C96442">✳ CLAUDE</div>
                <div class="s13-p" style="position:absolute;left:60px;right:60px;top:120px;padding:34px 40px;border-radius:24px;background:#fff;box-shadow:0 6px 16px rgba(0,0,0,.08);font:400 58px/1.15 Fraunces;color:#1C1A16;min-height:250px"></div>
              </div></div>
            <div style="position:absolute;left:-90px;top:760px;width:1480px;height:44px;border-radius:0 0 40px 40px;background:#3a3834"></div>`, 'left:310px;top:120px;width:1300px;height:820px');
          gsap.from(lap, { y: 900, duration: 0.7, ease: 'power3.out' });
          const p = lap.querySelector('.s13-p'), txt = 'Find me a free alligator that can come to my classroom in three days.';
          let i = 0;
          c.at(0.9, function type() { if (!p.isConnected) return; p.innerHTML = txt.slice(0, ++i) + '<span style="color:#C96442">▍</span>'; if (i < txt.length) c.at(0.045, type); });
        } },
      { cue: 'Find me a free alligator… (the envelope returns)', hold: 3, run() {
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
