/* 06 LEN GREEN: the private jet loop, 90 / 42 companies, the $1 paycheck, every General Mills brand
   rains into a pile, the $2.4B check, Len walks out (animated), the rip, "Why 8?", jersey #8, $8B, PAID. */
(() => {
  const st = document.createElement('style');
  st.textContent = `
  .s06-logo{position:absolute;left:0;top:0;width:250px;height:170px;background:#fff;border-radius:18px;display:flex;align-items:center;justify-content:center;
    box-shadow:0 10px 18px rgba(60,40,10,.2),inset 0 0 0 2px rgba(120,100,70,.08);will-change:transform}
  .s06-logo img{max-width:200px;max-height:120px;object-fit:contain}
  .s06-co{position:absolute;width:150px;height:96px;background:var(--stock);border-radius:10px;box-shadow:0 8px 14px rgba(60,40,10,.16);
    display:flex;align-items:center;justify-content:center;font:700 13px Inter;letter-spacing:.18em;color:var(--mute)}
  .s06-co b{font:400 40px Fraunces;color:var(--ink);letter-spacing:-.02em;margin-right:6px}
  .s06-pay{position:absolute;left:360px;top:250px;width:1200px;height:520px;border-radius:12px;color:#2a2622;
    background:repeating-linear-gradient(0deg,rgba(47,75,140,.05) 0 2px,transparent 2px 8px),linear-gradient(135deg,#f3f0e6,#e9e4d4);
    box-shadow:0 40px 60px rgba(60,40,10,.25),inset 0 0 0 12px rgba(255,255,255,.45),inset 0 0 0 14px rgba(47,75,140,.2)}
  `;
  document.head.appendChild(st);
  const R = gsap.utils.random;
  const BRANDS = ['cheerios', 'nature-valley', 'haagen-dazs', 'pillsbury', 'betty-crocker', 'old-el-paso', 'lucky-charms', 'cinnamon-toast-crunch',
    'totinos', 'trix', 'fruit-by-the-foot', 'gushers', 'chex', 'wheaties', 'bugles', 'progresso', 'annies', 'fiber-one', 'yoplait', 'blue-buffalo'];
  const EXT = { 'blue-buffalo': 'png', chex: 'png', 'lucky-charms': 'png', 'old-el-paso': 'png', trix: 'png', wheaties: 'png' };

  const SIG = 'M10 80 C 30 10, 60 10, 55 70 S 70 110, 95 60 C 110 30, 120 90, 140 70 C 160 50, 150 100, 175 75 L 190 60 C 205 45, 215 95, 240 70 C 260 50, 280 40, 270 80 C 265 100, 300 95, 320 60 C 335 35, 350 85, 370 70 C 390 55, 400 80, 430 62 C 450 50, 470 75, 500 58';
  function check(c, amount, words, memo, sig) {
    return c.el('div', 'check', c.world,
      `<div class="co">GENERAL MILLS, INC.<small>Minneapolis, Minnesota</small></div>
       <div class="no">No. 2018</div>
       <div class="pay">PAY TO THE<br>ORDER OF</div>
       <div class="payee">Blue Buffalo</div>
       <div class="amt">$${amount}</div>
       <div class="words">${words}</div>
       <div class="memo">MEMO<span>${memo}</span></div>
       <div class="sig">${sig ? `<svg width="520" height="110" viewBox="0 0 520 110"><path d="${SIG}" fill="none" stroke="#14306b" stroke-width="4" stroke-linecap="round"/></svg>` : ''}</div>
       <div class="micr">⑆0218⑆ 004 2018 ⑈ 0008</div>`,
      'left:210px;top:210px;z-index:20');
  }
  const JET = `<svg width="420" height="160" viewBox="0 0 420 160">
    <path d="M30 92 C 60 70, 300 62, 372 70 C 404 74, 414 88, 400 98 C 380 110, 120 112, 40 106 Z" fill="#FBF6EA" stroke="#1C1A16" stroke-width="4"/>
    <path d="M60 86 L 20 30 L 58 32 L 120 84 Z" fill="#D33A2C" stroke="#1C1A16" stroke-width="4"/>
    <path d="M180 96 L 120 150 L 160 150 L 250 98 Z" fill="#E9E1CF" stroke="#1C1A16" stroke-width="4"/>
    <g fill="#2F4B8C">${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${200 + i * 26}" y="76" width="14" height="10" rx="4"/>`).join('')}</g>
    <path d="M372 72 C 386 74, 396 80, 398 86 L 372 86 Z" fill="#2F4B8C"/>
    <rect x="70" y="92" width="70" height="20" rx="10" fill="#cfc5b2" stroke="#1C1A16" stroke-width="3"/></svg>`;

  DECK.addScene('Len Green', c => {
    let D, c1, c2, eight, qm, logosLayer, eng, bodies = [];
    const fresh = () => { c.world.innerHTML = ''; gsap.set(c.camF, { x: 0, y: 0, scale: 1 }); };
    const cast = {
      len: { name: 'Len Green', x: 1400, color: '#1C2533', face: 'img/faces/len.png', hairStyle: 'short', hair: '#9a948a', skin: '#F2CFAE', tie: '#8E1F2F' },
      a1: { name: 'General Mills', x: 380, color: '#2F4B8C', hairStyle: 'short', hair: '#3b2b22', skin: '#E8B98F', glasses: true, tie: '#1C1A16' },
      a2: { x: 640, color: '#3D5A99', hairStyle: 'bun', hair: '#6b4a2b', skin: '#F2CFAE', tie: '#1C1A16' },
      a3: { x: 900, color: '#28406f', hairStyle: 'bald', hair: '#3b2b22', skin: '#A8714B', glasses: true, tie: '#1C1A16' },
    };

    function jetLoop() {
      const svgNS = 'http://www.w3.org/2000/svg';
      const path = document.createElementNS(svgNS, 'path');
      path.setAttribute('d', 'M -300 760 C 300 760, 640 260, 960 330 C 1280 400, 1220 760, 960 720 C 700 680, 760 330, 1200 300 S 1900 240, 2300 180');
      const L = path.getTotalLength();
      const jet = c.el('div', 'abs', c.world, JET, 'left:0;top:0;width:420px;height:160px;z-index:8;filter:drop-shadow(0 18px 14px rgba(60,40,10,.25))');
      const o = { p: 0 }; let lastPuff = 0;
      return gsap.to(o, { p: 1, duration: 3.4, ease: 'power1.inOut', onUpdate() {
        const d = o.p * L, a = path.getPointAtLength(d), b = path.getPointAtLength(Math.min(L, d + 2));
        const ang = Math.atan2(b.y - a.y, b.x - a.x) * 57.3;
        jet.style.transform = `translate(${a.x - 210}px,${a.y - 80}px) rotate(${ang}deg)`;
        if (d - lastPuff > 46) {
          lastPuff = d;
          const r = R(26, 44), pf = c.el('div', 'abs', c.world, '', `left:${a.x - r / 2}px;top:${a.y - r / 2}px;width:${r}px;height:${r}px;border-radius:50%;background:#fffaf0;box-shadow:0 4px 8px rgba(60,40,10,.12);z-index:7`);
          gsap.fromTo(pf, { scale: 0.2 }, { scale: 1, duration: 0.4, ease: 'back.out(2)' });
          gsap.to(pf, { opacity: 0, scale: 1.6, duration: 1.6, delay: 0.8, onComplete: () => pf.remove() });
        }
      } });
    }

    function logoRain() {
      const { Engine, Bodies, Composite, Body } = Matter;
      eng = Engine.create(); eng.gravity.y = 1.3;
      Composite.add(eng.world, [Bodies.rectangle(960, 1110, 2600, 60, { isStatic: true }), Bodies.rectangle(-30, 0, 60, 4000, { isStatic: true }), Bodies.rectangle(1950, 0, 60, 4000, { isStatic: true })]);
      logosLayer = c.el('div', 'abs', c.world, '', 'inset:0;z-index:4');
      let alive = true, last = 0, acc = 0; c.onClear(() => { alive = false; });
      const list = [...BRANDS, ...BRANDS.slice(0, 16)];
      list.forEach((b, i) => c.later(i * 0.085, () => {
        if (!alive) return;
        const w = 250, h = 170;
        const bd = Bodies.rectangle(R(200, 1720), R(-500, -200), w, h, { angle: R(-0.6, 0.6), restitution: 0.15, friction: 0.6, chamfer: { radius: 16 } });
        Body.setAngularVelocity(bd, R(-0.06, 0.06));
        Composite.add(eng.world, bd);
        const d = c.el('div', 's06-logo', logosLayer, `<img src="img/logos/${b}.${EXT[b] || 'svg'}" onerror="this.parentNode.textContent='${b.replace(/-/g, ' ')}'">`);
        bodies.push({ bd, d, w, h });
      }));
      (function loop(now) {
        if (!alive) return;
        acc += Math.min(50, now - (last || now)); last = now;
        let k = 0; while (acc >= 16.667 && k++ < 3) { Engine.update(eng, 16.667); acc -= 16.667; }
        for (const o of bodies) o.d.style.transform = `translate(${o.bd.position.x - o.w / 2}px,${o.bd.position.y - o.h / 2}px) rotate(${o.bd.angle}rad)`;
        requestAnimationFrame(loop);
      })(performance.now());
      const gm = c.el('div', 'abs', c.world, '<img src="img/logos/general-mills.svg" style="width:100%;height:100%;object-fit:contain">', 'left:660px;top:120px;width:600px;height:300px;z-index:6;background:#fff;border-radius:24px;padding:40px;box-shadow:0 30px 50px rgba(60,40,10,.25)');
      gsap.fromTo(gm, { scale: 0, rotation: -10 }, { scale: 1, rotation: -2, duration: 0.7, ease: 'back.out(2)', delay: 0.1 });
      return gm;
    }

    return [
      { cue: 'Fast forward to this year at Babson', hold: 4, run() {
          fresh();
          jetLoop();
          const t = c.el('div', 'big-type', c.world, 'Len Green', 'left:0;right:0;top:400px;text-align:center;font-size:260px;font-style:italic;font-weight:300;opacity:0');
          gsap.to(t, { opacity: 1, duration: 0.8, delay: 2.4 });
          gsap.fromTo(t, { y: 40 }, { y: 0, duration: 1.2, delay: 2.4, ease: 'power3.out' });
          c.el('div', 'lab', c.world, 'Babson College', 'left:0;right:0;top:700px;text-align:center;font-size:22px;opacity:0').id = 's06-sub';
          gsap.to('#s06-sub', { opacity: 1, duration: 0.6, delay: 3.0 });
        } },
      { cue: 'Len Green is ninety years old', hold: 6, run() {
          fresh();
          const pol = c.el('div', 'polaroid', c.world, '<div style="background-image:url(img/len-portrait.jpg);background-position:50% 20%"></div><p>Len Green</p>', 'left:690px;top:150px;width:540px;height:700px;z-index:5');
          gsap.fromTo(pol, { y: 900, rotation: 12 }, { y: 0, rotation: -3, duration: 0.8, ease: 'power3.out' });
          const age = c.el('div', 'big-type', c.world, '90', 'left:150px;top:260px;font-size:380px;color:var(--red);opacity:0');
          const ag = c.el('div', 'lab', c.world, 'years old', 'left:170px;top:600px;font-size:24px;opacity:0');
          gsap.fromTo(age, { scale: 2.4, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.3, ease: 'power4.in', delay: 0.8, onComplete: () => c.shake(22) });
          gsap.to(ag, { opacity: 1, delay: 1.2, duration: 0.4 });
          // 42 company tickets burst out from behind the photo
          c.at(2.0, () => {
            const XS = [30, 190, 350, 510, 1250, 1410, 1570, 1730];
            for (let i = 0; i < 42; i++) {
              const x = XS[i % 8], y = 30 + Math.floor(i / 8) * 150;
              const tk = c.el('div', 's06-co', c.world, `<b>${i + 1}</b>CO.`, `left:${x}px;top:${y}px;z-index:3`);
              gsap.fromTo(tk, { x: 960 - x - 75, y: 540 - y - 48, scale: 0.2, rotation: R(-90, 90), opacity: 0 }, { x: 0, y: 0, scale: 1, rotation: R(-8, 8), opacity: 1, duration: 0.7, ease: 'back.out(1.4)', delay: i * 0.03 });
            }
            gsap.to([age, ag], { opacity: 0, duration: 0.3 });
            const n42 = c.el('div', 'big-type', c.world, '42', 'left:0;right:0;top:880px;text-align:center;font-size:150px;color:var(--ink);z-index:9;opacity:0;text-shadow:0 0 30px var(--paper)');
            const lab = c.el('div', 'lab', c.world, 'companies', 'left:1080px;top:960px;font-size:24px;z-index:9;opacity:0');
            gsap.to([n42, lab], { opacity: 1, duration: 0.4, delay: 1.4 });
          });
        } },
      { cue: 'He negotiated his salary with Babson', hold: 6, run() {
          fresh();
          const pay = c.el('div', 's06-pay', c.world,
            `<div style="position:absolute;left:60px;top:50px;font:600 30px Fraunces;letter-spacing:.06em;color:#2F4B8C">BABSON COLLEGE<small style="display:block;font:500 15px Inter;letter-spacing:.2em;opacity:.6;margin-top:6px">PAYROLL · ANNUAL SALARY</small></div>
             <div style="position:absolute;left:60px;top:200px;font:600 15px Inter;letter-spacing:.18em;opacity:.7">PAY TO THE ORDER OF</div>
             <div style="position:absolute;left:330px;top:180px;width:520px;border-bottom:2px solid rgba(0,0,0,.35);font:italic 400 58px Fraunces">Len Green</div>
             <div class="s06-amt" style="position:absolute;right:60px;top:170px;width:300px;height:90px;border:2px solid rgba(47,75,140,.45);background:rgba(255,255,255,.6);border-radius:6px;font:500 50px ui-monospace,Menlo;display:flex;align-items:center;justify-content:center">$0.00</div>
             <div style="position:absolute;left:60px;right:60px;top:300px;border-bottom:2px solid rgba(0,0,0,.35);font:italic 400 42px Fraunces;padding-bottom:6px">One dollar & 00/100</div>
             <div style="position:absolute;left:60px;top:410px;font:600 15px Inter;letter-spacing:.2em">MEMO <span style="font:italic 400 38px Fraunces;letter-spacing:0;margin-left:14px;color:#14306b">per year</span></div>`);
          gsap.fromTo(pay, { y: -900, rotation: -8 }, { y: 0, rotation: 2, duration: 0.8, ease: 'power3.out' });
          const amt = pay.querySelector('.s06-amt'); const o = { v: 0 };
          gsap.to(o, { v: 1, duration: 0.9, delay: 0.9, ease: 'power2.out', onUpdate: () => { amt.textContent = '$' + o.v.toFixed(2); } });
          c.at(2.4, () => c.stamp('NO FACULTY MEETINGS', { x: 1060, y: 770, size: 96, rot: -8 }));
        } },
      { cue: 'You might not know the name General Mills', hold: 7, run() { fresh(); logoRain(); } },
      { cue: 'and they offered two point four billion dollars', hold: 3, run() {
          const dim = c.el('div', 'abs', c.world, '', 'inset:0;background:rgba(239,231,214,.75);z-index:15');
          gsap.fromTo(dim, { opacity: 0 }, { opacity: 1, duration: 0.4 });
          c1 = check(c, '2,400,000,000.00', 'Two billion, four hundred million & 00/100', 'pet food', false);
          gsap.fromTo(c1, { y: 1000, rotation: 9 }, { y: 0, rotation: -2, duration: 0.7, ease: 'power3.out' });
        } },
      { cue: 'And Len just got up and walked out of the room', hold: 8, run() {
          const host = c.el('div', 'abs', c.world, '', 'inset:0;z-index:30');
          gsap.fromTo(host, { clipPath: 'circle(0% at 50% 50%)' }, { clipPath: 'circle(75% at 50% 50%)', duration: 0.7, ease: 'power2.inOut' });
          const d = D = DECK.dialogue(c, cast, { parent: host });
          d.set('office');
          ['a1', 'a2', 'a3', 'len'].forEach((k, i) => gsap.set(d.P[k].root, { autoAlpha: 1 }));
          c.at(0.6, () => d.say('len', 'That’s a disrespectful offer.', { cam: false, react: { a1: 'shock', a2: 'shock', a3: 'shock' } }));
          c.at(3.0, () => { d.hush(); d.exit('len', 'right'); });
          c.at(3.6, () => { d.move('a1', 1100, { dur: 1.0 }); d.move('a2', 1300, { dur: 1.1 }); d.move('a3', 1500, { dur: 1.2 }); });
          c.at(4.0, () => d.say('a1', 'Wait, wait, wait! How much do you want?', { shout: true, cam: false }));
        } },
      { cue: 'How much do you want? (the check rips)', hold: 3, run() {
          if (D) { const host = D.P.len.root.parentNode; gsap.to(host, { clipPath: 'circle(0% at 50% 50%)', duration: 0.5, ease: 'power2.in', onComplete: () => host.remove() }); }
          if (!c1) c1 = check(c, '2,400,000,000.00', 'Two billion, four hundred million & 00/100', 'pet food', false);
          c.at(0.55, () => c.tear(c1, { a: 0.53, b: 0.46, jag: 30, scrapColor: '#e6eee0', nScraps: 40 }));
        } },
      { cue: '"Eight billion. Take it or leave it."', hold: 6, run() {
          eight = c.el('div', 'big-type', c.world, '8', 'left:960px;top:560px;font-size:900px;color:var(--ink);z-index:40');
          qm = c.el('div', 'big-type', c.world, '?', 'left:1330px;top:620px;font-size:420px;color:var(--red);font-style:italic;font-weight:300;z-index:40');
          gsap.set([eight, qm], { xPercent: -50, yPercent: -50 });
          gsap.fromTo(eight, { scale: 2.6, opacity: 0, rotation: -10 }, { scale: 1, opacity: 1, rotation: 0, duration: 0.3, ease: 'power4.in', onComplete: () => c.shake(44) });
          gsap.fromTo(qm, { scale: 0, rotation: 40 }, { scale: 1, rotation: 8, duration: 0.6, ease: 'back.out(3)', delay: 1.6 });
        } },
      { cue: 'Because I was number eight on my high school football team', hold: 6, run() {
          // Len, in his football jersey
          gsap.to([eight, qm], { opacity: 0.08, duration: 0.4 });
          const host = c.el('div', 'abs', c.world, '', 'inset:0;z-index:45');
          const d = DECK.dialogue(c, { len: Object.assign({}, cast.len, { x: 960, color: '#D33A2C', jersey: '8', tie: null, shirt: '#D33A2C', name: 'Len Green · #8' }) }, { parent: host });
          d.enter('len', { from: 'bottom' });
          c.at(0.8, () => d.jersey('len'));
          c.at(1.3, () => d.say('len', 'Because I was number eight on my high school football team.', { cam: false }));
          // footballs fly
          c.at(1.0, () => { for (let i = 0; i < 6; i++) { const f = c.el('div', 'abs', host, '<svg width="120" height="76" viewBox="0 0 120 76"><ellipse cx="60" cy="38" rx="58" ry="34" fill="#8B4A26"/><path d="M40 38 H80 M48 30 V46 M56 30 V46 M64 30 V46 M72 30 V46" stroke="#fff" stroke-width="4"/></svg>', `left:${R(100, 1700)}px;top:1100px`); gsap.to(f, { y: -R(900, 1300), x: R(-200, 200), rotation: R(-720, 720), duration: R(1.4, 2), ease: 'power2.out' }); gsap.to(f, { opacity: 0, delay: 1.6, duration: 0.4 }); } });
          this.host = host;
        } },
      { cue: 'And General Mills paid it', hold: 5, run() {
          const prev = this; const steps = c.world.querySelectorAll('div[style*="z-index: 45"]'); steps.forEach(h => gsap.to(h, { opacity: 0, duration: 0.3, onComplete: () => h.remove() }));
          if (!eight) { eight = c.el('div', 'big-type', c.world, '8', 'left:960px;top:560px;font-size:900px;color:var(--ink);z-index:40'); gsap.set(eight, { xPercent: -50, yPercent: -50 }); }
          gsap.to(eight, { opacity: 1, duration: 0.2 });
          c2 = check(c, '8,000,000,000.00', 'Eight billion & 00/100', '#<b class="m8" style="font-weight:400;opacity:0">8</b>', true);
          c2.style.zIndex = 41;
          const path = c2.querySelector('path'); const L = path.getTotalLength();
          gsap.set(path, { strokeDasharray: L, strokeDashoffset: L });
          const m8 = c2.querySelector('.m8');
          let x = 0, y = 0, n = m8;
          while (n && n !== c2) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent; }
          const tx = 210 + x + m8.offsetWidth / 2, ty = 210 + y + m8.offsetHeight / 2 + 4;
          c.world.appendChild(eight); eight.style.zIndex = 90;
          gsap.timeline()
            .to(qm || {}, { scale: 0, rotation: -90, duration: 0.25, ease: 'back.in(2)' })
            .fromTo(c2, { x: 1900, rotation: 24 }, { x: 0, rotation: 0, duration: 0.5, ease: 'power3.out' })
            .add(() => c.shake(22), '-=0.08')
            .to(eight, { left: tx, top: ty, scale: 40 / 900, color: '#14306b', duration: 0.8, ease: 'power3.inOut' }, '+=0.25')
            .add(() => { eight.remove(); gsap.set(m8, { opacity: 1 }); })
            .fromTo(m8, { scale: 1.8 }, { scale: 1, duration: 0.4, ease: 'back.out(3)' })
            .to(path, { strokeDashoffset: 0, duration: 1.1, ease: 'power1.inOut' }, '+=0.15');
        } },
      { cue: 'Eight billion dollars.', hold: 4, run() { c.stamp('PAID', { x: 1010, y: 520, size: 210, rot: -13, big: true, parent: c.el('div', 'abs', c.world, '', 'inset:0;z-index:95') }); } },
    ];
  });
})();
