/* 08 FREE DRINKS (v2): the $9 matcha vs Ryan's $0 wallet, a street of 16 drink shops machine-gunned with NO,
   Needham Nutrition (the real shop: a "no" by text, then 90 minutes in person), 60 real loaded teas pour down,
   the Maugus Café receipt + a cookie bigger than Ryan's face, posters wallpaper the campus, 240 items TOTAL $0.00,
   and "The crazier I get, the more people say yes?" on a red flood. */
(() => {
  const st = document.createElement('style');
  st.textContent = `
  .s08-abs{position:absolute}
  .s08-shop{position:absolute;width:440px;height:250px;border-radius:10px;overflow:hidden;background:#FBF6EA;
    box-shadow:0 18px 26px rgba(60,40,10,.22),0 2px 4px rgba(60,40,10,.14)}
  .s08-shop .aw{position:absolute;left:0;right:0;top:0;height:64px;background:repeating-linear-gradient(90deg,var(--c) 0 36px,#FBF6EA 36px 72px);
    clip-path:polygon(0 0,100% 0,100% 74%,${[...Array(13)].map((_, i) => `${100 - i * 100 / 12}% ${i % 2 ? 100 : 74}%`).join(',')})}
  .s08-shop .sg{position:absolute;left:0;right:0;top:70px;text-align:center;font:900 64px/1 Archivo;font-stretch:66%;letter-spacing:.01em;color:#1C1A16;text-transform:uppercase}
  .s08-shop .wd{position:absolute;left:26px;top:150px;width:240px;height:100px;background:linear-gradient(160deg,#cfe0e4,#a9c3c9);border:6px solid var(--c);border-bottom:0}
  .s08-shop .dr{position:absolute;right:40px;top:132px;width:96px;height:118px;background:var(--c);border-radius:6px 6px 0 0}
  .s08-shop .dr:after{content:"";position:absolute;right:14px;top:56px;width:12px;height:12px;border-radius:50%;background:#E8C96A}
  .s08-dm{position:absolute;background:#fff;border-radius:40px;padding:18px 30px 20px 26px;font:700 46px/1 Archivo;font-stretch:80%;color:#1C1A16;
    box-shadow:0 18px 30px rgba(60,40,10,.3);white-space:nowrap;z-index:30;display:flex;align-items:center;gap:16px}
  .s08-dm i{display:inline-block;width:50px;height:50px;border-radius:14px;background:radial-gradient(circle at 30% 110%,#fdf497 0%,#fd5949 45%,#d6249f 60%,#285AEB 90%);position:relative;flex:none}
  .s08-dm i:after{content:"";position:absolute;inset:11px;border:4px solid #fff;border-radius:50%}
  .s08-typing{position:absolute;background:#e9e6df;border-radius:30px;padding:16px 22px;display:flex;gap:10px;z-index:30;box-shadow:0 10px 18px rgba(60,40,10,.2)}
  .s08-typing b{width:16px;height:16px;border-radius:50%;background:#8E8574;display:block}
  .s08-full{position:absolute;left:0;top:0;width:1920px;height:1080px;background-size:cover;background-position:center}
  .s08-phone{position:absolute;width:560px;height:1000px;border-radius:72px;background:#111;box-shadow:0 50px 80px rgba(0,0,0,.45),inset 0 0 0 4px #333;z-index:20}
  .s08-phone .scr{position:absolute;inset:18px;border-radius:56px;background:#fff;overflow:hidden}
  .s08-phone .hd{position:absolute;left:0;right:0;top:0;height:216px;background:#f6f6f6;border-bottom:2px solid #e2e2e2;text-align:center}
  .s08-phone .av{width:96px;height:96px;border-radius:50%;margin:54px auto 8px;background:#2E6B3F;color:#d7f24a;font:800 40px/96px Archivo;font-stretch:80%}
  .s08-phone .nm{font:600 44px/1 Archivo;font-stretch:85%;color:#111}
  .s08-phone .b{position:absolute;max-width:400px;border-radius:40px;padding:22px 30px;font:500 44px/1.12 Archivo;font-stretch:90%}
  .s08-phone .me{right:26px;background:#1F8AFF;color:#fff}
  .s08-phone .them{left:26px;background:#e9e9eb;color:#111}
  .s08-clock{position:absolute;z-index:40;text-align:center}
  .s08-clock svg{display:block}
  .s08-clock .n{position:absolute;left:400px;top:120px;white-space:nowrap;font:700 120px/1 'Bodoni Moda';color:#FBF6EA;background:#D33A2C;padding:14px 34px 22px;letter-spacing:-.03em;transform:rotate(-4deg);box-shadow:0 20px 30px rgba(0,0,0,.35)}
  .s08-cup{position:absolute;left:0;top:0;width:96px;height:132px;will-change:transform}
  .s08-pol{position:absolute;background:#fff;padding:20px 20px 24px;box-shadow:0 40px 60px rgba(60,40,10,.3),0 4px 8px rgba(60,40,10,.15)}
  .s08-pol>div{width:100%;height:100%;background-size:cover;background-position:center;overflow:hidden}
  .s08-big{position:absolute;font:400 360px/.8 'Bodoni Moda';letter-spacing:-.05em;color:#D33A2C}
  .s08-lab{position:absolute;font:900 76px/1 Archivo;font-stretch:66%;text-transform:uppercase;letter-spacing:.01em;color:#1C1A16}
  .s08-rc{position:absolute;width:660px;background:#fffdf7;box-shadow:0 30px 50px rgba(60,40,10,.25);font:600 46px/1 ui-monospace,Menlo,monospace;
    color:#2a2622;z-index:10;overflow:hidden;
    -webkit-mask:linear-gradient(#000,#000) top/100% calc(100% - 18px) no-repeat,conic-gradient(from -45deg at bottom,#0000,#000 1deg 89deg,#0000 90deg) bottom/36px 18px repeat-x}
  .s08-rc .in{padding:46px 44px 60px}
  .s08-rc .h{text-align:center;font:800 64px/1 ui-monospace,Menlo,monospace;letter-spacing:-.02em}
  .s08-rc .ln{display:flex;justify-content:space-between;align-items:center;height:84px;white-space:nowrap}
  .s08-rc .rule{border-bottom:5px dashed #bbb2a2;margin:22px 0 14px}
  .s08-rc .tot{font:800 66px/1 ui-monospace,Menlo,monospace;height:100px}
  .s08-printer{position:absolute;width:780px;height:120px;border-radius:24px;background:linear-gradient(#3a3631,#1C1A16);box-shadow:0 20px 30px rgba(0,0,0,.3);z-index:12}
  .s08-printer:after{content:"";position:absolute;left:50px;right:50px;bottom:22px;height:14px;border-radius:7px;background:#0b0a09}
  .s08-poster{position:absolute;width:330px;height:452px;background:url(img/s08/maugus-poster-top.jpg) center/cover;box-shadow:0 16px 26px rgba(60,40,10,.3)}
  .s08-poster:after{content:"";position:absolute;left:50%;top:-12px;width:30px;height:30px;margin-left:-15px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#ff6b5a,#b52a1c);box-shadow:0 5px 6px rgba(0,0,0,.35)}
  .s08-q{position:absolute;left:0;right:0;text-align:center;color:#FBF6EA;font:600 150px/1 'Bodoni Moda';letter-spacing:-.035em;z-index:20}
  .s08-q em{font-style:italic;display:inline-block;margin:0 .5em 0 .42em;font-weight:700}
  `;
  document.head.appendChild(st);
  const R = gsap.utils.random;

  /* ---------- drawings ---------- */
  const MATCHA = `<svg width="520" height="780" viewBox="0 0 520 780">
    <defs><linearGradient id="s08g" x1="0" x2="1"><stop offset="0" stop-color="#6E9E3A"/><stop offset=".5" stop-color="#9CCB5E"/><stop offset="1" stop-color="#6E9E3A"/></linearGradient>
      <linearGradient id="s08m" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#F3F7E6"/><stop offset="1" stop-color="#CFE3A8"/></linearGradient>
      <clipPath id="s08cl"><path d="M60 170 H460 L410 770 H110Z"/></clipPath></defs>
    <g transform="rotate(10 330 120)"><rect class="straw" x="300" y="-30" width="44" height="330" rx="18" fill="#1f3b33"/></g>
    <g clip-path="url(#s08cl)"><g class="liq">
      <rect x="40" y="290" width="440" height="520" fill="url(#s08g)"/>
      <rect x="40" y="290" width="440" height="150" fill="url(#s08m)" opacity=".95"/>
      <path d="M40 440 C120 420 180 470 260 440 S400 420 480 445 V470 H40Z" fill="#B6D88A" opacity=".8"/>
      <rect x="110" y="330" width="110" height="100" rx="18" fill="#fff" opacity=".55" transform="rotate(-12 165 380)"/>
      <rect x="250" y="360" width="120" height="105" rx="18" fill="#fff" opacity=".45" transform="rotate(14 310 410)"/>
      <rect x="170" y="470" width="100" height="90" rx="16" fill="#fff" opacity=".35" transform="rotate(6 220 515)"/>
    </g></g>
    <path d="M60 170 H460 L410 770 H110Z" fill="#fff" opacity=".18" stroke="#fff" stroke-opacity=".7" stroke-width="6"/>
    <path d="M100 210 L140 730" stroke="#fff" stroke-width="14" opacity=".35" stroke-linecap="round"/>
    <rect x="34" y="140" width="452" height="50" rx="25" fill="#F4EFE4"/>
  </svg>`;
  const WALLET = `<svg width="600" height="400" viewBox="0 0 600 400"><rect x="10" y="40" width="580" height="350" rx="40" fill="#5B3D22"/>
    <rect x="10" y="40" width="580" height="170" rx="40" fill="#74502E"/><path d="M40 210 H560" stroke="#3e2915" stroke-width="6" stroke-dasharray="16 12"/>
    <rect x="420" y="150" width="170" height="110" rx="28" fill="#4a3119"/><circle cx="480" cy="205" r="18" fill="#E8C96A"/></svg>`;
  const MOTH = `<svg width="210" height="140" viewBox="0 0 90 60"><ellipse cx="45" cy="32" rx="6" ry="18" fill="#5a4a3a"/><path class="wg" d="M45 30 C 20 0, 0 20, 10 40 C 20 52, 40 44, 45 34Z M45 30 C 70 0, 90 20, 80 40 C 70 52, 50 44, 45 34Z" fill="#cfc2a8"/></svg>`;
  const TEAS = [['#F6A6B2', '#E25D7A', '#F7E04B'], ['#9FD8A8', '#4FB06A', '#F28C28'], ['#FFD27A', '#F29A2E', '#3CA0E0'], ['#B8A6F2', '#7A5CE0', '#E8E05A'], ['#8FD3F0', '#2F9BD6', '#F25A8A'], ['#F9B98A', '#EF6B3A', '#7BC96F']];
  const CUP = (c1, c2, straw) => `<svg width="96" height="132" viewBox="0 0 70 96"><rect x="40" y="0" width="7" height="34" rx="3" fill="${straw}" transform="rotate(10 43 17)"/><path d="M6 22 H64 L57 94 H13Z" fill="#fff" opacity=".9"/><path d="M9 40 H61 L57 94 H13Z" fill="${c1}"/><path d="M11 66 H59 L57 94 H13Z" fill="${c2}"/><rect x="3" y="18" width="64" height="8" rx="4" fill="#f4efe4"/><path d="M16 44 L20 88" stroke="#fff" stroke-width="4" opacity=".45" stroke-linecap="round"/></svg>`;
  const LEMONADE = `<svg width="300" height="380" viewBox="0 0 300 380"><path d="M40 60 H260 L232 370 H68Z" fill="#FFF3A8"/><path d="M40 60 H260 L232 370 H68Z" fill="none" stroke="#fff" stroke-width="8" opacity=".8"/>
    <circle cx="250" cy="70" r="62" fill="#F7D33A"/><circle cx="250" cy="70" r="50" fill="#FCE77A"/><path d="M250 70 L250 20 M250 70 L293 45 M250 70 L293 95 M250 70 L250 120 M250 70 L207 95 M250 70 L207 45" stroke="#F7D33A" stroke-width="5"/>
    <rect x="96" y="120" width="60" height="56" rx="10" fill="#fff" opacity=".6" transform="rotate(-10 126 148)"/><rect x="150" y="170" width="60" height="56" rx="10" fill="#fff" opacity=".5" transform="rotate(12 180 198)"/>
    <rect x="120" y="-10" width="18" height="190" rx="8" fill="#D33A2C" transform="rotate(-8 129 85)"/></svg>`;
  const COFFEE = `<svg width="300" height="380" viewBox="0 0 300 380"><path d="M60 110 H240 L222 360 H78Z" fill="#F4EFE4"/><rect x="48" y="84" width="204" height="40" rx="14" fill="#1C1A16"/>
    <path d="M70 190 H232 L224 290 H76Z" fill="#8B5A2B"/><path d="M110 40 q20 -30 0 -50 M150 50 q20 -30 0 -60 M190 40 q20 -30 0 -50" stroke="#BDB3A2" stroke-width="10" fill="none" stroke-linecap="round" class="steam"/></svg>`;
  const PIE = `<svg width="340" height="300" viewBox="0 0 340 300"><path d="M20 260 L170 30 L320 260Z" fill="#E7B865"/><path d="M20 260 L170 30 L320 260Z" fill="none" stroke="#C98B3A" stroke-width="10" stroke-linejoin="round"/>
    <path d="M70 230 Q170 200 270 230 M100 180 Q170 160 240 180 M130 130 Q170 116 210 130" stroke="#F6DDA0" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M40 262 Q170 290 300 262" stroke="#4F7A2A" stroke-width="12" fill="none" stroke-linecap="round"/></svg>`;
  const COOKIE = (s) => `<svg width="${s}" height="${s}" viewBox="0 0 300 300"><circle cx="150" cy="150" r="142" fill="#C98B4A"/><circle cx="150" cy="150" r="142" fill="none" stroke="#a86c33" stroke-width="10"/>
    ${[...Array(16)].map((_, i) => { const a = i * 2.4, r = 30 + (i * 37) % 95; return `<ellipse cx="${150 + Math.cos(a) * r}" cy="${150 + Math.sin(a) * r}" rx="${12 + i % 3 * 3}" ry="${9 + i % 2 * 3}" fill="#3a2418"/>`; }).join('')}
    <path d="M70 118 q40 -32 80 0 t80 0" stroke="#fff" stroke-width="20" fill="none" opacity=".9" stroke-linecap="round"/><path d="M80 200 q35 -24 70 0 t70 0" stroke="#fff" stroke-width="16" fill="none" opacity=".75" stroke-linecap="round"/></svg>`;
  const CLOCK = `<svg width="380" height="380" viewBox="0 0 300 300"><circle cx="150" cy="150" r="140" fill="#FBF6EA" stroke="#1C1A16" stroke-width="12"/>
    ${[...Array(12)].map((_, i) => `<path d="M150 22 V44" stroke="#1C1A16" stroke-width="${i % 3 ? 5 : 10}" transform="rotate(${i * 30} 150 150)"/>`).join('')}
    <g class="h"><path d="M150 150 V84" stroke="#1C1A16" stroke-width="14" stroke-linecap="round"/></g>
    <g class="m"><path d="M150 150 V40" stroke="#D33A2C" stroke-width="9" stroke-linecap="round"/></g><circle cx="150" cy="150" r="13" fill="#1C1A16"/></svg>`;

  DECK.addScene('Free drinks', c => {
    let rc = null, rcIn = null, rcItems = 0, stopRain = null;
    const W = c.world;
    const fresh = () => {
      if (stopRain) { stopRain(); stopRain = null; }
      gsap.killTweensOf(c.camF);
      gsap.killTweensOf(W.querySelectorAll('*'));
      W.innerHTML = ''; rc = null; rcIn = null; rcItems = 0;
      gsap.set(c.camF, { x: 0, y: 0, scale: 1, rotation: 0 });
    };
    const layer = (z, css = '') => c.el('div', 's08-abs', W, '', `inset:0;z-index:${z};${css}`);

    /* ---------- tea rain (matter.js), 60 cups ---------- */
    function teaRain(n, onLand) {
      const { Engine, Bodies, Composite, Body } = Matter;
      const eng = Engine.create(); eng.gravity.y = 1.25;
      Composite.add(eng.world, [Bodies.rectangle(960, 1110, 2600, 60, { isStatic: true }), Bodies.rectangle(-30, 0, 60, 4000, { isStatic: true }), Bodies.rectangle(1950, 0, 60, 4000, { isStatic: true })]);
      const lay = c.el('div', 's08-abs', W, '', 'inset:0;z-index:16;pointer-events:none');
      const items = []; let alive = true, last = 0, acc = 0, landed = 0;
      stopRain = () => { alive = false; };
      c.onClear(() => { alive = false; });
      for (let i = 0; i < n; i++) c.at(i * 0.045, () => {
        if (!alive) return;
        const b = Bodies.rectangle(R(80, 1840), R(-500, -140), 84, 124, { angle: R(-0.8, 0.8), restitution: 0.25, friction: 0.5, chamfer: { radius: 10 } });
        Body.setAngularVelocity(b, R(-0.12, 0.12)); Composite.add(eng.world, b);
        const t = TEAS[i % TEAS.length];
        items.push({ b, d: c.el('div', 's08-cup', lay, CUP(t[0], t[1], t[2])), y0: 0, hit: false });
      });
      (function loop(now) {
        if (!alive) return;
        acc += Math.min(50, now - (last || now)); last = now;
        let k = 0; while (acc >= 16.667 && k++ < 3) { Engine.update(eng, 16.667); acc -= 16.667; }
        for (const o of items) {
          o.d.style.transform = `translate(${o.b.position.x - 48}px,${o.b.position.y - 66}px) rotate(${o.b.angle}rad)`;
          if (!o.hit && o.b.position.y > 700) { o.hit = true; landed++; onLand && onLand(landed); }
        }
        requestAnimationFrame(loop);
      })(performance.now());
    }

    /* ---------- the Maugus receipt (built by step 5, completed instantly by later steps) ---------- */
    const ITEMS = [['60 LEMONADE', '$0'], ['60 COFFEE', '$0'], ['60 SPINACH PIE', '$0'], ["60 S'MORES", '$0']];
    function buildReceipt(x, y) {
      rc = c.el('div', 's08-rc', W, `<div class="in"><div class="h">MAUGUS CAFÉ</div><div class="rule"></div><div class="items"></div><div class="totb"></div></div>`, `left:${x}px;top:${y}px`);
      rcIn = rc.querySelector('.items'); rcItems = 0;
      return rc;
    }
    function printItem(anim) {
      if (!rc || rcItems >= ITEMS.length) return null;
      const [a, b] = ITEMS[rcItems++];
      const d = c.el('div', 'ln', rcIn, `<span>${a}</span><span>${b}</span>`);
      if (anim) gsap.fromTo(d, { opacity: 0, x: -24 }, { opacity: 1, x: 0, duration: 0.22, ease: 'power2.out' });
      return d;
    }
    function ensureReceipt(x, y) {
      if (!rc) buildReceipt(x, y);
      while (rcItems < ITEMS.length) printItem(false);
      return rc;
    }

    return [
      /* 1 ─ the $9 matcha vs. the $0 wallet */
      { cue: 'On the second day of class, I was really thirsty', hold: 15, run() {
          fresh();
          // matcha-green field sweeps in on a diagonal
          const fld = c.el('div', 's08-abs', W, '', 'left:0;top:0;width:1920px;height:1080px;background:radial-gradient(120% 90% at 20% 40%,#A9D46C,#5E8F2E);z-index:1');
          gsap.fromTo(fld, { clipPath: 'polygon(0 0,0% 0,0% 100%,0 100%)' }, { clipPath: 'polygon(0 0,58% 0,46% 100%,0 100%)', duration: 0.7, ease: 'power4.out' });
          // giant iced matcha drops in, squashes, then sips itself slowly
          const cup = c.el('div', 's08-abs', W, MATCHA, 'left:190px;top:200px;z-index:4;transform-origin:50% 100%;filter:drop-shadow(0 40px 40px rgba(30,40,10,.35))');
          gsap.timeline().fromTo(cup, { y: -1100, rotation: -14 }, { y: 0, rotation: -3, duration: 0.62, ease: 'power3.in' })
            .to(cup, { scaleY: 0.86, scaleX: 1.1, duration: 0.09, ease: 'power2.out', onStart: () => c.shake(16) })
            .to(cup, { scaleY: 1, scaleX: 1, duration: 0.6, ease: 'elastic.out(1,.4)' });
          // splash drops
          c.at(0.66, () => { for (let i = 0; i < 12; i++) { const d = c.el('div', 's08-abs', W, '', `left:${450 + R(-180, 180)}px;top:${900}px;width:${R(18, 40)}px;height:${R(18, 40)}px;border-radius:50%;background:#B6D88A;z-index:5`);
            gsap.timeline().to(d, { x: R(-260, 260), y: R(-360, -120), duration: 0.4, ease: 'power2.out' }).to(d, { y: 300, opacity: 0, duration: 0.6, ease: 'power2.in' }); } });
          gsap.to(cup.querySelector('.liq'), { y: 300, duration: 22, ease: 'none', delay: 1.2 });
          gsap.to(cup, { rotation: 2, duration: 2.4, yoyo: true, repeat: -1, ease: 'sine.inOut', delay: 1.3 });
          // the $9 price tag swings on its string
          const tag = c.el('div', 's08-abs', W, `<svg width="8" height="200" style="position:absolute;left:146px;top:-196px"><path d="M4 0 V200" stroke="#1C1A16" stroke-width="5"/></svg>
            <div style="width:300px;height:230px;background:#FBF6EA;border-radius:22px;box-shadow:0 26px 40px rgba(30,40,10,.35);display:grid;place-items:center;font:700 190px/1 'Bodoni Moda';letter-spacing:-.05em;color:#1C1A16">$9</div>`,
            'left:700px;top:230px;z-index:6;transform-origin:150px -196px');
          gsap.timeline({ delay: 4.6 }).fromTo(tag, { y: -700 }, { y: 0, duration: 0.5, ease: 'power3.in' })
            .fromTo(tag, { rotation: 26 }, { rotation: -8, duration: 1.6, ease: 'elastic.out(1,.25)' }, '>-0.05')
            .to(tag, { rotation: 6, duration: 1.8, yoyo: true, repeat: -1, ease: 'sine.inOut' });
          // Ryan + his wallet: $0
          const ry = c.el('div', 's08-abs', W, `<img src="img/faces/ryan.png" style="height:760px;display:block;filter:drop-shadow(0 30px 30px rgba(60,40,10,.3))">`, 'left:1160px;top:20px;z-index:3;transform-origin:50% 100%');
          gsap.fromTo(ry, { x: 900, rotation: 10 }, { x: 0, rotation: 0, duration: 0.8, ease: 'power3.out', delay: 0.7 });
          gsap.to(ry, { rotation: -2, y: -8, duration: 1.6, yoyo: true, repeat: -1, ease: 'sine.inOut', delay: 1.6 });
          // thirsty: sweat drops keep rolling down his forehead
          const drop = () => {
            const d = c.el('div', 's08-abs', W, '<svg width="34" height="48" viewBox="0 0 34 48"><path d="M17 0 C17 0 34 24 34 32 A17 17 0 0 1 0 32 C0 24 17 0 17 0Z" fill="#8FD3F0" stroke="#fff" stroke-width="3"/></svg>', `left:${R(1380, 1600)}px;top:${R(120, 170)}px;z-index:9;opacity:0`);
            gsap.timeline({ onComplete: () => d.remove() }).to(d, { opacity: 1, duration: 0.2 }).to(d, { y: R(110, 190), duration: 1.3, ease: 'power2.in' }, 0).to(d, { opacity: 0, duration: 0.3 }, 1.0);
          };
          [2.2, 3.4, 5.6, 7.0, 10.4, 11.8, 13.6, 15.2, 17.0, 18.8, 20.6].forEach(t => c.at(t, drop));
          const wal = c.el('div', 's08-abs', W, `${WALLET}<div style="position:absolute;left:0;width:420px;top:150px;text-align:center;font:700 220px/1 'Bodoni Moda';letter-spacing:-.05em;color:#FBF6EA">$0</div>`,
            'left:1060px;top:640px;width:600px;height:400px;z-index:7;filter:drop-shadow(0 30px 30px rgba(60,40,10,.35))');
          gsap.fromTo(wal, { y: 700, rotation: 18 }, { y: 0, rotation: -4, duration: 0.7, ease: 'back.out(1.4)', delay: 8.0, onComplete: () => c.shake(10) });
          // a moth escapes the empty wallet and keeps fluttering around
          const moth = c.el('div', 's08-abs', W, MOTH, 'left:1180px;top:700px;z-index:8;opacity:0');
          c.at(9.0, () => {
            gsap.set(moth, { opacity: 1 });
            gsap.to(moth.querySelector('.wg'), { scaleY: 0.3, transformOrigin: '50% 50%', duration: 0.09, yoyo: true, repeat: -1 });
            const pts = [[-140, -360], [160, -520], [-280, -600], [40, -420], [-220, -280]];
            const tl = gsap.timeline({ repeat: -1, yoyo: true });
            pts.forEach(([x, y]) => tl.to(moth, { x, y, rotation: R(-25, 25), duration: R(1.3, 1.9), ease: 'sine.inOut' }));
          });
        } },

      /* 2 ─ 16 drink shops: door to door, then NO, NO, NO… and 3 × "DM us on Instagram" */
      { cue: 'I walked into sixteen different drink places around town', hold: 20, run() {
          fresh();
          c.stage.style.background = '';
          const street = c.el('div', 's08-abs', W, '', 'inset:0;z-index:2');
          const inks = c.el('div', 's08-abs', W, '', 'inset:0;z-index:20');
          const names = ['Boba', 'Juice', 'Coffee', 'Tea', 'Smoothie', 'Matcha', 'Café', 'Boba', 'Juice', 'Tea', 'Shakes', 'Coffee', 'Smoothie', 'Café', 'Tea', 'Juice'];
          const cols = ['#D33A2C', '#2F4B8C', '#1f7a5a', '#E0A030', '#7A4E8C', '#C96442', '#2a7fa8', '#8a6a3a'];
          const shops = names.map((nm, i) => {
            const x = 22 + (i % 4) * 474, y = 18 + Math.floor(i / 4) * 264;
            const s = c.el('div', 's08-shop', street, `<div class="aw" style="--c:${cols[i % 8]}"></div><div class="sg">${nm}</div><div class="wd" style="--c:${cols[i % 8]}"></div><div class="dr" style="--c:${cols[i % 8]}"></div>`, `left:${x}px;top:${y}px`);
            s.cx = x + 220; s.cy = y + 125;
            gsap.fromTo(s, { y: -900, rotation: R(-25, 25) }, { y: 0, rotation: R(-2.5, 2.5), duration: 0.6, ease: 'back.out(1.2)', delay: 0.1 + i * 0.045 });
            return s;
          });
          // door-to-door camera: hop shop to shop while Ryan pitches, then pull out
          const cam = gsap.timeline({ delay: 1.0 });
          const hop = [0, 1, 2, 3, 7, 6, 5, 4, 8, 9, 10, 11, 15, 14, 13, 12];
          hop.forEach((k, j) => {
            const s = shops[k], z = 1.85;
            const at = j ? 0.7 + (j - 1) * 0.6 + 0.3 : 0;
            cam.to(c.camF, { scale: z, x: (960 - s.cx) * z, y: (540 - s.cy) * z, duration: j ? 0.42 : 0.7, ease: 'power2.inOut' }, at)
              .to(s, { y: -16, duration: 0.09, yoyo: true, repeat: 1, ease: 'power1.out' }, at + (j ? 0.4 : 0.6));
          });
          cam.to(c.camF, { scale: 1, x: 0, y: 0, duration: 0.9, ease: 'power3.inOut' }, 10.0)
            .to(c.camF, { scale: 1.05, duration: 16, ease: 'sine.inOut' }, 11.0);
          // NO machine gun (paced to "and they all said no")
          const dms = [2, 6, 13];
          const T0 = 12.0;
          shops.forEach((s, i) => c.at(T0 + i * 0.1, () => {
            if (dms.includes(i)) {
              const b = c.el('div', 's08-dm', inks, '<i></i>DM us on Instagram', `left:${Math.min(1440, Math.max(20, s.cx - 260))}px;top:${s.cy - 50}px`);
              gsap.fromTo(b, { scale: 0, rotation: -12 }, { scale: 1, rotation: R(-5, 5), duration: 0.4, ease: 'back.out(3)' });
              // "they never get back to you": typing dots that never finish
              const ty = c.el('div', 's08-typing', inks, '<b></b><b></b><b></b>', `left:${Math.min(1700, s.cx + 120)}px;top:${s.cy + 50}px;opacity:0`);
              gsap.to(ty, { opacity: 1, duration: 0.3, delay: 1.2 });
              gsap.to(ty.querySelectorAll('b'), { y: -10, duration: 0.3, stagger: 0.12, yoyo: true, repeat: -1, ease: 'sine.inOut', delay: 1.2 });
            } else c.stamp('NO', { x: s.cx, y: s.cy + 10, size: 170, rot: R(-24, 10), parent: inks });
            gsap.to(s, { rotation: R(-6, 6), duration: 0.2, ease: 'back.out(3)' });
          }));
        } },

      /* 3 ─ Needham Nutrition: the real shop, a "no" by text, then 90 minutes in person */
      { cue: 'One of them was a local tea shop called Needham Nutrition', hold: 23, run() {
          fresh();
          // the real storefront bursts out of where shop #10 stood
          const front = c.el('div', 's08-full', W, '', 'background-image:url(img/photos/nn-storefront-drink.jpg);z-index:2');
          gsap.fromTo(front, { clipPath: 'inset(37% 51% 39% 26% round 12px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', duration: 0.8, ease: 'power4.inOut' });
          gsap.fromTo(front, { scale: 1.3 }, { scale: 1.04, duration: 12, ease: 'power1.out' });
          // the "no" over text
          const ph = c.el('div', 's08-phone', W, `<div class="scr"><div class="hd"><div class="av">NN</div><div class="nm">Needham Nutrition</div></div>
            <div class="b me" style="top:250px">Can I bring your drinks to my class of 60?</div>
            <div class="s08-typing" style="left:26px;top:520px;opacity:0"><b></b><b></b><b></b></div>
            <div class="b them" style="top:520px;opacity:0">Sorry, no.</div></div>`, 'left:1240px;top:40px');
          gsap.fromTo(ph, { y: 1200, rotation: 12 }, { y: 0, rotation: -3, duration: 0.7, ease: 'power3.out', delay: 5.4 });
          const dots = ph.querySelector('.s08-typing'), no = ph.querySelector('.them');
          c.at(6.4, () => { gsap.to(dots, { opacity: 1, duration: 0.2 }); gsap.to(dots.querySelectorAll('b'), { y: -10, duration: 0.25, stagger: 0.1, yoyo: true, repeat: 7 }); });
          c.at(7.9, () => { gsap.set(dots, { opacity: 0 }); gsap.fromTo(no, { opacity: 0, scale: 0.4, transformOrigin: '0% 100%' }, { opacity: 1, scale: 1, duration: 0.35, ease: 'back.out(3)' }); c.shake(8); });
          // "but he seemed like a nice guy": the real Adilson pops up beside the phone
          let pop = null;
          c.at(9.4, () => {
            const f = pop = c.el('div', 's08-abs', W, '<img src="img/faces/adilson.png" style="height:600px;display:block">', 'left:560px;top:480px;z-index:19;filter:drop-shadow(5px 0 0 #fffdf6) drop-shadow(-5px 0 0 #fffdf6) drop-shadow(0 -5px 0 #fffdf6) drop-shadow(0 30px 30px rgba(0,0,0,.4))');
            gsap.fromTo(f, { y: 700, rotation: -12 }, { y: 0, rotation: 4, duration: 0.6, ease: 'back.out(1.5)' });
            gsap.to(f, { rotation: -3, y: -10, duration: 1.4, yoyo: true, repeat: -1, ease: 'sine.inOut', delay: 0.6 });
          });
          // back in person: inside the real shop
          let D = null, host = null;
          c.at(11.4, () => {
            if (pop) { gsap.killTweensOf(pop); gsap.to(pop, { y: 900, duration: 0.45, ease: 'power3.in', onComplete: () => pop.remove() }); }
            gsap.to(ph, { y: 1300, rotation: 18, duration: 0.55, ease: 'power3.in' });
            const inside = c.el('div', 's08-full', W, '', 'background-image:url(img/s08/nn-interior.jpg);z-index:3;filter:saturate(.9) brightness(.92)');
            gsap.fromTo(inside, { clipPath: 'circle(0% at 50% 60%)' }, { clipPath: 'circle(75% at 50% 60%)', duration: 0.8, ease: 'power3.inOut' });
            gsap.fromTo(inside, { scale: 1.2 }, { scale: 1.04, duration: 16, ease: 'sine.out' });
            host = c.el('div', 's08-abs', W, '', 'inset:0;z-index:6');
            D = DECK.dialogue(c, {
              ryan: { name: 'Ryan', x: 520, color: '#8E1A22', dark: '#6E1218', face: 'img/faces/ryan.png', hairStyle: 'short', hair: '#2B211B', skin: '#D19C72' },
              adilson: { name: 'Adilson', x: 1400, color: '#2E6B3F', face: 'img/faces/adilson.png', hairStyle: 'bald', skin: '#7A4E31' },
            }, { parent: host });
            D.enter('adilson', { from: 'right' }); D.enter('ryan', { from: 'left', delay: 0.25 });
          });
          c.at(13.2, () => D && D.say('ryan', 'I know you said no. Let me tell you why you should say yes.', { cam: false, react: { adilson: 'question' } }));
          // 90 minutes spin by
          c.at(18.2, () => {
            if (!D) return;
            D.hush();
            const dusk = c.el('div', 's08-abs', W, '', 'inset:0;z-index:5;background:linear-gradient(180deg,rgba(30,20,70,.55),rgba(230,110,40,.35));opacity:0');
            gsap.to(dusk, { opacity: 1, duration: 5, ease: 'sine.inOut' });
            const clk = c.el('div', 's08-clock', W, `${CLOCK}<div class="n">90 min</div>`, 'left:700px;top:30px');
            gsap.fromTo(clk, { scale: 0, rotation: -40 }, { scale: 1, rotation: 0, duration: 0.6, ease: 'back.out(2)' });
            gsap.to(clk.querySelector('.m'), { rotation: 360, svgOrigin: '150 150', duration: 0.9, ease: 'none', repeat: -1 });
            gsap.to(clk.querySelector('.h'), { rotation: 360, svgOrigin: '150 150', duration: 10.8, ease: 'none', repeat: -1 });
          });
          [18.4, 20.6, 22.8, 25, 27.2, 29.4, 31.6].forEach((t, i) => c.at(t, () => D && D.react(i % 2 ? 'ryan' : 'adilson', 'nod')));
        } },

      /* 4 ─ 60 real loaded teas */
      { cue: 'and I walked out with sixty loaded teas', hold: 10, run() {
          fresh();
          const bg = c.el('div', 's08-abs', W, '', 'inset:0;z-index:0;background:radial-gradient(90% 80% at 35% 50%,#FBF6EA,#E9DCC1)');
          const back = c.el('div', 's08-pol', W, '<div style="background-image:url(img/photos/loaded-teas-table.jpg);background-position:50% 55%"></div>', 'left:150px;top:140px;width:440px;height:700px;z-index:3');
          gsap.fromTo(back, { x: -900, rotation: -30 }, { x: 0, rotation: -11, duration: 0.8, ease: 'power3.out', delay: 0.35 });
          const p = c.el('div', 's08-pol', W, '<div><div class="kb" style="width:100%;height:100%;background-size:cover;background-image:url(img/photos/adilson-loaded-teas.jpg);background-position:50% 45%"></div></div>', 'left:470px;top:70px;width:800px;height:900px;z-index:5');
          gsap.fromTo(p, { rotationY: 200, scale: 0.3, transformPerspective: 2400 }, { rotationY: 0, scale: 1, rotation: 3, duration: 1.0, ease: 'back.out(1.1)' });
          gsap.fromTo(p.querySelector('.kb'), { scale: 1.02 }, { scale: 1.16, duration: 14, ease: 'none' });
          c.at(0.85, () => c.stamp('YES', { x: 1150, y: 230, size: 250, rot: -12, big: true, parent: c.el('div', 's08-abs', W, '', 'inset:0;z-index:30') }));
          const n = c.el('div', 's08-big', W, '0', 'left:1330px;top:240px;z-index:24;opacity:0');
          const lab = c.el('div', 's08-lab', W, 'loaded<br>teas', 'left:1350px;top:560px;z-index:24;opacity:0');
          gsap.fromTo(lab, { opacity: 0, x: 60 }, { opacity: 1, x: 0, duration: 0.4, delay: 1.5, ease: 'power3.out' });
          let shown = 0;
          c.at(1.2, () => teaRain(60, k => { if (k > shown) { if (!shown) gsap.to(n, { opacity: 1, duration: 0.15 }); shown = k; n.textContent = k; if (k === 60) { gsap.fromTo(n, { scale: 1.25 }, { scale: 1, duration: 0.5, ease: 'back.out(3)' }); c.shake(16); } } }));
          c.at(7, () => { if (shown < 60) { shown = 60; n.textContent = '60'; gsap.to(n, { opacity: 1, duration: 0.15 }); } });
          gsap.to(p, { rotation: 1, y: -10, duration: 3, yoyo: true, repeat: -1, ease: 'sine.inOut', delay: 1.2 });
        } },

      /* 5 ─ Maugus Café: the receipt prints, the cookie is bigger than Ryan's face */
      { cue: 'So I went to a local café near campus called Maugus Café', hold: 16, run() {
          fresh();
          const bg = c.el('div', 's08-abs', W, '', 'inset:0;z-index:0;background:radial-gradient(100% 90% at 50% 40%,#D96A45,#B24A2C)');
          gsap.fromTo(bg, { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 0.6, ease: 'power4.inOut' });
          const pos = c.el('div', 's08-abs', W, '<div class="kb" style="width:100%;height:100%;background:url(img/s08/maugus-poster-top.jpg) 50% 0/cover"></div>', 'left:50px;top:130px;width:540px;height:720px;z-index:3;overflow:hidden;box-shadow:0 40px 60px rgba(0,0,0,.4)');
          gsap.timeline({ delay: 0.25 })
            .fromTo(pos, { x: 640, y: 1200, rotation: -20, scale: 1.3 }, { y: 0, rotation: 3, duration: 0.8, ease: 'power3.out' })
            .to(pos, { scale: 1.36, duration: 3.6, ease: 'sine.inOut' }, 0.8)
            .to(pos, { x: 0, rotation: -4, scale: 1, duration: 0.7, ease: 'power3.inOut' }, 4.2);
          gsap.to(pos.querySelector('.kb'), { scale: 1.12, duration: 16, ease: 'none' });
          // printer + receipt
          const pr = c.el('div', 's08-printer', W, '', 'left:580px;top:-20px');
          gsap.fromTo(pr, { y: -200 }, { y: 0, duration: 0.5, ease: 'power3.out', delay: 4.9 });
          buildReceipt(640, 60);
          gsap.set(rc, { clipPath: 'inset(0 0 100% 0)' });
          c.at(5.4, () => gsap.to(rc, { clipPath: 'inset(0 0 0% 0)', duration: 0.6, ease: 'none' }));
          [[6.6, '2 DRINKS', '+ 2 SNACKS'], [8.6, '× 60 STUDENTS', '']].forEach(([t, txt, t2], k) => c.at(t, () => {
            const d = c.el('div', 'ln', rcIn, `<span>${txt}</span><span>${t2}</span>`);
            gsap.fromTo(d, { opacity: 0, x: -24 }, { opacity: 1, x: 0, duration: 0.22 }); c.shake(4);
            if (k) c.el('div', 'rule', rcIn);
          }));
          gsap.to(rc, { y: 6, duration: 0.08, yoyo: true, repeat: 9, delay: 5.4 });
          // "two drinks and two snacks": the four things slap down on the right, then each one pops as its line prints
          const art = [[LEMONADE, 1340, 40, -8], [COFFEE, 1600, 300, 7], [PIE, 1340, 660, -5]];
          const arts = [];
          let ck = null;
          const slap = (a, r) => gsap.fromTo(a, { scale: 2.2, opacity: 0, rotation: r * 4 }, { scale: 0.92, opacity: 1, rotation: r, duration: 0.3, ease: 'power3.in', onComplete: () => c.shake(8) });
          const addArt = i => {
            const [svg, x, y, r] = art[i];
            const a = c.el('div', 's08-abs', W, svg, `left:${x}px;top:${y}px;z-index:${6 + i};filter:drop-shadow(0 24px 24px rgba(0,0,0,.35))`); arts.push(a);
            gsap.timeline().add(slap(a, r)).to(a, { y: -12, rotation: r + 3, duration: 1.6 + i * 0.3, yoyo: true, repeat: -1, ease: 'sine.inOut' });
          };
          c.at(6.8, () => { addArt(0); c.at(0.25, () => addArt(1)); });
          c.at(7.6, () => {
            addArt(2);
            // a small s'mores cookie... for now
            ck = c.el('div', 's08-abs', W, COOKIE(640), 'left:1270px;top:110px;z-index:19;filter:drop-shadow(0 30px 30px rgba(0,0,0,.4))');
            gsap.fromTo(ck, { scale: 0.9, x: 190, y: 340, opacity: 0, rotation: 60 }, { scale: 0.36, opacity: 1, rotation: -8, duration: 0.3, ease: 'power3.in', delay: 0.25, onComplete: () => c.shake(6) });
          });
          const pulse = a => a && gsap.fromTo(a.firstElementChild, { scale: 1.25 }, { scale: 1, duration: 0.45, ease: 'back.out(3)', transformOrigin: '50% 50%' });
          [10.0, 10.8, 11.6].forEach((t, i) => c.at(t, () => { printItem(true); c.shake(4); pulse(arts[i]); }));
          // s'mores cookie "the size of your face": the little cookie grows huge next to Ryan's face
          c.at(12.6, () => {
            printItem(true);
            arts.forEach((a, k) => { gsap.killTweensOf(a); gsap.to(a, { x: R(800, 1100), y: R(-300, 300), rotation: R(-200, 200), opacity: 0, duration: 0.6, ease: 'power2.in', delay: 0.05 + k * 0.05 }); });
            if (!ck) ck = c.el('div', 's08-abs', W, COOKIE(640), 'left:1270px;top:110px;z-index:19;filter:drop-shadow(0 30px 30px rgba(0,0,0,.4))');
            gsap.killTweensOf(ck);
            gsap.timeline().to(ck, { scale: 1, x: 0, y: 0, opacity: 1, rotation: -10, duration: 0.9, ease: 'back.out(1.3)', onComplete: () => c.shake(22) })
              .to(ck, { rotation: 10, duration: 6, yoyo: true, repeat: -1, ease: 'sine.inOut' });
            const face = c.el('div', 's08-abs', W, '<img src="img/faces/ryan.png" style="height:400px;display:block">', 'left:1530px;top:680px;z-index:20;filter:drop-shadow(0 20px 20px rgba(0,0,0,.4))');
            gsap.fromTo(face, { y: 600 }, { y: 0, duration: 0.6, ease: 'back.out(1.6)', delay: 0.7 });
            gsap.to(face, { rotation: -6, duration: 0.5, delay: 1.4, yoyo: true, repeat: -1, repeatDelay: 1.2, ease: 'sine.inOut' });
          });
        } },

      /* 6 ─ posters all over campus */
      { cue: 'In return, my team put up posters for his café all over campus', hold: 5, run() {
          // keep the receipt (finish it now), clear the rest, wallpaper the frame with posters
          const keepRc = rc ? (ensureReceipt(), rc) : null;
          [...W.children].forEach(e => { if (e !== keepRc) { gsap.killTweensOf(e); gsap.killTweensOf(e.querySelectorAll('*')); e.remove(); } });
          if (stopRain) { stopRain(); stopRain = null; }
          if (!keepRc) ensureReceipt(640, 60);
          gsap.killTweensOf(rc); gsap.set(rc, { clipPath: 'none', y: 0, zIndex: 1, opacity: 1 });
          gsap.to(rc, { scale: 0.8, opacity: 0.0, duration: 0.4 });
          const wall = c.el('div', 's08-abs', W, '', 'inset:0;z-index:2;background:#B98F5E radial-gradient(rgba(0,0,0,.08) 2px,transparent 2.5px) 0 0/22px 22px');
          gsap.fromTo(wall, { opacity: 0 }, { opacity: 1, duration: 0.25 });
          const spots = [];
          for (let r = 0; r < 3; r++) for (let k = 0; k < 7; k++) spots.push([k * 272 - 40 + (r % 2) * 120 + R(-30, 30), r * 360 - 60 + R(-40, 40)]);
          gsap.utils.shuffle(spots);
          const holder = c.el('div', 's08-abs', W, '', 'inset:0;z-index:4');
          spots.forEach(([x, y], i) => {
            const p = c.el('div', 's08-poster', holder, '', `left:${x}px;top:${y}px;z-index:${i}`);
            const r = R(-9, 9);
            gsap.timeline({ delay: 0.15 + i * 0.1 }).fromTo(p, { scale: 2.2, opacity: 0, rotation: R(-40, 40) }, { scale: 1, opacity: 1, rotation: r, duration: 0.2, ease: 'power3.in', onComplete: () => c.shake(6) })
              .to(p, { rotation: r + R(-3, 3), transformOrigin: '50% 0%', duration: R(1.4, 2.4), yoyo: true, repeat: -1, ease: 'sine.inOut' });
          });
          gsap.fromTo(c.camF, { scale: 1.12 }, { scale: 1.0, duration: 6, ease: 'sine.out' });
        } },

      /* 7 ─ And he said yes: 240 items, TOTAL $0.00 */
      { cue: 'And he said yes.', hold: 6, run() {
          if (!rc) { fresh(); ensureReceipt(300, 50); } else ensureReceipt();
          gsap.killTweensOf(rc); gsap.killTweensOf(c.camF);
          gsap.to(c.camF, { scale: 1, x: 0, y: 0, duration: 0.4 });
          rc.style.zIndex = 40;
          // the posters fall off the wall one by one behind it
          W.querySelectorAll('.s08-poster').forEach((p, i) => (gsap.killTweensOf(p), gsap.set(p, { opacity: 1, scale: 1 })) && gsap.to(p, { y: 1400, rotation: R(-60, 60), duration: R(1.2, 1.8), ease: 'power2.in', delay: 1.2 + i * 0.35 }));
          const dim = c.el('div', 's08-abs', W, '', 'inset:0;z-index:30;background:rgba(28,26,22,.55);opacity:0');
          gsap.to(dim, { opacity: 1, duration: 0.4 });
          gsap.set(rc, { left: 300, top: 50, x: 0 });
          gsap.fromTo(rc, { opacity: 1, scale: 0.5, rotation: 14, y: 1100 }, { scale: 1, rotation: -2, y: 0, duration: 0.6, ease: 'power3.out' });
          const tb = rc.querySelector('.totb');
          tb.innerHTML = `<div class="rule"></div><div class="ln"><span>ITEMS</span><span class="cnt">0</span></div><div class="ln tot"><span>TOTAL</span><span>$0.00</span></div>`;
          gsap.fromTo(tb.children, { opacity: 0, y: -16 }, { opacity: 1, y: 0, duration: 0.25, stagger: 0.25, delay: 0.6 });
          const cnt = tb.querySelector('.cnt'), o = { n: 0 };
          gsap.to(o, { n: 240, duration: 1.1, delay: 0.8, ease: 'power2.out', onUpdate: () => cnt.textContent = Math.round(o.n) });
          const big = c.el('div', 's08-big', W, '240', 'left:1060px;top:170px;z-index:45;color:#FBF6EA;font-weight:700;opacity:0');
          const bl = c.el('div', 's08-lab', W, 'items', 'left:1090px;top:470px;z-index:45;color:#FBF6EA;opacity:0');
          gsap.fromTo([big, bl], { opacity: 0, x: 120 }, { opacity: 1, x: 0, duration: 0.5, stagger: 0.12, ease: 'power3.out', delay: 0.7 });
          c.at(1.9, () => c.stamp('FREE', { x: 1400, y: 760, size: 280, rot: -10, big: true, parent: c.el('div', 's08-abs', W, '', 'inset:0;z-index:50') }));
          gsap.to(rc, { rotation: 0, y: -10, duration: 2.6, yoyo: true, repeat: -1, ease: 'sine.inOut', delay: 1 });
        } },

      /* 8 ─ the question */
      { cue: 'The crazier I get, the more people say yes?', hold: 6, run() {
          fresh();
          const red = c.el('div', 's08-abs', W, '', 'inset:0;z-index:1');
          c.flood({ x: 960, y: 540, color: '#D33A2C', dur: 0.8, parent: red });
          // ghost YES stamps keep landing behind the words
          const ghosts = c.el('div', 's08-abs', W, '', 'inset:0;z-index:5');
          for (let i = 0; i < 18; i++) c.at(1.8 + i * 0.7, () => {
            const side = i % 3, x = side === 0 ? R(110, 330) : side === 1 ? R(1590, 1820) : R(320, 1600), y = side === 2 ? R(60, 160) : R(640, 1010);
            const s = c.stamp('YES', { x, y, size: R(90, 150), rot: R(-25, 25), parent: ghosts, color: '#FBF6EA', quiet: true });
            gsap.to(s, { opacity: 0.16, duration: 0.6, delay: 0.2 });
          });
          const q1 = c.el('div', 's08-q', W, 'The <em class="cz">crazier</em> I get,', 'top:250px;opacity:0');
          const q2 = c.el('div', 's08-q', W, 'the more people say', 'top:470px;font-size:110px;opacity:0');
          gsap.fromTo(q1, { opacity: 0, y: 80, scale: 1.3 }, { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: 'power3.out', delay: 0.5 });
          const cz = q1.querySelector('.cz');
          gsap.fromTo(cz, { scale: 1, rotation: 0 }, { scale: 1.3, rotation: -5, duration: 0.45, ease: 'back.out(3)', delay: 1.1 });
          gsap.to(cz, { rotation: 4, scale: 1.36, duration: 0.18, yoyo: true, repeat: -1, ease: 'sine.inOut', delay: 1.6 });
          gsap.fromTo(q2, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out', delay: 1.5 });
          c.at(2.3, () => c.stamp('YES?', { x: 960, y: 810, size: 330, rot: -6, big: true, color: '#FBF6EA', parent: c.el('div', 's08-abs', W, '', 'inset:0;z-index:30') }));
          gsap.fromTo(c.camF, { scale: 1 }, { scale: 1.07, duration: 14, ease: 'sine.inOut', delay: 0.5 });
        } },
    ];
  });
})();
