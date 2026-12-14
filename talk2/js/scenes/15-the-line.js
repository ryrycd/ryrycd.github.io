/* 15 THE LINE (v2): every paper from the talk blows off the screen; the lunch-account question gets AGAINST THE RULES;
   a corridor of doors (OFFICE, IT, HEAD OF IT, again and again) slams NO after NO, faster and faster; the last NO flips to
   YES, the door bursts open into light and the screen floods red with a giant YES; then a black title card:
   "The worst that can happen is someone says no." */
(() => {
  const R = gsap.utils.random;
  const OPEN_W = 700, OPEN_H = 1000, BORDER = 1100, F = 1000, GAP = 1000;
  const css = `
  .s15-p{position:absolute;left:0;top:0;will-change:transform;box-shadow:0 18px 26px rgba(60,40,10,.2),0 2px 4px rgba(60,40,10,.12)}
  .s15-tk{width:330px;height:140px;background:#FBF6EA;border-radius:10px;box-shadow:inset -70px 0 0 #F3CFC3,0 18px 26px rgba(60,40,10,.2)}
  .s15-tk b{position:absolute;left:30px;top:22px;font:900 96px/1 Archivo;font-stretch:70%;letter-spacing:0;color:#1C1A16}
  .s15-rc{width:250px;height:560px;background:#FFFDF7;padding:30px 26px}
  .s15-rc i{display:block;height:16px;margin:0 0 22px;background:#d9d1c2;border-radius:3px}
  .s15-rc b{position:absolute;left:24px;right:24px;bottom:34px;font:700 64px/1 'Bodoni Moda';color:#1C1A16;letter-spacing:-.03em}
  .s15-ck{width:640px;height:290px;background:linear-gradient(135deg,#eef3e8,#e3ecdf 60%,#eef1e2);color:#1d3a36;padding:30px 36px}
  .s15-ck em{display:block;font:italic 500 46px/1 'Bodoni Moda'}
  .s15-ck b{display:block;margin-top:70px;font:600 64px/1 'Bodoni Moda';letter-spacing:-.02em}
  .s15-pl{width:400px;height:460px;background:#fff;padding:16px 16px 70px}
  .s15-pl div{width:100%;height:100%;background-size:cover;background-position:center}
  .s15-sh{width:380px;height:270px;background:#FBF6EA;border-radius:8px}
  .s15-sh span{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%) rotate(-12deg);font:900 120px/.85 Archivo;font-stretch:72%;color:#D33A2C;border:7px solid #D33A2C;border-radius:10px;padding:10px 22px 2px}
  .s15-ev{width:380px;height:250px;background:#F7F0E1;border-radius:6px;overflow:hidden}
  .s15-ev:before{content:"";position:absolute;inset:0;background:linear-gradient(33deg,transparent 49.3%,rgba(110,90,60,.3) 49.6%,transparent 50.2%) left/50% 100% no-repeat,linear-gradient(-33deg,transparent 49.3%,rgba(110,90,60,.3) 49.6%,transparent 50.2%) right/50% 100% no-repeat}
  .s15-ev:after{content:"";position:absolute;right:26px;top:22px;width:54px;height:66px;background:#D33A2C;opacity:.85}
  .s15-face{width:300px;height:300px;background-size:contain;background-repeat:no-repeat;background-position:50% 100%;box-shadow:none;filter:drop-shadow(0 16px 18px rgba(60,40,10,.3))}
  .s15-wind{position:absolute;height:4px;border-radius:4px;background:linear-gradient(90deg,transparent,rgba(142,133,116,.55),transparent);z-index:200}

  .s15-q{position:absolute;inset:0;z-index:300;transform-origin:960px 560px}
  .s15-id{position:absolute;left:150px;top:250px;width:900px;height:570px;background:#FBF6EA;border-radius:34px;overflow:hidden;
    box-shadow:0 40px 60px rgba(60,40,10,.25),0 4px 8px rgba(60,40,10,.15)}
  .s15-id .hd{position:absolute;left:0;right:0;top:0;height:130px;background:#D33A2C;color:#FBF6EA;font:900 84px/130px Archivo;font-stretch:68%;letter-spacing:.04em;padding-left:50px}
  .s15-id .ph{position:absolute;left:50px;top:180px;width:250px;height:320px;border-radius:16px;background:#E3D8C2;overflow:hidden}
  .s15-id .ph:before{content:"";position:absolute;left:62px;top:46px;width:126px;height:140px;border-radius:50%;background:#8E8574}
  .s15-id .ph:after{content:"";position:absolute;left:22px;top:200px;width:206px;height:180px;border-radius:100px 100px 0 0;background:#8E8574}
  .s15-id .lb{position:absolute;left:350px;top:190px;font:800 66px/1 Archivo;font-stretch:72%;letter-spacing:.06em;color:#8E8574}
  .s15-id .v{position:absolute;left:338px;top:282px;font:900 150px/1 Archivo;font-stretch:70%;letter-spacing:0;color:#1C1A16}
  .s15-rt{position:absolute;left:1180px;top:300px;width:620px;height:300px;background:#FBF6EA;border-radius:16px;
    box-shadow:inset -120px 0 0 #F3CFC3,0 40px 60px rgba(60,40,10,.25),0 4px 8px rgba(60,40,10,.15)}
  .s15-rt:before{content:"";position:absolute;right:120px;top:14px;bottom:14px;border-left:6px dotted #D9CDB4}
  .s15-rt .lb{position:absolute;left:44px;top:34px;font:900 76px/1 Archivo;font-stretch:68%;letter-spacing:.06em;color:#D33A2C}
  .s15-rt .v{position:absolute;left:38px;top:110px;font:900 170px/1 Archivo;font-stretch:70%;letter-spacing:0;color:#1C1A16}
  .s15-qm{position:absolute;left:1000px;top:-10px;font:italic 500 400px/1 'Bodoni Moda';color:#D33A2C;z-index:5}

  .s15-corr{position:absolute;inset:-60px;overflow:hidden;z-index:100;background:#1a140e}
  .s15-corr canvas{position:absolute;left:0;top:0;width:2040px;height:1200px}
  .s15-slab{position:absolute;left:1020px;top:600px;width:${OPEN_W}px;height:${OPEN_H}px;margin:${-OPEN_H / 2}px 0 0 ${-OPEN_W / 2}px;
    transform-origin:50% 50%;perspective:2600px;display:none}
  .s15-slab .trim{box-sizing:content-box;position:absolute;inset:-34px;border:34px solid #2B241C;box-shadow:0 30px 40px rgba(20,12,4,.45),inset 0 0 0 6px #4a3e30}
  .s15-slab .lt{position:absolute;inset:0;background:radial-gradient(circle at 50% 50%,#fffdf6,#FFE8B0 45%,#F4B860 100%);opacity:0}
  .s15-door{position:absolute;inset:0;transform-origin:0 50%;background:#FBF6EA;box-shadow:inset 0 0 0 4px rgba(60,40,10,.12)}
  .s15-door .pn{position:absolute;left:70px;right:70px;border:7px solid rgba(110,90,60,.22);border-radius:6px}
  .s15-door .pl{position:absolute;left:90px;right:90px;top:84px;height:150px;background:#1C1A16;color:#FBF6EA;border-radius:10px;
    display:flex;align-items:center;justify-content:center;font:900 92px/1 Archivo;font-stretch:66%;letter-spacing:.06em}
  .s15-door .kn{position:absolute;right:56px;top:540px;width:56px;height:56px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#f3d27a,#a87a22);box-shadow:0 6px 8px rgba(0,0,0,.3)}
  .s15-door .stamp{font-size:300px}
  .s15-fog{position:absolute;inset:-36px;background:#1a140e;opacity:0;pointer-events:none}

  .s15-flash{position:absolute;inset:-100px;background:radial-gradient(circle at 50% 50%,#fffef8,#FFF3D2 55%,#FBE2A8);opacity:0;z-index:400;pointer-events:none}
  .s15-red{position:absolute;inset:-200px;background:#D33A2C;z-index:420;clip-path:circle(0% at 50% 50%)}
  .s15-rays{position:absolute;left:50%;top:50%;width:3400px;height:3400px;margin:-1700px 0 0 -1700px;opacity:0;
    background:repeating-conic-gradient(from 0deg,rgba(251,246,234,.16) 0deg 7deg,transparent 7deg 18deg)}
  .s15-yes{position:absolute;left:1160px;top:740px;font-size:560px;color:#FBF6EA;mix-blend-mode:normal;opacity:0}
  .s15-chips{position:absolute;inset:0;perspective:1400px;z-index:430;pointer-events:none}
  .s15-chip{position:absolute;left:960px;top:540px;width:300px;height:180px;margin:-90px 0 0 -150px;transform-style:preserve-3d}
  .s15-chip i{position:absolute;inset:0;border-radius:10px;background:#FBF6EA;backface-visibility:hidden;-webkit-backface-visibility:hidden;
    display:flex;align-items:center;justify-content:center;font:900 120px/1 Archivo;font-stretch:70%;color:#D33A2C;box-shadow:0 16px 24px rgba(60,10,5,.3)}
  .s15-chip i+i{transform:rotateY(180deg);background:#1C1A16;color:#FBF6EA}

  .s15-black{position:absolute;inset:-160px;background:#15120f;z-index:500;overflow:hidden}
  .s15-black:before{content:"";position:absolute;inset:0;opacity:.35;background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .5  0 0 0 0 .45  0 0 0 0 .4  0 0 0 .22 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>")}
  .s15-spot{position:absolute;left:50%;top:50%;width:1900px;height:1300px;margin:-650px 0 0 -950px;border-radius:50%;
    background:radial-gradient(closest-side,rgba(255,236,200,.16),rgba(255,236,200,0))}
  .s15-dust{position:absolute;border-radius:50%;background:#F5E9CF}
  .s15-ttl{position:absolute;left:0;right:0;top:120px;text-align:center;z-index:510;color:#F7EFDF;font:500 128px/1.1 'Bodoni Moda';letter-spacing:-.02em}
  .s15-ttl .w{display:inline-block;margin:0 .13em;opacity:0}
  .s15-ttl .no{display:inline-block;color:#E5473A;font:italic 600 470px/.9 'Bodoni Moda';letter-spacing:-.04em;position:relative;margin-top:10px}
  .s15-ttl svg{position:absolute;left:-4%;top:88%;width:108%;height:80px;overflow:visible}
  `;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  const PH = ['img/raffle-winner.jpg', 'img/class-at-taste-of-asia-buffet.jpg', 'img/thai-owners.jpg', 'img/s10/tiki-dock-hero-wa.jpg',
    'img/photos/adilson-loaded-teas.jpg', 'img/charm-owner-and-team.jpg', 'img/photos/maugus-cafe-poster.jpg', 'img/s12/plane-cabin-all-seven.jpg',
    'img/photos/tiki-bar-all-seven-hero.jpg', 'img/gator-poster.jpg', 'img/photos/gofundme-713.jpg', 'img/s12/airport-gate-all-seven.jpg'];
  const FACES = ['img/faces/cancella.png', 'img/faces/len.png', 'img/faces/spinelli-hat.png', 'img/faces/adilson-flexing.png', 'img/faces/stephen.png'];
  const PLATES = ['OFFICE', 'IT', 'HEAD OF IT', 'HEAD OF IT', 'HEAD OF IT', 'HEAD OF IT', 'HEAD OF IT', 'HEAD OF IT', 'HEAD OF IT', 'HEAD OF IT', 'HEAD OF IT'];

  DECK.addScene('The line', c => {
    let tl1 = null, tl2 = null, tl3 = null, creep = null;
    const kill = t => { try { t && t.kill(); } catch (e) { } };
    const finish = t => { try { if (t && t.progress() < 1) { t.timeScale(1); t.progress(1); } } catch (e) { } };

    /* ---------------- the pile of every paper from the talk ---------------- */
    const pile = c.el('div', 'abs', c.world, '', 'inset:0;perspective:1600px;z-index:50');
    const pieces = [];
    const make = i => {
      const t = i % 8;
      if (t === 0 || t === 6) return c.el('div', 's15-p s15-tk', pile, '<b>$2</b>');
      if (t === 1) return c.el('div', 's15-p s15-rc', pile, '<i></i><i style="width:70%"></i><i></i><i style="width:55%"></i><i></i><i style="width:80%"></i><b>$0.00</b>');
      if (t === 2 || t === 7) return c.el('div', 's15-p s15-pl', pile, `<div style="background-image:url(${PH[(i >> 2) % PH.length]})"></div>`);
      if (t === 3) return c.el('div', 's15-p s15-sh', pile, `<span>${i % 3 ? 'NO' : 'YES'}</span>`);
      if (t === 4) return (i >> 3) % 2 ? c.el('div', 's15-p s15-ev', pile, '') : c.el('div', 's15-p s15-face', pile, '', `background-image:url(${FACES[(i >> 4) % FACES.length]})`);
      const left = i % 2;
      const d = c.el('div', 's15-p s15-ck', pile, `<em>General Mills</em><b>$${left ? '2,400,000' : '8,000,000,000'}</b>`);
      const pts = [...Array(9)].map((_, k) => `${left ? 64 + R(-4, 4) : 36 + R(-4, 4)}% ${k * 12.5}%`);
      d.style.clipPath = left ? `polygon(0 0,${pts.join(',')},0 100%)` : `polygon(100% 0,${pts.join(',')},100% 100%)`;
      return d;
    };
    for (let i = 0; i < 60; i++) {
      const d = make(i);
      const x = 960 + R(-1, 1) * Math.sqrt(R(0, 1)) * 1000, y = 540 + R(-1, 1) * Math.sqrt(R(0, 1)) * 560;
      gsap.set(d, { x: x - d.offsetWidth / 2, y: y - d.offsetHeight / 2, rotation: R(-35, 35), transformPerspective: 1600 });
      d.style.zIndex = Math.floor(R(1, 60));
      pieces.push({ d, x });
    }
    const winds = [...Array(12)].map(() => c.el('div', 's15-wind', c.world, '', `left:-900px;top:${R(60, 1020)}px;width:${R(500, 1100)}px;opacity:0`));

    /* ---------------- the question: lunch account -> raffle ticket ---------------- */
    const q = c.el('div', 's15-q', c.world, '', 'opacity:0');
    const idc = c.el('div', 's15-id', q, '<div class="hd">STUDENT ID</div><div class="ph"></div><div class="lb">LUNCH</div><div class="v">¥4,800</div>');
    const rt = c.el('div', 's15-rt', q, '<div class="lb">RAFFLE</div><div class="v">$2</div>');
    const qm = c.el('div', 's15-qm', q, '?', 'opacity:0');
    const rules = c.el('div', 'stamp', q, '<span>AGAINST THE RULES</span>', 'left:960px;top:690px;font-size:150px;color:#D33A2C;opacity:0;z-index:9;mix-blend-mode:normal');
    gsap.set(rules, { xPercent: -50, yPercent: -50, rotation: -8, scale: 2.6 });

    /* ---------------- the corridor of doors ---------------- */
    const corr = c.el('div', 's15-corr', c.world, '', 'opacity:0');
    // static hallway (drawn once) + moving details (cheap lines, redrawn per frame) + a static fog layer on top
    const cvS = c.el('canvas', '', corr); cvS.width = 2040; cvS.height = 1200;
    const cv = c.el('canvas', '', corr); cv.width = 2040; cv.height = 1200;
    c.el('div', 'abs', corr, '', 'inset:0;background:radial-gradient(circle at 50% 50%,rgba(26,20,14,1) 10px,rgba(26,20,14,.85) 140px,rgba(26,20,14,0) 760px)');
    const g = cv.getContext('2d');
    const WC = 1150, FL = 620, CE = -820, DOOR_Y = FL - OPEN_H / 2;
    const P = (x, y, d) => [960 + x * F / d, 540 + y * F / d];
    const polyOn = (gg, pts, fill) => { gg.beginPath(); gg.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) gg.lineTo(pts[i][0], pts[i][1]); gg.closePath(); gg.fillStyle = fill; gg.fill(); };
    (() => {
      const s = cvS.getContext('2d'); s.setTransform(1, 0, 0, 1, 60, 60);
      const kf = F / 16000, N = 260;
      const fl = [960 - WC * kf, 540 + FL * kf], fr = [960 + WC * kf, 540 + FL * kf], cl = [960 - WC * kf, 540 + CE * kf], cr = [960 + WC * kf, 540 + CE * kf];
      let gr = s.createLinearGradient(0, 0, 960, 0); gr.addColorStop(0, '#E3D4B4'); gr.addColorStop(1, '#8f7f63');
      polyOn(s, [P(-WC, CE, N), cl, fl, P(-WC, FL, N)], gr);
      gr = s.createLinearGradient(1920, 0, 960, 0); gr.addColorStop(0, '#D9C8A6'); gr.addColorStop(1, '#8a7a5e');
      polyOn(s, [P(WC, CE, N), cr, fr, P(WC, FL, N)], gr);
      gr = s.createLinearGradient(0, 1080, 0, 540); gr.addColorStop(0, '#8C3A2C'); gr.addColorStop(1, '#4a2118');
      polyOn(s, [P(-WC, FL, N), P(WC, FL, N), fr, fl], gr);
      gr = s.createLinearGradient(0, 0, 0, 540); gr.addColorStop(0, '#F4ECDB'); gr.addColorStop(1, '#b5a78c');
      polyOn(s, [P(-WC, CE, N), P(WC, CE, N), cr, cl], gr);
      s.lineWidth = 3; s.strokeStyle = 'rgba(30,10,5,.35)';
      for (const xo of [-560, 560]) { const a = P(xo, FL, 900), b = P(xo, FL, 16000); s.beginPath(); s.moveTo(a[0], a[1]); s.lineTo(b[0], b[1]); s.stroke(); }
      s.lineWidth = 8; s.strokeStyle = 'rgba(60,40,20,.35)';
      for (const sx of [-1, 1]) { const a = P(sx * WC, 60, 300), b = P(sx * WC, 60, 16000); s.beginPath(); s.moveTo(a[0], a[1]); s.lineTo(b[0], b[1]); s.stroke(); }
    })();
    let lastZ = null;
    function hall(z) {
      if (z === lastZ) return; lastZ = z;
      g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, 2040, 1200); g.setTransform(1, 0, 0, 1, 60, 60);
      // moving detail: floor boards, wall panels and ceiling lights
      const z0 = Math.floor(z / 500) * 500;
      for (let zz = z0 + 500; zz < z + 9000; zz += 500) {
        const d = zz - z; if (d < 200) continue;
        const k = F / d, y = 540 + FL * k, x = WC * k;
        g.lineWidth = Math.max(1, 5 * k); g.strokeStyle = 'rgba(20,8,4,.4)';
        g.beginPath(); g.moveTo(960 - x, y); g.lineTo(960 + x, y); g.stroke();
        g.strokeStyle = 'rgba(60,40,20,.25)'; g.lineWidth = Math.max(1, 6 * k);
        for (const sx of [-1, 1]) { const a = P(sx * WC, CE + 140, d), b = P(sx * WC, FL - 40, d); g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); }
      }
      const l0 = Math.floor(z / 1000) * 1000 + 500;
      for (let zz = l0; zz < z + 9000; zz += 1000) {
        const d1 = zz - z - 120, d2 = zz - z + 120; if (d1 < 150) continue;
        polyOn(g, [P(-200, CE, d1), P(200, CE, d1), P(200, CE, d2), P(-200, CE, d2)], 'rgba(255,248,226,.95)');
      }
    }
    const cam = { z: -2600 };
    const slabs = PLATES.map((plate, i) => {
      const s = c.el('div', 's15-slab', corr, `<div class="lt"></div><div class="trim"></div>`);
      const door = c.el('div', 's15-door', s, `<div class="pn" style="top:280px;height:250px"></div><div class="pn" style="top:600px;height:330px"></div><div class="pl">${plate}</div><div class="kn"></div>`, `background:${['#FBF6EA', '#DDE7D8', '#F6E2D2', '#DCE3EE'][i % 4]}`);
      const no = c.el('div', 'stamp', door, '<span>NO</span>', `left:350px;top:${i % 2 ? 470 : 500}px;color:#D33A2C;opacity:0`);
      gsap.set(no, { xPercent: -50, yPercent: -50, rotation: R(-22, 8), scale: 2.6 });
      const fog = c.el('div', 's15-fog', s, '');
      return { s, door, no, fog, lt: s.querySelector('.lt'), z: i * GAP };
    });
    // red pressure builds at the edges with every NO
    const vig = c.el('div', 'abs', corr, '', 'inset:0;z-index:150;pointer-events:none;opacity:0;background:radial-gradient(ellipse at 50% 50%,rgba(211,58,44,0) 45%,rgba(211,58,44,.55) 85%,rgba(150,20,10,.85) 100%)');
    // the last door also gets a YES under its NO
    const last = slabs[slabs.length - 1];
    const yesD = c.el('div', 'stamp', last.door, '<span>YES</span>', 'left:350px;top:500px;color:#D33A2C;opacity:0');
    gsap.set(yesD, { xPercent: -50, yPercent: -50, rotation: -10, rotationY: -90, scale: 1.2, transformPerspective: 900 });
    gsap.set(last.no, { transformPerspective: 900 });
    function render() {
      hall(cam.z);
      for (let i = 0; i < slabs.length; i++) {
        const o = slabs[i], d = o.z - cam.z, k = F / d;
        if (d <= 0 || k > 2.85 || k < 0.03) { if (o.vis !== false) { o.s.style.display = 'none'; o.vis = false; } continue; }
        if (o.vis !== true) { o.s.style.display = 'block'; o.vis = true; }
        o.s.style.transform = `translate(0px,${(DOOR_Y * k).toFixed(2)}px) scale(${k.toFixed(4)})`;
        o.s.style.zIndex = 100 - i;
        o.fog.style.opacity = Math.max(0, Math.min(0.88, (0.95 - k) * 1.05)).toFixed(3);
      }
    }
    const arrive = i => slabs[i].z - 1150;

    /* ---------------- the YES explosion layers ---------------- */
    const flash = c.el('div', 's15-flash', c.world, '');
    const red = c.el('div', 's15-red', c.world, '<div class="s15-rays"></div>');
    const rays = red.querySelector('.s15-rays');
    const yes = c.el('div', 'stamp s15-yes', red, '<span>YES</span>');
    gsap.set(yes, { xPercent: -50, yPercent: -50, rotation: -9, scale: 3.4 });
    const chipsL = c.el('div', 's15-chips', c.world, '');
    const chips = [...Array(18)].map(() => c.el('div', 's15-chip', chipsL, '<i>NO</i><i>YES</i>', 'opacity:0'));

    /* ---------------- the title card ---------------- */
    const black = c.el('div', 's15-black', c.world, '<div class="s15-spot"></div>', 'visibility:hidden');
    const spot = black.querySelector('.s15-spot');
    const dust = [...Array(28)].map(() => { const sz = R(3, 9); return c.el('div', 's15-dust', black, '', `left:${R(160, 2080)}px;top:${R(200, 1300)}px;width:${sz}px;height:${sz}px;opacity:${R(0.08, 0.35)}`); });
    const ttl = c.el('div', 's15-ttl', c.world, '', 'visibility:hidden');
    const W1 = 'The worst that can happen'.split(' '), W2 = 'is someone says'.split(' ');
    ttl.innerHTML = W1.map(w => `<span class="w">${w}</span>`).join('') + '<br>' + W2.map(w => `<span class="w">${w}</span>`).join('') + '<br>' +
      `<span class="w no">no.<svg viewBox="0 0 300 60" preserveAspectRatio="none"><path d="M6 40 C 80 14, 200 10, 294 30" stroke="#E5473A" stroke-width="16" fill="none" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/></svg></span>`;
    const words = [...ttl.querySelectorAll('.w')];
    const fx = c.el('div', 'abs', c.world, '', 'inset:0;z-index:520;pointer-events:none');

    return [
      { cue: "So here's the thing", hold: 22, run() {
          kill(creep);
          const tl = tl1 = gsap.timeline();
          /* 0-2.6 s: the gust */
          tl.fromTo(pile, { scale: 1.05 }, { scale: 1, duration: 0.8, ease: 'power2.out' }, 0)
            .to(c.camF, { x: -40, duration: 0.5, ease: 'power2.in' }, 0.55)
            .to(c.camF, { x: 0, duration: 1.2, ease: 'power3.out' }, 1.05);
          winds.forEach((w, i) => tl.fromTo(w, { x: 0, opacity: 0 }, { x: 3200, opacity: 1, duration: R(0.6, 1.0), ease: 'power1.in' }, 0.5 + i * 0.07));
          pieces.forEach(({ d, x }) => {
            const at = 0.6 + (x / 1920) * 0.5 + R(0, 0.2);
            tl.to(d, { y: '-=' + R(30, 90), rotationX: R(-50, 50), rotationY: R(-30, 30), duration: 0.22, ease: 'power2.out' }, at)
              .to(d, { x: '+=' + R(2400, 3000), y: '+=' + R(-560, 300), rotation: '+=' + R(-180, 420), rotationX: '+=' + R(200, 800),
                rotationY: '+=' + R(-400, 400), duration: R(0.9, 1.4), ease: 'power2.in' }, at + 0.12);
          });
          tl.add(() => c.shake(10), 0.75).set(pile, { display: 'none' }, 3.0);

          /* 2.2-8.8 s: lunch account -> raffle ticket? AGAINST THE RULES */
          tl.set(q, { opacity: 1 }, 2.0)
            .fromTo(idc, { y: 1000, rotation: 14 }, { y: 0, rotation: -4, duration: 0.75, ease: 'power3.out' }, 2.0)
            .fromTo(rt, { x: 1100, rotation: 30 }, { x: 0, rotation: 5, duration: 0.6, ease: 'back.out(1.4)' }, 2.6)
            .add(() => c.shake(8), 3.1)
            .fromTo(qm, { opacity: 0, scale: 2.6, rotation: -20 }, { opacity: 1, scale: 1, rotation: 6, duration: 0.3, ease: 'power4.in' }, 3.9)
            .add(() => c.shake(16), 4.2)
            .fromTo(q, { scale: 1 }, { scale: 1.05, duration: 6, ease: 'sine.inOut' }, 2.8)
            .to(rules, { scale: 1, opacity: 0.95, duration: 0.14, ease: 'power4.in' }, 7.4)
            .add(() => c.shake(30), 7.54)
            .to(qm, { rotation: -14, y: 30, duration: 0.5, ease: 'back.out(3)' }, 7.56);

          /* 8.8 s: push through into the corridor of doors */
          tl.to(q, { scale: 3.2, opacity: 0, duration: 0.7, ease: 'power3.in' }, 8.8)
            .set(corr, { opacity: 1 }, 9.1)
            .fromTo(corr, { opacity: 0 }, { opacity: 1, duration: 0.35 }, 9.1)
            .fromTo(cam, { z: -3400 }, { z: arrive(0), duration: 1.3, ease: 'power3.out', onUpdate: render }, 9.1)
            .to(cam, { z: arrive(0) + 90, duration: 1.9, ease: 'sine.inOut', onUpdate: render }, 10.4);
          const slam = (i, at) => tl.to(slabs[i].no, { scale: 1 + i * 0.035, opacity: 0.94, duration: 0.11, ease: 'power4.in' }, at)
            .add(() => c.shake(i < 2 ? 34 : 18 + i * 2), at + 0.11)
            .to(vig, { opacity: Math.min(0.75, 0.12 + i * 0.07), duration: 0.12 }, at + 0.1);
          const fly = (i, at, dur) => tl.to(slabs[i].door, { rotationY: -84, duration: Math.min(0.5, dur), ease: 'power3.in' }, at)
            .to(cam, { z: arrive(i + 1), duration: dur, ease: 'power2.inOut', onUpdate: render }, at + Math.min(0.12, dur * 0.25));
          // "the person who makes the rules ... and they say no"
          slam(0, 12.3);
          // "then you go to the next person ... and they say no too"
          fly(0, 13.4, 0.95);
          tl.to(cam, { z: arrive(1) + 90, duration: 2.2, ease: 'sine.inOut', onUpdate: render }, 14.45);
          slam(1, 16.5);
          // again, and again, and again: faster and faster
          let t = 17.2, gap = 0.56;
          for (let i = 1; i < slabs.length - 1; i++) {
            fly(i, t, gap - 0.1);
            slam(i + 1, t + gap - 0.08);
            t += gap; gap = Math.max(0.26, gap * 0.86);
          }
          tl.add(() => {
            // keep living: slow creep toward the last NO
            creep = gsap.to(cam, { z: '+=' + 160, duration: 12, ease: 'sine.inOut', onUpdate: render });
          });
          render();
        } },
      { cue: "one of those no's turns into a yes", hold: 6, run() {
          // let the NO-cascade finish in a quick blur instead of jump-cutting
          let delay = 0;
          if (tl1 && tl1.progress() < 1) {
            const rem = tl1.duration() - tl1.time();
            const ts = Math.max(6, rem / 0.9);
            tl1.timeScale(ts); delay = rem / ts;
          }
          const tl = tl2 = gsap.timeline({ delay, onStart: () => { finish(tl1); kill(creep); } });
          const z0 = arrive(slabs.length - 1);
          tl.to(cam, { z: z0 + 360, duration: 0.9, ease: 'power2.inOut', onUpdate: render }, 0)
            .to(last.no, { x: '+=8', duration: 0.04, repeat: 11, yoyo: true, ease: 'none' }, 0.05)
            // the NO flips over: YES
            .to(last.no, { rotationY: 90, duration: 0.13, ease: 'power2.in' }, 0.55)
            .set(last.no, { opacity: 0 }, 0.68)
            .set(yesD, { opacity: 0.95 }, 0.68)
            .to(yesD, { rotationY: 0, scale: 1.25, duration: 0.34, ease: 'back.out(3)' }, 0.68)
            .add(() => c.shake(30), 0.72)
            // the door bursts open into light
            .set(last.lt, { opacity: 1 }, 1.15)
            .to(last.door, { rotationY: -86, duration: 0.42, ease: 'power4.out' }, 1.15)
            .add(() => c.shake(20), 1.2)
            .to(cam, { z: last.z - 200, duration: 0.55, ease: 'power3.in', onUpdate: render }, 1.25)
            .fromTo(flash, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: 'power2.in' }, 1.42)
            // RED. YES.
            .set(corr, { visibility: 'hidden' }, 1.75)
            .to(red, { clipPath: 'circle(80% at 50% 50%)', duration: 0.55, ease: 'power3.out' }, 1.72)
            .to(flash, { opacity: 0, duration: 0.5 }, 1.9)
            .to(yes, { scale: 1, opacity: 0.97, duration: 0.18, ease: 'power4.in' }, 1.95)
            .add(() => { c.shake(46); c.scraps({ pts: [[960, 540], [700, 480], [1220, 600]], n: 36, color: '#FBF6EA', power: 1.4, parent: fx }); }, 2.13)
            .fromTo(c.camF, { scale: 1.1 }, { scale: 1, duration: 0.8, ease: 'power3.out', immediateRender: false }, 2.13)
            .to(rays, { opacity: 1, duration: 0.8 }, 2.2);
          chips.forEach((ch, i) => {
            const a = (i / chips.length) * Math.PI * 2 + R(-0.15, 0.15), dist = R(900, 1500);
            tl.fromTo(ch, { opacity: 1, x: 0, y: 0, scale: 0.3, rotationY: 0, rotation: R(-30, 30) },
              { x: Math.cos(a) * dist, y: Math.sin(a) * dist * 0.75, scale: R(0.8, 1.3), rotationY: 540, rotation: '+=' + R(-160, 160),
                duration: R(1.3, 1.9), ease: 'power2.out', immediateRender: false }, 2.13 + R(0, 0.12))
              .to(ch, { opacity: 0, duration: 0.3 }, '>-0.3');
          });
          // keep living (outside the timeline: infinite)
          gsap.to(rays, { rotation: 360, duration: 60, ease: 'none', repeat: -1 });
          gsap.to(yes, { scale: 1.035, duration: 1.4, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: delay + 2.6 });
        } },
      { cue: 'The worst that can happen', hold: 15, run() {
          finish(tl1); finish(tl2); kill(creep);
          fx.innerHTML = '';
          gsap.killTweensOf(c.camF); gsap.set(c.camF, { scale: 1, x: 0 });
          const tl = tl3 = gsap.timeline();
          tl.set(black, { visibility: 'visible' }, 0)
            .fromTo(black, { y: 1400, rotation: 5 }, { y: 0, rotation: 0, duration: 0.7, ease: 'power4.out' }, 0)
            .add(() => c.shake(12), 0.6)
            .set(ttl, { visibility: 'visible' }, 0.5);
          words.forEach((w, i) => {
            const isNo = i === words.length - 1;
            const at = isNo ? 0.75 + (words.length - 1) * 0.11 + 0.35 : 0.75 + i * 0.11;
            tl.fromTo(w, { opacity: 0, scale: isNo ? 3.2 : 1.6, y: isNo ? 0 : -30 }, { opacity: 1, scale: 1, y: 0, duration: isNo ? 0.2 : 0.22, ease: 'power4.in' }, at);
            if (isNo) tl.add(() => { c.shake(30); c.scraps({ pts: [[880, 560], [1060, 640]], n: 26, color: '#E5473A', power: 1, parent: fx }); }, at + 0.2)
              .to(w.querySelector('path'), { attr: { 'stroke-dashoffset': 0 }, duration: 0.5, ease: 'power2.out' }, at + 0.7);
          });
          // keep living while Ryan talks
          gsap.to(c.camF, { scale: 1.07, duration: 18, ease: 'sine.inOut', delay: 0.8 });
          gsap.fromTo(spot, { x: -260 }, { x: 260, duration: 9, ease: 'sine.inOut', yoyo: true, repeat: -1 });
          dust.forEach(d => gsap.to(d, { y: '-=' + R(250, 700), x: '+=' + R(-120, 120), duration: R(10, 20), ease: 'none', repeat: -1 }));
          gsap.to(words[words.length - 1], { scale: 1.05, duration: 1.6, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 3.2 });
        } },
    ];
  });
})();
