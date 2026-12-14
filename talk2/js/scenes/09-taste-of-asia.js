/* 09 TASTE OF ASIA (v2): the real show's opener (cut to 19 s) plays under the kimbap story; the longest receipt prints in time
   with Ryan's words (China's $10,000 tea, then rapid fire: Taiwan, Thailand, Japan, Vietnam), each real photo slamming down;
   Korea: five giant NOs black out the screen; the sixth call; "Beef, chicken, or veggie?" -> 60 bibimbap bowls pour down and
   bury the screen, TOTAL $0.00, FREE; the real 3D food tour (~20 s, NEXT skips instantly); the class at the buffet. */
(() => {
  const st = document.createElement('style');
  st.textContent = `
  .s09-ov{position:absolute;inset:0;pointer-events:none;overflow:hidden}
  .s09-fr{position:absolute;left:0;top:0;width:1920px;height:1080px;border:0;pointer-events:none;background:#000}
  .s09-pol{position:absolute;box-sizing:border-box;background:#fff;padding:18px 18px 74px;box-shadow:0 40px 60px rgba(60,40,10,.3),0 4px 8px rgba(60,40,10,.18)}
  .s09-pol .ph{width:100%;height:100%;background-size:cover;background-position:center}
  .s09-pol .tape{position:absolute;left:50%;top:-22px;width:170px;height:48px;margin-left:-85px;background:rgba(245,235,200,.82);box-shadow:0 2px 4px rgba(0,0,0,.08);transform:rotate(-4deg)}
  .s09-tag{position:absolute;font:900 92px/1 Archivo;font-stretch:68%;letter-spacing:-.01em;color:#FBF6EA;background:#D33A2C;padding:14px 26px 12px;border-radius:10px;white-space:nowrap;box-shadow:0 16px 26px rgba(90,20,10,.35)}
  .s09-price{position:absolute;transform-origin:50% -150px}
  .s09-price .str{position:absolute;left:50%;top:-150px;width:3px;height:150px;margin-left:-1.5px;background:#6d5a3c}
  .s09-price .card{position:relative;background:#E9D6A8;padding:22px 40px 18px 66px;border-radius:14px 40px 40px 14px;font:900 150px/1 Archivo;font-stretch:66%;color:#1C1A16;box-shadow:0 30px 40px rgba(60,40,10,.3);white-space:nowrap}
  .s09-price .card:before{content:"";position:absolute;left:24px;top:50%;width:26px;height:26px;margin-top:-13px;border-radius:50%;background:#FBF6EA;box-shadow:inset 0 3px 4px rgba(0,0,0,.25)}
  .s09-steam{position:absolute;width:60px;height:200px;border-radius:50%;background:radial-gradient(closest-side,rgba(255,255,255,.75),rgba(255,255,255,0));filter:blur(6px)}
  .s09-dark{position:absolute;inset:0;background:#141210}
  .s09-num{position:absolute;font:900 230px/1 Archivo;font-stretch:62%;color:#D33A2C;letter-spacing:-.02em}
  .s09-bowl{position:absolute;left:0;top:0;width:150px;height:150px;will-change:transform;background:url(toa/img/render-korea-bibimbap.png) center/contain no-repeat}
  .s09-tot{position:absolute;left:460px;top:70px;width:1000px;background:#fffdf7;padding:40px 60px 46px;font:800 80px ui-monospace,Menlo,monospace;color:#1C1A16;box-shadow:0 40px 70px rgba(40,20,0,.35)}
  .s09-tot .r{display:flex;justify-content:space-between;align-items:center;white-space:nowrap}
  .s09-tot .s{font-size:46px;font-weight:600;color:#4a443b}
  .s09-tot hr{border:0;border-bottom:5px dashed #bbb2a2;margin:22px 0}
  .s09-ring{position:absolute;left:0;right:0;top:40px;text-align:center;font:900 190px/1 Archivo;font-stretch:62%;color:#D33A2C;z-index:5}
  `;
  document.head.appendChild(st);

  DECK.addScene('Taste of Asia', c => {
    const R = gsap.utils.random;
    const RTOP = 118;
    let printer = null, rc = null, inner = null, camY = 0, alive = true;
    c.onClear(() => { alive = false; });

    /* screen-fixed layer (outside the receipt camera): videos, the NO blackout, the call, the bibimbap pour */
    const ov = c.el('div', 's09-ov', c.overlay || c.world);
    c.onClear(() => ov.remove());
    const drop = (e, d = 0.35) => { if (!e) return; gsap.to(e, { opacity: 0, duration: d, onComplete: () => e.remove() }); };

    // preload the 3D finale (paused) so it starts instantly later
    let finReady = false, wantFin = false, introF = null;
    const finF = c.el('iframe', 's09-fr', ov, '', 'visibility:hidden;z-index:100');
    finF.src = 'toa/play.html?part=finale&autoplay=0';
    const onMsg = e => {
      const m = e.data || {};
      if (m.toa === 'ready' && m.part === 'finale') { finReady = true; if (wantFin) finF.contentWindow.postMessage({ toa: 'play' }, '*'); }
    };
    addEventListener('message', onMsg); c.onClear(() => removeEventListener('message', onMsg));

    /* ---------------- the receipt ---------------- */
    function ensureReceipt() {
      if (rc) return;
      printer = c.el('div', 'printer', c.world, '<div class="led"></div>', 'z-index:5');
      rc = c.el('div', 'rcpt', c.world, '<div class="in"></div>', 'left:530px;width:860px;font-size:46px;z-index:4');
      inner = rc.querySelector('.in');
      gsap.fromTo(printer, { y: -240 }, { y: 0, duration: 0.6, ease: 'power3.out' });
      gsap.to(printer.querySelector('.led'), { opacity: 0.2, duration: 0.18, yoyo: true, repeat: -1 });
    }
    const camTo = gsap.quickTo(c.camF, 'y', { duration: 0.6, ease: 'power2.out' });
    function grow(fast) {
      const to = inner.offsetHeight + 12;
      gsap.to(rc, { height: to, duration: fast ? 0.15 : 0.3, ease: 'none', overwrite: true, onUpdate() {
        const bottom = RTOP + rc.offsetHeight;
        if (bottom - camY > 1000) { camY = bottom - 1000; camTo(-camY); }
      } });
      return RTOP + to;
    }
    const item = (a, b) => `<span>${a}</span><span style="flex:1;margin:0 18px;border-bottom:4px dotted #cfc5b2;height:26px"></span><span>${b}</span>`;
    function printLine(L, fast) {
      if (!alive) return;
      ensureReceipt();
      const d = document.createElement('div'); d.className = L.cls || 'ln'; d.innerHTML = L.html; inner.appendChild(d);
      gsap.from(d, { opacity: 0, y: -14, duration: 0.2 });
      const y = grow(fast);
      if (L.dropTag && tagEl) { const t = tagEl; tagEl = null; gsap.killTweensOf(t); gsap.to(t, { y: 1000, rotation: 50, duration: 0.8, ease: 'power2.in', onComplete: () => t.remove() }); }
      if (L.photo) polaroid(L, y, fast);
      if (L.after) L.after(d, RTOP + d.offsetTop + d.offsetHeight / 2, fast);
    }
    // step-scoped schedule; anything still unprinted when Ryan taps on prints instantly (flush)
    let pend = [];
    function sched(lines) {
      lines.forEach(L => { pend.push(L); c.at(L.t, () => { if (!L.done) { L.done = true; printLine(L, false); } }); });
    }
    let tagFn = null, tagEl = null;
    function flush() { if (tagFn) { const f = tagFn; tagFn = null; f(); } const p = pend; pend = []; p.forEach(L => { if (!L.done) { L.done = true; printLine(L, true); } }); }

    let zc = 20;
    function polaroid(L, y, fast) {
      const s = L.side;
      const w = L.w || 480, h = L.h || 600;
      const top = L.top != null ? L.top : y - h * 0.6;
      const x = L.x != null ? L.x : (s === 0 ? R(18, 32) : R(1898 - w, 1906 - w));
      const p = c.el('div', 's09-pol', c.world, `<div class="ph" style="background-image:url(${L.photo});${L.pos ? 'background-position:' + L.pos : ''}"></div><div class="tape"></div>`,
        `width:${w}px;height:${h}px;left:${x}px;top:${top}px;z-index:${zc++}`);
      const rot = s === 0 ? R(-7, -2) : R(2, 7);
      gsap.fromTo(p, { scale: 1.9, opacity: 0, rotation: R(-35, 35) }, { scale: 1, opacity: 1, rotation: rot, duration: fast ? 0.2 : 0.32, ease: 'power3.in', onComplete: () => c.shake(fast ? 4 : 12) });
      gsap.to(p, { rotation: rot + (s ? -1.2 : 1.2), y: '-=8', duration: R(2.6, 3.6), ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 0.5 });
      if (L.tag) {
        const t = c.el('div', 's09-tag', p, L.tag, `${s === 0 ? 'right:-40px' : 'left:-40px'};bottom:30px`);
        gsap.fromTo(t, { scale: 3, opacity: 0, rotation: s ? 14 : -14 }, { scale: 1, opacity: 1, rotation: s ? -6 : 6, duration: fast ? 0.15 : 0.22, ease: 'power4.in', delay: fast ? 0.05 : 0.35 });
      }
      return p;
    }

    /* ---------------- the call ---------------- */
    let host = null, D = null;
    function openCall() {
      if (host) return;
      host = c.el('div', 'abs', ov, '', 'inset:0;z-index:40;background:#EFE7D6');
      gsap.fromTo(host, { clipPath: 'circle(0% at 50% 50%)' }, { clipPath: 'circle(80% at 50% 50%)', duration: 0.6, ease: 'power2.inOut' });
      D = DECK.dialogue(c, {
        ryan: { name: 'Ryan', x: 480, color: '#8E1A22', dark: '#6E1218', face: 'img/faces/ryan.png', hairStyle: 'short', skin: '#D19C72' },
        owner: { name: 'Restaurant #6', x: 1440, color: '#2F6B5E', hairStyle: 'short', hair: '#1a1410', skin: '#E8B98F', glasses: true },
      }, { parent: host });
      D.set('cafe');
      D.enter('ryan'); D.enter('owner', { delay: 0.2 });
    }
    function closeCall() { if (!host) return; const h = host; host = null; D = null; gsap.to(h, { clipPath: 'circle(0% at 50% 50%)', duration: 0.45, ease: 'power2.in', onComplete: () => h.remove() }); }

    /* ---------------- 60 bibimbap pour (matter.js, screen space) ---------------- */
    let rain = null;
    function bowlRain(n) {
      const { Engine, Bodies, Composite, Body } = Matter;
      const eng = Engine.create(); eng.gravity.y = 1.4;
      Composite.add(eng.world, [Bodies.rectangle(960, 1110, 2600, 60, { isStatic: true }), Bodies.rectangle(-30, 0, 60, 5000, { isStatic: true }), Bodies.rectangle(1950, 0, 60, 5000, { isStatic: true })]);
      const layer = c.el('div', 'abs', ov, '', 'inset:0;z-index:50;filter:drop-shadow(0 10px 10px rgba(40,20,0,.28))');
      const items = []; let run = true, last = 0, acc = 0, t0 = performance.now();
      rain = { layer, stop() { run = false; } };
      for (let i = 0; i < n; i++) c.later(i * 0.03, () => {
        if (!run || !alive) return;
        const r = R(66, 78);
        const b = Bodies.circle(R(90, 1830), R(-500, -120), r, { restitution: 0.25, friction: 0.4, frictionAir: 0.005 });
        Body.setAngularVelocity(b, R(-0.15, 0.15)); Composite.add(eng.world, b);
        const d = c.el('div', 's09-bowl', layer, '', `width:${r * 2.1}px;height:${r * 2.1}px`);
        items.push({ b, d, h: r * 1.05 });
      });
      (function loop(now) {
        if (!run || !alive) return;
        if (now - t0 > 9000) return;          // settled: stop simulating (the 3D finale needs the CPU)
        acc += Math.min(50, now - (last || now)); last = now;
        let k = 0; while (acc >= 16.667 && k++ < 3) { Engine.update(eng, 16.667); acc -= 16.667; }
        for (const o of items) o.d.style.transform = `translate(${o.b.position.x - o.h}px,${o.b.position.y - o.h}px) rotate(${o.b.angle}rad)`;
        requestAnimationFrame(loop);
      })(performance.now());
    }

    let noLayer = null, totCard = null, buffet = null;

    return [
      { cue: 'So I decided to test it. (the Taste of Asia opener plays under the kimbap story)', hold: 22, run() {
          introF = c.el('iframe', 's09-fr', ov, '', 'z-index:20');
          introF.src = 'toa/play.html?part=intro';
          gsap.from(introF, { opacity: 0, duration: 0.4 });
          // slow push-in so the held title card never looks frozen
          gsap.fromTo(introF, { scale: 1 }, { scale: 1.07, duration: 40, ease: 'none' });
        } },
      { cue: 'I started with China', hold: 30, run() {
          if (introF) { const f = introF; introF = null; gsap.to(f, { opacity: 0, duration: 0.45, onComplete: () => f.remove() }); }
          ensureReceipt();
          sched([
            { t: 0.5, html: 'TASTE OF ASIA', cls: 'ln c big' },
            { t: 0.8, html: '', cls: 'rule' },
            { t: 1.1, html: item('CHINA', '$10,000 tea'), photo: 'toa/img/render-china-gongfu-tea.png', side: 0, w: 500, h: 600, top: 40, x: 22, after: (d, y, fast) => {
                // the tea: steam keeps rising; the $10,000 price tag swings in when Ryan says it
                const steam = [0, 1, 2].map(i => {
                  const s = c.el('div', 's09-steam', c.world, '', `left:${170 + i * 100}px;top:180px;z-index:40;opacity:0`);
                  gsap.fromTo(s, { y: 40, opacity: 0, scaleX: 0.6 }, { y: -170, opacity: 0.9, scaleX: 1.3, duration: 2.4, ease: 'sine.out', repeat: -1, delay: i * 0.8, repeatDelay: 0.2 });
                  return s;
                });
                const showTag = () => {
                  if (rc.querySelector('.s09-pricedone')) return; d.classList.add('s09-pricedone');
                  const tg = tagEl = c.el('div', 's09-price', c.world, '<div class="str"></div><div class="card">$10,000</div>', 'left:60px;top:690px;z-index:15');
                  gsap.fromTo(tg, { y: -700, rotation: -30 }, { y: 0, rotation: 0, duration: fast ? 0.3 : 0.9, ease: 'elastic.out(1,.45)', onComplete: () => c.shake(10) });
                  gsap.to(tg, { rotation: 4, duration: 1.8, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 0.9 });
                };
                // "one of only about ten special tea trees": ten trees grow on the right, one is theirs
                const grove = c.el('div', 'abs', c.world, '', 'left:1400px;top:330px;width:480px;height:520px;z-index:8;transform:scale(1.1);transform-origin:0 0');
                const trees = [...Array(10)].map((_, i) => {
                  const tr = c.el('div', 'abs', grove, `<svg width="88" height="120" viewBox="0 0 88 120"><rect x="38" y="70" width="12" height="46" rx="4" fill="#6d4a2b"/><circle cx="44" cy="46" r="34" fill="#3f7a3a"/><circle cx="28" cy="56" r="20" fill="#4d8c45"/><circle cx="60" cy="54" r="22" fill="#356b31"/></svg>`,
                    `left:${(i % 5) * 94}px;top:${Math.floor(i / 5) * 190 + (i % 2) * 24}px;transform-origin:50% 100%`);
                  gsap.fromTo(tr, { scale: 0 }, { scale: 1, duration: 0.5, ease: 'back.out(2.2)', delay: (fast ? 0 : 3.4) + i * 0.08 });
                  gsap.to(tr, { rotation: R(-4, 4), duration: R(1.6, 2.4), ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 4 });
                  return tr;
                });
                const mine = trees[6];
                const ring = c.el('div', 'abs', mine, '', 'left:-26px;top:-22px;width:140px;height:160px;border:7px solid #D33A2C;border-radius:50%;opacity:0');
                gsap.fromTo(ring, { scale: 2.4, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.3, ease: 'power3.in', delay: fast ? 0.9 : 5.6 });
                gsap.to(mine, { scale: 1.35, duration: 0.4, ease: 'back.out(3)', delay: fast ? 0.9 : 5.6 });
                tagFn = showTag;
                if (fast) showTag(); else c.at(8.2, showTag);
                c.onClear(() => steam.forEach(s => s.remove()));
              } },
            // "Then it was rapid fire."
            { t: 17.0, html: item('TAIWAN', '60 pork buns'), photo: 'toa/img/photo-taiwan-formosa-buns-flyer.jpg', pos: '50% 30%', tag: '60 BUNS', side: 1, top: 40, dropTag: true },
            { t: 20.0, html: item('THAILAND', '3 restaurants'), photo: 'img/thai-owners.jpg', tag: '×3', side: 0, top: 470, w: 440, x: 14 },
            { t: 22.8, html: item('JAPAN', '60 rice bowls'), photo: 'img/charm-owner-and-team.jpg', tag: '60 BOWLS', side: 1, top: 470 },
            { t: 26.5, html: item('VIETNAM', '20 pho'), photo: 'toa/img/photo-vietnam-pho-station-pho.jpg', pos: '50% 60%', tag: '20 PHO', side: 1, top: 255, x: 1408 },
          ]);
          // the CHINA price tag waits for "ten thousand dollars"; if Ryan already tapped past, flush shows it at once
        } },
      { cue: 'Korea was the hardest. I tried five different Korean restaurants', hold: 6, run() {
          flush();
          printLine({ html: '<span>KOREA</span><span class="s09-k" style="color:#D33A2C;font-weight:800"></span>' }, false);
          noLayer = c.el('div', 'abs', ov, '<div class="s09-dark"></div>', 'inset:0;z-index:30');
          const dk = noLayer.firstChild;
          gsap.fromTo(dk, { opacity: 0 }, { opacity: 0.9, duration: 0.5, delay: 0.5 });
          const spots = [[430, 300, 250, -14], [1490, 280, 270, 10], [560, 800, 290, 8], [1390, 790, 310, -12], [960, 540, 560, -8]];
          spots.forEach(([x, y, size, rot], i) => c.at(0.9 + [0, 0.42, 0.78, 1.08, 1.5][i], () => {
            const s = c.stamp('NO', { x, y, size, rot, big: i === 4, parent: noLayer, color: '#FF4B3A' }); s.style.mixBlendMode = 'normal';
            const n = c.el('div', 's09-num', noLayer, String(i + 1), `left:${x + size * 0.62}px;top:${y - size * 0.75}px;font-size:${size * 0.42}px;opacity:0`);
            gsap.to(n, { opacity: 0.9, duration: 0.15, delay: 0.12 });
            if (i === 4) {
              gsap.to(s, { scale: 1.06, duration: 1.4, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 0.4 });
              const k = rc && rc.querySelector('.s09-k'); if (k) k.textContent = 'NO NO NO NO NO';
            }
          }));
          gsap.to(noLayer, { scale: 1.05, duration: 12, ease: 'none', delay: 2 });
        } },
      { cue: 'So I called a sixth one', hold: 12, run() {
          flush();
          { const k = rc && rc.querySelector('.s09-k'); if (k && !k.textContent) k.textContent = 'NO NO NO NO NO'; }
          if (noLayer) { const n = noLayer; noLayer = null; gsap.to(n, { opacity: 0, scale: 1.3, duration: 0.5, ease: 'power2.in', onComplete: () => n.remove() }); }
          openCall();
          // paced to: "about to ask for sixty servings of kimchi... no, no, no, go bigger... So I asked,"
          c.at(2.4, () => D && D.say('ryan', '60 kimchi…?', { cam: false }));
          c.at(6.0, () => D && D.say('ryan', 'No, no, no. Go BIGGER.', { cam: false, shout: true }));
          c.at(9.4, () => D && D.say('ryan', 'Can we get 60 bibimbap bowls?', { cam: false }));
          c.at(13.5, () => D && D.say('owner', '…', { cam: false }));
        } },
      { cue: '"Beef, chicken, or veggie?"', hold: 8, run() {
          flush();
          { const k = rc && rc.querySelector('.s09-k'); if (k && !k.textContent) k.textContent = 'NO NO NO NO NO'; }
          if (noLayer) { drop(noLayer, 0.2); noLayer = null; }
          if (!host) openCall();
          if (D) { D.flush(); D.say('owner', 'Beef, chicken, or veggie?', { shout: true, cam: false, react: { ryan: 'shock' } }); }
          // the long receipt gets its last lines (behind), the screen gets buried in bibimbap
          printLine({ html: item('KOREA', '60 bibimbap') }, true);
          printLine({ html: '', cls: 'rule' }, true);
          printLine({ html: '<span>TOTAL</span><span>$0.00</span>', cls: 'ln big' }, true);
          c.at(2.5, closeCall);
          c.at(2.7, () => bowlRain(60));
          c.at(4.2, () => {
            totCard = c.el('div', 's09-tot', ov, `<div class="r"><span>60 BIBIMBAP</span><span>$0</span></div>
              <div class="r s"><span>30 beef·15 chicken·15 veggie</span></div><hr>
              <div class="r" style="font-size:110px"><span>TOTAL</span><span>$0.00</span></div>`, 'z-index:60');
            gsap.fromTo(totCard, { y: -900, rotation: -8 }, { y: 0, rotation: -2, duration: 0.55, ease: 'power3.out', onComplete: () => c.shake(16) });
            gsap.to(totCard, { rotation: -0.8, y: 8, duration: 2.4, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 0.6 });
          });
          c.at(5.0, () => c.stamp('FREE', { x: 1450, y: 700, size: 300, rot: -12, big: true, parent: c.el('div', 'abs', ov, '', 'inset:0;z-index:70') }));
        } },
      { cue: 'We got thirty beef, fifteen chicken and fifteen veggie (the 3D food)', hold: 21, run() {
          flush();
          if (host) { const h = host; host = null; h.remove(); }
          finF.style.visibility = 'visible';
          gsap.fromTo(finF, { opacity: 0 }, { opacity: 1, duration: 0.5 });
          wantFin = true;
          if (finReady) finF.contentWindow.postMessage({ toa: 'play' }, '*');
          else c.later(4, () => { if (!finReady && alive) { finF.src = 'toa/play.html?part=finale'; } });
          c.later(0.6, () => { if (rain) { rain.stop(); rain.layer.style.display = 'none'; } if (totCard) totCard.style.display = 'none'; ov.querySelectorAll('.stamp').forEach(s => s.style.display = 'none'); });
        } },
      { cue: 'I ate leftovers from my favorite restaurants for three weeks', hold: 8, run() {
          if (host) { const h = host; host = null; h.remove(); }
          if (rain) rain.stop();
          gsap.to(finF, { opacity: 0, duration: 0.5, onComplete: () => { try { finF.contentWindow.postMessage({ toa: 'pause' }, '*'); } catch (e) { } finF.style.visibility = 'hidden'; } });
          const bg = c.el('div', 'abs', ov, '', 'inset:0;z-index:105;background:#D33A2C;opacity:0');
          gsap.to(bg, { opacity: 1, duration: 0.3 });
          buffet = c.el('div', 's09-pol', ov, `<div style="width:100%;height:100%;overflow:hidden"><div class="ph" style="background-image:url(img/class-at-taste-of-asia-buffet.jpg)"></div></div><div class="tape"></div>`,
            'width:1560px;height:900px;left:180px;top:60px;z-index:110;padding:20px 20px 40px');
          gsap.fromTo(buffet, { y: 1200, rotation: 14 }, { y: 0, rotation: -2, duration: 0.6, ease: 'power3.out', onComplete: () => c.shake(18) });
          gsap.fromTo(buffet.querySelector('.ph'), { scale: 1 }, { scale: 1.12, duration: 24, ease: 'none' });
          gsap.to(buffet, { rotation: -1, duration: 4, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 0.7 });
          // "...for three weeks"
          c.at(2.2, () => { const s = c.stamp('3 WEEKS', { x: 1480, y: 880, size: 150, rot: -9, parent: c.el('div', 'abs', ov, '', 'inset:0;z-index:120') }); s.style.mixBlendMode = 'normal'; });
        } },
    ];
  });
})();
