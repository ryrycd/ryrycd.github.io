/* 05 · Astroscale (v2): a giant photo print of the real Earth, the real founder (Nobu Okada) on a red rising sun,
   a swarm of paper space junk smashing a satellite + the real ADRAS-J photo of a dead rocket stage, a CRAZY barrage,
   a red flood with $900,000,000 over the real ADRAS-J spacecraft, then the quote. */
(() => {
  const css = `
  .s05{position:absolute;inset:0;overflow:hidden}
  .s05-print{position:absolute;left:40px;top:34px;width:1840px;height:1012px;background:#fff;padding:18px;box-sizing:border-box;
    box-shadow:0 40px 60px rgba(60,40,10,.28),0 4px 8px rgba(60,40,10,.18);transform:rotate(-1.2deg)}
  .s05-print .ph{position:absolute;inset:18px;overflow:hidden;background:#05070c}
  .s05-print .ph img{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;transform-origin:60% 40%}
  .s05-tape{position:absolute;width:220px;height:58px;background:rgba(246,236,206,.82);box-shadow:0 3px 6px rgba(60,40,10,.15);z-index:3}
  .s05-sun{position:absolute;left:1000px;top:150px;width:820px;height:820px;border-radius:50%;background:radial-gradient(circle at 38% 34%,#e2503f,#D33A2C 55%,#b92c20);
    box-shadow:0 40px 70px rgba(80,10,0,.35),inset 0 0 0 14px rgba(255,240,220,.12)}
  .s05-man{position:absolute;left:960px;top:150px;width:900px;height:1125px;background:url(img/s05/okada-cut.png) 50% 0/contain no-repeat;
    filter:drop-shadow(6px 0 0 #fffdf6) drop-shadow(-6px 0 0 #fffdf6) drop-shadow(0 -6px 0 #fffdf6) drop-shadow(0 30px 30px rgba(0,0,0,.35));transform-origin:50% 100%}
  .s05-tag{position:absolute;left:150px;top:640px;width:760px;height:250px;background:#FBF6EA;border-radius:10px;display:flex;align-items:center;justify-content:center;
    box-shadow:0 30px 50px rgba(0,0,0,.35),0 4px 8px rgba(0,0,0,.2)}
  .s05-tag img{width:640px;height:auto}
  .s05-word{position:absolute;font-family:Archivo;font-weight:900;font-stretch:66%;letter-spacing:-.01em;line-height:.86;color:#FBF6EA;white-space:nowrap;
    text-shadow:0 10px 30px rgba(0,0,0,.45)}
  .s05-swarm{position:absolute;inset:0;pointer-events:none}
  .s05-j{position:absolute;left:0;top:0;will-change:transform}
  .s05-sat{position:absolute;will-change:transform;filter:drop-shadow(0 26px 30px rgba(0,0,0,.45))}
  .s05-part{position:absolute;will-change:transform}
  .s05-panel{background:#2c4a6b;border-radius:4px;background-image:linear-gradient(90deg,rgba(255,255,255,.35) 2px,transparent 2px),linear-gradient(rgba(255,255,255,.35) 2px,transparent 2px);background-size:20% 50%;box-shadow:inset 0 0 0 3px rgba(255,255,255,.4)}
  .s05-body{border-radius:10px;background:linear-gradient(160deg,#f1d98a,#c9a243 60%,#a8842f);box-shadow:inset 0 0 0 3px rgba(60,40,10,.25)}
  .s05-pol{position:absolute;background:#fff;padding:18px 18px 92px;box-shadow:0 40px 60px rgba(0,0,0,.45),0 4px 8px rgba(0,0,0,.25)}
  .s05-pol .wr{width:100%;height:100%;overflow:hidden}.s05-pol .im{width:100%;height:100%;background-size:cover;background-position:50% 50%}
  .s05-pol p{position:absolute;left:0;right:0;bottom:20px;margin:0;text-align:center;font:italic 500 54px 'Bodoni Moda';color:#1C1A16;letter-spacing:-.02em}
  .s05-veil{position:absolute;inset:0;background:rgba(239,231,214,.78)}
  .s05-red{position:absolute;inset:0;background:radial-gradient(circle at 50% 40%,#df4636,#D33A2C 50%,#a92418)}
  .s05-count{position:absolute;left:0;right:0;top:40px;text-align:center;font-family:'Bodoni Moda';font-weight:900;font-size:250px;line-height:1;letter-spacing:-.03em;
    font-variant-numeric:lining-nums tabular-nums;color:#FBF6EA;text-shadow:0 14px 40px rgba(80,10,0,.45);white-space:nowrap}
  .s05-big{position:absolute;left:0;right:0;text-align:center;font-family:'Bodoni Moda';font-weight:500;font-size:132px;line-height:1.2;letter-spacing:-.03em;color:#1C1A16}
  .s05-big .w{display:inline-block;will-change:transform}
  .s05-big .ph{display:inline-block;position:relative;width:560px;height:130px;vertical-align:-14px}
  .s05-conf{position:absolute;left:0;top:0;will-change:transform}
  `;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  const poly = (R, k = 7) => [...Array(k)].map((_, i) => { const a = i / k * 6.283 + R(-.35, .35), r = R(26, 50); return `${(50 + Math.cos(a) * r).toFixed(1)}% ${(50 + Math.sin(a) * r).toFixed(1)}%`; }).join(',');

  DECK.addScene('Astroscale', c => {
    const { el, R } = c;
    const root = el('div', 's05', c.world);
    const done = t => { if (t) t.progress(1); };
    let alive = true;
    c.onClear(() => { alive = false; });

    /* ---------- the Earth print (real NASA photo) ---------- */
    const print = el('div', 's05-print', root, '<div class="ph"><img src="img/s05/earth.jpg"></div>');
    const eimg = print.querySelector('img');
    el('div', 's05-tape', print, '', 'left:-40px;top:-14px;transform:rotate(-34deg)');
    el('div', 's05-tape', print, '', 'right:-40px;bottom:-14px;transform:rotate(-34deg)');
    gsap.fromTo(eimg, { scale: 1.32, x: 0 }, { scale: 1.06, x: -40, duration: 40, ease: 'none' });

    /* ---------- the junk swarm (paper debris streaming across the Earth) ---------- */
    const swarm = el('div', 's05-swarm', root, '', 'opacity:0');
    const junk = [];
    const COLS = ['#FBF6EA', '#e7dcc4', '#c9a243', '#9aa3ab', '#FBF6EA', '#d9cdb2'];
    for (let i = 0; i < 64; i++) {
      const depth = R(0.35, 1.25), w = R(26, 70) * depth, h = R(20, 56) * depth;
      const kind = Math.random();
      let html = '';
      if (kind < 0.62) html = `<div style="position:absolute;inset:0;background:${COLS[i % COLS.length]};clip-path:polygon(${poly(R, 7)})"></div>`;
      else if (kind < 0.84) html = `<div class="s05-panel" style="position:absolute;inset:0"></div>`;
      else html = `<div style="position:absolute;inset:18% 0;border-radius:40%;background:linear-gradient(#cfd5da,#7d868e)"></div>`;
      const d = el('div', 's05-j', swarm, html, `width:${w}px;height:${h}px;filter:drop-shadow(0 ${8 * depth}px ${6 * depth}px rgba(0,0,0,.45));z-index:${Math.round(depth * 10)}`);
      junk.push({ d, w, h, x: R(-200, 2100), y: R(-60, 1100), vx: -R(180, 520) * depth, vy: R(-40, 60) * depth, rot: R(0, 360), vr: R(-160, 160) });
    }
    let swarmSpeed = 1, last = performance.now();
    (function frame(now) {
      if (!alive) return;
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      if (swarm.style.opacity !== '0') {
        for (const j of junk) {
          j.x += j.vx * dt * swarmSpeed; j.y += j.vy * dt * swarmSpeed; j.rot += j.vr * dt * swarmSpeed;
          if (j.x < -150) { j.x = R(1950, 2300); j.y = R(-60, 1100); }
          if (j.y > 1150) j.y = -80; if (j.y < -100) j.y = 1120;
          j.d.style.transform = `translate(${j.x.toFixed(1)}px,${j.y.toFixed(1)}px) rotate(${j.rot.toFixed(1)}deg)`;
        }
      }
      requestAnimationFrame(frame);
    })(last);

    /* ---------- founder on a red rising sun ---------- */
    const sun = el('div', 's05-sun', root, '', 'opacity:0');
    const man = el('div', 's05-man', root, '', 'opacity:0');
    const tag = el('div', 's05-tag', root, '<img src="img/s05/astroscale-logo.svg">', 'opacity:0');

    let tl0, tl1, tl2, tl3, tl4, sat, pol, veil, red, cnt, craft, stamps = [];

    function step0() {
      tl0 = gsap.timeline();
      tl0.fromTo(c.camF, { scale: 1.5, x: 200, y: 120 }, { scale: 1, x: 0, y: 0, duration: 2.6, ease: 'power3.inOut' }, 0)
        .fromTo(sun, { opacity: 1, scale: 0, rotation: -40 }, { scale: 1, rotation: 0, duration: 1.1, ease: 'back.out(1.5)' }, 1.3)
        .fromTo(man, { opacity: 1, y: 900 }, { y: 0, duration: 1.0, ease: 'power4.out' }, 1.6)
        .fromTo(man, { rotation: 4 }, { rotation: 0, duration: 1.6, ease: 'elastic.out(1,.4)' }, 1.6)
        .fromTo(tag, { opacity: 0, scale: 2.6, rotation: -22 }, { opacity: 1, scale: 1, rotation: -4, duration: 0.24, ease: 'power4.in' }, 2.5)
        .add(() => c.shake(22), 2.74)
        .fromTo(swarm, { opacity: 0 }, { opacity: 0.55, duration: 2 }, 2.8);
      swarmSpeed = 0.35;
      // keep it alive while Ryan talks
      gsap.to(man, { rotation: 1.2, duration: 3.2, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 3.4 });
      gsap.to(sun, { scale: 1.03, duration: 2.6, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 3 });
      gsap.to(tag, { y: -12, rotation: -2, duration: 2.8, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 3 });
    }

    /* ---------- the junk, a satellite smash, the real photo ---------- */
    function step1() {
      done(tl0);
      gsap.killTweensOf([man, sun, tag]);
      sat = el('div', 's05-sat', root, '', 'left:560px;top:380px;width:560px;height:250px');
      gsap.set(sat, { scale: 1.35, transformOrigin: '50% 50%' });
      const pL = el('div', 's05-part s05-panel', sat, '', 'left:0;top:80px;width:190px;height:92px');
      const pR = el('div', 's05-part s05-panel', sat, '', 'left:370px;top:80px;width:190px;height:92px');
      const strut = el('div', 's05-part', sat, '', 'left:180px;top:120px;width:200px;height:10px;background:#5a534a;border-radius:5px');
      const bd = el('div', 's05-part s05-body', sat, '', 'left:205px;top:50px;width:150px;height:150px');
      const dish = el('div', 's05-part', sat, '', 'left:240px;top:-14px;width:80px;height:80px;border-radius:50%;background:radial-gradient(circle at 40% 40%,#fbf6ea,#c9ccd0);box-shadow:inset 0 0 0 5px rgba(28,26,22,.2)');
      const chunk = el('div', 's05-sat', root, `<div style="position:absolute;inset:0;background:#e9dec6;clip-path:polygon(${poly(R, 9)})"></div>`, 'left:0;top:0;width:190px;height:160px');
      const burst = el('div', 's05-part', root, `<svg width="700" height="700" viewBox="-350 -350 700 700"><polygon fill="#D33A2C" points="${[...Array(24)].map((_, i) => { const a = i / 24 * 6.283, r = i % 2 ? R(110, 160) : R(260, 340); return `${(Math.cos(a) * r).toFixed(0)},${(Math.sin(a) * r).toFixed(0)}`; }).join(' ')}"/><polygon fill="#FBF6EA" points="${[...Array(18)].map((_, i) => { const a = i / 18 * 6.283, r = i % 2 ? R(50, 80) : R(120, 170); return `${(Math.cos(a) * r).toFixed(0)},${(Math.sin(a) * r).toFixed(0)}`; }).join(' ')}"/></svg>`, 'left:490px;top:155px;width:700px;height:700px;transform:scale(0)');
      pol = el('div', 's05-pol', root, '<div class="wr"><div class="im" style="background-image:url(img/s05/debris-real.jpg)"></div></div><p>Real space junk</p>', 'left:1180px;top:110px;width:640px;height:700px;opacity:0');
      const hit = { x: 840, y: 505 };
      tl1 = gsap.timeline();
      tl1.to(man, { y: 1100, rotation: 8, duration: 0.6, ease: 'power3.in' }, 0)
        .to(sun, { scale: 0, rotation: 60, duration: 0.6, ease: 'back.in(1.4)' }, 0.05)
        .to(tag, { x: -1100, rotation: -40, duration: 0.6, ease: 'power3.in' }, 0)
        .to(swarm, { opacity: 1, duration: 0.5 }, 0.1)
        .to({ v: 0.35 }, { v: 1.6, duration: 0.8, ease: 'power2.in', onUpdate() { swarmSpeed = this.targets()[0].v; } }, 0.1)
        .to(c.camF, { scale: 1.12, duration: 1.4, ease: 'power2.out' }, 0)
        .fromTo(sat, { x: 1500, y: -80, rotation: 16 }, { x: 0, y: 0, rotation: -6, duration: 1.1, ease: 'power3.out' }, 0.3)
        .to(sat, { y: 16, rotation: -3, duration: 0.7, ease: 'sine.inOut' }, 1.4)
        .fromTo(chunk, { x: -400, y: 1100, rotation: 0 }, { x: hit.x - 95, y: hit.y - 80, rotation: 600, duration: 0.6, ease: 'power1.in' }, 1.5)
        .add(() => {
          c.shake(48);
          c.scraps({ pts: [[hit.x, hit.y]], n: 34, power: 1.3 });
          c.scraps({ pts: [[hit.x, hit.y]], n: 18, color: '#c9a243', power: 1.1 });
        }, 2.1)
        .fromTo(burst, { scale: 0, rotation: 0 }, { scale: 1.2, rotation: 20, duration: 0.16, ease: 'power3.out' }, 2.1)
        .to(burst, { scale: 0, rotation: 50, duration: 0.35, ease: 'power2.in' }, 2.32)
        .to(chunk, { x: '+=1300', y: '-=500', rotation: '+=400', duration: 1.4, ease: 'power1.out' }, 2.1)
        .to(pL, { x: -900, y: -700, rotation: -260, duration: 2.6, ease: 'power2.in' }, 2.1)
        .to(pR, { x: 900, y: 800, rotation: 300, duration: 2.6, ease: 'power2.in' }, 2.1)
        .to(strut, { x: -300, y: 1000, rotation: -400, duration: 2.4, ease: 'power2.in' }, 2.1)
        .to(dish, { x: 400, y: -800, rotation: 500, duration: 2.2, ease: 'power2.in' }, 2.1)
        .to(bd, { x: -700, y: 700, rotation: -280, duration: 2.8, ease: 'power2.in' }, 2.1)
        .to(c.camF, { scale: 1, duration: 1.2, ease: 'power2.inOut' }, 2.3)
        .fromTo(pol, { opacity: 0, scale: 2.2, rotation: 22, y: -80 }, { opacity: 1, scale: 1, rotation: 5, y: 0, duration: 0.26, ease: 'power4.in' }, 3.3)
        .add(() => c.shake(20), 3.56)
        .fromTo(pol.querySelector('.im'), { scale: 1 }, { scale: 1.18, duration: 14, ease: 'none' }, 3.6)
        .to(pol, { rotation: 3, y: 10, duration: 3, ease: 'sine.inOut', yoyo: true, repeat: 3 }, 3.7);
    }

    /* ---------- CRAZY from everywhere ---------- */
    function step2() {
      done(tl0); done(tl1);
      gsap.killTweensOf(pol);
      veil = el('div', 's05-veil', root, '', 'opacity:0');
      gsap.set(man, { opacity: 1, rotation: 0, scale: 0.85, y: 0, x: -460, transformOrigin: '50% 100%' });
      root.appendChild(man); man.style.zIndex = 24;
      const spots = [[300, 200, 160, -16], [1620, 840, 180, 9], [1600, 200, 150, 14], [330, 850, 190, -8], [960, 150, 140, -4],
        [640, 960, 140, 12], [1380, 560, 170, -18], [520, 560, 150, 15], [1720, 520, 130, -12], [1260, 960, 140, -6], [240, 520, 130, 8]];
      tl2 = gsap.timeline();
      tl2.to(veil, { opacity: 1, duration: 0.4 }, 0)
        .to(pol, { x: 900, rotation: 30, duration: 0.5, ease: 'power3.in' }, 0)
        .to({ v: swarmSpeed }, { v: 0.4, duration: 0.6, onUpdate() { swarmSpeed = this.targets()[0].v; } }, 0)
        .fromTo(man, { y: 1000 }, { y: -170, duration: 0.6, ease: 'power3.out' }, 0.1);
      let t = 0.5;
      spots.forEach((s, i) => {
        tl2.add(() => { const e = c.stamp('CRAZY', { x: s[0], y: s[1], size: s[2], rot: s[3], quiet: true }); e.style.zIndex = 20; root.appendChild(e); stamps.push(e); }, t);
        t += Math.max(0.1, 0.36 - i * 0.03);
      });
      tl2.add(() => { const e = c.stamp('CRAZY', { x: 960, y: 215, size: 360, rot: -7, big: true, quiet: true }); e.style.zIndex = 21; root.appendChild(e); stamps.push(e); }, t + 0.3)
        .to(c.camF, { scale: 1.06, duration: 10, ease: 'sine.inOut' }, t + 0.5);
      // more keep landing while he talks
      for (let k = 0; k < 7; k++) c.at(t + 1.6 + k * 1.3, () => { const e = c.stamp('CRAZY', { x: k % 2 ? R(200, 640) : R(1280, 1720), y: R(160, 940), size: R(110, 170), rot: R(-20, 20), quiet: true }); e.style.zIndex = 19; root.appendChild(e); stamps.push(e); });
    }

    /* ---------- red flood, $900,000,000, the real spacecraft ---------- */
    function step3() {
      done(tl0); done(tl1); done(tl2);
      gsap.killTweensOf(c.camF);
      red = el('div', 's05-red', root, '', 'z-index:40');
      craft = el('div', 's05-pol', root, '<div class="im" style="background-image:url(img/s05/adras-j.jpg)"></div>', 'left:390px;top:360px;width:1140px;height:690px;padding:18px;z-index:42;opacity:0');
      const ctag = el('div', 's05-tag', root, '<img src="img/s05/astroscale-logo.svg" style="width:440px">', 'left:1270px;top:820px;width:540px;height:170px;z-index:44;opacity:0');
      cnt = el('div', 's05-count', root, '$<span>0</span>', 'z-index:45');
      const num = cnt.querySelector('span');
      const val = { v: 0 };
      tl3 = gsap.timeline();
      tl3.to(c.camF, { scale: 1, x: 0, y: 0, duration: 0.4 }, 0)
        .fromTo(red, { clipPath: 'circle(0% at 50% 55%)' }, { clipPath: 'circle(120% at 50% 55%)', duration: 0.7, ease: 'power3.in' }, 0)
        .add(() => { c.shake(18); stamps.forEach(s => s.remove()); stamps = []; }, 0.7)
        .fromTo(cnt, { opacity: 0, scale: 0.6, y: 60 }, { opacity: 1, scale: 1, y: 0, duration: 0.6, ease: 'back.out(1.6)' }, 0.55)
        .to(val, { v: 900000000, duration: 2.4, ease: 'power3.inOut', onUpdate: () => { num.textContent = (Math.round(val.v / 1e5) * 1e5).toLocaleString('en-US'); } }, 0.7)
        .fromTo(craft, { opacity: 1, y: 900, rotationX: 40, rotation: -10, transformPerspective: 1600 }, { y: 0, rotationX: 0, rotation: -2.5, duration: 1.1, ease: 'power4.out' }, 1.0)
        .fromTo(craft.querySelector('.im'), { backgroundSize: '128%' }, { backgroundSize: '104%', duration: 16, ease: 'none' }, 1.0)
        .fromTo(cnt, { scale: 1.16 }, { scale: 1, duration: 0.8, ease: 'elastic.out(1,.4)', immediateRender: false }, 3.1)
        .add(() => { c.shake(30); confetti(); }, 3.1)
        .fromTo(ctag, { opacity: 0, scale: 2.4, rotation: 20 }, { opacity: 1, scale: 1, rotation: 5, duration: 0.24, ease: 'power4.in' }, 3.5)
        .add(() => c.shake(14), 3.74)
        .to(craft, { y: -14, rotation: -1.4, duration: 3.4, ease: 'sine.inOut', yoyo: true, repeat: 3 }, 2.1);
    }
    function confetti() {
      const cols = ['#FBF6EA', '#FBF6EA', '#f1d98a', '#1C1A16'];
      for (let i = 0; i < 70; i++) {
        const w = R(14, 30), h = R(9, 18);
        const d = el('div', 's05-conf', root, '', `width:${w}px;height:${h}px;background:${cols[i % cols.length]};border-radius:2px;z-index:46`);
        const x0 = R(0, 1920);
        gsap.set(d, { x: x0, y: R(-400, -40), rotation: R(0, 360) });
        gsap.timeline({ onComplete: () => d.remove() })
          .to(d, { y: 1160, duration: R(3, 5.5), ease: 'power1.in', delay: R(0, 1.2) }, 0)
          .to(d, { x: x0 + R(-180, 180), rotation: '+=' + R(-720, 720), rotationX: R(360, 1080), duration: 5.5, ease: 'sine.inOut' }, 0);
      }
    }

    /* ---------- the quote ---------- */
    function step4() {
      done(tl0); done(tl1); done(tl2); done(tl3);
      const page = el('div', '', root, '', 'position:absolute;inset:0;background:#EFE7D6;z-index:60');
      // faint CRAZY stamps drifting behind the quote
      for (let i = 0; i < 7; i++) {
        const g = el('div', 'stamp', page, '<span>CRAZY</span>', `left:${[180, 760, 1500, 300, 1250, 1700, 900][i]}px;top:${[120, 70, 150, 930, 980, 560, 1010][i]}px;font-size:${R(110, 160)}px;color:#D33A2C;opacity:.13`);
        gsap.set(g, { xPercent: -50, yPercent: -50, rotation: R(-18, 18) });
        gsap.to(g, { y: R(-30, 30), x: R(-40, 40), rotation: '+=' + R(-6, 6), duration: R(3, 5), ease: 'sine.inOut', yoyo: true, repeat: -1 });
      }
      const words = a => a.split(' ').map(w => `<span class="w">${w}</span>`).join(' ');
      const q = el('div', 's05-big', page, `${words('If people aren’t telling you')}<br>${words('your idea is')} <span class="ph w"></span><br>${words('it’s not a good idea.')}`, 'top:250px');
      const ph = q.querySelector('.ph');
      const head = el('div', '', page, '', 'position:absolute;left:1560px;top:700px;width:330px;height:412px;background:url(img/s05/okada-cut.png) 50% 0/contain no-repeat;filter:drop-shadow(5px 0 0 #fffdf6) drop-shadow(-5px 0 0 #fffdf6) drop-shadow(0 -5px 0 #fffdf6) drop-shadow(0 20px 20px rgba(60,40,10,.3))');
      tl4 = gsap.timeline();
      tl4.fromTo(page, { clipPath: 'circle(0% at 50% 50%)' }, { clipPath: 'circle(120% at 50% 50%)', duration: 0.7, ease: 'power3.inOut' }, 0)
        .from(q.querySelectorAll('.w'), { opacity: 0, y: 80, rotation: () => R(-8, 8), duration: 0.7, stagger: 0.08, ease: 'power3.out' }, 0.4)
        .add(() => c.stamp('CRAZY', { parent: ph, x: 280, y: 70, size: 150, rot: -7, big: true, quiet: true }), 1.7)
        .fromTo(head, { y: 500 }, { y: 0, duration: 0.8, ease: 'back.out(1.4)' }, 2.4)
        .fromTo(c.camF, { scale: 1 }, { scale: 1.05, duration: 14, ease: 'sine.inOut' }, 0.8)
        .to(head, { rotation: -3, duration: 2.4, ease: 'sine.inOut', yoyo: true, repeat: 5 }, 3.3);
    }

    return [
      { cue: 'In that same class', hold: 6, run: step0 },
      { cue: 'crashing into satellites', hold: 6, run: step1 },
      { cue: 'everyone told him he was crazy', hold: 5, run: step2 },
      { cue: 'nine-hundred-million-dollar company', hold: 6, run: step3 },
      { cue: "if people aren't telling you your idea is crazy", hold: 6, run: step4 },
    ];
  });
})();
