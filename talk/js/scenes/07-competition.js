/* 07 · The competition: twelve team tickets rain into a ladder, CEO badge on Team 10, +points fly in,
   three speaker cards slap down, then the ladder re-sorts and Team 10 slides to 11th.
   window.S07_board(ctx, opts) builds the ladder (scene 14 reuses it). */
(() => {
  const css = `
  .s07-board{position:absolute;inset:0}
  .s07-rk{position:absolute;text-align:right;font-family:Archivo;font-weight:800;font-stretch:80%;font-size:36px;line-height:62px;color:#a39a88;letter-spacing:0}
  .s07-rk sup{font:600 13px Inter;letter-spacing:.12em;vertical-align:18px;margin-left:3px}
  .s07-t{position:absolute;left:0;top:0;will-change:transform;filter:drop-shadow(0 8px 9px rgba(60,40,10,.2)) drop-shadow(0 2px 2px rgba(60,40,10,.12))}
  .s07-face{position:absolute;inset:0;border-radius:7px;background:linear-gradient(175deg,#fdf9f0,#f6eedc);
    -webkit-mask:radial-gradient(circle at 78% 0,#0000 9px,#000 9.5px),radial-gradient(circle at 78% 100%,#0000 9px,#000 9.5px);
    -webkit-mask-composite:source-in;mask-composite:intersect}
  .s07-face:after{content:"";position:absolute;left:78%;top:9px;bottom:9px;border-left:2.5px dotted #d2c6ae}
  .s07-face .nm{position:absolute;left:30px;top:0;line-height:64px;font-family:Archivo;font-weight:900;font-stretch:72%;font-size:42px;letter-spacing:.04em;color:#1C1A16;white-space:nowrap}
  .s07-face .nm b{color:#D33A2C}
  .s07-face .lb{position:absolute;left:250px;top:0;line-height:62px;font:600 13px Inter;letter-spacing:.26em;color:#8E8574;white-space:nowrap}
  .s07-face .pt{position:absolute;left:78%;right:0;top:0;line-height:64px;text-align:center;font-family:Archivo;font-weight:700;font-stretch:85%;font-size:32px;letter-spacing:.01em;color:#1C1A16;font-variant-numeric:tabular-nums}
  .s07-face.red{background:linear-gradient(175deg,#dc4537,#c8301f)}
  .s07-face.red .nm,.s07-face.red .nm b,.s07-face.red .pt{color:#FBF6EA}
  .s07-face.red .lb{color:rgba(251,246,234,.7)}
  .s07-face.red:after{border-color:rgba(251,246,234,.45)}
  .s07-badge{position:absolute;left:350px;top:-14px;width:150px;height:90px;border-radius:12px;background:#FBF6EA;overflow:hidden;z-index:3;
    box-shadow:0 14px 20px rgba(60,40,10,.28),0 2px 4px rgba(60,40,10,.18),inset 0 0 0 3px rgba(28,26,22,.08)}
  .s07-badge .h{position:absolute;left:0;right:0;top:0;height:32px;background:#1C1A16;color:#FBF6EA;text-align:center;font-family:Archivo;font-weight:900;font-stretch:72%;font-size:25px;line-height:34px;letter-spacing:.14em}
  .s07-badge .n{position:absolute;left:0;right:0;top:32px;text-align:center;font-family:Fraunces;font-variation-settings:"opsz" 144;font-style:italic;font-weight:400;font-size:42px;line-height:56px;color:#1C1A16;letter-spacing:-.02em}
  .s07-tag{position:absolute;left:784px;top:4px;height:54px;padding:0 26px 0 34px;background:#FBF6EA;color:#D33A2C;z-index:3;transform-origin:0 50%;
    clip-path:polygon(18px 0,100% 0,100% 100%,18px 100%,0 50%);font-family:Fraunces;font-variation-settings:"opsz" 144;font-style:italic;font-size:42px;line-height:56px;letter-spacing:-.02em;white-space:nowrap;
    filter:drop-shadow(0 6px 8px rgba(60,40,10,.25))}
  .s07-chip{position:absolute;left:0;top:0;padding:6px 16px 4px;border-radius:8px;background:#FBF6EA;color:#D33A2C;z-index:40;
    font-family:Fraunces;font-variation-settings:"opsz" 144;font-size:36px;line-height:1;letter-spacing:-.02em;white-space:nowrap;
    box-shadow:0 10px 14px rgba(60,40,10,.22),0 2px 3px rgba(60,40,10,.14)}
  .s07-veil{position:absolute;inset:0;background:rgba(239,231,214,.72);z-index:30}
  .s07-card{position:absolute;width:480px;height:660px;border-radius:20px;background:linear-gradient(170deg,#fdf9f0,#f5ecd8);z-index:35;will-change:transform;
    box-shadow:0 40px 60px rgba(60,40,10,.25),0 5px 10px rgba(60,40,10,.15)}
  .s07-card:before{content:"";position:absolute;inset:16px;border:2px solid rgba(28,26,22,.14);border-radius:12px;pointer-events:none}
  .s07-card .no{position:absolute;left:40px;top:38px;font:600 15px Inter;letter-spacing:.28em;color:#8E8574}
  .s07-card .art{position:absolute;left:40px;right:40px;top:80px;height:380px;border-radius:10px;overflow:hidden}
  .s07-card .cap{position:absolute;left:40px;right:40px;top:486px;font-family:Fraunces;font-variation-settings:"opsz" 144;font-size:46px;line-height:1.02;letter-spacing:-.03em;color:#1C1A16}
  .s07-card .cap i{color:#D33A2C}
  .s07-card .logo{position:absolute;left:50%;top:50%;max-width:80%;max-height:40%;transform:translate(-50%,-50%);display:none}
  .s07-mast{position:absolute;left:0;right:0;top:20px;text-align:center;font-family:Fraunces;font-variation-settings:"opsz" 144,"WONK" 1;font-weight:800;font-size:50px;letter-spacing:-.04em;line-height:1.2;color:#1C1A16;white-space:nowrap}
  .s07-col{position:absolute;height:9px;border-radius:2px;background:rgba(28,26,22,.2)}
  .s07-note{position:absolute;font-family:Fraunces;font-variation-settings:"opsz" 144;font-style:italic;font-size:60px;color:#D33A2C;z-index:38;white-space:nowrap;letter-spacing:-.02em}
  `;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  /* real standings, first score sheet (Sep 17): Team 10 was 11th of 12 */
  const SEP17 = { 1: 2935, 2: 3905, 3: 3485, 4: 2850, 5: 1940, 6: 3055, 7: 2975, 8: 3000, 9: 2735, 10: 2350, 11: 2480, 12: 4245 };
  const ord = n => n + ([, 'st', 'nd', 'rd'][(n % 100 >> 3 ^ 1) && n % 10] || 'th');
  const fmt = v => Math.round(v).toLocaleString('en-US');

  window.S07_board = function (ctx, o = {}) {
    const el = ctx.el, R = gsap.utils.random;
    const parent = o.parent || ctx.world;
    const X = o.x != null ? o.x : 600, TOP = o.top != null ? o.top : 82, ROW = o.row || 76, TW = 760, TH = 62;
    const root = el('div', 's07-board', parent);
    const rail = el('div', '', root, '', 'position:absolute;inset:0');
    for (let i = 0; i < 12; i++) el('div', 's07-rk', rail, `${i + 1}<sup>${ord(i + 1).replace(/\d+/, '').toUpperCase()}</sup>`, `left:${X - 130}px;top:${TOP + i * ROW}px;width:100px`);
    const T = {};
    for (let n = 1; n <= 12; n++) {
      const w = el('div', 's07-t', root, '', `width:${TW}px;height:${TH}px`);
      const f = el('div', 's07-face', w, `<div class="nm">TEAM <b>${n}</b></div><div class="pt">${o.points ? fmt(o.points[n]) : '0'}</div>`);
      T[n] = { w, f, pt: f.querySelector('.pt'), v: o.points ? o.points[n] : 0, n };
      gsap.set(w, { x: X, y: -300, opacity: 1 });
    }
    const api = {
      root, rail, T, X, TOP, ROW, TW, TH, order: (o.order || [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]).slice(),
      slotY: i => TOP + i * ROW,
      place() { api.order.forEach((n, i) => gsap.set(T[n].w, { x: X, y: api.slotY(i), rotation: 0 })); },
      rain(tl, at = 0, stagger = 0.1, shake = true) {
        for (let i = 11; i >= 0; i--) {
          const t = T[api.order[i]], k = 11 - i, y = api.slotY(i);
          tl.fromTo(t.w, { x: X + R(-260, 260), y: -220 - R(0, 200), rotation: R(-28, 28) },
            { x: X, y, rotation: R(-1, 1), duration: 0.5, ease: 'power2.in' }, at + k * stagger)
            .fromTo(t.w, { scaleY: 0.78, scaleX: 1.03 }, { scaleY: 1, scaleX: 1, duration: 0.5, ease: 'elastic.out(1,.4)', immediateRender: false }, at + k * stagger + 0.5);
          if (shake) tl.add(() => ctx.shake(4), at + k * stagger + 0.5);
        }
        return tl;
      },
      setPts(n, v) { T[n].v = v; T[n].pt.textContent = fmt(v); },
      red(n, on = true) { T[n].f.classList.toggle('red', on); },
      badge(n) {
        const b = el('div', 's07-badge', T[n].w, '<div class="h">CEO</div><div class="n">Ryan</div>');
        gsap.set(b, { rotation: -6 });
        return b;
      },
      tag(n, text) { return el('div', 's07-tag', T[n].w, text); },
    };
    return api;
  };

  /* ---------- logos (only if a file exists) ---------- */
  function tryLogo(img, names) {
    const list = [];
    names.forEach(nm => ['svg', 'png', 'jpg'].forEach(ext => list.push(`img/logos/${nm}.${ext}`)));
    let i = 0;
    const next = () => { if (i >= list.length) return; img.onerror = next; img.onload = () => { img.style.display = 'block'; img.parentNode.classList.add('has-logo'); }; img.src = list[i++]; };
    next();
  }

  DECK.addScene('The competition', c => {
    const { el, R } = c;
    const B = window.S07_board(c, {});
    const done = tl => { if (tl) tl.progress(1); };
    let tl0, tl1, tl2, tl3, veil, cards = [];
    const cam = (px, py, s, dur, ease = 'power3.inOut') => gsap.to(c.camF, { x: -(px - 960) * s, y: -(py - 540) * s, scale: s, duration: dur, ease });

    function step0() {
      tl0 = gsap.timeline();
      B.rain(tl0, 0.15, 0.11);
      tl0.from(B.rail.children, { opacity: 0, x: -30, duration: 0.5, stagger: 0.04 }, 1.2);
    }

    function step1() {
      done(tl0);
      const t10 = B.T[10];
      const slot = B.order.indexOf(10), cy = B.slotY(slot) + 31;
      let badge;
      tl1 = gsap.timeline();
      tl1.add(cam(960, cy, 1.75, 0.9), 0)
        .add(() => { badge = B.badge(10); gsap.fromTo(badge, { scale: 3, opacity: 0, rotation: -24 }, { scale: 1, opacity: 1, rotation: -6, duration: 0.2, ease: 'power4.in', onComplete: () => c.shake(16) }); }, 0.9)
        .add(cam(960, 540, 1, 1.0), 2.2);
      // +points fly in from the edges
      let t = 2.5;
      const chips = [];
      for (let n = 1; n <= 12; n++) {
        const p = SEP17[n], a = Math.round(p * 0.3 / 5) * 5, b = Math.round(p * 0.42 / 5) * 5, parts = [a, b, p - a - b];
        parts.forEach((v, k) => chips.push({ n, v, at: 2.5 + k * 1.05 + R(0, 0.9) }));
      }
      chips.forEach(ch => {
        const slotI = B.order.indexOf(ch.n), ty = B.slotY(slotI) + 8, tx = B.X + B.TW * 0.8;
        const fromLeft = Math.random() < 0.5;
        const d = el('div', 's07-chip', c.world, `+${fmt(ch.v)}`);
        gsap.set(d, { x: fromLeft ? -200 : 2000, y: R(-100, 1100), opacity: 0, rotation: R(-30, 30) });
        tl1.to(d, { opacity: 1, duration: 0.05 }, ch.at)
          .to(d, { x: tx, duration: 0.7, ease: 'power2.out' }, ch.at)
          .to(d, { y: ty, rotation: R(-8, 8), duration: 0.7, ease: 'power2.in' }, ch.at)
          .add(() => {
            d.remove();
            const T = B.T[ch.n], o = { v: T.v };
            T.v += ch.v;
            gsap.to(o, { v: T.v, duration: 0.35, onUpdate: () => { T.pt.textContent = fmt(o.v); } });
            gsap.fromTo(T.w, { scaleX: 1.025, scaleY: 0.9 }, { scaleX: 1, scaleY: 1, duration: 0.4, ease: 'elastic.out(1,.4)' });
          }, ch.at + 0.7);
      });
      tl1.add(() => { for (let n = 1; n <= 12; n++) B.setPts(n, SEP17[n]); }, '+=0.1');
    }

    function card(i, html, x, y, rot) {
      const k = el('div', 's07-card', c.world, html, `left:${x - 240}px;top:${y - 330}px`);
      gsap.set(k, { opacity: 0 });
      cards.push(k);
      return { k, rot };
    }
    function step2() {
      done(tl0); done(tl1);
      veil = el('div', 's07-veil', c.world);
      const cols = (n, top) => [...Array(n)].map((_, i) => `<div class="s07-col" style="left:${12 + (i % 3) * 136}px;top:${top + Math.floor(i / 3) * 22}px;width:${R(90, 124)}px"></div>`).join('');
      const c1 = card(0, `<div class="no">SPEAKER · 01</div>
        <div class="art" style="background:#f7f0e0">
          <div style="position:absolute;left:12px;right:12px;top:10px;border-top:3px solid #1C1A16;border-bottom:1px solid #1C1A16;height:6px"></div>
          <div class="s07-mast">The Boston Globe</div>
          <div style="position:absolute;left:12px;right:12px;top:98px;border-top:1px solid #1C1A16;border-bottom:3px solid #1C1A16;height:6px"></div>
          <div style="position:absolute;left:12px;top:120px;font:600 11px Inter;letter-spacing:.2em;color:#8E8574">BOSTON · MASSACHUSETTS</div>
          <div style="position:absolute;left:12px;right:12px;top:146px;height:84px;font-family:Fraunces;font-weight:700;font-size:40px;line-height:1;letter-spacing:-.03em;color:#1C1A16">EXTRA! <span style="color:#D33A2C">EXTRA!</span></div>
          ${cols(18, 214)}
          <img class="logo" alt=""></div>
        <div class="cap">Runs the<br><i>Boston Globe</i></div>`, 470, 560, -7);
      const c2 = card(1, `<div class="no">SPEAKER · 02</div>
        <div class="art" style="background:#efe5d0">
          <svg width="400" height="380" viewBox="0 0 400 380" style="position:absolute;left:0;top:0">
            <path d="M120 40 h50 v40 c0 18 36 30 36 70 v200 c0 12 -8 20 -20 20 h-82 c-12 0 -20 -8 -20 -20 v-200 c0 -40 36 -52 36 -70z" fill="#1C1A16" transform="translate(-10 0)"/>
            <rect x="110" y="16" width="50" height="30" rx="6" fill="#D33A2C"/>
            <rect x="70" y="170" width="114" height="120" fill="#D33A2C"/>
            <text x="127" y="237" text-anchor="middle" font-family="Archivo" font-weight="900" style="font-stretch:72%" font-size="21" fill="#FBF6EA" letter-spacing=".5">BODYARMOR</text>
            <g transform="translate(296 262)"><circle r="78" fill="#D33A2C"/><g fill="none" stroke="#1C1A16" stroke-width="6"><circle r="78"/><path d="M-78 0 H78 M0 -78 V78"/><path d="M-55 -55 C-20 -20 -20 20 -55 55"/><path d="M55 -55 C20 -20 20 20 55 55"/></g></g>
          </svg><img class="logo" alt=""></div>
        <div class="cap">Started BodyArmor<br><i>with Kobe Bryant</i></div>`, 960, 520, 2);
      const c3 = card(2, `<div class="no">SPEAKER · 03</div>
        <div class="art" style="background:#efe5d0">
          <svg width="400" height="380" viewBox="0 0 400 380" style="position:absolute;left:0;top:0">
            <path d="M200 50 C 200 50 110 170 110 230 a90 90 0 0 0 180 0 C290 170 200 50 200 50z" fill="#1C1A16"/>
            <path d="M160 240 a40 40 0 0 0 40 40" fill="none" stroke="#FBF6EA" stroke-width="10" stroke-linecap="round" opacity=".6"/>
            <text x="200" y="360" text-anchor="middle" font-family="Archivo" font-weight="900" font-stretch="72%" style="font-stretch:72%" font-size="48" fill="#D33A2C" letter-spacing="3">JIFFY LUBE</text>
          </svg><img class="logo" alt=""></div>
        <div class="cap">Founded Jiffy Lube.<br><i>President of Babson.</i></div>`, 1450, 560, 6);
      tryLogo(c1.k.querySelector('.logo'), ['boston-globe', 'bostonglobe', 'globe']);
      tryLogo(c2.k.querySelector('.logo'), ['bodyarmor', 'body-armor']);
      tryLogo(c3.k.querySelector('.logo'), ['jiffy-lube', 'jiffylube']);
      const ring = el('div', 'abs', c.world, `<svg width="700" height="860" viewBox="0 0 700 860"><path d="M360 40 C 560 30 680 200 668 440 C 656 690 520 830 330 820 C 130 810 28 640 36 410 C 44 190 170 52 380 56 C 470 58 540 90 590 130" fill="none" stroke="#D33A2C" stroke-width="12" stroke-linecap="round"/></svg>`, 'left:1100px;top:130px;z-index:37');
      const path = ring.querySelector('path'), L = path.getTotalLength();
      gsap.set(path, { strokeDasharray: L, strokeDashoffset: L });
      const note = el('div', 's07-note', c.world, 'remember him', 'left:1170px;top:40px;opacity:0');
      tl2 = gsap.timeline();
      tl2.fromTo(veil, { opacity: 0 }, { opacity: 1, duration: 0.5 }, 0);
      [c1, c2, c3].forEach((cd, i) => {
        const at = [0.4, 2.3, 4.2][i];
        tl2.fromTo(cd.k, { opacity: 0, scale: 1.9, rotation: cd.rot * 3, y: -80 }, { opacity: 1, scale: 1, rotation: cd.rot, y: 0, duration: 0.26, ease: 'power4.in' }, at)
          .add(() => c.shake(18), at + 0.26)
          .fromTo(cd.k, { scaleY: 0.96 }, { scaleY: 1, duration: 0.4, ease: 'elastic.out(1,.4)', immediateRender: false }, at + 0.26);
      });
      tl2.to(path, { strokeDashoffset: 0, duration: 0.8, ease: 'power2.inOut' }, 6.6)
        .fromTo(note, { opacity: 0, y: 20, rotation: -4 }, { opacity: 1, y: 0, rotation: -4, duration: 0.5, ease: 'back.out(2)' }, 7.2);
      cards.push(ring, note);
    }

    function step3() {
      done(tl0); done(tl1); done(tl2);
      const target = Object.keys(SEP17).map(Number).sort((a, b) => SEP17[b] - SEP17[a]);
      tl3 = gsap.timeline();
      cards.forEach((k, i) => tl3.to(k, { y: 1300, x: R(-300, 300), rotation: R(-40, 40), duration: 0.7, ease: 'power3.in' }, i * 0.05));
      if (veil) tl3.to(veil, { opacity: 0, duration: 0.5 }, 0.3);
      c.world.querySelectorAll('.s07-note').forEach(n => tl3.to(n, { opacity: 0, duration: 0.25 }, 0));
      tl3.add(cam(960, 540, 1, 0.5), 0);
      // everyone else re-sorts
      target.forEach((n, i) => {
        if (n === 10) return;
        const t = B.T[n], from = B.order.indexOf(n);
        if (from === i) return;
        const side = i < from ? -1 : 1;
        tl3.to(t.w, { y: B.slotY(i), duration: 0.9, ease: 'power3.inOut' }, 0.8 + i * 0.03)
          .to(t.w, { x: B.X + side * R(90, 170), rotation: side * R(2, 5), duration: 0.45, ease: 'power2.out', yoyo: true, repeat: 1 }, 0.8 + i * 0.03)
          .set(t.w, { zIndex: 5 }, 0.8).set(t.w, { zIndex: 1 }, 1.8);
      });
      // Team 10 slips to 11th
      const t10 = B.T[10], cy = B.slotY(10) + 31;
      tl3.to(t10.w, { y: B.slotY(10), duration: 0.5, ease: 'power3.in' }, 2.0)
        .add(() => { c.shake(14); B.red(10); }, 2.5)
        .fromTo(t10.w, { scaleY: 0.85 }, { scaleY: 1, duration: 0.5, ease: 'elastic.out(1,.4)', immediateRender: false }, 2.5)
        .add(() => { const tg = B.tag(10, '11th'); gsap.fromTo(tg, { scale: 0, rotation: -30 }, { scale: 1, rotation: 0, duration: 0.7, ease: 'elastic.out(1,.45)' }); }, 2.7)
        .add(cam(1060, cy, 1.25, 1.4), 2.9);
      B.order = target;
    }

    return [
      { cue: 'the whole class is a competition', hold: 5, run: step0 },
      { cue: 'I was the CEO of Team 10', hold: 7, run: step1 },
      { cue: 'Len also brings in his friends', hold: 9, run: step2 },
      { cue: 'my team was in eleventh place', hold: 5, run: step3 },
    ];
  });
})();
