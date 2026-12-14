/* 11 SPINELLI: an animated movie. "Any questions?", the 5-minute pitch cut at 2, the room stands,
   "I don't know about that", the chase down the hallway, the handshake, Len's "I need some time",
   the emails pile up, and a ticket folds into a paper plane: PAID BY BABSON. */
(() => {
  const st = document.createElement('style');
  st.textContent = `
  .s11-bp{position:absolute;width:1300px;height:520px;background:var(--stock);border-radius:26px;box-shadow:0 40px 60px rgba(60,40,10,.25);
    -webkit-mask:radial-gradient(circle at 960px 0,#0000 30px,#000 30.5px),radial-gradient(circle at 960px 100%,#0000 30px,#000 30.5px);-webkit-mask-composite:source-in;mask-composite:intersect}
  .s11-bp .band{position:absolute;left:0;right:0;top:0;height:110px;background:#2F4B8C;border-radius:26px 26px 0 0;color:#FBF6EA;font:700 22px Inter;letter-spacing:.3em;display:flex;align-items:center;padding-left:60px}
  .s11-bp .cd{position:absolute;top:160px;font:400 150px/1 Fraunces;letter-spacing:-.04em}
  .s11-bp .lb{position:absolute;font:700 16px Inter;letter-spacing:.24em;color:var(--mute)}
  .s11-bp .perf{position:absolute;left:960px;top:40px;bottom:40px;border-left:4px dotted var(--line)}
  .s11-mail{position:absolute;width:520px;height:130px;background:#fff;border-radius:14px;box-shadow:0 10px 20px rgba(60,40,10,.18);padding:22px 28px;font:600 22px Inter;color:#1C1A16}
  .s11-mail small{display:block;font:500 18px Inter;color:var(--mute);margin-top:8px}
  .s11-head{position:absolute;bottom:-40px;width:200px;height:220px}
  `;
  document.head.appendChild(st);
  const R = gsap.utils.random;
  const PLANE = `<svg width="300" height="200" viewBox="0 0 300 200"><path d="M10 110 L290 20 L150 180 L120 120 Z" fill="#FBF6EA" stroke="#1C1A16" stroke-width="5" stroke-linejoin="round"/><path d="M120 120 L290 20 L100 135 Z" fill="#e6dcc6" stroke="#1C1A16" stroke-width="5" stroke-linejoin="round"/></svg>`;

  DECK.addScene('Spinelli', c => {
    const fresh = () => { c.world.innerHTML = ''; gsap.set(c.camF, { x: 0, y: 0, scale: 1 }); };
    const cast = {
      ryan: { name: 'Ryan', x: 420, color: '#8E1A22', dark: '#6E1218', face: 'img/faces/ryan.png', hairStyle: 'short', skin: '#D19C72' },
      spin: { name: 'President Spinelli', x: 1440, color: '#1C2533', face: 'img/faces/spinelli.png', hairStyle: 'bald', hair: '#cfc8bc', skin: '#F2CFAE', glasses: true, tie: '#2F4B8C' },
      len: { name: 'Professor Len Green', x: 160, color: '#1C2533', face: 'img/faces/len.png', hairStyle: 'short', hair: '#9a948a', skin: '#F2CFAE', tie: '#8E1F2F' },
    };
    let D, slide, timerEl, tmr, audience;

    function classroom() {
      fresh();
      D = DECK.dialogue(c, cast); D.set('classroom');
      // backs of classmates' heads along the bottom
      audience = c.el('div', 'abs', c.world, '', 'left:0;top:0;width:1920px;height:1080px;z-index:9;pointer-events:none');
      for (let i = 0; i < 9; i++) {
        const h = c.el('div', 's11-head', audience, `<svg width="200" height="220" viewBox="0 0 200 220"><path d="M10 220 C 10 160, 190 160, 190 220Z" fill="${['#2F4B8C', '#D33A2C', '#1f3b33', '#7A4E8C', '#C96442'][i % 5]}"/><ellipse cx="100" cy="100" rx="62" ry="72" fill="${['#2B211B', '#6b4a2b', '#1a1410', '#9a6a3a'][i % 4]}"/></svg>`, `left:${-20 + i * 220}px;transform:scale(${R(0.85, 1)})`);
        h.dataset.i = i;
      }
      gsap.from(audience.children, { y: 260, duration: 0.6, stagger: 0.04, ease: 'back.out(1.4)' });
      return D;
    }
    function heads(kind) {
      if (!audience) return;
      [...audience.children].forEach((h, i) => {
        if (kind === 'turn') gsap.to(h, { rotation: R(-12, 12), duration: 0.25, delay: i * 0.03, yoyo: true, repeat: 1 });
        if (kind === 'q') {
          const q = c.el('div', 'abs', audience, '?', `left:${parseFloat(h.style.left) + 80}px;top:760px;font:900 90px Archivo;color:var(--red)`);
          gsap.fromTo(q, { scale: 0, y: 30 }, { scale: 1, y: 0, duration: 0.35, ease: 'back.out(3)', delay: i * 0.06 });
          gsap.to(q, { opacity: 0, duration: 0.4, delay: 2.2 });
        }
      });
    }

    return [
      { cue: 'So now we were invited to Florida', hold: 5, run() {
          fresh();
          const bp = c.el('div', 's11-bp', c.world, `<div class="band">BOARDING PASS · ×7</div>
            <div class="lb" style="left:60px;top:150px">FROM</div><div class="cd" style="left:56px;top:180px">BOS</div>
            <div class="lb" style="left:520px;top:150px">TO</div><div class="cd" style="left:516px;top:180px">SRQ</div>
            <svg style="position:absolute;left:350px;top:230px" width="150" height="60" viewBox="0 0 150 60"><path d="M10 40 C 50 0, 100 0, 140 30" stroke="#1C1A16" stroke-width="4" fill="none" stroke-dasharray="8 8"/></svg>
            <div class="lb" style="left:60px;top:400px">PASSENGERS: TEAM 10</div><div class="perf"></div>
            <div class="lb" style="left:1010px;top:150px">PAID BY</div><div class="cd" style="left:1000px;top:200px;font-size:120px;color:var(--red)">?</div>`, 'left:310px;top:280px');
          gsap.fromTo(bp, { y: -900, rotation: -10 }, { y: 0, rotation: -2, duration: 0.8, ease: 'back.out(1.2)' });
          c.at(1.4, () => c.stamp('NOT US', { x: 1450, y: 600, size: 120, rot: -14 }));
        } },
      { cue: 'He came to speak to our class for thirty minutes', hold: 6, run() {
          const d = classroom();
          d.enter('spin', { from: 'right' }); d.enter('ryan', { from: 'left', delay: 0.2 });
          c.at(1.0, () => d.say('spin', 'Any questions?', { cam: false }));
          c.at(2.6, () => { d.arm('ryan', 'l', 160, { dur: 0.3 }); d.say('ryan', 'Yes, I have a question.', { cam: false, react: { spin: 'nod' } }); heads('turn'); });
        } },
      { cue: 'started a five-minute presentation I had planned for him', hold: 6, run() {
          if (!D) classroom();
          const d = D; d.flush(); d.hush(); d.arm('ryan', 'l', 0);
          d.move('ryan', 380, { dur: 0.5 });
          d.move('spin', 1560, { dur: 0.6 });
          // the slide appears on the chalkboard with a 5:00 clock
          slide = c.el('div', 'abs', c.world, `<div style="font:700 15px Inter;letter-spacing:.24em;color:#F6C04A">TEAM 10 · FOR PRESIDENT SPINELLI</div><div style="font:400 50px/1.1 Fraunces;color:#FBF6EA;margin-top:16px">Will Babson fly Team 10 to Florida to grow a Babson grad’s business?</div>`, 'left:600px;top:190px;width:720px;padding:20px 30px;z-index:3');
          gsap.from(slide, { opacity: 0, y: 20, duration: 0.6, delay: 0.6 });
          timerEl = c.el('div', 'abs', c.world, '5:00', 'left:1380px;top:120px;width:200px;text-align:center;padding:8px 0;border-radius:14px;background:#1C1A16;color:#6cff8a;font:700 56px ui-monospace,Menlo;z-index:12');
          gsap.from(timerEl, { y: -200, duration: 0.5, ease: 'back.out(2)', delay: 0.8 });
          let s = 300;
          tmr = setInterval(() => { if (!timerEl.isConnected || s <= 182) { clearInterval(tmr); return; } s -= 2; timerEl.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; }, 40);
          c.onClear(() => clearInterval(tmr));
          c.at(1.2, () => d.say('ryan', 'President Spinelli, will Babson pay for my team to fly to Florida…', { cam: false, small: true }));
        } },
      { cue: 'two minutes in, my professor cut me off', hold: 6, run() {
          if (!D) classroom();
          const d = D; d.flush(); clearInterval(tmr);
          if (timerEl) { timerEl.textContent = '3:00'; gsap.to(timerEl, { color: '#ff5a4a', scale: 1.2, duration: 0.2, yoyo: true, repeat: 3 }); }
          d.enter('len', { from: 'left' });
          c.at(0.6, () => d.say('len', 'Thank you, that’s enough.', { shout: true, cam: false, react: { ryan: 'shock' } }));
          c.at(2.2, () => { heads('turn'); heads('q'); });
        } },
      { cue: 'Stand up if you think the president said yes', hold: 4, run() {
          const card = c.el('div', 'abs', c.world, `<div style="font:700 22px Inter;letter-spacing:.3em;color:var(--red)">EVERYONE</div><div style="font:400 150px/1 Fraunces;letter-spacing:-.04em;margin-top:10px">Stand up</div><div style="font:italic 300 64px Fraunces;margin-top:12px">if you think he said yes.</div>`, 'left:360px;top:220px;width:1200px;padding:70px 80px;background:var(--stock);border-radius:28px;text-align:center;box-shadow:0 40px 60px rgba(60,40,10,.3);z-index:40');
          gsap.fromTo(card, { y: 900, rotation: 8 }, { y: 0, rotation: -2, duration: 0.7, ease: 'back.out(1.3)' });
          this.card = card;
        } },
      { cue: 'He said, "I don\'t know about that."', hold: 5, run() {
          c.world.querySelectorAll('div[style*="z-index: 40"]').forEach(k => gsap.to(k, { y: 1000, rotation: -10, duration: 0.5, ease: 'power2.in', onComplete: () => k.remove() }));
          if (!D) { classroom(); D.enter('spin'); }
          const d = D;
          c.at(0.5, () => d.say('spin', 'I don’t know about that.', { cam: false }));
          c.at(1.6, () => {
            const s = c.stamp('I DON’T KNOW…', { x: 960, y: 520, size: 170, rot: -8, parent: c.el('div', 'abs', c.world, '', 'inset:0;z-index:45') });
            c.at(0.4, () => gsap.to(s, { rotation: 4, duration: 0.5, yoyo: true, repeat: -1, ease: 'sine.inOut' }));
          });
        } },
      { cue: 'And he started walking out of the room', hold: 3, run() {
          c.world.querySelectorAll('div[style*="z-index: 45"]').forEach(k => gsap.to(k, { opacity: 0, duration: 0.3, onComplete: () => k.remove() }));
          if (D) { D.hush(); D.exit('spin', 'right', { dur: 1.6 }); }
        } },
      { cue: 'So I ran out of the classroom after him', hold: 7, run() {
          fresh();
          const d = D = DECK.dialogue(c, { ryan: Object.assign({}, cast.ryan, { x: 520 }), spin: Object.assign({}, cast.spin, { x: 1400 }) });
          d.set('hallway');
          gsap.set(d.P.spin.root, { autoAlpha: 1 });
          gsap.fromTo(d.P.spin.root, { x: -300 }, { x: 0, duration: 1.2, ease: 'none' });
          d.enter('ryan', { from: 'left', dur: 0.45 });
          // speed lines
          for (let i = 0; i < 8; i++) { const l = c.el('div', 'abs', c.world, '', `left:${R(0, 300)}px;top:${R(380, 860)}px;width:${R(120, 260)}px;height:6px;border-radius:3px;background:#1C1A16;opacity:.5;z-index:6`); gsap.fromTo(l, { x: -300, opacity: 0.5 }, { x: 500, opacity: 0, duration: 0.6, delay: i * 0.05 }); }
          c.at(1.0, () => d.say('ryan', 'President Spinelli, I’m so sorry, but I have to ask you one more time.', { cam: false, react: { spin: 'stare' } }));
          c.at(4.4, () => { d.hush(); const film = c.el('div', 'abs', c.world, `<svg width="160" height="120" viewBox="0 0 160 120"><rect x="10" y="30" width="100" height="70" rx="10" fill="#1C1A16"/><path d="M110 50 L150 30 V100 L110 80Z" fill="#1C1A16"/><circle cx="40" cy="20" r="18" fill="#1C1A16"/><circle cx="80" cy="20" r="18" fill="#1C1A16"/><circle cx="30" cy="65" r="8" fill="#D33A2C"/></svg><div class="lab" style="text-align:center">we’ll film it</div>`, 'left:880px;top:200px;z-index:12'); gsap.from(film, { scale: 0, rotation: -30, duration: 0.5, ease: 'back.out(2)' }); });
        } },
      { cue: '"If your professor pays for half of the flights, I\'ll pay for the other half."', hold: 9, run() {
          const d = D; if (!d) return; d.flush();
          d.say('spin', 'If your professor pays for half of the flights, I’ll pay for the other half.', { cam: false, react: { ryan: 'shock' } });
          c.at(3.4, () => d.say('ryan', 'Are you a man of your word?', { cam: false }));
          c.at(5.4, () => d.say('spin', 'I am.', { cam: false, react: { ryan: 'stand' } }));
          c.at(6.6, () => {
            d.hush();
            const hand = (flip) => `<svg width="420" height="200" viewBox="0 0 420 200" style="transform:scaleX(${flip ? -1 : 1})"><rect x="0" y="60" width="200" height="90" rx="14" fill="${flip ? '#1C2533' : '#1f3b33'}"/><rect x="180" y="52" width="40" height="106" rx="8" fill="#FBF6EA"/><path d="M215 60 C 300 40, 380 60, 400 90 C 410 110, 380 130, 340 128 L 300 140 C 270 150, 230 150, 215 150Z" fill="${flip ? '#F2CFAE' : '#D19C72'}"/></svg>`;
            const L = c.el('div', 'abs', c.world, hand(false), 'left:520px;top:440px;z-index:20'), Rr = c.el('div', 'abs', c.world, hand(true), 'left:980px;top:440px;z-index:21');
            gsap.fromTo(L, { x: -900 }, { x: 0, duration: 0.35, ease: 'power3.in' });
            gsap.fromTo(Rr, { x: 900 }, { x: 0, duration: 0.35, ease: 'power3.in', onComplete: () => {
              c.shake(30); c.scraps({ pts: [[960, 540]], n: 26, color: '#FBF6EA' });
              gsap.to([L, Rr], { y: -30, duration: 0.12, yoyo: true, repeat: 5 });
              c.stamp('DEAL', { x: 960, y: 330, size: 190, rot: -10, parent: c.el('div', 'abs', c.world, '', 'inset:0;z-index:30') });
            } });
          });
        } },
      { cue: 'So I went straight to Len', hold: 7, run() {
          fresh();
          const d = D = DECK.dialogue(c, { ryan: Object.assign({}, cast.ryan, { x: 520 }), len: Object.assign({}, cast.len, { x: 1400 }) });
          d.set('office'); d.enter('ryan'); d.enter('len', { delay: 0.2 });
          c.at(0.9, () => d.say('ryan', 'Professor, the president will pay for half. You just pay the other half, plus an Airbnb.', { cam: false, small: true }));
          c.at(4.6, () => d.say('len', 'I need some time to think about it.', { cam: false, react: { ryan: 'sink' } }));
        } },
      { cue: 'So I emailed his assistant over and over and over again', hold: 6, run() {
          fresh();
          const subj = ['Florida flights', 'Following up', 'Quick follow-up', 'Just checking in', 'Re: Florida', 'Re: Re: Florida', 'One more time', 'Any update?', 'Re: Re: Re: Florida', 'So sorry to bother you', 'Florida (again)', 'Re: Florida (again)', 'Still us!', 'Last one, promise'];
          subj.forEach((s, i) => c.at(i * 0.28, () => {
            const m = c.el('div', 's11-mail', c.world, `To: Len’s assistant<small>${s}</small>`, `left:${700 + R(-40, 40)}px;top:${640 - i * 38}px;z-index:${10 + i}`);
            gsap.fromTo(m, { x: R(-1200, 1200), y: R(-600, 600), rotation: R(-60, 60) }, { x: 0, y: 0, rotation: R(-6, 6), duration: 0.45, ease: 'power3.out', onComplete: () => c.shake(4) });
          }));
          const n = c.el('div', 'big-type', c.world, '', 'left:160px;top:330px;font-size:240px;color:var(--red);z-index:40');
          let k = 0; const it = setInterval(() => { if (!n.isConnected || k >= subj.length) return clearInterval(it); n.textContent = '×' + (++k); }, 280);
          c.onClear(() => clearInterval(it));
        } },
      { cue: 'And he said yes.', hold: 6, run() {
          fresh();
          const pl = c.el('div', 'abs', c.world, PLANE, 'left:0;top:0;width:300px;height:200px;z-index:10;filter:drop-shadow(0 20px 16px rgba(60,40,10,.25))');
          const pts = [[-300, 800], [500, 300], [1000, 700], [1500, 250], [960, 480]];
          const tl = gsap.timeline();
          gsap.set(pl, { x: pts[0][0], y: pts[0][1], rotation: -20 });
          pts.slice(1).forEach(([x, y], i) => tl.to(pl, { x: x - 150, y: y - 100, rotation: i % 2 ? -25 : 20, duration: 0.55, ease: 'sine.inOut' }));
          tl.to(pl, { scale: 0.2, opacity: 0, duration: 0.25 });
          const bp = c.el('div', 's11-bp', c.world, `<div class="band">BOARDING PASS · ×7</div>
            <div class="lb" style="left:60px;top:150px">FROM</div><div class="cd" style="left:56px;top:180px">BOS</div>
            <div class="lb" style="left:520px;top:150px">TO</div><div class="cd" style="left:516px;top:180px">SRQ</div>
            <div class="lb" style="left:60px;top:400px">PASSENGERS: TEAM 10</div><div class="perf"></div>
            <div class="lb" style="left:1010px;top:150px">YOU PAY</div><div class="cd" style="left:1000px;top:200px;font-size:140px;color:var(--red)">$0</div>`, 'left:310px;top:280px;opacity:0');
          tl.fromTo(bp, { scale: 0.3, opacity: 0, rotation: 20 }, { scale: 1, opacity: 1, rotation: -2, duration: 0.45, ease: 'back.out(1.6)' }, '-=0.1')
            .add(() => { c.shake(24); c.stamp('PAID BY BABSON', { x: 960, y: 560, size: 150, rot: -9, big: true }); }, '+=0.2');
        } },
    ];
  });
})();
