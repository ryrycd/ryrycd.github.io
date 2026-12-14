/* 07 · The competition (v2): a giant stadium tote board (ink backboard, chasing marquee bulbs) that twelve big team tickets
   slam into; Team 10 turns red with Ryan's real face as CEO; +points fly in from everywhere; three real speaker cards
   (Linda Henry / Boston Globe, Mike Repole / BodyArmor + Kobe, Stephen Spinelli / Jiffy Lube) slap down; then the board
   re-sorts and Team 10 drops to 11th.  window.S07_board(ctx, opts) builds the board (scene 14 reuses it). */
(() => {
  const css = `
  .s07-3d{position:absolute;inset:0;transform-origin:50% 50%}
  .s07-back{position:absolute;left:236px;top:12px;width:1448px;height:1056px;border-radius:26px;background:linear-gradient(160deg,#2a2621,#1C1A16 60%,#151310);
    box-shadow:0 50px 80px rgba(40,25,5,.45),0 6px 12px rgba(40,25,5,.3),inset 0 0 0 10px #3a342c,inset 0 0 0 13px #151310}
  .s07-bulb{position:absolute;width:16px;height:16px;margin:-8px 0 0 -8px;border-radius:50%;background:radial-gradient(circle at 40% 35%,#fffaf0,#f6d89a 55%,#c99a45);
    box-shadow:0 0 14px 3px rgba(255,214,140,.55);animation:s07chase 1.2s linear infinite}
  .s07-back.flash .s07-bulb{animation:s07flash .28s steps(2) infinite}
  @keyframes s07chase{0%,100%{opacity:1}50%{opacity:.22}}
  @keyframes s07flash{0%{opacity:1}100%{opacity:.15}}
  .s07-rk{position:absolute;text-align:right;font-family:Archivo;font-weight:900;font-stretch:70%;font-size:58px;line-height:74px;color:#8E8574;letter-spacing:0}
  .s07-rk span{font-size:34px;margin-left:2px;vertical-align:14px}
  .s07-t{position:absolute;left:0;top:0;will-change:transform;filter:drop-shadow(0 8px 8px rgba(0,0,0,.35))}
  .s07-face{position:absolute;inset:0;border-radius:9px;background:linear-gradient(175deg,#fdf9f0,#f2e8d2);
    -webkit-mask:radial-gradient(circle at 76% 0,#0000 11px,#000 11.5px),radial-gradient(circle at 76% 100%,#0000 11px,#000 11.5px);
    -webkit-mask-composite:source-in;mask-composite:intersect}
  .s07-face:after{content:"";position:absolute;left:76%;top:11px;bottom:11px;border-left:3px dotted #cbbfa6}
  .s07-face .nm{position:absolute;left:34px;top:0;line-height:76px;font-family:Archivo;font-weight:900;font-stretch:68%;font-size:54px;letter-spacing:.03em;color:#1C1A16;white-space:nowrap}
  .s07-face .nm b{font-family:Archivo;font-weight:900;font-stretch:70%;font-size:64px;letter-spacing:0;margin-left:12px;color:#D33A2C}
  .s07-face .pt{position:absolute;left:76%;right:0;top:0;line-height:78px;text-align:center;font-family:Archivo;font-weight:800;font-stretch:78%;font-size:56px;letter-spacing:0;color:#1C1A16;font-variant-numeric:lining-nums tabular-nums}
  .s07-face.red{background:linear-gradient(175deg,#e04a3b,#c52f1f)}
  .s07-face.red .nm,.s07-face.red .nm b,.s07-face.red .pt{color:#FBF6EA}
  .s07-face.red:after{border-color:rgba(251,246,234,.5)}
  .s07-ceo{position:absolute;left:400px;bottom:-4px;width:150px;height:170px;z-index:3;pointer-events:none}
  .s07-ceo i{position:absolute;inset:0;background:url(img/faces/ryan.png) 50% 0/contain no-repeat;
    filter:drop-shadow(4px 0 0 #fffdf6) drop-shadow(-4px 0 0 #fffdf6) drop-shadow(0 -4px 0 #fffdf6) drop-shadow(0 10px 10px rgba(0,0,0,.35))}
  .s07-ceo b{position:absolute;left:150px;top:62px;padding:6px 16px 4px;background:#FBF6EA;color:#1C1A16;border-radius:8px;font:900 50px Archivo;font-stretch:66%;letter-spacing:.06em;
    box-shadow:0 8px 12px rgba(0,0,0,.3);transform:rotate(-6deg);white-space:nowrap}
  .s07-tag{position:absolute;left:690px;top:-11px;height:96px;padding:0 34px 0 48px;background:#D33A2C;color:#FBF6EA;z-index:3;transform-origin:0 50%;
    clip-path:polygon(28px 0,100% 0,100% 100%,28px 100%,0 50%);font:italic 700 80px/96px 'Bodoni Moda';letter-spacing:-.02em;white-space:nowrap;
    filter:drop-shadow(0 8px 10px rgba(0,0,0,.3))}
  .s07-chip{position:absolute;left:0;top:0;padding:8px 20px 6px;border-radius:10px;background:#D33A2C;color:#FBF6EA;z-index:40;
    font:900 52px/1 Archivo;font-stretch:74%;letter-spacing:0;white-space:nowrap;font-variant-numeric:lining-nums;box-shadow:0 12px 18px rgba(0,0,0,.3)}
  .s07-veil{position:absolute;inset:0;background:rgba(239,231,214,.9);z-index:30}
  .s07-card{position:absolute;width:560px;height:900px;border-radius:24px;background:#FBF6EA;z-index:35;will-change:transform;overflow:hidden;
    box-shadow:0 50px 70px rgba(60,40,10,.3),0 5px 10px rgba(60,40,10,.18)}
  .s07-card .fld{position:absolute;left:22px;right:22px;top:22px;height:560px;border-radius:14px;overflow:hidden}
  .s07-card .who{position:absolute;left:50%;bottom:0;width:470px;height:560px;margin-left:-235px;background-size:contain;background-repeat:no-repeat;background-position:50% 100%;
    filter:drop-shadow(5px 0 0 #fffdf6) drop-shadow(-5px 0 0 #fffdf6) drop-shadow(0 -5px 0 #fffdf6)}
  .s07-card .plate{position:absolute;left:50%;top:540px;transform:translateX(-50%) rotate(-3deg);background:#fff;border-radius:12px;padding:18px 26px;
    box-shadow:0 14px 20px rgba(60,40,10,.25);display:flex;align-items:center;justify-content:center}
  .s07-card .cap{position:absolute;left:30px;right:30px;top:690px;text-align:center;font:700 58px/1.02 'Bodoni Moda';letter-spacing:-.03em;color:#1C1A16}
  .s07-card .cap i{color:#D33A2C;font-weight:600}
  .s07-ring{position:absolute;z-index:37;pointer-events:none}
  .s07-note{position:absolute;font:italic 700 92px 'Bodoni Moda';color:#D33A2C;z-index:38;white-space:nowrap;letter-spacing:-.02em}
  `;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  /* real standings, first score sheet (Sep 17): Team 10 was 11th of 12 */
  const SEP17 = { 1: 2935, 2: 3905, 3: 3485, 4: 2850, 5: 1940, 6: 3055, 7: 2975, 8: 3000, 9: 2735, 10: 2350, 11: 2480, 12: 4245 };
  const ordS = n => ([, 'st', 'nd', 'rd'][(n % 100 >> 3 ^ 1) && n % 10] || 'th');
  const fmt = v => Math.round(v).toLocaleString('en-US');

  window.S07_board = function (ctx, o = {}) {
    const el = ctx.el, R = gsap.utils.random;
    const parent = o.parent || ctx.world;
    const X = o.x != null ? o.x : 440, TOP = o.top != null ? o.top : 34, ROW = o.row || 84, TW = 1220, TH = 74;
    const root = el('div', 's07-3d', parent);
    const back = el('div', 's07-back', root);
    // marquee bulbs around the backboard
    const BW = 1448, BH = 1056, step = 64;
    let k = 0;
    const bulb = (x, y) => el('div', 's07-bulb', back, '', `left:${x}px;top:${y}px;animation-delay:${-(k++ % 6) * 0.2}s`);
    for (let x = 30; x <= BW - 30; x += step) { bulb(x, 0); }
    for (let y = 30 + step / 2; y <= BH - 30; y += step) { bulb(BW, y); }
    for (let x = BW - 30; x >= 30; x -= step) { bulb(x, BH); }
    for (let y = BH - 30 - step / 2; y >= 30; y -= step) { bulb(0, y); }
    const rail = el('div', '', root, '', 'position:absolute;inset:0');
    for (let i = 0; i < 12; i++) el('div', 's07-rk', rail, `${i + 1}<span>${ordS(i + 1).toUpperCase()}</span>`, `left:${X - 180}px;top:${TOP + i * ROW}px;width:150px`);
    const T = {};
    for (let n = 1; n <= 12; n++) {
      const w = el('div', 's07-t', root, '', `width:${TW}px;height:${TH}px`);
      const f = el('div', 's07-face', w, `<div class="nm">TEAM<b>${n}</b></div><div class="pt">${o.points ? fmt(o.points[n]) : '0'}</div>`);
      T[n] = { w, f, pt: f.querySelector('.pt'), v: o.points ? o.points[n] : 0, n };
      gsap.set(w, { x: X, y: -300 });
    }
    const api = {
      root, back, rail, T, X, TOP, ROW, TW, TH, order: (o.order || [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]).slice(),
      slotY: i => TOP + i * ROW,
      place() { api.order.forEach((n, i) => gsap.set(T[n].w, { x: X, y: api.slotY(i), rotation: 0 })); },
      rain(tl, at = 0, stagger = 0.1, shake = true) {
        tl.fromTo(back, { y: -1200, rotation: -3 }, { y: 0, rotation: 0, duration: 0.6, ease: 'power4.out' }, at)
          .add(() => ctx.shake(18), at + 0.45)
          .from(rail.children, { opacity: 0, x: -40, duration: 0.4, stagger: 0.03 }, at + 0.5);
        for (let i = 11; i >= 0; i--) {
          const t = T[api.order[i]], kk = 11 - i, y = api.slotY(i), a = at + 0.45 + kk * stagger;
          tl.fromTo(t.w, { x: X + R(-300, 300), y: -260 - R(0, 240), rotation: R(-30, 30) },
            { x: X, y, rotation: 0, duration: 0.42, ease: 'power3.in' }, a)
            .fromTo(t.w, { scaleY: 0.7, scaleX: 1.03 }, { scaleY: 1, scaleX: 1, duration: 0.5, ease: 'elastic.out(1,.4)', immediateRender: false }, a + 0.42);
          if (shake) tl.add(() => ctx.shake(5), a + 0.42);
        }
        return tl;
      },
      setPts(n, v) { T[n].v = v; T[n].pt.textContent = fmt(v); },
      red(n, on = true) { T[n].f.classList.toggle('red', on); },
      badge(n) { T[n].w.style.zIndex = 5; return el('div', 's07-ceo', T[n].w, '<i></i><b>CEO</b>'); },
      tag(n, text) { return el('div', 's07-tag', T[n].w, text); },
      flash(on = true) { back.classList.toggle('flash', on); },
    };
    return api;
  };

  DECK.addScene('The competition', c => {
    const { el, R } = c;
    const B = window.S07_board(c, {});
    const done = tl => { if (tl) tl.progress(1); };
    let tl0, tl1, tl2, tl3, veil, badge, cards = [];
    const cam = (px, py, s, dur, ease = 'power3.inOut') => gsap.to(c.camF, { x: -(px - 960) * s, y: -(py - 540) * s, scale: s, duration: dur, ease });

    function step0() {
      tl0 = gsap.timeline();
      tl0.fromTo(c.camF, { scale: 1.25 }, { scale: 1, duration: 2.2, ease: 'power3.out' }, 0);
      B.rain(tl0, 0.05, 0.09);
      tl0.to(c.camF, { scale: 1.04, duration: 10, ease: 'sine.inOut' }, 2.4);
    }

    function step1() {
      done(tl0);
      gsap.killTweensOf(c.camF);
      const slot = B.order.indexOf(10), cy = B.slotY(slot) + 37;
      tl1 = gsap.timeline();
      tl1.add(cam(900, cy - 30, 1.9, 0.9), 0)
        .add(() => { B.red(10); badge = B.badge(10); gsap.fromTo(badge, { y: 300, scale: 0.3 }, { y: 0, scale: 1, duration: 0.7, ease: 'back.out(1.8)' }); c.shake(16); }, 0.8)
        .fromTo(B.T[10].w, { scale: 1.06 }, { scale: 1, duration: 0.6, ease: 'elastic.out(1,.4)', immediateRender: false }, 0.8)
        .add(cam(960, 540, 1, 1.0), 2.6);
      // +points fly in from the edges
      const chips = [];
      for (let n = 1; n <= 12; n++) {
        const p = SEP17[n], a = Math.round(p * 0.3 / 5) * 5, b = Math.round(p * 0.42 / 5) * 5, parts = [a, b, p - a - b];
        parts.forEach((v, kk) => chips.push({ n, v, at: 3.0 + kk * 1.2 + R(0, 1.0) }));
      }
      chips.forEach(ch => {
        const slotI = B.order.indexOf(ch.n), ty = B.slotY(slotI) + 6, tx = B.X + B.TW * 0.8;
        const fromLeft = Math.random() < 0.5;
        const d = el('div', 's07-chip', c.world, `+${fmt(ch.v)}`);
        gsap.set(d, { x: fromLeft ? -300 : 2100, y: R(-100, 1100), opacity: 0, rotation: R(-30, 30) });
        tl1.to(d, { opacity: 1, duration: 0.05 }, ch.at)
          .to(d, { x: tx, duration: 0.7, ease: 'power2.out' }, ch.at)
          .to(d, { y: ty, rotation: R(-8, 8), duration: 0.7, ease: 'power2.in' }, ch.at)
          .add(() => {
            d.remove();
            const T = B.T[ch.n], o = { v: T.v };
            T.v += ch.v;
            gsap.to(o, { v: T.v, duration: 0.35, onUpdate: () => { T.pt.textContent = fmt(o.v); } });
            gsap.fromTo(T.w, { scaleX: 1.02, scaleY: 0.88 }, { scaleX: 1, scaleY: 1, duration: 0.4, ease: 'elastic.out(1,.4)' });
          }, ch.at + 0.7);
      });
      tl1.add(() => { for (let n = 1; n <= 12; n++) B.setPts(n, SEP17[n]); }, '+=0.1');
    }

    function card(html, x, y, rot) {
      const k = el('div', 's07-card', c.world, html, `left:${x - 280}px;top:${y - 450}px;opacity:0`);
      cards.push(k);
      return { k, rot };
    }
    function step2() {
      done(tl0); done(tl1);
      gsap.killTweensOf(c.camF); gsap.set(c.camF, { x: 0, y: 0, scale: 1 });
      veil = el('div', 's07-veil', c.world);
      const c1 = card(`<div class="fld" style="background:linear-gradient(#dcd3c0,#c9bea7)"><div class="who" style="background-image:url(img/s07/linda-henry-cut.png)"></div></div>
        <div class="plate" style="width:400px;height:70px"><img src="img/logos/boston-globe.svg" style="width:360px"></div>
        <div class="cap">Runs the<br><i>Boston Globe</i></div>`, 340, 540, -5);
      const c2 = card(`<div class="fld" style="background:linear-gradient(#3b6fb0,#24508a)">
          <div style="position:absolute;left:-10px;top:24px;width:230px;height:250px;background:#fff;padding:10px 10px 40px;transform:rotate(-9deg);box-shadow:0 12px 18px rgba(0,0,0,.35)"><div style="width:100%;height:100%;background:url(img/s07/kobe.jpg) 50% 20%/cover"></div></div>
          <div style="position:absolute;right:0;bottom:-30px;width:150px;height:414px;background:url(img/s07/bodyarmor-bottle.png) 50% 100%/contain no-repeat;transform:rotate(8deg);filter:drop-shadow(0 12px 14px rgba(0,0,0,.4))"></div>
          <div class="who" style="background-image:url(img/s07/mike-repole-cut.png);left:44%"></div></div>
        <div class="plate" style="width:420px;height:70px"><img src="img/logos/bodyarmor.svg" style="width:380px"></div>
        <div class="cap">BodyArmor,<br><i>with Kobe Bryant</i></div>`, 960, 540, 2);
      const c3 = card(`<div class="fld" style="background:linear-gradient(#df4636,#b92a1c)"><div class="who" style="background-image:url(img/faces/spinelli.png)"></div></div>
        <div class="plate" style="width:240px;height:150px;padding:10px 20px"><img src="img/logos/jiffy-lube.png" style="height:130px"></div>
        <div class="cap" style="top:706px;font-size:52px">Jiffy Lube founder.<br><i>Babson’s president.</i></div>`, 1580, 540, 5);
      const ring = el('div', 's07-ring', c.world, `<svg width="760" height="1060" viewBox="0 0 760 1060"><path d="M400 40 C 620 30 740 230 728 540 C 716 860 560 1030 360 1020 C 140 1010 30 800 38 510 C 46 230 190 52 420 56 C 520 58 600 96 650 150" fill="none" stroke="#1C1A16" stroke-width="14" stroke-linecap="round"/></svg>`, 'left:1080px;top:10px;opacity:0');
      const path = ring.querySelector('path'), L = path.getTotalLength();
      gsap.set(path, { strokeDasharray: L, strokeDashoffset: L });
      const note = el('div', 's07-note', c.world, 'remember him!', 'left:110px;top:430px;font-size:130px;opacity:0;text-shadow:0 0 30px #EFE7D6,0 0 14px #EFE7D6,0 0 4px #EFE7D6');
      tl2 = gsap.timeline();
      tl2.fromTo(veil, { opacity: 0 }, { opacity: 1, duration: 0.5 }, 0);
      [c1, c2, c3].forEach((cd, i) => {
        const at = [0.3, 2.4, 4.6][i];
        tl2.fromTo(cd.k, { opacity: 0, scale: 2, rotation: cd.rot * 4, y: -100 }, { opacity: 1, scale: 1, rotation: cd.rot, y: 0, duration: 0.28, ease: 'power4.in' }, at)
          .add(() => c.shake(22), at + 0.28)
          .fromTo(cd.k.querySelector('.who'), { y: 300 }, { y: 0, duration: 0.7, ease: 'back.out(1.5)' }, at + 0.2)
          .fromTo(cd.k.querySelector('.plate'), { scale: 0, rotation: -30 }, { scale: 1, rotation: -3, duration: 0.5, ease: 'back.out(2.5)' }, at + 0.5)
          .to(cd.k, { y: -14, rotation: cd.rot * 0.6, duration: 2.4, ease: 'sine.inOut', yoyo: true, repeat: 5 }, at + 0.9);
      });
      tl2.to([c1.k, c2.k], { opacity: 0.45, scale: 0.94, duration: 0.5 }, 7.0)
        .to(c3.k, { x: -130, scale: 1.04, duration: 0.6, ease: 'back.out(2)' }, 7.0)
        .set(ring, { opacity: 1 }, 7.2)
        .to(path, { strokeDashoffset: 0, duration: 0.8, ease: 'power2.inOut' }, 7.2)
        .fromTo(note, { opacity: 0, scale: 0.4, rotation: -10 }, { opacity: 1, scale: 1, rotation: -5, duration: 0.6, ease: 'back.out(2.5)' }, 7.7);
      cards.push(ring, note);
    }

    function step3() {
      done(tl0); done(tl1); done(tl2);
      gsap.killTweensOf(cards);
      if (!badge) { B.red(10); badge = B.badge(10); }
      const target = Object.keys(SEP17).map(Number).sort((a, b) => SEP17[b] - SEP17[a]);
      tl3 = gsap.timeline();
      cards.forEach((k, i) => tl3.to(k, { y: 1400, x: R(-300, 300), rotation: R(-40, 40), duration: 0.7, ease: 'power3.in' }, i * 0.05));
      if (veil) tl3.to(veil, { opacity: 0, duration: 0.5 }, 0.3);
      tl3.add(cam(960, 540, 1, 0.5), 0);
      target.forEach((n, i) => {
        if (n === 10) return;
        const t = B.T[n], from = B.order.indexOf(n);
        if (from === i) return;
        const side = i < from ? -1 : 1;
        tl3.to(t.w, { y: B.slotY(i), duration: 0.9, ease: 'power3.inOut' }, 0.8 + i * 0.03)
          .to(t.w, { x: B.X + side * R(90, 170), rotation: side * R(2, 5), duration: 0.45, ease: 'power2.out', yoyo: true, repeat: 1 }, 0.8 + i * 0.03);
      });
      const t10 = B.T[10], cy = B.slotY(10) + 37;
      tl3.to(t10.w, { y: B.slotY(10), duration: 0.5, ease: 'power3.in' }, 2.0)
        .add(() => c.shake(20), 2.5)
        .fromTo(t10.w, { scaleY: 0.8 }, { scaleY: 1, duration: 0.5, ease: 'elastic.out(1,.4)', immediateRender: false }, 2.5)
        .add(() => { const tg = B.tag(10, '11th'); gsap.fromTo(tg, { scale: 0, rotation: -30 }, { scale: 1, rotation: 0, duration: 0.7, ease: 'elastic.out(1,.45)' }); }, 2.7)
        .add(cam(1050, cy - 10, 1.45, 1.4), 2.9)
        .to(t10.w, { x: B.X + 8, duration: 0.1, yoyo: true, repeat: 7, ease: 'sine.inOut' }, 4.4)
        .add(cam(1050, cy - 15, 1.52, 10, 'sine.inOut'), 4.4);
      B.order = target;
    }

    return [
      { cue: 'the whole class is a competition', hold: 5, run: step0 },
      { cue: 'I was the CEO of Team 10', hold: 8, run: step1 },
      { cue: 'Len also brings in his friends', hold: 10, run: step2 },
      { cue: 'my team was in eleventh place', hold: 6, run: step3 },
    ];
  });
})();
