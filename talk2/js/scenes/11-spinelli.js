/* 11 SPINELLI (v2): an animated comic short. Florida tickets nobody will pay for, the hero intro of Babson's president
   (founder of Jiffy Lube), the pitch cut off at 2:00, the room stands, "I don't know about that", the hallway chase,
   "half and half", "Are you a man of your word?", the slow-motion HERO HANDSHAKE, Len's "I need some time",
   fourteen emails, and the paper plane that lands as a boarding pass PAID BY BABSON next to the real approval email. */
(() => {
  const INK = '#1C1A16', RED = '#D33A2C', YEL = '#F6D33C', GRN = '#00643C';
  const st = document.createElement('style');
  st.textContent = `
  .s11-full{position:absolute;inset:0;overflow:hidden}
  .s11-dots{position:absolute;inset:-40px;background-image:radial-gradient(rgba(28,26,22,.16) 2.6px,transparent 3.2px);background-size:20px 20px}
  .s11-cloud{position:absolute;background:#fff;border-radius:200px;box-shadow:60px -30px 0 10px #fff,130px 0 0 -6px #fff;opacity:.92}
  .s11-bp{position:absolute;width:1500px;height:600px;background:#FBF6EA;border-radius:34px;border:8px solid ${INK};box-shadow:22px 26px 0 rgba(28,26,22,.85);overflow:hidden}
  .s11-bp .band{position:absolute;left:0;right:0;top:0;height:120px;background:#2F4B8C;border-bottom:8px solid ${INK};color:#FBF6EA;
    font:900 64px/120px Archivo;font-stretch:70%;letter-spacing:.04em;padding-left:56px}
  .s11-bp .band b{position:absolute;right:390px;top:0;color:${YEL}}
  .s11-bp .cd{position:absolute;top:150px;font:400 250px/1 'Bodoni Moda';letter-spacing:-.03em;color:${INK}}
  .s11-bp .lb{position:absolute;font:900 54px/1 Archivo;font-stretch:72%;color:#8E8574;text-transform:uppercase}
  .s11-bp .perf{position:absolute;left:1140px;top:120px;bottom:0;border-left:8px dashed ${INK}}
  .s11-bp .bar{position:absolute;left:1190px;top:170px;width:260px;height:380px;background:repeating-linear-gradient(90deg,${INK} 0 9px,transparent 9px 15px,${INK} 15px 19px,transparent 19px 30px)}
  .s11-big{font:900 1px/0.86 Archivo;font-stretch:64%;text-transform:uppercase;color:#fff;-webkit-text-stroke:10px ${INK};paint-order:stroke fill;text-shadow:16px 16px 0 ${INK}}
  .s11-tag{position:absolute;background:${YEL};border:8px solid ${INK};box-shadow:14px 14px 0 ${INK};font:900 96px/1 Archivo;font-stretch:66%;
    text-transform:uppercase;color:${INK};padding:18px 36px 12px;white-space:nowrap}
  .s11-timer{position:absolute;left:60px;top:40px;width:420px;height:190px;border-radius:30px;background:${INK};border:8px solid #fff;
    box-shadow:14px 14px 0 rgba(28,26,22,.5);color:#7CFF9B;font:900 170px/190px Archivo;font-stretch:80%;text-align:center;font-variant-numeric:tabular-nums;z-index:30}
  .s11-slide{position:absolute;left:520px;top:150px;width:880px;height:420px;background:#FBF6EA;border:8px solid ${INK};box-shadow:0 0 0 14px rgba(255,255,255,.25)}
  .s11-slide img{position:absolute;left:24px;top:24px;width:270px;height:356px;object-fit:cover;border:6px solid ${INK}}
  .s11-slide p{position:absolute;left:330px;top:30px;right:30px;margin:0;font:900 74px/0.98 Archivo;font-stretch:68%;color:${INK};text-transform:uppercase}
  .s11-slide p i{color:${RED};font-style:normal}
  .s11-mail{position:absolute;width:1040px;height:150px;background:#fff;border:7px solid ${INK};border-radius:22px;box-shadow:12px 12px 0 rgba(28,26,22,.8);
    display:flex;align-items:center;gap:30px;padding:0 36px;font:800 58px/1 Archivo;font-stretch:78%;color:${INK};white-space:nowrap}
  .s11-mail i{flex:none;width:90px;height:90px;border-radius:50%;background:${RED};border:6px solid ${INK};color:#fff;font:900 48px/78px Archivo;font-style:normal;text-align:center}
  .s11-box{position:absolute;inset:0;background:#000}
  `;
  document.head.appendChild(st);
  const R = gsap.utils.random;
  const PLANE = `<svg width="300" height="200" viewBox="0 0 300 200"><path d="M10 110 L290 20 L150 180 L120 120 Z" fill="#FBF6EA" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/><path d="M120 120 L290 20 L100 135 Z" fill="#e6dcc6" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/></svg>`;
  const JET = `<svg width="360" height="140" viewBox="0 0 360 140"><path d="M20 70 C60 52 260 46 330 60 C352 66 352 80 330 84 C260 96 60 92 20 76Z" fill="#fff" stroke="${INK}" stroke-width="7"/><path d="M150 64 L110 6 L140 6 L210 64Z M150 86 L110 136 L140 136 L210 86Z M30 66 L10 30 L34 30 L64 64Z" fill="${RED}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>${[0, 1, 2, 3, 4, 5].map(i => `<circle cx="${200 + i * 20}" cy="68" r="5" fill="#2F4B8C"/>`).join('')}</svg>`;

  DECK.addScene('Spinelli', c => {
    let D = null, tmr = null;
    const fresh = () => { if (tmr) { clearInterval(tmr); tmr = null; } c.world.innerHTML = ''; gsap.set(c.camF, { x: 0, y: 0, scale: 1 }); D = null; };
    c.onClear(() => tmr && clearInterval(tmr));
    const CAST = {
      ryan: { name: 'Ryan', x: 560, color: '#8E1A22', dark: '#6E1218', face: 'img/faces/ryan.png', skin: '#D19C72' },
      spin: { name: 'President Spinelli', intro: false, x: 1420, color: '#1C2533', face: 'img/faces/spinelli.png', skin: '#F2CFAE', tie: '#2F4B8C', shirt: '#DCE6F2' },
      len: { name: 'Len', intro: false, x: 230, color: '#1C2533', face: 'img/faces/len.png', skin: '#F2CFAE', tie: '#8E1F2F' },
    };
    const sky = (parent = c.world) => {
      const s = c.el('div', 's11-full', parent, '', 'background:linear-gradient(#5FB4EA,#BFE6F7 70%,#E9F6FA)');
      for (let i = 0; i < 6; i++) {
        const cl = c.el('div', 's11-cloud', s, '', `left:${R(-200, 1800)}px;top:${R(40, 900)}px;width:${R(160, 300)}px;height:${R(70, 110)}px;transform:scale(${R(0.8, 1.6)})`);
        gsap.to(cl, { x: -2400, duration: R(30, 55), ease: 'none', repeat: -1, modifiers: { x: gsap.utils.unitize(v => ((parseFloat(v) % 2400) + 2400) % 2400 - 400) } });
      }
      c.el('div', 's11-dots', s, '', 'opacity:.35');
      return s;
    };
    const pass = (paid, parent = c.world) => c.el('div', 's11-bp', parent, `<div class="band">BOARDING PASS<b>TEAM 10 × 7</b></div>
        <div class="lb" style="left:60px;top:160px">From</div><div class="cd" style="left:52px;top:210px">BOS</div>
        <div class="lb" style="left:610px;top:160px">To</div><div class="cd" style="left:602px;top:210px">SRQ</div>
        <svg style="position:absolute;left:440px;top:300px" width="170" height="90" viewBox="0 0 170 90"><path d="M10 70 C60 0 110 0 160 50" stroke="${INK}" stroke-width="7" fill="none" stroke-dasharray="14 12"/></svg>
        <div class="lb" style="left:60px;top:498px">Paid by</div><div class="pd" style="position:absolute;left:300px;top:448px;font:900 128px/1 Archivo;font-stretch:66%;color:${RED}">${paid}</div>
        <div class="perf"></div><div class="bar"></div>`);
    function classroom(o = {}) {
      fresh();
      D = DECK.dialogue(c, CAST, { crowd: 1 });
      D.set('classroom');
      return D;
    }
    const need = () => { if (!D || !D.P.spin || !D.P.spin.root.isConnected) classroom(); gsap.set([D.P.spin.root, D.P.ryan.root], { autoAlpha: 1, x: 0, y: 0 }); return D; };
    // little "?" pops over the classmates' heads in the foreground
    const classQ = () => {
      if (!D) return;
      [-60, 260, 560, 880, 1200, 1500, 1820].forEach((x, i) => {
        const q = c.el('div', 'dlg-mark', D.wrap, '?', `left:${x - 40}px;top:${880 + (i % 2) * 26}px;font-size:150px;z-index:14`);
        gsap.fromTo(q, { scale: 0, rotation: R(-40, 40), opacity: 0 }, { scale: 1, rotation: R(-12, 12), opacity: 1, duration: 0.4, ease: 'back.out(3)', delay: i * 0.07 });
        gsap.to(q, { y: -16, duration: 0.6, yoyo: true, repeat: -1, ease: 'sine.inOut', delay: 0.5 + i * 0.07 });
      });
    };
    const bars = () => {
      const t = c.el('div', 'abs', c.world, '', 'left:0;top:0;width:1920px;height:120px;background:#000;z-index:70');
      const b = c.el('div', 'abs', c.world, '', 'left:0;bottom:0;width:1920px;height:120px;background:#000;z-index:70');
      gsap.from(t, { y: -130, duration: 0.5, ease: 'power3.out' }); gsap.from(b, { y: 130, duration: 0.5, ease: 'power3.out' });
      return [t, b];
    };

    return [
      { cue: 'So now we were invited to Florida', hold: 6, run() {
          fresh();
          sky();
          const jet = c.el('div', 'abs', c.world, JET, 'left:0;top:120px;z-index:2');
          gsap.fromTo(jet, { x: -500, y: 260, rotation: -8 }, { x: 2300, y: -80, rotation: -14, duration: 3.2, ease: 'power1.inOut' });
          const bp = pass('?');
          gsap.set(bp, { left: 210, top: 290, transformPerspective: 1800 });
          gsap.fromTo(bp, { y: -1000, rotationX: 70, rotation: -14 }, { y: 0, rotationX: 0, rotation: -3, duration: 0.9, ease: 'back.out(1.2)', onComplete: () => c.shake(16) });
          gsap.to(bp, { y: -14, rotation: -2, duration: 2.4, yoyo: true, repeat: -1, ease: 'sine.inOut', delay: 1 });
          const q = bp.querySelector('.pd');
          gsap.to(q, { scale: 1.25, rotation: 10, duration: 0.5, yoyo: true, repeat: -1, ease: 'sine.inOut', transformOrigin: '30% 60%', delay: 0.9 });
          c.at(1.9, () => c.stamp('NOT US', { x: 1010, y: 800, size: 200, rot: -12, parent: c.el('div', 'abs', c.world, '', 'inset:0;z-index:20') }));
        } },
      { cue: 'Remember the president of my college', hold: 6, run() {
          fresh();
          const bg = c.el('div', 's11-full', c.world, '', `background:${GRN}`);
          const rays = c.el('div', 'abs', bg, `<svg width="3000" height="3000" viewBox="-1500 -1500 3000 3000"><g fill="#0B7A4B">${[...Array(16)].map((_, i) => { const a = i / 16 * Math.PI * 2, w = Math.PI / 16; return `<path d="M0 0 L${Math.cos(a - w / 2) * 2200} ${Math.sin(a - w / 2) * 2200} L${Math.cos(a + w / 2) * 2200} ${Math.sin(a + w / 2) * 2200}Z"/>`; }).join('')}</g></svg>`, 'left:-1000px;top:-1000px;width:3000px;height:3000px');
          gsap.to(rays, { rotation: 360, duration: 60, ease: 'none', repeat: -1 });
          c.el('div', 's11-dots', bg, '', 'opacity:.5');
          const sp = c.el('img', 'abs', c.world, '', 'left:40px;top:150px;height:1000px;width:auto;z-index:3;filter:drop-shadow(10px 0 0 #fff) drop-shadow(-10px 0 0 #fff) drop-shadow(0 -10px 0 #fff) drop-shadow(26px 30px 0 rgba(28,26,22,.55))');
          sp.src = 'img/s11/spinelli.png';
          gsap.fromTo(sp, { y: 900, scale: 0.7, rotation: -8 }, { y: 0, scale: 1, rotation: 0, duration: 0.9, ease: 'back.out(1.3)' });
          gsap.to(sp, { y: -14, rotation: 1.2, duration: 2.6, yoyo: true, repeat: -1, ease: 'sine.inOut', delay: 1 });
          const t1 = c.el('div', 'abs s11-big', c.world, 'President<br>of Babson', 'left:1010px;top:130px;font-size:190px;z-index:5');
          gsap.fromTo(t1, { x: 900, skewX: -20 }, { x: 0, skewX: 0, duration: 0.6, ease: 'power4.out', delay: 0.45 });
          const tag = c.el('div', 's11-tag', c.world, 'Founded<br>Jiffy Lube', 'left:1060px;top:600px;z-index:6;line-height:.95');
          gsap.set(tag, { rotation: -4 });
          c.at(1.4, () => { gsap.fromTo(tag, { scale: 2.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.25, ease: 'power4.in', onComplete: () => c.shake(22) }); });
          // an oil drop bouncing next to the tag
          const drop = c.el('div', 'abs', c.world, `<svg width="150" height="200" viewBox="0 0 150 200"><path d="M75 10 C75 10 10 100 10 135 C10 172 40 195 75 195 C110 195 140 172 140 135 C140 100 75 10 75 10Z" fill="${YEL}" stroke="${INK}" stroke-width="9"/><ellipse cx="52" cy="130" rx="12" ry="22" fill="#fff" opacity=".7"/></svg>`, 'left:1640px;top:650px;z-index:7;opacity:0');
          c.at(1.8, () => { gsap.fromTo(drop, { y: -400, opacity: 1 }, { y: 0, duration: 0.7, ease: 'bounce.out' }); gsap.to(drop, { rotation: 8, duration: 1.2, yoyo: true, repeat: -1, ease: 'sine.inOut', delay: 0.8 }); });
        } },
      { cue: 'He came to speak to our class for thirty minutes', hold: 7, run() {
          const d = classroom();
          d.enter('spin', { from: 'right' });
          c.at(0.9, () => d.say('spin', 'Any questions?'));
          c.at(2.8, () => {
            d.hush({ wide: false });
            d.P.ryan.restPose = 'raise';
            d.enter('ryan', { from: 'bottom', dur: 0.4 });
            c.at(0.25, () => { d.pose('ryan', 'raise', { dur: 0.25 }); c.shake(10); });
          });
          c.at(3.5, () => { d.say('ryan', 'Yes, I have a question.', { pose: 'raise', react: { spin: 'question' } }); });
          c.at(6.4, () => { d.hush(); d.P.ryan.restPose = null; d.pose('ryan', 'rest'); });
        } },
      { cue: 'started a five-minute presentation I had planned for him', hold: 7, run() {
          const d = need(); d.flush(); d.hush();
          d.P.ryan.restPose = null;
          d.wide();
          const sl = c.el('div', 's11-slide', d.wrap, `<img src="img/s11/team-cover.jpg"><p>Will Babson fly <i>Team 10</i> to Florida?</p>`, 'z-index:1');
          gsap.fromTo(sl, { scaleY: 0, transformOrigin: '50% 0%' }, { scaleY: 1, duration: 0.5, ease: 'power3.out', delay: 0.2 });
          const tm = c.el('div', 's11-timer', c.world, '5:00');
          gsap.fromTo(tm, { y: -300, rotation: 10 }, { y: 0, rotation: -3, duration: 0.6, ease: 'back.out(2)', delay: 0.5 });
          let s = 300;
          c.at(1.0, () => { tmr = setInterval(() => { if (!tm.isConnected || s <= 181) { clearInterval(tmr); return; } s -= 1; tm.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; }, 55); });
          d.move('ryan', 330, { dur: 0.5 }); d.move('spin', 1600, { dur: 0.6 });
          c.at(0.9, () => { d.pose('ryan', 'point', { side: 1 }); d.react('spin', 'nod'); });
          c.at(3.2, () => d.react('spin', 'question'));
        } },
      { cue: 'two minutes in, my professor cut me off', hold: 7, run() {
          const d = need(); d.flush(); if (tmr) clearInterval(tmr);
          gsap.set(d.P.ryan.root, { left: 330 }); d.P.ryan.x = 330;
          const tm = c.world.querySelector('.s11-timer');
          if (tm) { tm.textContent = '3:00'; gsap.set(tm, { color: '#FF5A4A' }); gsap.fromTo(tm, { scale: 1.3 }, { scale: 1, duration: 0.5, ease: 'elastic.out(1,.4)' }); gsap.to(tm, { x: 6, duration: 0.05, yoyo: true, repeat: 11 }); }
          d.hush({ wide: false });
          d.move('ryan', 760, { dur: 0.35 }); d.move('spin', 1500, { dur: 0.4 });
          d.enter('len', { from: 'left', dur: 0.35 });
          c.at(0.55, () => d.say('len', 'Thank you, that’s enough.', { shout: true, react: { ryan: 'shock' }, reactAt: 0.2 }));
          c.at(3.4, () => { d.hush(); classQ(); });
          c.at(3.6, () => { d.react('ryan', 'sink'); });
        } },
      { cue: 'Stand up if you think the president said yes', hold: 5, run() {
          if (D) D.wrap.querySelectorAll('.dlg-mark').forEach(k => k.remove());
          const card = c.el('div', 's11-full', c.world, '', `background:${RED};z-index:60`);
          const rays = c.el('div', 'abs', card, `<svg width="3000" height="3000" viewBox="-1500 -1500 3000 3000"><g fill="#B92E22">${[...Array(14)].map((_, i) => { const a = i / 14 * Math.PI * 2, w = Math.PI / 14; return `<path d="M0 0 L${Math.cos(a - w / 2) * 2200} ${Math.sin(a - w / 2) * 2200} L${Math.cos(a + w / 2) * 2200} ${Math.sin(a + w / 2) * 2200}Z"/>`; }).join('')}</g></svg>`, 'left:-540px;top:-1000px;width:3000px;height:3000px');
          gsap.to(rays, { rotation: 360, duration: 50, ease: 'none', repeat: -1 });
          c.el('div', 's11-dots', card, '', 'opacity:.4');
          for (let i = 0; i < 8; i++) {
            const a = c.el('div', 'abs', card, `<svg width="130" height="170" viewBox="0 0 130 170"><path d="M65 6 L124 76 H88 V164 H42 V76 H6Z" fill="${YEL}" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/></svg>`, `left:${i < 4 ? 40 + i * 70 : 1500 + (i - 4) * 90}px;top:1100px`);
            gsap.to(a, { y: -1400, duration: R(1.8, 2.6), ease: 'power1.in', repeat: -1, delay: i * 0.3 });
          }
          const t = c.el('div', 'abs s11-big', card, 'Stand<br>up', 'left:0;right:0;top:70px;text-align:center;font-size:400px;line-height:.82');
          const sub = c.el('div', 'abs', card, 'if you think he said <b style="color:#F6D33C">YES</b>', `left:0;right:0;top:810px;text-align:center;font:900 110px/1 Archivo;font-stretch:70%;color:#fff;text-transform:uppercase;-webkit-text-stroke:8px ${INK};paint-order:stroke fill;text-shadow:10px 10px 0 ${INK}`);
          gsap.fromTo(card, { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 0.45, ease: 'power4.out' });
          gsap.fromTo(t, { y: 600, scaleY: 0.4 }, { y: 0, scaleY: 1, duration: 0.6, ease: 'back.out(1.8)', delay: 0.15, onComplete: () => c.shake(24) });
          gsap.fromTo(sub, { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 0.4, delay: 0.7 });
          gsap.to(t, { scale: 1.04, duration: 0.7, yoyo: true, repeat: -1, ease: 'sine.inOut', delay: 1 });
        } },
      { cue: 'He said, "I don\'t know about that."', hold: 6, run() {
          const ov = [...c.world.querySelectorAll('.s11-full')].filter(e => e.style.zIndex === '60');
          ov.forEach(k => gsap.to(k, { y: 1100, duration: 0.45, ease: 'power3.in', onComplete: () => k.remove() }));
          c.world.querySelectorAll('.s11-timer').forEach(k => gsap.to(k, { y: -300, duration: 0.4, onComplete: () => k.remove() }));
          const d = need(); d.flush(); d.hush({ wide: false });
          d.wrap.querySelectorAll('.dlg-mark').forEach(k => k.remove());
          d.exit('len', 'left', { dur: 0.5 });
          c.at(0.5, () => { d.closeup('spin', 1.45, { dur: 0.5 }); d.say('spin', 'I don’t know about that.', { zoom: 1.45, pose: 'shrug', react: { ryan: 'sink' } }); });
          c.at(2.4, () => {
            const host = c.el('div', 'abs', c.world, '', 'inset:0;z-index:50');
            const s = c.stamp('I DON’T KNOW…', { x: 900, y: 950, size: 170, rot: -7, parent: host });
            c.at(0.35, () => gsap.to(s, { skewX: 10, scaleY: 0.9, duration: 0.32, yoyo: true, repeat: -1, ease: 'sine.inOut' }));
          });
        } },
      { cue: 'And he started walking out of the room', hold: 4, run() {
          c.world.querySelectorAll('.stamp').forEach(k => gsap.to(k, { y: 900, rotation: 30, duration: 0.6, ease: 'power2.in', onComplete: () => k.remove() }));
          const d = need(); d.flush(); d.hush();
          c.at(0.3, () => { d.exit('spin', 'right', { dur: 2.0 }); });
          c.at(1.0, () => d.react('ryan', 'shock'));
          c.at(2.4, () => { d.pose('ryan', 'reach', { side: 1 }); d.cam('ryan', 1.3, { dur: 1.2 }); });
        } },
      { cue: 'So I ran out of the classroom after him', hold: 8, run() {
          fresh();
          const d = D = DECK.dialogue(c, { ryan: Object.assign({}, CAST.ryan, { x: 560 }), spin: Object.assign({}, CAST.spin, { x: 1400 }) }, { crowd: 1 });
          d.set('hallway');
          gsap.set(d.P.spin.root, { autoAlpha: 1 });
          gsap.fromTo(d.P.spin.root, { x: -360 }, { x: 0, duration: 1.4, ease: 'power1.out' });
          gsap.fromTo(d.P.spin.inner, { y: 0 }, { y: -14, duration: 0.18, yoyo: true, repeat: 7 });
          d.enter('ryan', { from: 'left', dur: 0.4 });
          for (let i = 0; i < 9; i++) {
            const l = c.el('div', 'abs', d.wrap, '', `left:${R(-100, 300)}px;top:${R(300, 900)}px;width:${R(200, 380)}px;height:10px;border-radius:5px;background:${INK};z-index:6`);
            gsap.fromTo(l, { x: -400, opacity: 0.8 }, { x: 600, opacity: 0, duration: 0.6, delay: i * 0.05, onComplete: () => l.remove() });
          }
          c.at(1.0, () => d.say('ryan', 'President Spinelli, I’m so sorry, but I have to ask you one more time.', { react: { spin: 'question' } }));
          c.at(5.2, () => {
            d.say('ryan', 'We’ll film the whole thing!', { pose: 'both' });
            const film = c.el('div', 'abs', c.world, `<svg width="300" height="260" viewBox="0 0 300 260"><g class="top"><path d="M20 70 L280 20 L288 64 L28 114Z" fill="${INK}"/><path d="M60 62 L90 104 M130 50 L160 92 M200 36 L230 78" stroke="#fff" stroke-width="16"/></g><rect x="24" y="110" width="264" height="140" rx="10" fill="${INK}"/><text x="156" y="200" text-anchor="middle" font-family="Archivo" font-weight="900" font-size="56" fill="#fff">TAKE 1</text></svg>`, 'left:830px;top:640px;z-index:40');
            gsap.fromTo(film, { scale: 0, rotation: -30 }, { scale: 1, rotation: -6, duration: 0.5, ease: 'back.out(2)' });
            const top = film.querySelector('.top');
            gsap.fromTo(top, { rotation: -22, svgOrigin: '24 112' }, { rotation: 0, duration: 0.18, ease: 'power4.in', delay: 0.6, repeat: 2, repeatDelay: 0.6, onRepeat: () => c.shake(6) });
          });
        } },
      { cue: '"If your professor pays for half of the flights, I\'ll pay for the other half."', hold: 9, run() {
          const d = D; if (!d || !d.P.spin) return; d.flush(); d.hush({ wide: false });
          c.world.querySelectorAll('.abs[style*="z-index: 40"]').forEach(k => gsap.to(k, { scale: 0, duration: 0.3, onComplete: () => k.remove() }));
          d.say('spin', 'If your professor pays for half of the flights, I’ll pay for the other half.', { zoom: 1.3, pose: 'open', react: { ryan: 'shock' } });
          c.at(4.6, () => {
            d.hush();
            const tk = c.el('div', 'abs', c.world, `<div style="position:absolute;left:0;top:0;width:620px;height:100%;display:flex;align-items:center;justify-content:center;font:900 120px/0.9 Archivo;font-stretch:66%;text-align:center;color:${INK}">½<br>LEN</div>
              <div style="position:absolute;right:0;top:0;width:620px;height:100%;display:flex;align-items:center;justify-content:center;font:900 120px/0.9 Archivo;font-stretch:66%;text-align:center;color:${RED}">½<br>PRESIDENT</div>
              <div style="position:absolute;left:0;right:0;top:0;height:70px;background:#2F4B8C;border-bottom:7px solid ${INK}"></div>`,
              `left:330px;top:300px;width:1260px;height:480px;background:#FBF6EA;border:8px solid ${INK};border-radius:30px;box-shadow:18px 20px 0 rgba(28,26,22,.8);z-index:45`);
            gsap.fromTo(tk, { y: -900, rotation: 10 }, { y: 0, rotation: -2, duration: 0.55, ease: 'back.out(1.4)' });
            c.at(1.1, () => { gsap.set(tk, { rotation: 0 }); c.tear(tk, { a: 0.5, b: 0.5, jag: 34, fly: 0.12, dur: 1.4, nScraps: 30 }); });
          });
        } },
      { cue: 'I asked him, "Are you a man of your word?"', hold: 7, run() {
          c.world.querySelectorAll('.abs[style*="z-index: 45"]').forEach(k => gsap.to(k, { opacity: 0, duration: 0.3, onComplete: () => k.remove() }));
          const d = D; if (!d || !d.P.spin) return; d.flush(); d.hush({ wide: false });
          bars();
          d.say('ryan', 'Are you a man of your word?', { zoom: 1.55, pose: 'point', minTop: 150 });
          c.at(3.2, () => d.say('spin', 'I am.', { zoom: 1.65, pose: 'hips', big: true, minTop: 150 }));
          c.at(4.4, () => d.react('ryan', 'stand'));
        } },
      { cue: 'And we shook on it.', hold: 7, run() {
          if (D) { D.flush(); D.hush({ wide: false }); }
          const ov = c.el('div', 's11-full', c.world, '', 'z-index:80');
          const bg = c.el('div', 's11-full', ov, '', `background:${YEL}`);
          const rays = c.el('div', 'abs', bg, `<svg width="3200" height="3200" viewBox="-1600 -1600 3200 3200"><g fill="${RED}">${[...Array(20)].map((_, i) => { const a = i / 20 * Math.PI * 2, w = Math.PI / 20; return `<path d="M0 0 L${Math.cos(a - w / 2) * 2300} ${Math.sin(a - w / 2) * 2300} L${Math.cos(a + w / 2) * 2300} ${Math.sin(a + w / 2) * 2300}Z"/>`; }).join('')}</g></svg>`, 'left:-640px;top:-1060px;width:3200px;height:3200px');
          gsap.to(rays, { rotation: 360, duration: 40, ease: 'none', repeat: -1 });
          c.el('div', 's11-dots', bg, '', 'opacity:.55');
          // speed lines converging on the clasp
          let dl = ''; for (let i = 0; i < 60; i++) { const a = i / 60 * Math.PI * 2, w = 0.014 + Math.random() * 0.016, r0 = 330 + Math.random() * 200; dl += `M${960 + Math.cos(a) * r0} ${560 + Math.sin(a) * r0} L${960 + Math.cos(a - w) * 2000} ${560 + Math.sin(a - w) * 2000} L${960 + Math.cos(a + w) * 2000} ${560 + Math.sin(a + w) * 2000}Z`; }
          const lines = c.el('div', 'abs', ov, `<svg width="1920" height="1080" style="overflow:visible"><path d="${dl}" fill="${INK}"/></svg>`, 'inset:0;opacity:0');
          const S = 'stroke="' + INK + '" stroke-width="10" stroke-linejoin="round"';
          const svg = c.el('div', 'abs', ov, `<svg width="1920" height="1080" viewBox="0 0 1920 1080" style="overflow:visible">
              <g class="L"><path d="M-400 470 L700 455 C730 455 742 470 742 520 L742 640 C742 690 730 700 700 700 L-400 705Z" fill="#8E1A22" ${S}/>
                <path d="M-400 500 L690 490" stroke="#B0303A" stroke-width="22" opacity=".6"/>
                <rect x="690" y="440" width="70" height="280" rx="16" fill="#FBF6EA" ${S}/>
                <path d="M752 470 C820 440 930 440 980 470 L1000 560 C1000 640 960 690 890 700 L760 700Z" fill="#D19C72" ${S}/></g>
              <g class="R"><path d="M2320 470 L1240 455 C1210 455 1198 470 1198 520 L1198 640 C1198 690 1210 700 1240 700 L2320 705Z" fill="#1C2533" ${S}/>
                <path d="M2320 500 L1250 490" stroke="#33425A" stroke-width="22" opacity=".7"/>
                <rect x="1180" y="440" width="70" height="280" rx="16" fill="#DCE6F2" ${S}/><circle cx="1215" cy="600" r="12" fill="#B48A3C" stroke="${INK}" stroke-width="5"/>
                <path d="M1188 470 C1120 440 1010 448 960 480 L930 600 C930 660 980 700 1050 704 L1188 700Z" fill="#F2CFAE" ${S}/>
                ${[0, 1, 2, 3].map(k => `<path d="M${1010 - k * 6} ${500 + k * 50} C940 ${494 + k * 50} 880 ${498 + k * 50} 846 ${520 + k * 50} C826 ${534 + k * 50} 836 ${560 + k * 50} 860 ${558 + k * 50} C900 ${552 + k * 50} 960 ${552 + k * 50} 1010 ${552 + k * 50}" fill="#F2CFAE" ${S}/>`).join('')}</g>
              <g class="T"><path d="M860 470 C900 420 990 410 1040 440 C1060 456 1050 480 1020 478 C980 474 930 480 900 500Z" fill="#D19C72" ${S}/></g>
            </svg>`, 'inset:0');
          const L = svg.querySelector('.L'), Rg = svg.querySelector('.R'), T = svg.querySelector('.T');
          const flash = c.el('div', 'abs', ov, '', 'inset:0;background:#fff;opacity:0');
          const tl = gsap.timeline();
          // extreme slow-motion close-up on the gap, then the camera snaps back on impact
          tl.fromTo(svg, { scale: 2.4, y: 60, transformOrigin: '960px 580px' }, { scale: 2.1, duration: 1.5, ease: 'none' }, 0)
            .to(svg, { scale: 1.45, y: 110, duration: 0.3, ease: 'power4.out' }, 1.5)
            .fromTo([L, T], { x: -330 }, { x: 0, duration: 1.5, ease: 'sine.in' }, 0)
            .fromTo(Rg, { x: 330 }, { x: 0, duration: 1.5, ease: 'sine.in' }, 0)
            .fromTo(T, { opacity: 0 }, { opacity: 1, duration: 0.01 }, 1.45)
            .set(flash, { opacity: 1 }, 1.5).to(flash, { opacity: 0, duration: 0.35 }, 1.58)
            .add(() => { c.shake(48); c.scraps({ pts: [[960, 560]], n: 40, color: '#FBF6EA', parent: ov, power: 1.4 }); }, 1.5)
            .fromTo(lines, { opacity: 0, scale: 1.3, transformOrigin: '960px 560px' }, { opacity: 0.9, scale: 1, duration: 0.2 }, 1.5)
            .to(svg, { y: 50, duration: 0.14, yoyo: true, repeat: 5, ease: 'sine.inOut' }, 1.8)
            .to(lines, { opacity: 0.35, duration: 0.8 }, 2.6);
          const deal = c.el('div', 'abs', ov, `<svg width="900" height="520" viewBox="0 0 900 520" style="overflow:visible"><polygon points="${(() => { const p = []; for (let i = 0; i < 44; i++) { const a = i / 44 * Math.PI * 2, r = i % 2 ? 0.74 : 1; p.push(`${450 + Math.cos(a) * 450 * r},${260 + Math.sin(a) * 260 * r}`); } return p.join(' '); })()}" fill="${RED}" stroke="${INK}" stroke-width="12" stroke-linejoin="round" transform="translate(16 18)" opacity=".9"/><polygon points="${(() => { const p = []; for (let i = 0; i < 44; i++) { const a = i / 44 * Math.PI * 2, r = i % 2 ? 0.74 : 1; p.push(`${450 + Math.cos(a) * 450 * r},${260 + Math.sin(a) * 260 * r}`); } return p.join(' '); })()}" fill="#fff" stroke="${INK}" stroke-width="12" stroke-linejoin="round"/><text x="450" y="340" text-anchor="middle" font-family="Archivo" font-weight="900" font-size="250" font-stretch="64%" fill="${RED}" stroke="${INK}" stroke-width="10" paint-order="stroke">DEAL!</text></svg>`, 'left:510px;top:-40px;opacity:0');
          tl.fromTo(deal, { scale: 3, rotation: -20, opacity: 0 }, { scale: 1, rotation: -6, opacity: 1, duration: 0.24, ease: 'power4.in' }, 1.75)
            .add(() => c.shake(30), 1.99)
            .to(deal, { scale: 1.06, duration: 0.5, yoyo: true, repeat: -1, ease: 'sine.inOut' }, 2.1);
          // freeze-frame: the whole shot becomes a comic panel, with both heads popping in
          const heads = [['img/dlg/ryan.png', 70, 650, -10], ['img/dlg/spinelli.png', 1490, 640, 8]].map(([src, x, y, r]) => {
            const h = c.el('img', 'abs', c.world, '', `left:${x}px;top:${y}px;height:430px;width:auto;z-index:85;filter:drop-shadow(14px 16px 0 rgba(28,26,22,.8))`);
            h.src = src; gsap.set(h, { scale: 0, rotation: r }); return h;
          });
          tl.to(ov, { scale: 0.84, rotation: -1.5, duration: 0.5, ease: 'back.out(1.6)', boxShadow: `0 0 0 18px #fff, 0 0 0 26px ${INK}, 30px 36px 0 26px rgba(28,26,22,.5)` }, 2.8)
            .to(heads, { scale: 1, duration: 0.45, ease: 'back.out(2.4)', stagger: 0.12 }, 3.0)
            .add(() => heads.forEach((h, i) => gsap.to(h, { y: -16, rotation: i ? 4 : -4, duration: 0.9, yoyo: true, repeat: -1, ease: 'sine.inOut' })), 3.5);
          const bgPaper = c.el('div', 's11-full', c.world, '', `background:${INK};z-index:79;opacity:0`);
          tl.to(bgPaper, { opacity: 1, duration: 0.3 }, 2.8);
        } },
      { cue: 'So I went straight to Len', hold: 8, run() {
          fresh();
          const d = D = DECK.dialogue(c, { ryan: Object.assign({}, CAST.ryan, { x: 520 }), len: Object.assign({}, CAST.len, { x: 1400 }) }, { crowd: 1 });
          d.set('office');
          gsap.set(d.P.len.root, { autoAlpha: 1 });
          d.enter('ryan', { from: 'left', dur: 0.35 });
          c.at(0.8, () => d.say('ryan', 'The president will pay half. You pay the other half, plus an Airbnb.', { small: true, pose: 'open' }));
          c.at(4.6, () => d.say('len', 'I need some time to think about it.', { zoom: 1.35, pose: 'hips', react: { ryan: 'sink' } }));
          c.at(7.2, () => {
            d.hush();
            const clk = c.el('div', 'abs', c.world, `<svg width="300" height="300" viewBox="0 0 300 300"><circle cx="150" cy="150" r="136" fill="#FBF6EA" stroke="${INK}" stroke-width="14"/><g class="h"><path d="M150 150 V92" stroke="${INK}" stroke-width="16" stroke-linecap="round"/></g><g class="m"><path d="M150 150 V40" stroke="${RED}" stroke-width="10" stroke-linecap="round"/></g><circle cx="150" cy="150" r="12" fill="${INK}"/></svg>`, 'left:810px;top:60px;z-index:40');
            gsap.fromTo(clk, { scale: 0, rotation: -40 }, { scale: 1, rotation: 0, duration: 0.5, ease: 'back.out(2)' });
            gsap.to(clk.querySelector('.m'), { rotation: 360, svgOrigin: '150 150', duration: 1.2, ease: 'none', repeat: -1 });
            gsap.to(clk.querySelector('.h'), { rotation: 360, svgOrigin: '150 150', duration: 14, ease: 'none', repeat: -1 });
          });
        } },
      { cue: 'So I emailed his assistant over and over and over again', hold: 7, run() {
          fresh();
          const bg = c.el('div', 's11-full', c.world, '', 'background:#2F4B8C');
          c.el('div', 's11-dots', bg, '', 'opacity:.35');
          const subj = ['Florida flights', 'Following up', 'Quick follow-up', 'Just checking in', 'Re: Florida', 'Re: Re: Florida', 'One more time', 'Any update?', 'Re: Re: Re: Florida', 'So sorry to bother you', 'Florida (again)', 'Re: Florida (again)', 'Still us!', 'Last one, promise'];
          const pile = c.el('div', 'abs', c.world, '', 'left:760px;top:0;width:1100px;height:1080px;perspective:1600px;z-index:5');
          const tower = c.el('div', 'abs', pile, '', 'left:0;top:0;width:1100px;height:1080px;transform-origin:50% 100%');
          subj.forEach((s, i) => c.at(0.15 + i * 0.3, () => {
            const m = c.el('div', 's11-mail', tower, `<i>✉</i>${s}`, `left:${30 + R(-30, 30)}px;top:${890 - i * 60}px;z-index:${10 + i}`);
            gsap.fromTo(m, { x: R(-1400, 900), y: R(-700, 400), rotation: R(-70, 70), scale: 1.4 }, { x: 0, y: 0, rotation: R(-4, 4), scale: 1, duration: 0.42, ease: 'power3.out', onComplete: () => { c.shake(5); gsap.fromTo(tower, { rotation: R(-1.5, 1.5) }, { rotation: 0, duration: 0.6, ease: 'elastic.out(1,.4)' }); } });
          }));
          c.at(4.6, () => gsap.to(tower, { rotation: 2.2, duration: 1.6, yoyo: true, repeat: -1, ease: 'sine.inOut' }));
          const n = c.el('div', 'abs s11-big', c.world, '×0', `left:70px;top:250px;font-size:420px;color:${YEL};z-index:20`);
          let k = 0;
          const bump = () => { if (!n.isConnected || k >= subj.length) return; n.textContent = '×' + (++k); gsap.fromTo(n, { scale: 1.18 }, { scale: 1, duration: 0.25, ease: 'back.out(3)' }); c.at(0.3, bump); };
          c.at(0.45, bump);
          const lab = c.el('div', 'abs', c.world, 'emails', 'left:90px;top:640px;font:900 110px/1 Archivo;font-stretch:66%;text-transform:uppercase;color:#fff;z-index:20');
          gsap.from(lab, { opacity: 0, y: 40, duration: 0.4, delay: 0.6 });
        } },
      { cue: 'And he said yes.', hold: 8, run() {
          fresh();
          sky();
          const pl = c.el('div', 'abs', c.world, PLANE, 'left:0;top:0;width:300px;height:200px;z-index:30;filter:drop-shadow(0 20px 16px rgba(30,20,10,.3))');
          const pts = [[-300, 900], [600, 300], [1200, 760], [1700, 260], [700, 540]];
          const tl = gsap.timeline();
          gsap.set(pl, { x: pts[0][0], y: pts[0][1], rotation: -20, scale: 1.4 });
          pts.slice(1).forEach(([x, y], i) => tl.to(pl, { x: x - 150, y: y - 100, rotation: i % 2 ? -25 : 20, duration: 0.45, ease: 'sine.inOut' }));
          tl.to(pl, { scale: 0.2, opacity: 0, rotation: 360, duration: 0.25 });
          const bp = pass('BABSON');
          bp.querySelector('.pd').style.color = GRN;
          gsap.set(bp, { left: 50, top: 300, scale: 0.8, transformOrigin: '0 0', opacity: 0, zIndex: 10 });
          tl.fromTo(bp, { opacity: 0, rotation: 16, y: 80 }, { opacity: 1, rotation: -3, y: 0, duration: 0.45, ease: 'back.out(1.6)' }, '-=0.1')
            .add(() => { c.shake(26); c.stamp('PAID BY BABSON', { x: 650, y: 905, size: 140, rot: -6, big: true, parent: c.el('div', 'abs', c.world, '', 'inset:0;z-index:40') }); }, '+=0.15');
          // the real approval email, highlighted
          const ph = c.el('div', 'abs', c.world, `<img src="img/s11/len-email.jpg" style="display:block;width:100%;height:auto"><div class="hl" style="position:absolute;left:4%;top:71%;width:68%;height:7%;background:${YEL};mix-blend-mode:multiply;transform-origin:0 50%"></div>`,
            `left:1320px;top:110px;width:560px;border:10px solid ${INK};border-radius:34px;overflow:hidden;box-shadow:20px 24px 0 rgba(28,26,22,.7);z-index:20;background:#000`);
          tl.fromTo(ph, { x: 800, rotation: 20 }, { x: 0, rotation: 4, duration: 0.6, ease: 'back.out(1.4)' }, '+=0.3')
            .fromTo(ph.querySelector('.hl'), { scaleX: 0 }, { scaleX: 1, duration: 0.5, ease: 'power2.out' }, '+=0.1');
          tl.add(() => {
            gsap.to(bp, { y: -12, duration: 2.4, yoyo: true, repeat: -1, ease: 'sine.inOut' });
            gsap.to(ph, { y: 12, rotation: 3, duration: 2.8, yoyo: true, repeat: -1, ease: 'sine.inOut' });
            for (let i = 0; i < 70; i++) {
              const f = c.el('div', 'abs', c.world, '', `left:${R(0, 1920)}px;top:-40px;width:${R(14, 26)}px;height:${R(22, 40)}px;background:${[RED, YEL, GRN, '#2F4B8C', '#fff'][i % 5]};z-index:50`);
              gsap.to(f, { y: 1200, x: `+=${R(-200, 200)}`, rotation: R(-720, 720), duration: R(2.6, 4.4), ease: 'none', repeat: -1, delay: R(0, 3) });
            }
          });
        } },
    ];
  });
})();
