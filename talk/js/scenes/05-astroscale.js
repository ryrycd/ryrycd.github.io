/* 05 · Astroscale: a paper Earth with orbiting paper junk, a satellite gets smashed, CRAZY stamps,
   a paper spacecraft grabs a piece of junk while $900,000,000 counts up, then the quote. */
(() => {
  const css = `
  .s05{position:absolute;inset:0}
  .s05-a{position:absolute;inset:0;transform-origin:50% 50%}
  .s05-speck{position:absolute;border-radius:50%;background:#8E8574}
  .s05-sys{position:absolute;left:960px;top:560px;width:0;height:0;transform-origin:0 0}
  .s05-planet{position:absolute;left:-300px;top:-300px;width:600px;height:600px;z-index:20}
  .s05-halo{position:absolute;inset:-34px;border-radius:50%;background:rgba(251,246,234,.6);box-shadow:0 40px 70px rgba(60,40,10,.2),0 6px 10px rgba(60,40,10,.1)}
  .s05-halo2{position:absolute;inset:-14px;border-radius:50%;background:#f4ecda;box-shadow:0 10px 18px rgba(60,40,10,.14)}
  .s05-disc{position:absolute;inset:0;border-radius:50%;overflow:hidden;background:radial-gradient(circle at 36% 30%,#bdd0cd,#94adac 55%,#738f91);
    box-shadow:0 8px 14px rgba(40,50,50,.25);-webkit-mask-image:-webkit-radial-gradient(white,black)}
  .s05-strip{position:absolute;left:0;top:0;height:600px;will-change:transform}
  .s05-shade{position:absolute;inset:0;border-radius:50%;
    background:radial-gradient(circle at 32% 26%,rgba(255,252,240,.28),rgba(255,252,240,0) 32%,rgba(30,25,15,0) 52%,rgba(30,25,15,.42) 100%)}
  .s05-rings{position:absolute;left:-1000px;top:-600px;width:2000px;height:1200px;pointer-events:none;overflow:visible}
  .s05-j{position:absolute;left:0;top:0;will-change:transform}
  .s05-scrap{position:absolute;inset:0}
  .s05-tk{position:absolute;inset:0;border-radius:4px;background:#FBF6EA;box-shadow:inset 0 -2px 0 rgba(120,100,70,.15)}
  .s05-tk:after{content:"";position:absolute;left:74%;top:4px;bottom:4px;border-left:1.5px dotted #cbbfa6}
  .s05-tk b{position:absolute;left:7px;top:3px;font:400 18px Fraunces;color:#D33A2C;letter-spacing:-.02em}
  .s05-sat{position:absolute;inset:0}
  .s05-sat .bd{position:absolute;left:36%;top:18%;width:28%;height:64%;border-radius:3px;background:linear-gradient(#f3ead6,#d9ccb0);box-shadow:inset 0 -3px 0 #D33A2C}
  .s05-sat .pl,.s05-sat .pr{position:absolute;top:32%;width:34%;height:36%;background:#8fa1a3;
    background-image:linear-gradient(90deg,rgba(28,26,22,.35) 1.5px,transparent 1.5px),linear-gradient(rgba(28,26,22,.35) 1.5px,transparent 1.5px);background-size:25% 50%}
  .s05-sat .pl{left:0}.s05-sat .pr{right:0}
  .s05-h{position:absolute;will-change:transform;filter:drop-shadow(0 26px 30px rgba(60,40,10,.25)) drop-shadow(0 4px 6px rgba(60,40,10,.15))}
  .s05-part{position:absolute;will-change:transform}
  .s05-panel{background:#8fa1a3;border-radius:4px;
    background-image:linear-gradient(90deg,rgba(28,26,22,.32) 2px,transparent 2px),linear-gradient(rgba(28,26,22,.32) 2px,transparent 2px);background-size:20% 50%;
    box-shadow:inset 0 0 0 3px rgba(28,26,22,.25)}
  .s05-body{border-radius:12px;background:linear-gradient(160deg,#fbf6ea,#e4d8bf);box-shadow:inset 0 -10px 0 #D33A2C,inset 0 0 0 3px rgba(28,26,22,.12)}
  .s05-count{position:absolute;left:0;right:0;top:96px;text-align:center;font-family:Fraunces;font-variation-settings:"opsz" 144;
    font-weight:400;font-size:236px;line-height:1;letter-spacing:-.045em;font-variant-numeric:tabular-nums lining-nums;color:#1C1A16;z-index:60;
    text-shadow:0 0 40px #EFE7D6,0 0 20px #EFE7D6}
  .s05-count i{font-style:normal;color:#D33A2C}
  .s05-lab{position:absolute;font:600 19px Inter;letter-spacing:.26em;text-transform:uppercase;color:#8E8574;white-space:nowrap}
  .s05-q{position:absolute;left:0;right:0;top:300px;text-align:center;font-family:Fraunces;font-variation-settings:"opsz" 144;font-weight:300;
    font-size:128px;line-height:1.12;letter-spacing:-.035em;color:#1C1A16}
  .s05-q .w{display:inline-block;will-change:transform}
  .s05-q .ph{display:inline-block;position:relative;width:440px;height:110px;vertical-align:-6px;margin:0 .12em}
  .s05-q .ph:after{content:"";position:absolute;left:10px;right:10px;bottom:6px;border-bottom:5px solid #cfc4ae;border-radius:3px}
  `;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  // smooth random blob path
  function blob(cx, cy, r, n, jit, rnd) {
    const p = [...Array(n)].map((_, i) => { const a = i / n * Math.PI * 2, rr = r * (1 + rnd(-jit, jit)); return [cx + Math.cos(a) * rr * rnd(0.9, 1.25), cy + Math.sin(a) * rr]; });
    const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    let d = `M${mid(p[n - 1], p[0]).join(' ')}`;
    for (let i = 0; i < n; i++) { const m = mid(p[i], p[(i + 1) % n]); d += ` Q${p[i][0].toFixed(1)} ${p[i][1].toFixed(1)} ${m[0].toFixed(1)} ${m[1].toFixed(1)}`; }
    return d + 'Z';
  }
  const poly = (R, k = 7) => [...Array(k)].map((_, i) => { const a = i / k * 6.283 + R(-.35, .35), r = R(28, 50); return `${(50 + Math.cos(a) * r).toFixed(1)}% ${(50 + Math.sin(a) * r).toFixed(1)}%`; }).join(',');

  DECK.addScene('Astroscale', c => {
    const { el, R } = c;
    const root = el('div', 's05', c.world);
    const A = el('div', 's05-a', root);
    const done = tl => { if (tl) tl.progress(1); };
    let alive = true;
    c.onClear(() => { alive = false; });

    /* specks of "space" printed on the paper */
    const specks = el('div', 's05-a', A);
    for (let i = 0; i < 46; i++) {
      const s = R(3, 7);
      el('div', 's05-speck', specks, '', `left:${R(20, 1900)}px;top:${R(20, 1060)}px;width:${s}px;height:${s}px;opacity:${R(.18, .45)}`);
    }

    /* ---------- the planet ---------- */
    const sys = el('div', 's05-sys', A);
    const planet = el('div', 's05-planet', sys);
    el('div', 's05-halo', planet); el('div', 's05-halo2', planet);
    const disc = el('div', 's05-disc', planet);
    const cs = [...Array(5)].map((_, i) => [200 + i * 200 + R(-20, 20), R(170, 430)]);
    const land = cs.map(([x, y]) => blob(x, y, R(62, 92), 14, 0.42, R) + ' ' + blob(x + R(-55, 55), y + R(-60, 60), R(34, 58), 12, 0.4, R)).join(' ');
    const land2 = cs.map(([x, y]) => blob(x + R(-15, 15), y + R(-15, 15), R(22, 36), 10, 0.35, R)).join(' ');
    const isl = [...Array(6)].map(() => blob(R(180, 1020), R(90, 520), R(9, 16), 7, 0.3, R)).join(' ');
    const stripSVG = `<svg width="1200" height="600" style="position:absolute;top:0;overflow:visible">
        <path d="${land} ${isl}" fill="#8f875a" transform="translate(4 8)" opacity=".5"/>
        <path d="${land} ${isl}" fill="#cfc596"/>
        <path d="${land2}" fill="#b4aa76" transform="translate(2 4)"/>
        <path d="${land2}" fill="#bfb47f"/></svg>`;
    const strip = el('div', 's05-strip', disc, stripSVG + stripSVG.replace('position:absolute;top:0', 'position:absolute;top:0;left:1200px'), 'width:2400px');
    const cloud = (x, y, k) => [[0, 0, 26], [24, -10, 30], [52, -2, 24], [74, 4, 18], [-22, 6, 18]].map(([dx, dy, r]) => `<circle cx="${(x + dx * k).toFixed(0)}" cy="${(y + dy * k).toFixed(0)}" r="${(r * k).toFixed(0)}"/>`).join('') + `<rect x="${x - 34 * k}" y="${y}" width="${118 * k}" height="${22 * k}" rx="${11 * k}"/>`;
    const clouds = [...Array(6)].map((_, i) => cloud(200 + i * 160 + R(-30, 30), R(110, 500), R(0.6, 1.0))).join('');
    const csvg = `<svg width="1200" height="600" style="position:absolute;top:0;overflow:visible"><g fill="#8a8270" opacity=".25" transform="translate(3 7)">${clouds}</g><g fill="#FBF6EA" opacity=".92">${clouds}</g></svg>`;
    const cstrip = el('div', 's05-strip', disc, csvg + csvg.replace('position:absolute;top:0', 'position:absolute;top:0;left:1200px'), 'width:2400px');
    el('div', 's05-shade', disc);
    gsap.fromTo(strip, { x: 0 }, { x: -1200, duration: 70, ease: 'none', repeat: -1 });
    gsap.fromTo(cstrip, { x: -300 }, { x: -1500, duration: 45, ease: 'none', repeat: -1 });

    /* ---------- orbits + junk ---------- */
    const rings = [
      { a: 560, b: 118, tilt: -14, n: 13, w: 0.15 },
      { a: 470, b: 168, tilt: 21, n: 11, w: -0.2 },
      { a: 700, b: 86, tilt: 5, n: 13, w: 0.11 },
    ];
    const ringPath = (g, front) => `<g transform="rotate(${g.tilt})">${front
      ? `<path d="M${-g.a} 0 A${g.a} ${g.b} 0 0 0 ${g.a} 0" fill="none" stroke="rgba(28,26,22,.32)" stroke-width="2.5" stroke-dasharray="2 12" stroke-linecap="round"/>`
      : `<ellipse rx="${g.a}" ry="${g.b}" fill="none" stroke="rgba(28,26,22,.2)" stroke-width="2.5" stroke-dasharray="2 12" stroke-linecap="round"/>`}</g>`;
    el('div', '', sys, `<svg class="s05-rings" viewBox="-1000 -600 2000 1200" style="z-index:5">${rings.map(g => ringPath(g, false)).join('')}</svg>`);
    el('div', '', sys, `<svg class="s05-rings" viewBox="-1000 -600 2000 1200" style="z-index:25">${rings.map(g => ringPath(g, true)).join('')}</svg>`);
    const junk = [];
    function makeJunk(kind, w, h) {
      const d = el('div', 's05-j', sys, '', `width:${w}px;height:${h}px`);
      if (kind === 'scrap') el('div', 's05-scrap', d, '', `background:${Math.random() < .3 ? '#e2d5ba' : '#FBF6EA'};clip-path:polygon(${poly(R)})`);
      else if (kind === 'tk') el('div', 's05-tk', d, '<b>¥300</b>');
      else el('div', 's05-sat', d, '<div class="pl"></div><div class="bd"></div><div class="pr"></div>');
      return d;
    }
    rings.forEach((g, gi) => {
      for (let i = 0; i < g.n; i++) {
        const r = Math.random();
        const kind = r < 0.42 ? 'scrap' : r < 0.74 ? 'tk' : 'sat';
        const k = R(0.85, 1.25);
        const [w, h] = kind === 'scrap' ? [R(34, 58) * k, R(26, 48) * k] : kind === 'tk' ? [76 * k, 32 * k] : [84 * k, 40 * k];
        const d = makeJunk(kind, w, h);
        junk.push({ d, g, w, h, t: i / g.n * 6.283 + R(-0.2, 0.2), sp: R(0.85, 1.2), rot: R(0, 360), vr: R(-40, 40), lvl: -1, z: -1, off: R(-14, 14) });
      }
    });
    let last = performance.now(), speed = 1;
    function frame(now) {
      if (!alive) return;
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      for (const j of junk) {
        const g = j.g;
        j.t += g.w * j.sp * dt * speed; j.rot += j.vr * dt;
        const X = Math.cos(j.t) * (g.a + j.off), Y = Math.sin(j.t) * (g.b + j.off * 0.3);
        const th = g.tilt * Math.PI / 180;
        const x = X * Math.cos(th) - Y * Math.sin(th), y = X * Math.sin(th) + Y * Math.cos(th);
        const dep = Math.sin(j.t), s = 0.62 + 0.42 * (dep + 1) / 2;
        j.d.style.transform = `translate(${(x - j.w / 2).toFixed(1)}px,${(y - j.h / 2).toFixed(1)}px) rotate(${j.rot.toFixed(1)}deg) scale(${s.toFixed(3)})`;
        const z = dep > 0 ? 30 : 10;
        if (z !== j.z) { j.z = z; j.d.style.zIndex = z; }
        const lvl = Math.round((1 - (dep + 1) / 2) * 4);
        if (lvl !== j.lvl) { j.lvl = lvl; j.d.style.filter = `brightness(${(1 - lvl * 0.1).toFixed(2)}) drop-shadow(0 ${6 - lvl}px ${6 - lvl}px rgba(60,40,10,.28))`; }
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);

    const cap = el('div', 's05-lab', A, 'Guest speaker · Founder, Astroscale', 'left:70px;bottom:60px;opacity:0');

    let tl0, tl1, tl2, tl3, tl4, hero, stamps = [];

    function step0() {
      tl0 = gsap.timeline();
      tl0.fromTo(c.camF, { scale: 1.45, y: 40 }, { scale: 1, y: 0, duration: 3.4, ease: 'power3.inOut' }, 0)
        .fromTo(planet, { rotation: -25 }, { rotation: 0, duration: 3.4, ease: 'power3.out' }, 0)
        .fromTo(speedObj, { v: 6 }, { v: 1, duration: 3.4, ease: 'power2.out', onUpdate: () => { speed = speedObj.v; } }, 0)
        .to(cap, { opacity: 1, duration: 0.8 }, 2.6)
        .to(specks, { x: -40, duration: 20, ease: 'none' }, 0);
    }
    const speedObj = { v: 1 };

    /* ---------- a satellite gets smashed ---------- */
    function step1() {
      done(tl0);
      hero = el('div', 's05-h', root, '', 'left:1330px;top:250px;width:440px;height:200px;z-index:50');
      const pL = el('div', 's05-part s05-panel', hero, '', 'left:0;top:62px;width:150px;height:76px');
      const pR = el('div', 's05-part s05-panel', hero, '', 'left:290px;top:62px;width:150px;height:76px');
      const strut = el('div', 's05-part', hero, '', 'left:140px;top:96px;width:160px;height:8px;background:#5a534a;border-radius:4px');
      const bd = el('div', 's05-part s05-body', hero, '', 'left:165px;top:40px;width:110px;height:120px');
      const dish = el('div', 's05-part', hero, '', 'left:192px;top:-6px;width:56px;height:56px;border-radius:50%;background:radial-gradient(circle at 40% 40%,#fbf6ea,#d8cbb0);box-shadow:inset 0 0 0 4px rgba(28,26,22,.15)');
      const chunk = el('div', 's05-h', root, `<div style="position:absolute;inset:0;background:#e9dec6;clip-path:polygon(${poly(R, 9)})"></div>`, 'left:0;top:0;width:150px;height:130px;z-index:55');
      const burst = el('div', 'abs', root, `<svg width="520" height="520" viewBox="-260 -260 520 520"><polygon fill="#D33A2C" points="${[...Array(22)].map((_, i) => { const a = i / 22 * 6.283, r = i % 2 ? R(90, 130) : R(200, 255); return `${(Math.cos(a) * r).toFixed(0)},${(Math.sin(a) * r).toFixed(0)}`; }).join(' ')}"/></svg>`, 'left:1290px;top:100px;width:520px;height:520px;z-index:49;transform:scale(0)');
      const hit = { x: 1550, y: 350 };
      tl1 = gsap.timeline();
      tl1.to(c.camF, { scale: 1.06, x: -60, duration: 1.2, ease: 'power2.out' }, 0)
        .fromTo(hero, { x: 700, y: -60, rotation: 14 }, { x: 0, y: 0, rotation: -6, duration: 1.0, ease: 'power3.out' }, 0)
        .to(hero, { y: 14, rotation: -3, duration: 0.6, ease: 'sine.inOut' }, 1.0)
        .fromTo(chunk, { x: -260, y: 900, rotation: 0 }, { x: hit.x - 75, y: hit.y - 65, rotation: 540, duration: 0.65, ease: 'power1.in' }, 1.05)
        .add(() => {
          c.shake(40);
          c.scraps({ pts: [[hit.x, hit.y]], n: 30, power: 1.1 });
          c.scraps({ pts: [[hit.x, hit.y]], n: 14, color: '#8fa1a3', power: 0.9 });
        }, 1.7)
        .fromTo(burst, { scale: 0, rotation: 0 }, { scale: 1.15, rotation: 20, duration: 0.18, ease: 'power3.out' }, 1.7)
        .to(burst, { scale: 0, rotation: 40, duration: 0.3, ease: 'power2.in' }, 1.9)
        .to(chunk, { x: '+=900', y: '-=420', rotation: '+=400', duration: 1.4, ease: 'power1.out' }, 1.7)
        .to(pL, { x: -900, y: -700, rotation: -260, duration: 2.4, ease: 'power2.in' }, 1.7)
        .to(pR, { x: 500, y: 900, rotation: 300, duration: 2.4, ease: 'power2.in' }, 1.7)
        .to(strut, { x: -300, y: 1000, rotation: -400, duration: 2.4, ease: 'power2.in' }, 1.7)
        .to(dish, { x: 400, y: -700, rotation: 500, duration: 2.0, ease: 'power2.in' }, 1.7)
        .to(bd, { x: 700, y: 400, rotation: -280, duration: 2.6, ease: 'power2.in' }, 1.7)
        .to(c.camF, { scale: 1, x: 0, duration: 1.4, ease: 'power2.inOut' }, 2.2);
    }

    /* ---------- CRAZY from everywhere ---------- */
    function step2() {
      done(tl0); done(tl1);
      const spots = [[420, 260, 150, -18], [1510, 820, 170, 9], [1520, 250, 130, 14], [360, 820, 180, -8], [960, 170, 120, -4],
        [690, 900, 130, 12], [1290, 560, 150, -20], [600, 530, 140, 16], [1700, 520, 110, -12], [230, 520, 120, 6], [1100, 860, 120, -14]];
      tl2 = gsap.timeline();
      let t = 0.1;
      spots.forEach((s, i) => {
        tl2.add(() => { const e = c.stamp('CRAZY', { x: s[0], y: s[1], size: s[2], rot: s[3], quiet: true }); e.style.zIndex = 70; stamps.push(e); }, t);
        t += Math.max(0.09, 0.34 - i * 0.03);
      });
      tl2.add(() => { const e = c.stamp('CRAZY', { x: 960, y: 540, size: 330, rot: -9, big: true, quiet: true }); e.style.zIndex = 71; stamps.push(e); }, t + 0.3);
    }

    /* ---------- the spacecraft grabs one, $900,000,000 ---------- */
    function step3() {
      done(tl0); done(tl1); done(tl2);
      if (hero) gsap.to(hero, { opacity: 0, duration: 0.3 });
      const cnt = el('div', 's05-count', root, '<i>$</i><span>0</span>');
      const num = cnt.querySelector('span');
      const lab = el('div', 's05-lab', root, 'Astroscale · today', 'left:0;right:0;top:350px;text-align:center;z-index:60;opacity:0');
      const target = el('div', 's05-h', root, '<div class="s05-tk" style="border-radius:7px"><b style="font-size:34px;left:12px;top:5px">¥300</b></div>', 'left:0;top:0;width:150px;height:62px;z-index:52');
      const craft = el('div', 's05-h', root, '', 'left:0;top:0;width:520px;height:260px;z-index:54');
      el('div', 's05-part', craft, '', 'left:120px;top:70px;width:10px;height:120px;background:#5a534a;border-radius:5px');
      el('div', 's05-part s05-panel', craft, '', 'left:40px;top:0;width:170px;height:60px');
      el('div', 's05-part s05-panel', craft, '', 'left:40px;top:200px;width:170px;height:60px');
      el('div', 's05-part s05-body', craft, '<div style="position:absolute;left:150px;top:30px;width:40px;height:40px;border-radius:50%;background:#1C1A16;box-shadow:inset 0 0 0 7px #d8cbb0"></div>', 'left:0;top:76px;width:250px;height:108px');
      el('div', 's05-part', craft, '', 'left:236px;top:96px;width:44px;height:68px;border-radius:0 34px 34px 0;background:linear-gradient(#e4d8bf,#cdbf9f)');
      const arm = el('div', 's05-part', craft, '', 'left:270px;top:122px;width:30px;height:16px;background:#3b352e;border-radius:8px');
      const claw = el('div', 's05-part', arm, `<div class="f1" style="position:absolute;left:0;top:-14px;width:46px;height:12px;background:#3b352e;border-radius:6px;transform-origin:4px 50%;transform:rotate(-34deg)"></div>
        <div class="f2" style="position:absolute;left:0;top:18px;width:46px;height:12px;background:#3b352e;border-radius:6px;transform-origin:4px 50%;transform:rotate(34deg)"></div>
        <div style="position:absolute;left:-10px;top:-6px;width:28px;height:28px;border-radius:50%;background:#D33A2C"></div>`, 'left:100%;top:0;width:0;height:16px');
      const f1 = claw.querySelector('.f1'), f2 = claw.querySelector('.f2');
      const T = { x: 1430, y: 690 }; // target centre
      const craftX = T.x - 270 - 170 - 32, craftY = T.y - 130;
      const val = { v: 0 };
      tl3 = gsap.timeline();
      tl3.to(stamps, { opacity: 0, scale: 1.08, duration: 0.35, stagger: 0.015, ease: 'power2.in' }, 0)
        .to(cap, { opacity: 0, duration: 0.3 }, 0)
        .to(sys, { x: -250, y: 250, scale: 0.78, duration: 1.3, ease: 'power3.inOut' }, 0)
        .fromTo(cnt, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, 0.25)
        .to(val, { v: 900000000, duration: 3.0, ease: 'power3.inOut', onUpdate: () => { num.textContent = Math.round(val.v / 1000) * 1000 === 0 ? '0' : (Math.round(val.v / 1e5) * 1e5).toLocaleString('en-US'); } }, 0.35)
        .fromTo(target, { x: 1800, y: 780, rotation: 40 }, { x: T.x - 75, y: T.y - 31, rotation: -8, duration: 1.8, ease: 'power2.out' }, 0.2)
        .fromTo(craft, { x: -900, y: craftY + 120, rotation: 10 }, { x: craftX, y: craftY, rotation: 0, duration: 1.5, ease: 'power3.out' }, 0.55)
        .to(arm, { width: 170, duration: 0.45, ease: 'power2.out' }, 1.95)
        .to(f1, { rotation: -6, duration: 0.14, ease: 'power2.in' }, 2.4)
        .to(f2, { rotation: 6, duration: 0.14, ease: 'power2.in' }, 2.4)
        .add(() => c.shake(7), 2.54)
        .to(target, { rotation: 0, duration: 0.2 }, 2.4)
        .to(lab, { opacity: 1, duration: 0.6 }, 3.2)
        .fromTo(cnt, { scale: 1.08 }, { scale: 1, duration: 0.7, ease: 'elastic.out(1,.45)' }, 3.35)
        .to([craft, target], { x: '+=1700', y: '-=560', rotation: '-=14', duration: 1.7, ease: 'power2.in' }, 2.75);
    }

    /* ---------- the quote ---------- */
    function step4() {
      done(tl0); done(tl1); done(tl2); done(tl3);
      const words = a => a.split(' ').map(w => `<span class="w">${w}</span>`).join(' ');
      const q = el('div', 's05-q', root, `${words('If nobody calls it')}<span class="ph w"></span><span class="w">,</span><br>${words('it’s not a good idea.')}`, 'z-index:80');
      const ph = q.querySelector('.ph');
      const who = el('div', 's05-lab', root, '— The founder of Astroscale', 'left:0;right:0;top:660px;text-align:center;z-index:80;opacity:0;font-size:24px');
      tl4 = gsap.timeline();
      tl4.to(A, { opacity: 0, scale: 0.94, duration: 0.6, ease: 'power2.in' }, 0)
        .to(root.querySelectorAll('.s05-count,.s05-lab'), { opacity: 0, duration: 0.4 }, 0)
        .to(c.camF, { scale: 1, x: 0, y: 0, duration: 0.5 }, 0)
        .from(q.querySelectorAll('.w'), { opacity: 0, y: 50, duration: 0.7, stagger: 0.07, ease: 'power3.out' }, 0.5)
        .add(() => c.stamp('CRAZY', { parent: ph, x: 220, y: 58, size: 120, rot: -7, big: true, quiet: true }), 1.9)
        .to(who, { opacity: 1, duration: 0.7 }, 2.6);
    }

    return [
      { cue: 'In that same class', hold: 6, run: step0 },
      { cue: 'crashing into satellites', hold: 5, run: step1 },
      { cue: 'everyone told him he was crazy', hold: 5, run: step2 },
      { cue: 'nine-hundred-million-dollar company', hold: 6, run: step3 },
      { cue: "if people aren't telling you your idea is crazy", hold: 6, run: step4 },
    ];
  });
})();
