/* 10 — THANKSGIVING (v2): an endless wall of identical Zoom calls; one tile breaks out and becomes Stephen's tiki boat;
   the real Claude app with 5% usage left and the one prompt; 450 envelopes burst out of Claude like a flock of birds;
   44 tickets fan out over the boat; Stephen's video. */
(() => {
  const R = gsap.utils.random;
  const css = `
  .s10-dark{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 30%,#2b2d31,#0d0e10 70%)}
  .s10-pw{position:absolute;left:0;top:0;width:1920px;height:1080px;perspective:1100px;perspective-origin:50% 0%;overflow:hidden}
  .s10-plane{position:absolute;left:-340px;top:330px;width:2600px;height:2600px;transform-origin:50% 0;transform-style:preserve-3d}
  .s10-grid{position:absolute;left:0;top:0;width:2600px}
  .s10-z{position:absolute;width:300px;height:180px;background:#26282c;border-radius:14px;overflow:hidden;box-shadow:inset 0 0 0 2px #34373c}
  .s10-z .hd{position:absolute;left:50%;top:34px;width:62px;height:62px;margin-left:-31px;border-radius:50%;background:#43464c}
  .s10-z .sh{position:absolute;left:50%;top:104px;width:150px;height:110px;margin-left:-75px;border-radius:75px 75px 0 0;background:#43464c}
  .s10-z .nm{position:absolute;left:12px;bottom:10px;width:90px;height:16px;border-radius:4px;background:rgba(0,0,0,.45)}
  .s10-z .mic{position:absolute;right:12px;bottom:9px;width:18px;height:18px;border-radius:50%;background:#E0453A}
  .s10-fade{position:absolute;inset:0;background:linear-gradient(#0d0e10 0%,rgba(13,14,16,.85) 30%,rgba(13,14,16,0) 62%);pointer-events:none}
  .s10-h{position:absolute;left:0;right:0;top:70px;text-align:center;color:#F4F1EA;z-index:5}
  .s10-h small{display:block;font:800 64px/1 Archivo;font-stretch:80%;letter-spacing:.02em;color:#9a9ca3}
  .s10-h b{display:block;font:900 190px/.95 Archivo;font-stretch:66%;letter-spacing:-.005em;margin-top:8px}
  .s10-h i{display:inline-block;font:italic 400 76px/1 'Bodoni Moda';color:#E0453A;margin-top:10px}
  .s10-hero{position:absolute;inset:0;overflow:hidden;z-index:10}
  .s10-hero .ph{position:absolute;inset:-60px;background:url(img/s10/tiki-dock-hero-wa.jpg) center 40%/cover}
  .s10-hero .sh{position:absolute;inset:0;background:linear-gradient(90deg,rgba(10,20,30,.7),rgba(10,20,30,0) 55%),linear-gradient(0deg,rgba(10,20,30,.65),rgba(10,20,30,0) 45%)}
  .s10-ttl{position:absolute;left:90px;bottom:80px;color:#fff;z-index:12;text-shadow:0 6px 30px rgba(0,0,0,.45)}
  .s10-ttl b{display:block;font:900 150px/.9 Archivo;font-stretch:66%;letter-spacing:.005em}
  .s10-ttl span{display:block;font:italic 400 76px/1.1 'Bodoni Moda';margin-top:10px}
  .s10-steph{position:absolute;left:1290px;top:170px;width:560px;height:700px;z-index:13;filter:drop-shadow(0 30px 40px rgba(0,0,0,.45))}
  .s10-steph img{display:block;width:100%;height:100%;object-fit:contain;object-position:bottom;
    filter:drop-shadow(6px 0 0 #fffdf6) drop-shadow(-6px 0 0 #fffdf6) drop-shadow(0 6px 0 #fffdf6) drop-shadow(0 -6px 0 #fffdf6)}
  .s10-name{position:absolute;left:1360px;top:850px;z-index:14;background:#FBF6EA;padding:12px 34px 14px;font:italic 500 70px/1 'Bodoni Moda';color:#1C1A16;box-shadow:0 14px 24px rgba(0,0,0,.3)}
  .s10-use{position:absolute;left:50%;top:34px;z-index:15;display:flex;align-items:center;gap:26px;background:#fff;border-radius:999px;padding:16px 40px 16px 22px;
    box-shadow:0 20px 40px rgba(60,40,10,.22),0 0 0 3px #E0453A;font:700 60px/1 Archivo;color:#B3261E;white-space:nowrap}
  .s10-use .bat{position:relative;width:150px;height:66px;border:6px solid #1C1A16;border-radius:14px}
  .s10-use .bat:after{content:"";position:absolute;right:-18px;top:16px;width:9px;height:22px;border-radius:0 5px 5px 0;background:#1C1A16}
  .s10-use .bat i{position:absolute;left:5px;top:5px;bottom:5px;width:12px;border-radius:5px;background:#E0453A}
  .s10-count{position:absolute;z-index:30;color:#1C1A16;text-shadow:0 0 30px #EFE7D6,0 0 14px #EFE7D6}
  .s10-count b{display:block;font:900 290px/.86 Archivo;font-stretch:66%;letter-spacing:-.01em}
  .s10-count span{display:block;font:900 84px/1 Archivo;font-stretch:70%;letter-spacing:.01em;color:#D33A2C;margin-top:6px}
  .s10-tk{position:absolute;left:-60px;top:-600px;width:120px;height:250px;transform-origin:60px 600px;background:#FBF6EA;border-radius:10px;box-shadow:0 10px 16px rgba(0,0,0,.3);overflow:hidden}
  .s10-tk:before{content:"";position:absolute;left:0;right:0;top:0;height:58px;background:#D33A2C}
  .s10-tk:after{content:"";position:absolute;left:10px;right:10px;top:186px;border-top:3px dotted #cdbfa4}
  .s10-tk b{position:absolute;left:0;right:0;top:76px;text-align:center;font:900 44px/1 Archivo;font-stretch:66%;color:#1C1A16}
  .s10-tk u{position:absolute;left:0;right:0;top:14px;text-align:center;font:900 30px Archivo;font-stretch:70%;color:#FBF6EA;text-decoration:none}
  .s10-tk s{position:absolute;left:0;right:0;top:200px;text-align:center;font:800 22px Archivo;font-stretch:75%;color:#D33A2C;text-decoration:none}
  .s10-big{position:absolute;font-family:Archivo;font-weight:900;font-stretch:66%;letter-spacing:-.01em;line-height:1;color:#fff;text-shadow:0 10px 40px rgba(0,0,0,.5)}
  .s10-pie{position:absolute;left:1350px;top:250px;width:420px;height:420px;border-radius:50%;background:#FBF6EA;box-shadow:0 30px 44px rgba(0,0,0,.35)}
  .s10-pie .w{position:absolute;inset:0;border-radius:50%}
  .s10-vid{position:absolute;left:680px;top:30px;width:560px;height:1018px;background:#fff;padding:18px 18px 0;box-shadow:0 40px 80px rgba(0,0,0,.5);z-index:40}
  .s10-vid video{display:block;width:524px;height:932px;object-fit:cover;background:#111}
  .s10-vid p{margin:0;text-align:center;font:italic 500 50px/66px 'Bodoni Moda';color:#3b362e}
  .s10-pol{position:absolute;background:#fff;padding:16px 16px 16px;box-shadow:0 34px 60px rgba(0,0,0,.45)}
  .s10-pol .ph{width:100%;height:100%;background-size:cover;background-position:center}
  `;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  const PROMPT = 'Find a way to make this man so much money that he has no choice but to invite us to Florida.';

  function turkeySVG() {
    const cols = ['#B8834A', '#E0B46C', '#9C6B3A', '#D33A2C', '#9C6B3A', '#E0B46C', '#B8834A'];
    const feathers = cols.map((c, i) => {
      const a = -66 + i * 22;
      return `<g class="fe" data-a="${a}"><ellipse cx="260" cy="170" rx="58" ry="168" fill="${c}" stroke="rgba(255,250,240,.55)" stroke-width="4"/>
        <line x1="260" y1="60" x2="260" y2="300" stroke="rgba(60,35,15,.18)" stroke-width="3"/></g>`;
    }).join('');
    return `<svg width="520" height="600" viewBox="0 0 520 600" style="overflow:visible">
      ${feathers}
      <g class="bd">
        <line x1="225" y1="480" x2="215" y2="560" stroke="#E39A2E" stroke-width="10" stroke-linecap="round"/>
        <line x1="295" y1="480" x2="305" y2="560" stroke="#E39A2E" stroke-width="10" stroke-linecap="round"/>
        <path d="M195 560 h40 M285 560 h40" stroke="#E39A2E" stroke-width="10" stroke-linecap="round"/>
        <ellipse cx="260" cy="370" rx="132" ry="140" fill="#8A5A31" stroke="rgba(255,250,240,.5)" stroke-width="4"/>
        <ellipse cx="260" cy="410" rx="86" ry="88" fill="#A8743F"/>
        <path d="M200 330 q60 40 120 0" fill="none" stroke="rgba(60,35,15,.25)" stroke-width="5" stroke-linecap="round"/>
        <g class="hd">
          <circle cx="260" cy="230" r="62" fill="#9C6B3A" stroke="rgba(255,250,240,.5)" stroke-width="4"/>
          <circle cx="236" cy="218" r="13" fill="#fff"/><circle cx="284" cy="218" r="13" fill="#fff"/>
          <circle cx="239" cy="221" r="6.5" fill="#1C1A16"/><circle cx="281" cy="221" r="6.5" fill="#1C1A16"/>
          <path d="M246 240 L274 240 L260 266 Z" fill="#E8A33A"/>
          <path d="M268 252 q14 10 6 40 q-10 8 -14 -6 q-2 -20 8 -34 z" fill="#D33A2C"/>
        </g>
      </g></svg>`;
  }

  DECK.addScene('Thanksgiving', c => {
    let cur = [];
    const settle = () => { const a = cur; cur = []; a.forEach(t => { try { t.progress(1); } catch (e) { } }); if (cw) cw.settle(); };
    const T = o => { const t = gsap.timeline(o); cur.push(t); return t; };
    let alive = true, cw = null;
    const loops = [];
    c.onClear(() => { alive = false; loops.forEach(l => l.kill()); });

    /* ---------- step 0: the endless wall of Zoom calls ---------- */
    const zoomL = c.el('div', 'abs', c.world, '', 'inset:0;z-index:1');
    c.el('div', 's10-dark', zoomL);
    const pw = c.el('div', 's10-pw', zoomL);
    const plane = c.el('div', 's10-plane', pw);
    const grid = c.el('div', 's10-grid', plane);
    const tiles = [];
    for (let r = 0; r < 12; r++) for (let k = 0; k < 8; k++) {
      const t = c.el('div', 's10-z', grid, `<div class="hd"></div><div class="sh"></div><div class="nm"></div>${(r + k) % 3 === 0 ? '<div class="mic"></div>' : ''}`,
        `left:${k * 325 + 5}px;top:${r * 205}px`);
      t.dataset.r = r; t.dataset.k = k;
      tiles.push(t);
    }
    c.el('div', 's10-fade', zoomL);
    const head = c.el('div', 's10-h', zoomL, '<small>MOST TEAMS:</small><b>ONE ZOOM CALL.</b><i>and some advice.</i>');
    const hero = tiles.find(t => t.dataset.r === '1' && t.dataset.k === '3');

    /* ---------- step 1: the tile that breaks out = Stephen's boat ---------- */
    const heroL = c.el('div', 's10-hero', c.world, '<div class="ph"></div><div class="sh"></div>', 'opacity:0');
    const heroPh = heroL.querySelector('.ph');
    const ttl = c.el('div', 's10-ttl', c.world, '<b>BAREFOOT TIKI</b><span>Sarasota, Florida</span>', 'opacity:0');
    const steph = c.el('div', 's10-steph', c.world, '<img src="img/faces/stephen.png" alt="">', 'opacity:0');
    const sName = c.el('div', 's10-name', c.world, 'Stephen', 'opacity:0');

    /* ---------- step 2: Claude, 5% left, the prompt, a turkey ---------- */
    const claudeL = c.el('div', 'abs', c.world, '', 'inset:0;z-index:16;pointer-events:none');
    const use = c.el('div', 's10-use', c.world, '<div class="bat"><i></i></div><span>5% usage left</span>', 'opacity:0');
    gsap.set(use, { xPercent: -50 });
    const turkey = c.el('div', 'abs', c.world, turkeySVG(), 'left:1520px;top:470px;width:520px;height:600px;opacity:0;z-index:18;transform-origin:50% 100%;filter:drop-shadow(0 26px 30px rgba(60,40,10,.3))');
    const feathers = [...turkey.querySelectorAll('.fe')];
    feathers.forEach(f => gsap.set(f, { rotation: 0, svgOrigin: '260 340' }));

    /* ---------- step 3: the flock ---------- */

    const cv = c.el('canvas', 'abs', c.world, '', 'left:0;top:0;width:1920px;height:1080px;z-index:20;pointer-events:none');
    cv.width = 1920; cv.height = 1080;
    const g = cv.getContext('2d');
    function sprite(red) {
      const s = document.createElement('canvas'); s.width = 128; s.height = 96;
      const x = s.getContext('2d');
      x.save(); x.shadowColor = 'rgba(60,40,10,.28)'; x.shadowBlur = 10; x.shadowOffsetY = 7;
      x.fillStyle = '#FBF6EA'; x.beginPath(); x.roundRect(14, 12, 100, 66, 5); x.fill(); x.restore();
      x.strokeStyle = 'rgba(110,90,60,.28)'; x.lineWidth = 2; x.beginPath(); x.roundRect(14, 12, 100, 66, 5); x.stroke();
      x.strokeStyle = 'rgba(110,90,60,.5)'; x.lineWidth = 2.5; x.beginPath(); x.moveTo(17, 15); x.lineTo(64, 50); x.lineTo(111, 15); x.stroke();
      x.strokeStyle = 'rgba(110,90,60,.18)'; x.beginPath(); x.moveTo(17, 75); x.lineTo(52, 48); x.moveTo(111, 75); x.lineTo(76, 48); x.stroke();
      if (red) { x.fillStyle = '#D33A2C'; x.fillRect(90, 20, 15, 18); }
      return s;
    }
    const SPR = [sprite(false), sprite(true)];
    const boids = [];
    const N = 450;
    let flockMode = 'off', emitted = 0, emitT0 = 0, lastT = 0, simT = 0, rafId = 0;
    const counter = c.el('div', 's10-count', c.world, '<b>0</b><span>emails</span>', 'left:80px;top:90px;opacity:0');
    const cNum = counter.querySelector('b');
    let EX = 1300, EY = 600; // the Claude window
    function emit(n) {
      for (let i = 0; i < n && emitted < N; i++, emitted++) {
        const a = R(-2.75, -0.4), sp = R(9, 19);
        boids.push({ x: EX + R(-200, 200), y: EY + R(-90, 90), vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, age: 0,
          s: R(0.5, 1.05), ph: R(0, 6.28), fr: R(0.16, 0.3), ox: R(-260, 260), oy: R(-170, 170), red: Math.random() < 0.12 ? 1 : 0, mx: R(8, 12) });
      }
      cNum.textContent = emitted;
    }
    const CELL = 80, GW = Math.ceil(2400 / CELL) + 2, GH = Math.ceil(1600 / CELL) + 2;
    function frame(now) {
      if (!alive) return;
      rafId = requestAnimationFrame(frame);
      const dtm = Math.min(40, now - (lastT || now)); lastT = now;
      const f = dtm / 16.667;
      simT += dtm / 1000;
      if (flockMode === 'emit') {
        const want = Math.min(N, Math.round(N * Math.min(1, (now - emitT0) / 2600) ** 1.15));
        if (want > emitted) emit(want - emitted);
      }
      // flock target sweeps the whole screen in a figure eight
      let tx = 960 + 720 * Math.sin(simT * 0.62 - 0.4), ty = 470 + 300 * Math.sin(simT * 1.24 + 0.3);
      if (flockMode === 'leave') { tx = 2700; ty = -500; }
      // spatial hash
      const buckets = new Map();
      for (let i = 0; i < boids.length; i++) {
        const b = boids[i];
        const k = (Math.floor((b.x + 240) / CELL)) + (Math.floor((b.y + 240) / CELL)) * GW;
        let arr = buckets.get(k); if (!arr) buckets.set(k, arr = []); arr.push(b);
      }
      for (let i = 0; i < boids.length; i++) {
        const b = boids[i];
        b.age += dtm / 1000;
        if (b.age > 0.55) {
          let sx = 0, sy = 0, ax = 0, ay = 0, cx = 0, cy = 0, n = 0;
          const gx = Math.floor((b.x + 240) / CELL), gy = Math.floor((b.y + 240) / CELL);
          for (let yy = gy - 1; yy <= gy + 1; yy++) for (let xx = gx - 1; xx <= gx + 1; xx++) {
            const arr = buckets.get(xx + yy * GW); if (!arr) continue;
            for (let j = 0; j < arr.length; j++) {
              const o = arr[j]; if (o === b) continue;
              const dx = b.x - o.x, dy = b.y - o.y, d2 = dx * dx + dy * dy;
              if (d2 > 6400) continue;
              if (d2 < 900 && d2 > 0.01) { sx += dx / d2; sy += dy / d2; }
              ax += o.vx; ay += o.vy; cx += o.x; cy += o.y; n++;
            }
          }
          let fx = sx * 28, fy = sy * 28;
          if (n) { fx += (ax / n - b.vx) * 0.06 + (cx / n - b.x) * 0.0016; fy += (ay / n - b.vy) * 0.06 + (cy / n - b.y) * 0.0016; }
          const ddx = tx + b.ox - b.x, ddy = ty + b.oy - b.y, dd = Math.hypot(ddx, ddy) || 1;
          const pull = flockMode === 'leave' ? 0.9 : 0.34;
          fx += ddx / dd * pull; fy += ddy / dd * pull;
          b.vx += fx * f; b.vy += fy * f;
          const sp = Math.hypot(b.vx, b.vy), mx = flockMode === 'leave' ? 22 : b.mx;
          if (sp > mx) { b.vx *= mx / sp; b.vy *= mx / sp; } else if (sp < 4) { b.vx *= 4 / sp; b.vy *= 4 / sp; }
        } else { b.vx *= 0.985; b.vy = b.vy * 0.985 - 0.05 * f; }
        b.x += b.vx * f; b.y += b.vy * f;
      }
      // draw
      g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, 1920, 1080);
      let onScreen = 0;
      for (let i = 0; i < boids.length; i++) {
        const b = boids[i];
        if (b.x < -120 || b.x > 2040 || b.y < -120 || b.y > 1200) continue;
        onScreen++;
        const a = Math.atan2(b.vy, b.vx), cs = Math.cos(a), sn = Math.sin(a);
        const flap = 0.42 + 0.58 * Math.abs(Math.sin(b.ph + simT * (8 + b.fr * 20)));
        const s = b.s * Math.min(1, 0.25 + b.age * 2.2);
        g.setTransform(cs * s, sn * s, -sn * s * flap, cs * s * flap, b.x, b.y);
        g.drawImage(SPR[b.red], -64, -48);
      }
      if (flockMode === 'leave' && onScreen === 0 && boids.length) { boids.length = 0; flockMode = 'done'; }
    }
    c.onClear(() => { alive = false; cancelAnimationFrame(rafId); });

    const fbN = c.el('div', 's10-count', c.world, '<b>21</b><span>Facebook groups</span>', 'left:80px;top:560px;opacity:0');

    /* ---------- step 4: 44 tickets over the boat ---------- */
    const fanG = c.el('div', 'abs', c.world, '', 'left:0;top:0;width:1920px;height:1080px;z-index:25;opacity:0');
    const fanBg = c.el('div', 'abs', fanG, '', 'inset:-40px;background:url(img/s10/tiki-dock-lineup-wide.jpg) center/cover;filter:brightness(.42) saturate(1.1)');
    const fan = c.el('div', 'abs', fanG, '', 'left:960px;top:860px;width:0;height:0');
    const tks = [];
    for (let i = 0; i < 44; i++) tks.push(c.el('div', 's10-tk', fan, `<u>TIKI</u><b>ADMIT<br>ONE</b>`));
    const big44 = c.el('div', 's10-big', fanG, '0', 'left:960px;top:690px;font-size:290px');
    gsap.set(big44, { xPercent: -50, yPercent: -50 });
    const lab44 = c.el('div', 'abs', fanG, 'people booked his boat', 'left:0;right:0;top:900px;text-align:center;font:900 84px/1 Archivo;font-stretch:70%;color:#fff;text-shadow:0 6px 30px rgba(0,0,0,.6)');
    const pie = c.el('div', 's10-pie', c.world, '<div class="w"></div>', 'opacity:0;z-index:26');
    const wedge = pie.querySelector('.w');
    const pieLab = c.el('div', 'abs', c.world, '≈ half his<br>holiday sales', 'left:1310px;top:700px;width:500px;text-align:center;font:italic 500 76px/1.02 "Bodoni Moda";color:#fff;text-shadow:0 6px 30px rgba(0,0,0,.6);opacity:0;z-index:26');

    /* ---------- step 5: Stephen's video ---------- */
    const vBg = c.el('div', 'abs', c.world, '', 'inset:-60px;background:url(img/s10/tiki-dock-banner.jpg) center/cover;filter:blur(18px) brightness(.5);opacity:0;z-index:35');
    const side1 = c.el('div', 's10-pol', c.world, `<div class="ph" style="background-image:url(img/s10/tiki-dock-banner.jpg)"></div>`,
      'left:70px;top:230px;width:560px;height:440px;opacity:0;z-index:38');
    const side2 = c.el('div', 's10-pol', c.world, `<div class="ph" style="background-image:url(img/s10/tiki-foam-finger-dock.jpg)"></div>`,
      'left:1330px;top:200px;width:480px;height:640px;opacity:0;z-index:38');
    const vp = c.el('div', 's10-vid', c.world, `<video playsinline preload="auto" poster="img/s10/stephen-poster.jpg" src="media/stephen.mp4"></video><p>From Stephen</p>`, 'opacity:0');
    const vid = vp.querySelector('video');

    const zoomIn = () => {
      tiles.forEach(t => gsap.set(t, { opacity: 1 }));
      return T().fromTo(plane, { rotationX: 0, y: -260, scale: 0.55 }, { rotationX: 62, y: 0, scale: 1, duration: 1.6, ease: 'power3.inOut' }, 0)
        .from(tiles, { opacity: 0, scale: 0.3, duration: 0.5, ease: 'back.out(1.7)', stagger: { each: 0.006, from: 'random' } }, 0.05)
        .from(head.children, { opacity: 0, y: 60, duration: 0.7, ease: 'power3.out', stagger: 0.25 }, 0.8)
        .add(() => c.shake(12), 1.1);
    };

    return [
      { cue: 'Okay, now this is where it gets really crazy', hold: 8, run() {
          settle();
          zoomIn();
          // the wall keeps scrolling toward us, forever the same
          loops.push(gsap.fromTo(grid, { y: 0 }, { y: 205 * 2, duration: 7, ease: 'none', repeat: -1 }));
          loops.push(gsap.to(c.camF, { scale: 1.04, duration: 9, ease: 'sine.inOut', yoyo: true, repeat: -1 }));
        } },
      { cue: 'We found a Babson graduate named Stephen', hold: 12, run() {
          settle();
          loops.forEach(l => l.kill()); loops.length = 0;
          gsap.set(c.camF, { scale: 1 });
          const tl = T();
          // one tile lights up, lifts off the wall and becomes the whole screen
          const r = c.rectOf(hero);
          const fly = c.el('div', 'abs', c.world, '', `left:${r.x}px;top:${r.y}px;width:${r.w}px;height:${r.h}px;z-index:9;border-radius:14px;
            background:url(img/s10/tiki-dock-hero-wa.jpg) center/cover;box-shadow:0 0 0 6px #F6C04A,0 30px 60px rgba(0,0,0,.6);opacity:0`);
          tl.to(head, { opacity: 0, y: -40, duration: 0.35 }, 0)
            .to(fly, { opacity: 1, duration: 0.25 }, 0.1)
            .to(fly, { y: -40, scale: 1.25, duration: 0.45, ease: 'back.out(2)' }, 0.1)
            .to(tiles, { opacity: 0.35, duration: 0.4 }, 0.1)
            .to(fly, { left: 0, top: 0, width: 1920, height: 1080, y: 0, scale: 1, borderRadius: 0, duration: 0.75, ease: 'expo.inOut' }, 0.6)
            .add(() => c.shake(30), 1.32)
            .set(heroL, { opacity: 1 }, 1.33)
            .set([fly, zoomL], { display: 'none' }, 1.36)
            .fromTo(heroPh, { scale: 1.12 }, { scale: 1.0, duration: 14, ease: 'none' }, 1.33)
            .fromTo(ttl.children, { opacity: 0, x: -120 }, { opacity: 1, x: 0, duration: 0.7, ease: 'power4.out', stagger: 0.18 }, 1.6)
            .set(ttl, { opacity: 1 }, 1.6)
            .fromTo(steph, { opacity: 0, y: 700, rotation: 12 }, { opacity: 1, y: 0, rotation: -3, duration: 0.8, ease: 'back.out(1.3)' }, 2.4)
            .fromTo(sName, { opacity: 0, scale: 2, rotation: -16 }, { opacity: 1, scale: 1, rotation: -5, duration: 0.3, ease: 'power4.in' }, 3.0)
            .add(() => c.shake(10), 3.3)
            .add(() => { const s = c.stamp('BABSON GRAD', { x: 760, y: 150, size: 96, rot: -7, color: '#F6C04A' }); s.style.zIndex = 50; s.style.mixBlendMode = 'normal'; }, 3.8)
            .to(steph, { y: -14, rotation: -1, duration: 2.2, yoyo: true, repeat: 5, ease: 'sine.inOut' }, 3.4);
        } },
      { cue: 'It was Thanksgiving week', hold: 12, run() {
          settle();
          c.world.querySelectorAll('.stamp').forEach(s => gsap.to(s, { opacity: 0, duration: 0.25, onComplete: () => s.remove() }));
          c.stage.style.background = '#E9E2D3';
          if (!cw) cw = DECK.claudeWindow(c, { parent: claudeL, x: 70, y: 150, w: 1560, h: 900, greeting: 'Happy Thanksgiving, Ryan' });
          const tl = T();
          tl.to([steph, sName], { y: 1200, rotation: 20, duration: 0.6, ease: 'power3.in' }, 0)
            .to(ttl, { x: -1200, duration: 0.5, ease: 'power3.in' }, 0)
            .to(heroL, { scale: 0.6, rotation: -6, y: 1300, duration: 0.8, ease: 'power3.in' }, 0.2)
            .add(cw.enter('swing'), 0.55)
            .fromTo(use, { opacity: 0, y: -200 }, { opacity: 1, y: 0, duration: 0.7, ease: 'back.out(1.8)' }, 1.4)
            .to(use.querySelector('.bat i'), { opacity: 0.15, duration: 0.3, repeat: 13, yoyo: true, ease: 'steps(1)' }, 2.0)
            .to(use, { scale: 1.06, duration: 0.3, repeat: 5, yoyo: true, ease: 'sine.inOut' }, 2.0)
            .fromTo(turkey, { opacity: 0, x: 500, rotation: 20 }, { opacity: 1, x: 0, rotation: -4, duration: 0.8, ease: 'back.out(1.4)' }, 1.9)
            .to(feathers, { rotation: i => +feathers[i].dataset.a, duration: 0.9, ease: 'elastic.out(1,.55)', stagger: 0.03 }, 2.4)
            .add(cw.typePrompt(PROMPT, { dur: 4.4, size: 58 }), 3.4)
            .to(turkey.querySelector('.hd'), { rotation: 8, svgOrigin: '260 280', duration: 0.5, yoyo: true, repeat: 11, ease: 'sine.inOut' }, 3.0)
            .fromTo(c.camF, { scale: 1 }, { scale: 1.05, duration: 10, ease: 'sine.inOut' }, 1.0);
        } },
      { cue: 'And then I went to eat turkey', hold: 12, run() {
          settle();
          if (!cw) return;
          const tl = T();
          tl.add(cw.send(), 0)
            .to(use, { opacity: 0, y: -60, duration: 0.3 }, 0)
            .to(turkey, { y: -90, scaleY: 1.08, duration: 0.22, ease: 'power2.out' }, 0.1)
            .to(turkey, { y: 0, scaleY: 0.92, duration: 0.2, ease: 'power2.in' }, 0.32)
            .to(turkey, { x: 700, y: -60, rotation: 18, scaleY: 1, duration: 0.6, ease: 'power2.in' }, 0.52)
            .to(c.camF, { scale: 1, duration: 0.6, ease: 'power3.out' }, 0)
            .to(cw.root, { x: 330, y: 20, scale: 0.8, duration: 0.9, ease: 'power3.inOut' }, 0.7);
          let emails = null, fb = null;
          c.at(1.0, () => { const th = cw.think('Thinking'); c.at(1.0, () => th.stop()); });
          c.at(2.0, () => {
            emails = cw.tool('Sending emails', [], { icon: 'mail', query: 'Sarasota hotels, clubs, activity directors' });
            flockMode = 'emit'; emitT0 = performance.now(); simT = 0; c.shake(22);
            if (!rafId) rafId = requestAnimationFrame(frame);
            gsap.fromTo(counter, { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(2)', transformOrigin: '0 50%' });
            const o = { n: 0 };
            gsap.to(o, { n: 450, duration: 2.8, ease: 'power1.in', onUpdate: () => { emails.label('Sent ' + Math.round(o.n) + ' emails'); } , onComplete: () => emails.done('Sent 450 emails') });
          });
          c.at(5.4, () => {
            fb = cw.tool('Posting in Facebook groups', ['Sarasota Locals', 'Things to do in SRQ'], { icon: 'post' });
            gsap.fromTo(fbN, { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(2)', transformOrigin: '0 50%' });
            c.at(1.4, () => fb.done('Posted in 21 Facebook groups'));
            c.shake(10);
          });
        } },
      { cue: 'Forty-four people booked', hold: 10, run() {
          settle();
          if (flockMode === 'emit' && emitted < N) emit(N - emitted);
          flockMode = 'leave';
          cNum.textContent = N;
          const tl = T();
          tl.to(claudeL, { y: 1200, rotation: -6, duration: 0.6, ease: 'power3.in' }, 0)
            .to([counter, fbN, use, turkey], { opacity: 0, y: -60, duration: 0.4 }, 0)
            .set(fanG, { opacity: 1 }, 0.4)
            .fromTo(fanBg, { scale: 1.2, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.2, ease: 'power3.out' }, 0.4)
            .fromTo(tks, { y: 1000, rotation: 0 }, { y: 0, duration: 0.55, ease: 'power3.out', stagger: 0.004 }, 0.5)
            .to(tks, { rotation: i => -80 + i * (160 / 43) + R(-1.6, 1.6), y: () => R(-18, 12), duration: 1.1, ease: 'power3.inOut', stagger: { each: 0.008, from: 'center' } }, 1.05)
            .fromTo(big44, { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(2)' }, 1.15)
            .to({ n: 0 }, { n: 44, duration: 1.1, ease: 'power2.out', onUpdate() { big44.textContent = Math.round(this.targets()[0].n); } }, 1.15)
            .add(() => c.shake(18), 2.25)
            .fromTo(lab44, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5 }, 2.2)
            .to(fan, { x: -400, scale: 0.85, duration: 0.9, ease: 'power3.inOut' }, 3.6)
            .to(big44, { x: -400, duration: 0.9, ease: 'power3.inOut' }, 3.6)
            .to(lab44, { x: -400, duration: 0.9, ease: 'power3.inOut' }, 3.6)
            .fromTo(pie, { opacity: 0, scale: 0.3, rotation: -90 }, { opacity: 1, scale: 1, rotation: 0, duration: 0.7, ease: 'back.out(1.5)' }, 4.0)
            .to({ p: 0 }, { p: 47, duration: 1.0, ease: 'power3.out', onUpdate() {
                const p = this.targets()[0].p;
                wedge.style.background = `conic-gradient(from -2deg,#D33A2C 0 ${p}%,transparent ${p}% 100%)`;
              } }, 4.4)
            .fromTo(pieLab, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 }, 4.9)
            .add(() => { const s = c.stamp('+3 PRIVATE PARTIES', { x: 1560, y: 950, size: 66, rot: -6, color: '#F6C04A' }); s.style.zIndex = 50; s.style.mixBlendMode = 'normal'; }, 6.2)
            .fromTo(fanBg, { x: 0 }, { x: -30, duration: 10, ease: 'none' }, 1.6);
        } },
      { cue: 'And then Stephen sent us this video', hold: 34, run() {
          settle();
          flockMode = 'leave';
          const tl = T();
          c.world.querySelectorAll('.stamp').forEach(s => tl.to(s, { opacity: 0, duration: 0.25, onComplete: () => s.remove() }, 0));
          tl.to([fan, big44, lab44, pie, pieLab], { y: 1200, rotation: 6, duration: 0.6, ease: 'power3.in', stagger: 0.04 }, 0)
            .to(vBg, { opacity: 1, duration: 0.6 }, 0.2)
            .fromTo(vp, { opacity: 1, y: 1150, rotation: 8 }, { y: 0, rotation: -1.5, duration: 0.85, ease: 'power3.out' }, 0.45)
            .add(() => {
              vid.muted = false; vid.volume = 1; vid.currentTime = 0;
              const p = vid.play(); if (p && p.catch) p.catch(() => { vid.muted = true; vid.play().catch(() => { }); });
            }, 1.0)
            .fromTo(side1, { opacity: 1, x: -800, rotation: -30 }, { x: 0, rotation: -6, duration: 0.7, ease: 'power3.out' }, 1.1)
            .fromTo(side2, { opacity: 1, x: 800, rotation: 30 }, { x: 0, rotation: 5, duration: 0.7, ease: 'power3.out' }, 1.25)
            .to([side1, side2], { y: -16, duration: 3, yoyo: true, repeat: 8, ease: 'sine.inOut' }, 2);
        } },
    ];
  });
})();
