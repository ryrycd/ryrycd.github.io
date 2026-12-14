/* 08 FREE DRINKS: the $9 matcha, 16 shops machine-gunned with NO, Needham Nutrition (animated),
   60 loaded teas rain down, the Maugus Café receipt with posters pinned all over campus, TOTAL $0.00. */
(() => {
  const st = document.createElement('style');
  st.textContent = `
  .s08-shop{position:absolute;width:330px;height:200px;background:var(--stock);border-radius:14px;box-shadow:0 14px 24px rgba(60,40,10,.18);overflow:hidden}
  .s08-shop .aw{position:absolute;left:0;right:0;top:0;height:52px;background:repeating-linear-gradient(90deg,var(--c) 0 30px,#FBF6EA 30px 60px);clip-path:polygon(0 0,100% 0,100% 70%,${[...Array(11)].map((_, i) => `${100 - i * 10}% ${i % 2 ? 100 : 70}%`).join(',')})}
  .s08-shop .nm{position:absolute;left:0;right:0;top:78px;text-align:center;font:400 38px Fraunces;letter-spacing:-.02em}
  .s08-shop .ty{position:absolute;left:0;right:0;top:132px;text-align:center;font:700 13px Inter;letter-spacing:.24em;color:var(--mute)}
  .s08-dm{position:absolute;background:#fff;border-radius:26px;padding:14px 22px;font:600 24px Inter;color:#1C1A16;box-shadow:0 12px 20px rgba(60,40,10,.2);white-space:nowrap;z-index:12}
  .s08-cup{position:absolute;left:0;top:0;width:70px;height:96px;will-change:transform}
  .s08-rc{position:absolute;left:560px;top:0;width:800px;background:#fffdf7;box-shadow:0 30px 50px rgba(60,40,10,.22);font:500 34px ui-monospace,Menlo,monospace;color:#2a2622;padding:50px 56px 60px;z-index:10}
  .s08-rc .ln{display:flex;justify-content:space-between;height:80px;align-items:center;white-space:nowrap}
  .s08-poster{position:absolute;width:300px;height:420px;background:url(img/photos/maugus-cafe-poster.jpg) center/cover;box-shadow:0 14px 24px rgba(60,40,10,.25)}
  .s08-poster:after{content:"";position:absolute;left:50%;top:-10px;width:26px;height:26px;margin-left:-13px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#ff6b5a,#b52a1c);box-shadow:0 4px 6px rgba(0,0,0,.3)}
  `;
  document.head.appendChild(st);
  const R = gsap.utils.random;
  const CUP = (c1, c2, straw) => `<svg width="70" height="96" viewBox="0 0 70 96"><rect x="40" y="0" width="7" height="34" rx="3" fill="${straw}" transform="rotate(10 43 17)"/><path d="M6 22 H64 L57 94 H13Z" fill="#fff" opacity=".9"/><path d="M9 40 H61 L57 94 H13Z" fill="${c1}"/><path d="M11 66 H59 L57 94 H13Z" fill="${c2}"/><rect x="3" y="18" width="64" height="8" rx="4" fill="#f4efe4"/></svg>`;
  const TEAS = [['#F6A6B2', '#E25D7A', '#F7E04B'], ['#9FD8A8', '#4FB06A', '#F28C28'], ['#FFD27A', '#F29A2E', '#3CA0E0'], ['#B8A6F2', '#7A5CE0', '#E8E05A'], ['#8FD3F0', '#2F9BD6', '#F25A8A']];

  DECK.addScene('Free drinks', c => {
    const fresh = () => { c.world.innerHTML = ''; gsap.set(c.camF, { x: 0, y: 0, scale: 1 }); };
    let shops = [], rc;
    const cast = {
      ryan: { name: 'Ryan', x: 520, color: '#8E1A22', dark: '#6E1218', face: 'img/faces/ryan.png', hairStyle: 'short', hair: '#2B211B', skin: '#D19C72' },
      adilson: { name: 'Needham Nutrition', x: 1380, color: '#2E6B3F', face: 'img/faces/adilson-flexing.png', hairStyle: 'cap', capColor: '#1C1A16', skin: '#7A4E31' },
    };
    function teaRain(n) {
      const { Engine, Bodies, Composite, Body } = Matter;
      const eng = Engine.create(); eng.gravity.y = 1.2;
      Composite.add(eng.world, [Bodies.rectangle(960, 1110, 2600, 60, { isStatic: true }), Bodies.rectangle(-30, 0, 60, 4000, { isStatic: true }), Bodies.rectangle(1950, 0, 60, 4000, { isStatic: true })]);
      const layer = c.el('div', 'abs', c.world, '', 'inset:0;z-index:6;filter:drop-shadow(0 6px 6px rgba(60,40,10,.2))');
      const items = []; let alive = true, last = 0, acc = 0; c.onClear(() => { alive = false; });
      for (let i = 0; i < n; i++) c.later(i * 0.035, () => {
        if (!alive) return;
        const b = Bodies.rectangle(R(100, 1820), R(-400, -100), 62, 92, { angle: R(-0.8, 0.8), restitution: 0.2, friction: 0.5, chamfer: { radius: 8 } });
        Body.setAngularVelocity(b, R(-0.1, 0.1)); Composite.add(eng.world, b);
        const t = TEAS[i % TEAS.length];
        items.push({ b, d: c.el('div', 's08-cup', layer, CUP(t[0], t[1], t[2])) });
      });
      (function loop(now) {
        if (!alive) return;
        acc += Math.min(50, now - (last || now)); last = now;
        let k = 0; while (acc >= 16.667 && k++ < 3) { Engine.update(eng, 16.667); acc -= 16.667; }
        for (const o of items) o.d.style.transform = `translate(${o.b.position.x - 35}px,${o.b.position.y - 48}px) rotate(${o.b.angle}rad)`;
        requestAnimationFrame(loop);
      })(performance.now());
    }

    return [
      { cue: 'On the second day of class, I was really thirsty', hold: 5, run() {
          fresh();
          const cup = c.el('div', 'abs', c.world, `<svg width="420" height="600" viewBox="0 0 420 600"><rect x="250" y="0" width="34" height="200" rx="14" fill="#1f3b33" transform="rotate(12 267 100)"/><path d="M40 130 H380 L340 590 H80Z" fill="#fff" opacity=".85"/><path d="M52 250 H368 L340 590 H80Z" fill="#9CC46A"/><path d="M60 330 H360 L340 590 H80Z" fill="#7FAE4A"/><path d="M30 110 H390 V150 H30Z" fill="#f2ece0"/><path d="M90 380 h240" stroke="#fff" stroke-width="10" opacity=".4"/></svg>`, 'left:380px;top:220px');
          gsap.fromTo(cup, { y: 900, rotation: 12 }, { y: 0, rotation: -3, duration: 0.8, ease: 'back.out(1.3)' });
          const tag = c.el('div', 'abs', c.world, '<div style="font:400 140px/1 Fraunces;letter-spacing:-.04em">$9</div><div class="lab" style="margin-top:6px">matcha</div>', 'left:820px;top:300px;padding:30px 50px;background:var(--stock);border-radius:16px;box-shadow:0 20px 30px rgba(60,40,10,.2);transform-origin:0 0');
          gsap.fromTo(tag, { rotation: -90, opacity: 0 }, { rotation: -6, opacity: 1, duration: 0.9, ease: 'elastic.out(1,.5)', delay: 0.6 });
          // Ryan's wallet: $0, a moth flies out
          const wal = c.el('div', 'abs', c.world, `<svg width="420" height="280" viewBox="0 0 420 280"><rect x="10" y="40" width="400" height="230" rx="26" fill="#6B4A2B"/><rect x="10" y="40" width="400" height="110" rx="26" fill="#7d5835"/><rect x="300" y="110" width="110" height="70" rx="18" fill="#5a3d22"/><circle cx="340" cy="145" r="12" fill="#E8C96A"/></svg><div style="position:absolute;left:0;right:0;top:150px;text-align:center;font:800 80px ui-monospace,Menlo;color:#FBF6EA">$0</div>`, 'left:1240px;top:560px;width:420px;height:280px');
          gsap.fromTo(wal, { x: 800 }, { x: 0, duration: 0.7, ease: 'power3.out', delay: 1.6 });
          const moth = c.el('div', 'abs', c.world, '<svg width="90" height="60" viewBox="0 0 90 60"><ellipse cx="45" cy="32" rx="6" ry="18" fill="#5a4a3a"/><path d="M45 30 C 20 0, 0 20, 10 40 C 20 52, 40 44, 45 34Z M45 30 C 70 0, 90 20, 80 40 C 70 52, 50 44, 45 34Z" fill="#cfc2a8"/></svg>', 'left:1420px;top:620px;opacity:0');
          gsap.timeline({ delay: 2.6 }).set(moth, { opacity: 1 }).to(moth, { x: -220, y: -480, duration: 2.4, ease: 'sine.inOut' }).to(moth, { scaleX: -1, duration: 0.12, yoyo: true, repeat: 15 }, 0);
        } },
      { cue: 'I walked into sixteen different drink places around town', hold: 6, run() {
          fresh(); shops = [];
          const names = ['Tea', 'Boba', 'Juice', 'Coffee', 'Smoothie', 'Matcha', 'Café', 'Tea', 'Juice', 'Boba', 'Coffee', 'Shakes', 'Café', 'Smoothie', 'Tea', 'Coffee'];
          const cols = ['#D33A2C', '#2F4B8C', '#1f7a5a', '#E0A030', '#7A4E8C', '#C96442', '#2a7fa8', '#8a6a3a'];
          names.forEach((nm, i) => {
            const x = 110 + (i % 4) * 440, y = 70 + Math.floor(i / 4) * 245;
            const s = c.el('div', 's08-shop', c.world, `<div class="aw" style="--c:${cols[i % 8]}"></div><div class="nm">${nm}</div><div class="ty">SHOP ${i + 1} OF 16</div>`, `left:${x}px;top:${y}px`);
            shops.push(s);
            gsap.fromTo(s, { y: -700, rotation: R(-20, 20) }, { y: 0, rotation: R(-3, 3), duration: 0.55, ease: 'back.out(1.3)', delay: i * 0.05 });
          });
          const dms = [2, 6, 11];
          c.at(1.4, () => shops.forEach((s, i) => c.at(i * 0.12, () => {
            const x = parseFloat(s.style.left) + 165, y = parseFloat(s.style.top) + 110;
            if (dms.includes(i)) {
              const b = c.el('div', 's08-dm', c.world, 'DM us on Instagram ✉', `left:${x - 150}px;top:${y - 30}px`);
              gsap.fromTo(b, { scale: 0, rotation: -10 }, { scale: 1, rotation: R(-6, 6), duration: 0.35, ease: 'back.out(3)' });
            } else c.stamp('NO', { x, y, size: 130, rot: R(-24, 10) });
          })));
        } },
      { cue: 'One of them was a local tea shop called Needham Nutrition', hold: 9, run() {
          fresh();
          const d = DECK.dialogue(c, cast); d.set('cafe');
          // the "no" over text
          const ph = c.el('div', 'abs', c.world, `<div style="position:absolute;inset:16px;border-radius:40px;background:#f4f1ea;overflow:hidden">
              <div style="position:absolute;left:0;right:0;top:0;height:110px;background:#fff;font:600 24px Inter;display:flex;align-items:flex-end;justify-content:center;padding-bottom:20px">Needham Nutrition</div>
              <div style="position:absolute;right:24px;top:150px;max-width:300px;background:#2F7BF6;color:#fff;border-radius:26px;padding:16px 22px;font:500 24px Inter">Can I bring your drinks to my class of 60?</div>
              <div class="s08-no" style="position:absolute;left:24px;top:300px;background:#e5e2da;border-radius:26px;padding:16px 26px;font:500 26px Inter;opacity:0">Sorry, no.</div></div>`, 'left:740px;top:90px;width:440px;height:820px;border-radius:56px;background:#1c1c1c;z-index:20;box-shadow:0 40px 60px rgba(0,0,0,.35)');
          gsap.fromTo(ph, { y: 1000 }, { y: 0, duration: 0.6, ease: 'power3.out' });
          c.at(1.1, () => { gsap.fromTo(ph.querySelector('.s08-no'), { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.3, ease: 'back.out(3)' }); });
          c.at(2.6, () => gsap.to(ph, { y: 1100, rotation: 10, duration: 0.5, ease: 'power2.in' }));
          c.at(2.8, () => { d.enter('adilson', { from: 'right' }); d.enter('ryan', { from: 'left', delay: 0.3 }); });
          c.at(4.0, () => d.say('ryan', 'I know you said no. Let me tell you why you should say yes.', { cam: false, react: { adilson: 'question' } }));
          // 90 minutes spin by
          c.at(7.4, () => {
            d.hush();
            const clk = c.el('div', 'abs', c.world, `<svg width="300" height="300" viewBox="0 0 300 300"><circle cx="150" cy="150" r="140" fill="#FBF6EA" stroke="#1C1A16" stroke-width="10"/><g class="h" style="transform-origin:150px 150px"><path d="M150 150 V80" stroke="#1C1A16" stroke-width="12" stroke-linecap="round"/></g><g class="m" style="transform-origin:150px 150px"><path d="M150 150 V40" stroke="#D33A2C" stroke-width="8" stroke-linecap="round"/></g><circle cx="150" cy="150" r="12" fill="#1C1A16"/></svg><div style="text-align:center;font:400 64px Fraunces;margin-top:10px">90 min</div>`, 'left:810px;top:120px;z-index:22');
            gsap.from(clk, { scale: 0, duration: 0.4, ease: 'back.out(2)' });
            gsap.to(clk.querySelector('.m'), { rotation: 540, duration: 2.2, ease: 'power2.inOut' });
            gsap.to(clk.querySelector('.h'), { rotation: 45, duration: 2.2, ease: 'power2.inOut' });
            d.react('adilson', 'nod');
          });
        } },
      { cue: 'and I walked out with sixty loaded teas', hold: 6, run() {
          fresh();
          const p = c.el('div', 'polaroid', c.world, '<div style="background-image:url(img/photos/adilson-loaded-teas.jpg);background-position:50% 40%"></div><p>Needham Nutrition</p>', 'left:610px;top:90px;width:700px;height:860px;z-index:20');
          gsap.fromTo(p, { rotationY: 180, scale: 0.4, transformPerspective: 2000 }, { rotationY: 0, scale: 1, rotation: -3, duration: 1.0, ease: 'back.out(1.2)' });
          c.at(0.8, () => c.stamp('YES', { x: 1380, y: 260, size: 230, rot: -12, big: true, parent: c.el('div', 'abs', c.world, '', 'inset:0;z-index:25') }));
          c.at(1.2, () => teaRain(60));
          const n = c.el('div', 'big-type', c.world, '60', 'left:110px;top:280px;font-size:330px;color:var(--red);z-index:24;opacity:0');
          gsap.fromTo(n, { scale: 2.2, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.3, ease: 'power4.in', delay: 1.6, onComplete: () => c.shake(20) });
          const l = c.el('div', 'lab', c.world, 'loaded teas', 'left:130px;top:590px;font-size:24px;z-index:24;opacity:0');
          gsap.to(l, { opacity: 1, delay: 2, duration: 0.4 });
        } },
      { cue: 'So I went to a local café near campus called Maugus Café', hold: 6, run() {
          fresh();
          rc = c.el('div', 's08-rc', c.world, `<div style="text-align:center;font:800 56px ui-monospace,Menlo">MAUGUS CAFÉ</div><div style="text-align:center;font-size:20px;letter-spacing:.2em;color:#6d665b;margin-top:6px">FOR: LEN GREEN'S CLASS · 60 STUDENTS</div><div style="border-bottom:3px dashed #bbb2a2;margin:28px 0 10px"></div><div class="items"></div><div class="tot"></div>`);
          gsap.fromTo(rc, { y: -900 }, { y: 0, duration: 0.7, ease: 'power3.out' });
          const items = [['60', 'fresh lemonade'], ['60', 'coffee'], ['60', 'spinach pies'], ['60', "s'mores cookies"]];
          const box = rc.querySelector('.items');
          items.forEach(([q, it], i) => c.at(0.9 + i * 0.55, () => {
            const d = document.createElement('div'); d.className = 'ln'; d.innerHTML = `<span>${q} × ${it}</span><span>$0.00</span>`; box.appendChild(d);
            gsap.from(d, { opacity: 0, x: -30, duration: 0.25 });
            if (i === 3) { const ck = c.el('div', 'abs', c.world, `<svg width="300" height="300" viewBox="0 0 300 300"><circle cx="150" cy="150" r="140" fill="#C98B4A"/><circle cx="150" cy="150" r="140" fill="none" stroke="#a86c33" stroke-width="10"/>${[...Array(14)].map(() => `<ellipse cx="${R(50, 250)}" cy="${R(50, 250)}" rx="${R(10, 18)}" ry="${R(7, 12)}" fill="#3a2418"/>`).join('')}<path d="M70 120 q40 -30 80 0 t80 0" stroke="#fff" stroke-width="16" fill="none" opacity=".85" stroke-linecap="round"/></svg><div class="lab" style="text-align:center;margin-top:8px">the size of your face</div>`, 'left:1440px;top:520px;z-index:12');
              gsap.fromTo(ck, { scale: 0, rotation: -120 }, { scale: 1, rotation: 0, duration: 0.6, ease: 'back.out(2)' }); }
          }));
        } },
      { cue: 'In return, my team put up posters for his café all over campus', hold: 5, run() {
          const spots = [[60, 60], [380, 520], [60, 600], [1560, 60], [1240, 560], [1580, 620], [260, 140], [1400, 240]];
          spots.forEach(([x, y], i) => {
            const p = c.el('div', 's08-poster', c.world, '', `left:${x}px;top:${y}px;z-index:${4 + (i % 3)}`);
            gsap.fromTo(p, { scale: 1.8, opacity: 0, rotation: R(-30, 30) }, { scale: 1, opacity: 1, rotation: R(-8, 8), duration: 0.25, ease: 'power3.in', delay: i * 0.22, onComplete: () => c.shake(5) });
          });
        } },
      { cue: 'And he said yes.', hold: 5, run() {
          if (!rc) return;
          const t = rc.querySelector('.tot');
          t.innerHTML = `<div style="border-bottom:3px dashed #bbb2a2;margin:14px 0 24px"></div><div class="ln" style="font:800 56px ui-monospace,Menlo;height:90px"><span>240 ITEMS</span><span>$0.00</span></div>`;
          gsap.from(t, { opacity: 0, y: -20, duration: 0.3 });
          c.at(0.5, () => c.stamp('FREE', { x: 960, y: 700, size: 300, rot: -10, big: true, parent: c.el('div', 'abs', c.world, '', 'inset:0;z-index:30') }));
        } },
      { cue: 'The crazier I get, the more people say yes?', hold: 4, run() {
          fresh();
          const q = c.el('div', 'serif', c.world, 'The <span style="color:var(--red);font-style:italic;display:inline-block;margin:0 .36em 0 .2em" class="s08-cz">crazier</span> I get,<br>the more people say <span style="font-style:italic">yes</span>?', 'left:0;right:0;top:330px;text-align:center;font-size:120px;line-height:1.05;letter-spacing:-.03em');
          gsap.from(q, { opacity: 0, y: 40, duration: 0.7, ease: 'power3.out' });
          gsap.fromTo(q.querySelector('.s08-cz'), { scale: 1 }, { scale: 1.25, rotation: -4, duration: 0.5, ease: 'back.out(3)', delay: 0.9 });
        } },
    ];
  });
})();
