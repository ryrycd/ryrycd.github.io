/* 10 — THANKSGIVING: Zoom grid crumples, the tiki boat slams in, 5% left, a turkey,
   450 envelopes flock across the screen, 21 Facebook posts, 44 tickets fan out, then Stephen's video. */
(() => {
  const R = gsap.utils.random;
  const css = `
  .s10-zoom{position:absolute;width:200px;height:138px;background:#E4DCCB;border-radius:8px;box-shadow:0 6px 12px rgba(60,40,10,.13),inset 0 0 0 1px rgba(110,90,60,.08);overflow:hidden;will-change:transform}
  .s10-zoom .hd{position:absolute;left:50%;top:26px;width:42px;height:42px;margin-left:-21px;border-radius:50%;background:#CBC1AD}
  .s10-zoom .sh{position:absolute;left:50%;top:76px;width:100px;height:80px;margin-left:-50px;border-radius:50px 50px 0 0;background:#CBC1AD}
  .s10-zoom .nm{position:absolute;left:8px;bottom:7px;font:600 9px Inter;letter-spacing:.12em;color:#9a917f;background:rgba(251,246,234,.75);padding:2px 6px;border-radius:3px;text-transform:uppercase}
  .s10-zoom .mic{position:absolute;right:9px;bottom:8px;width:10px;height:14px;border-radius:5px;border:2px solid #b5ab97}
  .s10-zoom .mic:after{content:"";position:absolute;left:-5px;top:4px;width:16px;height:2px;background:#b5ab97;transform:rotate(-45deg)}
  .s10-pol{position:absolute;background:#fff;padding:18px 18px 84px;box-shadow:0 34px 50px rgba(60,40,10,.25),0 3px 6px rgba(60,40,10,.15);will-change:transform}
  .s10-pol .ph{width:100%;height:100%;background-size:cover;background-position:center}
  .s10-pol p{position:absolute;left:0;right:0;bottom:22px;margin:0;text-align:center;font:italic 400 34px Fraunces;color:#3b362e}
  .s10-lap{position:absolute;left:170px;top:330px;width:860px;height:560px;filter:drop-shadow(0 34px 40px rgba(60,40,10,.24)) drop-shadow(0 4px 6px rgba(60,40,10,.12))}
  .s10-lap .lid{position:absolute;left:60px;top:0;width:740px;height:484px;background:#E3D8C2;border-radius:24px 24px 6px 6px;box-shadow:inset 0 0 0 3px rgba(110,90,60,.18)}
  .s10-lap .cam{position:absolute;left:50%;top:10px;width:8px;height:8px;margin-left:-4px;border-radius:50%;background:#b9ad95}
  .s10-lap .scr{position:absolute;left:24px;right:24px;top:28px;bottom:26px;background:#FFFDF7;border-radius:8px;box-shadow:inset 0 0 0 2px rgba(28,26,22,.08);overflow:hidden}
  .s10-lap .bar{position:absolute;left:0;right:0;top:0;height:38px;border-bottom:2px solid #EFE6D4;display:flex;gap:8px;align-items:center;padding-left:16px}
  .s10-lap .bar i{width:11px;height:11px;border-radius:50%;background:#E2D7C1}
  .s10-lap .lbl{position:absolute;left:40px;top:66px;font:700 14px Inter;letter-spacing:.24em;color:var(--red)}
  .s10-lap .txt{position:absolute;left:40px;right:40px;top:100px;font:italic 400 41px/1.16 Fraunces;font-variation-settings:"opsz" 144;color:#1C1A16;letter-spacing:-.01em}
  .s10-lap .caret{display:inline-block;width:3px;height:38px;background:#D33A2C;vertical-align:-5px;margin-left:4px;animation:s10blink .9s steps(1) infinite}
  .s10-lap .out{position:absolute;left:40px;bottom:26px;font:600 20px ui-monospace,Menlo,monospace;color:#8E8574;opacity:0}
  .s10-lap .base{position:absolute;left:0;top:480px;width:860px;height:46px;background:linear-gradient(#E9DFCA,#D2C5AB);clip-path:polygon(4% 0,96% 0,100% 72%,98% 100%,2% 100%,0 72%)}
  .s10-lap .notch{position:absolute;left:370px;top:480px;width:120px;height:10px;border-radius:0 0 10px 10px;background:#C9BBA0}
  @keyframes s10blink{50%{opacity:0}}
  .s10-bat{position:absolute;left:250px;top:120px;width:250px;height:112px;border:8px solid #1C1A16;border-radius:20px;background:#FBF6EA;box-shadow:0 14px 22px rgba(60,40,10,.15)}
  .s10-bat:after{content:"";position:absolute;right:-26px;top:26px;width:14px;height:44px;border-radius:0 8px 8px 0;background:#1C1A16}
  .s10-bat i{position:absolute;left:8px;top:8px;bottom:8px;width:5%;min-width:13px;border-radius:6px;background:#D33A2C}
  .s10-batlab{position:absolute;left:540px;top:98px;color:#D33A2C}
  .s10-batlab b{display:block;font:400 132px/1 Fraunces;font-variation-settings:"opsz" 144;letter-spacing:-.05em}
  .s10-batlab span{display:block;font:600 15px Inter;letter-spacing:.24em;text-transform:uppercase;color:#8E8574;margin-top:2px}
  .s10-count{position:absolute;left:120px;top:40px;z-index:30;text-shadow:0 0 30px #EFE7D6,0 0 14px #EFE7D6}
  .s10-count b{display:block;font:400 230px/1 Fraunces;font-variation-settings:"opsz" 144;letter-spacing:-.05em;color:#1C1A16}
  .s10-count span{display:block;font:600 17px Inter;letter-spacing:.26em;text-transform:uppercase;color:#8E8574;margin:-6px 0 0 10px}
  .s10-fbh{position:absolute;left:1092px;top:250px;z-index:5}
  .s10-fbh b{font:400 150px/1 Fraunces;font-variation-settings:"opsz" 144;letter-spacing:-.05em;color:#1C1A16}
  .s10-fbh span{font:600 17px Inter;letter-spacing:.26em;text-transform:uppercase;color:#8E8574;margin-left:18px}
  .s10-fb{position:absolute;width:104px;height:128px;background:#FBF6EA;border-radius:6px;box-shadow:0 10px 16px rgba(60,40,10,.16),0 2px 3px rgba(60,40,10,.1);z-index:5}
  .s10-fb .f{position:absolute;left:8px;top:8px;width:20px;height:20px;border-radius:50%;background:#1C1A16;color:#FBF6EA;font:800 15px/20px Inter;text-align:center}
  .s10-fb .l{position:absolute;left:34px;height:5px;border-radius:3px;background:#D9CFBC}
  .s10-fb .im{position:absolute;left:8px;right:8px;top:36px;height:56px;border-radius:3px;background:url(img/s10/tiki-dock-hero-wa.jpg) center/cover}
  .s10-fb .pin{position:absolute;left:46px;top:-8px;width:14px;height:14px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#f07a6c,#D33A2C 60%,#9e2418);box-shadow:0 3px 4px rgba(60,20,10,.35)}
  .s10-tk{position:absolute;left:-46px;top:-600px;width:92px;height:200px;transform-origin:46px 600px;background:#FBF6EA;border-radius:8px;box-shadow:0 6px 10px rgba(60,40,10,.16),0 1px 2px rgba(60,40,10,.1);overflow:hidden}
  .s10-tk:before{content:"";position:absolute;left:0;right:0;top:0;height:46px;background:#D33A2C}
  .s10-tk:after{content:"";position:absolute;left:8px;right:8px;top:150px;border-top:2px dotted #cdbfa4}
  .s10-tk b{position:absolute;left:0;right:0;top:58px;text-align:center;font:400 34px/1 Fraunces;color:#1C1A16;filter:grayscale(1) contrast(1.4);opacity:.85}
  .s10-tk i{position:absolute;left:0;right:0;top:104px;text-align:center;font:700 8px/1.5 Inter;letter-spacing:.2em;color:#8E8574;font-style:normal}
  .s10-tk u{position:absolute;left:0;right:0;top:16px;text-align:center;font:800 9px Inter;letter-spacing:.22em;color:#FBF6EA;text-decoration:none}
  .s10-tk s{position:absolute;left:0;right:0;top:164px;text-align:center;font:700 9px Inter;letter-spacing:.22em;color:#D33A2C;text-decoration:none}
  .s10-big{position:absolute;font-family:Fraunces;font-variation-settings:"opsz" 144;letter-spacing:-.06em;line-height:1;color:#1C1A16}
  .s10-pie{position:absolute;left:1340px;top:330px;width:380px;height:380px;border-radius:50%;background:#FBF6EA;box-shadow:0 30px 44px rgba(60,40,10,.22),0 3px 6px rgba(60,40,10,.12)}
  .s10-pie .w{position:absolute;inset:0;border-radius:50%;filter:drop-shadow(4px 6px 5px rgba(90,20,10,.3))}
  .s10-vid{position:absolute;left:680px;top:30px;width:560px;height:1018px;background:#fff;padding:18px 18px 0;box-shadow:0 40px 60px rgba(60,40,10,.3),0 4px 8px rgba(60,40,10,.15);z-index:40}
  .s10-vid video{display:block;width:524px;height:932px;object-fit:cover;background:#111}
  .s10-vid p{margin:0;text-align:center;font:italic 400 34px/66px Fraunces;color:#3b362e}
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
    const settle = () => { const a = cur; cur = []; a.forEach(t => { try { t.progress(1); } catch (e) { } }); };
    const T = o => { const t = gsap.timeline(o); cur.push(t); return t; };
    let alive = true;
    c.onClear(() => { alive = false; });

    /* ---------- step 0: the boring Zoom grid ---------- */
    const grid = c.el('div', 'abs', c.world, '', 'inset:0');
    const head = c.el('div', 'abs', c.world,
      `<div class="lab" style="text-align:center">Every other team</div>
       <div class="serif" style="font-size:64px;font-style:italic;font-weight:300;color:#8E8574;text-align:center;margin-top:10px;letter-spacing:-.02em">one Zoom call, some advice.</div>`,
      'left:0;right:0;top:92px');
    const tiles = [];
    for (let r = 0; r < 4; r++) for (let k = 0; k < 6; k++) {
      const i = r * 6 + k;
      const t = c.el('div', 's10-zoom', grid,
        `<div class="hd"></div><div class="sh"></div><div class="nm">Team ${((i * 7) % 23) + 1}</div>${i % 3 === 1 ? '<div class="mic"></div>' : ''}`,
        `left:${318 + k * 218}px;top:${300 + r * 160}px`);
      tiles.push(t);
    }

    /* ---------- step 1: tiki boat polaroid + Stephen ---------- */
    const boat = c.el('div', 's10-pol', c.world, `<div class="ph" style="background-image:url(img/s10/tiki-dock-hero-wa.jpg)"></div><p>Barefoot Tiki Tours · Sarasota, FL</p>`,
      'left:150px;top:70px;width:1080px;height:912px;opacity:0;z-index:10');
    const steph = c.el('div', 's10-pol', c.world, `<div class="ph" style="background-image:url(img/s10/stephen-face.jpg);background-position:center 30%"></div><p>Stephen</p>`,
      'left:1300px;top:250px;width:440px;height:540px;opacity:0;z-index:11');

    /* ---------- step 2: laptop, 5% meter, turkey ---------- */
    const lap = c.el('div', 's10-lap', c.world,
      `<div class="lid"><div class="cam"></div><div class="scr"><div class="bar"><i></i><i></i><i></i></div>
         <div class="lbl">ONE PROMPT</div><div class="txt"><span class="t"></span><span class="caret"></span></div>
         <div class="out">sending…</div></div></div>
       <div class="base"></div><div class="notch"></div>`, 'opacity:0;z-index:12');
    const typed = lap.querySelector('.t'), outLn = lap.querySelector('.out');
    const bat = c.el('div', 's10-bat', c.world, '<i></i>', 'opacity:0;z-index:12');
    const batLab = c.el('div', 's10-batlab', c.world, '<b>5%</b><span>Claude usage left</span>', 'opacity:0;z-index:12');
    const turkey = c.el('div', 'abs', c.world, turkeySVG(), 'left:1240px;top:300px;width:520px;height:600px;opacity:0;z-index:12;filter:drop-shadow(0 26px 30px rgba(60,40,10,.25))');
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
    const counter = c.el('div', 's10-count', c.world, '<b>0</b><span>emails sent</span>', 'opacity:0');
    const cNum = counter.querySelector('b');
    const EX = 620, EY = 560; // the laptop screen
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

    const fbHead = c.el('div', 's10-fbh', c.world, '<b>21</b><span>Facebook groups</span>', 'opacity:0');
    const fbs = [];
    for (let i = 0; i < 21; i++) {
      const col = i % 7, row = Math.floor(i / 7);
      const k = c.el('div', 's10-fb', c.world,
        `<div class="pin"></div><div class="f">f</div><div class="l" style="top:11px;width:${R(36, 60)}px"></div><div class="l" style="top:20px;width:${R(24, 44)}px;opacity:.6"></div>
         <div class="im"></div><div class="l" style="left:8px;top:100px;width:${R(60, 86)}px"></div><div class="l" style="left:8px;top:110px;width:${R(40, 70)}px;opacity:.6"></div>`,
        `left:${1092 + col * 112}px;top:${470 + row * 150}px;opacity:0`);
      fbs.push(k);
    }

    /* ---------- step 4: 44 tickets + pie ---------- */
    const fanG = c.el('div', 'abs', c.world, '', 'left:0;top:0;width:1920px;height:1080px;z-index:25;opacity:0');
    const fan = c.el('div', 'abs', fanG, '', 'left:960px;top:780px;width:0;height:0');
    const tks = [];
    for (let i = 0; i < 44; i++) tks.push(c.el('div', 's10-tk', fan, `<u>TIKI</u><b>⛵</b><i>BAREFOOT<br>TIKI TOURS</i><s>ADMIT 1</s>`));
    const big44 = c.el('div', 's10-big', fanG, '0', 'left:960px;top:610px;font-size:360px');
    gsap.set(big44, { xPercent: -50, yPercent: -50 });
    const lab44 = c.el('div', 'abs', fanG, '<div class="lab" style="text-align:center;font-size:19px">people booked his boat</div>', 'left:0;right:0;top:812px');
    const pie = c.el('div', 's10-pie', c.world, '<div class="w"></div>', 'opacity:0;z-index:26');
    const wedge = pie.querySelector('.w');
    const pieLab = c.el('div', 'serif', c.world, '≈ half his<br>holiday sales', 'position:absolute;left:1330px;top:740px;width:400px;text-align:center;font-size:56px;line-height:1.02;font-style:italic;font-weight:300;letter-spacing:-.02em;opacity:0;z-index:26');

    /* ---------- step 5: Stephen's video ---------- */
    const side1 = c.el('div', 's10-pol', c.world, `<div class="ph" style="background-image:url(img/s10/tiki-rail-closeup.jpg)"></div><p>Barefoot Tiki</p>`,
      'left:70px;top:210px;width:520px;height:440px;opacity:0;z-index:30');
    const side2 = c.el('div', 's10-pol', c.world, `<div class="ph" style="background-image:url(img/s10/tiki-dock-banner.jpg)"></div><p>Sarasota</p>`,
      'left:1330px;top:300px;width:520px;height:470px;opacity:0;z-index:30');
    const vp = c.el('div', 's10-vid', c.world, `<video playsinline preload="auto" poster="img/s10/stephen-poster.jpg" src="media/stephen.mp4"></video><p>From Stephen</p>`, 'opacity:0');
    const vid = vp.querySelector('video');

    return [
      { cue: 'Okay, now this is where it gets really crazy', hold: 6, run() {
          settle();
          T().from(head, { opacity: 0, y: 24, duration: 0.8, ease: 'power3.out' }, 0.1)
            .from(tiles, { opacity: 0, scale: 0.6, y: 30, duration: 0.5, ease: 'back.out(1.6)', stagger: { each: 0.03, grid: [4, 6], from: 'center' } }, 0.2);
        } },
      { cue: 'We found a Babson graduate named Stephen', hold: 7, run() {
          settle();
          const tl = T();
          tl.to(head, { opacity: 0, y: -30, duration: 0.35 }, 0);
          tiles.forEach(t => {
            const at = R(0, 0.45);
            tl.to(t.children, { opacity: 0, duration: 0.12 }, at + 0.06)
              .set(t, { background: 'radial-gradient(circle at 34% 30%,#F7F1E4,#D4C9B3 55%,#B9AC92)' }, at + 0.1)
              .to(t, { scaleX: 0.26, scaleY: 0.34, borderRadius: '46%', rotation: '+=' + R(-140, 140), duration: 0.3, ease: 'power2.in' }, at)
              .to(t, { x: R(-1100, 1100), duration: 1.0, ease: 'power1.in' }, at + 0.3)
              .to(t, { y: -R(60, 220), duration: 0.32, ease: 'power2.out' }, at + 0.3)
              .to(t, { y: 1250, duration: 0.75, ease: 'power2.in' }, at + 0.62)
              .to(t, { rotation: '+=' + R(-500, 500), duration: 1.05, ease: 'none' }, at + 0.3);
          });
          tl.fromTo(boat, { opacity: 0, scale: 1.7, rotation: 10 }, { opacity: 1, scale: 1, rotation: -3, duration: 0.34, ease: 'power4.in' }, 0.75)
            .add(() => c.shake(34), 1.09)
            .fromTo(c.camF, { scale: 1.035 }, { scale: 1, duration: 0.6, ease: 'power3.out' }, 1.09)
            .fromTo(steph, { opacity: 0, x: 500, rotation: 30 }, { opacity: 1, x: 0, rotation: 5, duration: 0.6, ease: 'power3.out' }, 1.7)
            .add(() => { const s = c.stamp('BABSON GRAD', { x: 1530, y: 690, size: 58, rot: -9 }); s.style.zIndex = 50; s.style.mixBlendMode = 'normal'; }, 2.35)
            .set(grid, { display: 'none' }, 2.4);
        } },
      { cue: 'It was Thanksgiving week', hold: 9, run() {
          settle();
          c.world.querySelectorAll('.stamp').forEach(s => gsap.to(s, { opacity: 0, duration: 0.25, onComplete: () => s.remove() }));
          const tl = T();
          tl.to(boat, { x: -1500, y: 120, rotation: -22, duration: 0.7, ease: 'power3.in' }, 0)
            .to(steph, { x: 900, y: 200, rotation: 30, duration: 0.7, ease: 'power3.in' }, 0.05)
            .fromTo(lap, { opacity: 0, y: 700, rotation: -6 }, { opacity: 1, y: 0, rotation: 0, duration: 0.8, ease: 'power3.out' }, 0.55)
            .fromTo([bat, batLab], { opacity: 0, y: -60 }, { opacity: 1, y: 0, duration: 0.6, ease: 'back.out(1.6)', stagger: 0.1 }, 0.9)
            .to(bat.querySelector('i'), { opacity: 0.25, duration: 0.35, repeat: 9, yoyo: true, ease: 'steps(1)' }, 1.5)
            .fromTo(turkey, { opacity: 0, y: 500, rotation: 8 }, { opacity: 1, y: 0, rotation: 0, duration: 0.7, ease: 'back.out(1.4)' }, 1.1)
            .to(feathers, { rotation: i => +feathers[i].dataset.a, duration: 0.9, ease: 'elastic.out(1,.55)', stagger: 0.03 }, 1.55)
            .to({ n: 0 }, { n: PROMPT.length, duration: 3.6, ease: 'none', onUpdate() { typed.textContent = PROMPT.slice(0, Math.round(this.targets()[0].n)); } }, 1.8)
            .to(turkey.querySelector('.hd'), { rotation: 8, svgOrigin: '260 280', duration: 0.5, yoyo: true, repeat: 5, ease: 'sine.inOut' }, 2.4);
        } },
      { cue: 'And then I went to eat turkey', hold: 10, run() {
          settle();
          typed.textContent = PROMPT;
          const tl = T();
          // the turkey hops away (dinner time)
          tl.to([bat, batLab], { opacity: 0, y: -40, duration: 0.3 }, 0)
            .to(turkey, { y: -90, scaleY: 1.08, duration: 0.22, ease: 'power2.out' }, 0)
            .to(turkey, { y: 0, scaleY: 0.92, duration: 0.2, ease: 'power2.in' }, 0.22)
            .to(turkey, { x: 900, y: -60, rotation: 18, scaleY: 1, duration: 0.6, ease: 'power2.in' }, 0.42)
            .to(outLn, { opacity: 1, duration: 0.15 }, 0.3)
            .fromTo(lap, { x: 0 }, { x: 5, duration: 0.05, repeat: 9, yoyo: true, ease: 'none' }, 0.4)
            .add(() => { flockMode = 'emit'; emitT0 = performance.now(); simT = 0; c.shake(22); }, 0.85)
            .fromTo(counter, { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(2)', transformOrigin: '0 50%' }, 0.85)
            .fromTo(fbHead, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' }, 3.4)
            .fromTo(fbs, { opacity: 0, scale: 1.6, rotation: () => R(-30, 30), y: -40 },
              { opacity: 1, scale: 1, y: 0, rotation: () => R(-6, 6), duration: 0.32, ease: 'power4.in', stagger: { each: 0.09, from: 'random' } }, 3.6)
            .add(() => c.shake(6), 5.6);
          if (!rafId) rafId = requestAnimationFrame(frame);
        } },
      { cue: 'Forty-four people booked', hold: 9, run() {
          settle();
          if (flockMode === 'emit' && emitted < N) emit(N - emitted);
          flockMode = 'leave';
          cNum.textContent = N;
          const tl = T();
          tl.to(lap, { y: 900, rotation: -8, duration: 0.6, ease: 'power3.in' }, 0)
            .to(counter, { opacity: 0, y: -60, duration: 0.4 }, 0)
            .to(fbHead, { opacity: 0, duration: 0.3 }, 0)
            .to(fbs, { x: () => R(600, 1100), y: () => R(-300, 300), rotation: () => R(-120, 120), opacity: 0, duration: 0.6, ease: 'power2.in', stagger: 0.015 }, 0)
            .set(fanG, { opacity: 1 }, 0.5)
            .fromTo(tks, { y: 1000, rotation: 0 }, { y: 0, duration: 0.55, ease: 'power3.out', stagger: 0.004 }, 0.5)
            .to(tks, { rotation: i => -82 + i * (164 / 43) + R(-1.6, 1.6), y: () => R(-18, 12), duration: 1.1, ease: 'power3.inOut', stagger: { each: 0.008, from: 'center' } }, 1.05)
            .fromTo(big44, { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(2)' }, 1.15)
            .to({ n: 0 }, { n: 44, duration: 1.1, ease: 'power2.out', onUpdate() { big44.textContent = Math.round(this.targets()[0].n); } }, 1.15)
            .add(() => c.shake(18), 2.25)
            .fromTo(lab44, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5 }, 2.2)
            // the pie
            .to(fan, { x: -380, scale: 0.8, duration: 0.9, ease: 'power3.inOut' }, 3.6)
            .to(big44, { x: -380, y: 0, scale: 0.8, duration: 0.9, ease: 'power3.inOut', transformOrigin: '50% 50%' }, 3.6)
            .to(lab44, { x: -380, y: -20, duration: 0.9, ease: 'power3.inOut' }, 3.6)
            .fromTo(pie, { opacity: 0, scale: 0.3, rotation: -90 }, { opacity: 1, scale: 1, rotation: 0, duration: 0.7, ease: 'back.out(1.5)' }, 4.0)
            .to({ p: 0 }, { p: 47, duration: 1.0, ease: 'power3.out', onUpdate() {
                const p = this.targets()[0].p;
                wedge.style.background = `conic-gradient(from -2deg,#D33A2C 0 ${p}%,transparent ${p}% 100%)`;
              } }, 4.4)
            .fromTo(pieLab, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 }, 4.9)
            .add(() => { c.stamp('+3 PRIVATE PARTIES', { x: 1530, y: 980, size: 50, rot: -6 }).style.zIndex = 50; }, 6.2);
        } },
      { cue: 'And then Stephen sent us this video', hold: 34, run() {
          settle();
          flockMode = 'leave';
          const tl = T();
          c.world.querySelectorAll('.stamp').forEach(s => tl.to(s, { opacity: 0, duration: 0.25 }, 0));
          tl.to([fanG, pie, pieLab], { y: 1200, rotation: 6, duration: 0.6, ease: 'power3.in', stagger: 0.05 }, 0)
            .fromTo(vp, { opacity: 1, y: 1150, rotation: 8 }, { y: 0, rotation: -1.5, duration: 0.85, ease: 'power3.out' }, 0.45)
            .add(() => {
              vid.muted = false; vid.volume = 1; vid.currentTime = 0;
              const p = vid.play(); if (p && p.catch) p.catch(() => { vid.muted = true; vid.play().catch(() => { }); });
            }, 1.0)
            .fromTo(side1, { opacity: 1, x: -800, rotation: -30 }, { x: 0, rotation: -6, duration: 0.7, ease: 'power3.out' }, 1.1)
            .fromTo(side2, { opacity: 1, x: 800, rotation: 30 }, { x: 0, rotation: 5, duration: 0.7, ease: 'power3.out' }, 1.25);
        } },
    ];
  });
})();
