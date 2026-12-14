/* 17 — YOUR TURN: the love tickets fly back in and pile up; the ASK ticket prints; a paper split-flap clock counts down 3:00. */
(() => {
  const R = gsap.utils.random;
  const css = `
  .s17-love{position:absolute;left:0;top:0;width:260px;height:96px;background:#FBF6EA;border-radius:8px;box-shadow:inset -54px 0 0 #F6D9CF,0 12px 20px rgba(60,40,10,.18),0 2px 3px rgba(60,40,10,.1);will-change:transform}
  .s17-love i{position:absolute;left:18px;top:13px;font:700 10px Inter;letter-spacing:.26em;color:#D33A2C;font-style:normal}
  .s17-love b{position:absolute;left:18px;top:24px;width:186px;font:600 46px/1 Fraunces;font-variation-settings:"opsz" 144;letter-spacing:-.03em;color:#1C1A16;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .s17-slot{position:absolute;left:390px;top:262px;width:1140px;height:22px;border-radius:12px;background:#1C1A16;box-shadow:inset 0 4px 6px #000,0 10px 20px rgba(0,0,0,.2);z-index:12}
  .s17-clip{position:absolute;left:420px;top:274px;width:1080px;height:760px;overflow:hidden;z-index:11}
  .s17-ask{position:absolute;left:20px;top:0;width:1040px;height:690px;background:#FBF6EA;border-radius:0 0 22px 22px;
    -webkit-mask:radial-gradient(circle at 0 120px,#0000 22px,#000 22.5px),radial-gradient(circle at 100% 120px,#0000 22px,#000 22.5px);-webkit-mask-composite:source-in;mask-composite:intersect;
    box-shadow:0 30px 44px rgba(60,40,10,.2)}
  .s17-ask .hd{position:absolute;left:60px;right:60px;top:44px;display:flex;justify-content:space-between;font:700 16px Inter;letter-spacing:.3em;color:#8E8574}
  .s17-ask .hd b{color:#D33A2C}
  .s17-ask .perf{position:absolute;left:40px;right:40px;top:119px;border-top:3px dotted #d6cbb4}
  .s17-ask .row{position:absolute;left:60px;right:60px;height:120px}
  .s17-ask .row .n{position:absolute;left:0;top:-2px;font:900 80px/1 Archivo;font-stretch:72%;color:#D33A2C}
  .s17-ask .row .l{position:absolute;left:84px;top:8px;font:900 60px/1 Archivo;font-stretch:70%;letter-spacing:.01em;color:#1C1A16}
  .s17-ask .row .u{position:absolute;left:84px;right:0;top:100px;border-top:3px solid #1C1A16;opacity:.8}
  .s17-clock{position:absolute;left:0;right:0;top:30px;display:flex;justify-content:center;gap:16px;z-index:20}
  .s17-fl{position:relative;width:150px;height:200px;perspective:700px;filter:drop-shadow(0 16px 18px rgba(60,40,10,.22))}
  .s17-fl .h{position:absolute;left:0;width:150px;height:100px;overflow:hidden;background:#FBF6EA;backface-visibility:hidden}
  .s17-fl .h span{position:absolute;left:0;width:150px;height:200px;text-align:center;font:900 186px/206px Archivo;font-stretch:72%;color:#1C1A16}
  .s17-fl .t,.s17-fl .ft{top:0;border-radius:14px 14px 0 0;transform-origin:50% 100%;background:#F4EDDE}
  .s17-fl .b,.s17-fl .fb{top:100px;border-radius:0 0 14px 14px;transform-origin:50% 0}
  .s17-fl .b span,.s17-fl .fb span{top:-100px}
  .s17-fl .t span,.s17-fl .ft span{top:0}
  .s17-fl .seam{position:absolute;left:0;right:0;top:99px;height:2px;background:rgba(60,40,10,.25);z-index:5}
  .s17-fl .pin{position:absolute;top:92px;width:8px;height:16px;border-radius:3px;background:#b9ad95;z-index:6}
  .s17-clock.red .h span{color:#D33A2C}
  .s17-colon{width:40px;height:200px;display:flex;flex-direction:column;justify-content:center;gap:40px;align-items:center}
.s17-colon i{width:24px;height:24px;border-radius:50%;background:#1C1A16}
  .s17-url{position:absolute;left:420px;top:978px;width:1080px;height:86px;display:flex;align-items:center;justify-content:center;gap:26px;z-index:16;
    background:#1C1A16;border-radius:20px;box-shadow:0 18px 30px rgba(60,40,10,.25)}
  .s17-url .k{font:700 26px/1 Archivo;letter-spacing:.2em;color:#F6D9CF}
  .s17-url .u{font:900 72px/1 Archivo;font-stretch:76%;color:#FBF6EA;white-space:nowrap}
  .s17-url .o{font:700 24px/1 Archivo;color:#b9ad95;white-space:nowrap}
  .s17-url .u b{color:#FF6B57;font-weight:900}
  .s17-cnt{position:absolute;right:40px;top:800px;width:310px;padding:18px 0 22px;text-align:center;z-index:45;background:#1C1A16;border-radius:22px;box-shadow:0 20px 34px rgba(60,40,10,.3)}
  .s17-cnt .n{font:900 150px/1 Archivo;font-stretch:72%;color:#FF6B57}
  .s17-cnt .l{margin-top:4px;font:800 32px/1 Archivo;font-stretch:80%;letter-spacing:.08em;color:#FBF6EA}
  .s17-done{position:absolute;left:0;top:0;width:200px;height:86px;background:#FBF6EA;border-radius:8px;box-shadow:inset -40px 0 0 #D33A2C,0 12px 20px rgba(60,40,10,.2);z-index:44;will-change:transform}
  .s17-done b{position:absolute;left:16px;top:18px;padding:6px 10px 4px;border:4px solid #D33A2C;border-radius:6px;font:900 34px/1 Archivo;font-stretch:72%;letter-spacing:.06em;color:#D33A2C;transform:rotate(-8deg)}
  .s17-clock.red .s17-colon i{background:#D33A2C}
  `;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  const PLACE = ['football', 'music', 'art', 'gaming', 'fashion', 'medicine'];

  DECK.addScene('Your turn', c => {
    let cur = [];
    const settle = () => { const a = cur; cur = []; a.forEach(t => { try { t.progress(1); } catch (e) { } }); };
    const T = o => { const t = gsap.timeline(o); cur.push(t); return t; };
    let timer = null, alive = true;
    c.onClear(() => { alive = false; clearInterval(timer); });

    const S = (window.DECK && DECK.state) || {};
    let loves = (Array.isArray(S.loves) ? S.loves : []).map(x => typeof x === 'string' ? x : (x && (x.text || x.word || x.love)) || '').map(s => String(s).trim()).filter(Boolean);
    if (!loves.length) loves = PLACE.slice();
    while (loves.length < 10) loves = loves.concat(loves);
    loves = loves.slice(0, 28);

    /* love tickets: two messy piles at the sides */
    const lt = loves.map((w, i) => {
      const d = c.el('div', 's17-love', c.world, `<b></b>`);
      d.querySelector('b').textContent = w;
      const left = i % 2 === 0, k = Math.floor(i / 2);
      const per = Math.ceil(loves.length / 2), x = left ? R(20, 160) : R(1500, 1640), y = 110 + k * (830 / Math.max(1, per - 1)) + R(-18, 18);
      d.dataset.x = x; d.dataset.y = y; d.dataset.r = R(-24, 24);
      d.style.zIndex = 5 + k;
      gsap.set(d, { x: left ? -500 : 2300, y: R(-200, 1200), rotation: R(-90, 90), opacity: 0 });
      return d;
    });
    let extra = 0;
    const off = c.on && c.on('love', (e) => {
      if (!alive || !e || !e.text) return;
      const d = c.el('div', 's17-love', c.world, `<b></b>`);
      d.querySelector('b').textContent = e.text; d.style.zIndex = 40;
      const left = extra++ % 2 === 0;
      gsap.fromTo(d, { x: left ? -500 : 2300, y: R(0, 1000), rotation: R(-90, 90) },
        { x: left ? R(40, 130) : R(1530, 1620), y: R(140, 940), rotation: R(-16, 16), duration: 0.8, ease: 'power3.out' });
    });
    if (off) c.onClear(off);

    /* laptops: ryrycd.github.io/ask, and every finished ask flies in as a stamped ticket (counted, never shown) */
    const urlBar = c.el('div', 's17-url', c.world, '<span class="k">ON YOUR LAPTOP</span><span class="u">is.gd/<b>nidoask</b></span><span class="o">or ryrycd.github.io/ask</span>', 'opacity:0');
    const cnt = c.el('div', 's17-cnt', c.world, '<div class="n">0</div><div class="l">ASKS WRITTEN</div>', 'opacity:0');
    const cntN = cnt.querySelector('.n'), cntL = cnt.querySelector('.l');
    let shown = 0, cntOn = false, flying = 0;
    function showCount(n) {
      if (!alive) return;
      if (!cntOn) { cntOn = true; gsap.fromTo(cnt, { opacity: 0, scale: 2 }, { opacity: 1, scale: 1, duration: 0.35, ease: 'power4.in' }); }
      cntN.textContent = n; cntL.textContent = n === 1 ? 'ASK WRITTEN' : 'ASKS WRITTEN';
      gsap.fromTo(cntN, { scale: 1.35 }, { scale: 1, duration: 0.4, ease: 'back.out(3)' });
      if (flying > 14) return;
      flying++;
      const d = c.el('div', 's17-done', c.world, '<b>ASKED</b>');
      const k = n % 9;
      gsap.fromTo(d, { x: R(700, 1100), y: 1150, rotation: R(-60, 60) },
        { x: 1560 + R(-40, 60), y: 520 + R(-60, 160) - k * 6, rotation: R(-20, 20), duration: 0.9, ease: 'power3.out', onComplete: () => { flying--; } });
    }
    const offA = c.on && c.on('asked', e => { if (e && e.n > shown) { shown = e.n; showCount(shown); } });
    if (offA) c.onClear(offA);
    const syncCount = () => { const n = window.CLASS ? CLASS.count() : 0; if (n > shown) { shown = n; showCount(n); } };

    /* the ASK ticket */
    const slot = c.el('div', 's17-slot', c.world, '', 'opacity:0');
    const clip = c.el('div', 's17-clip', c.world, '');
    const rows = ['I LOVE', 'THE CRAZY VERSION', 'WHO COULD SAY YES', 'MY ASK'];
    const ask = c.el('div', 's17-ask', clip,
      `<div class="perf" style="top:96px"></div>` +
      rows.map((l, i) => `<div class="row" style="top:${140 + i * 134}px"><div class="n">${i + 1}</div><div class="l">${l}</div><div class="u"></div></div>`).join(''));
    gsap.set(ask, { y: -720 });
    const rowEls = [...ask.querySelectorAll('.row')];

    const head = c.el('div', 'serif', c.world, 'Your <i style="color:var(--red);font-weight:300">turn.</i>', 'position:absolute;left:0;right:0;top:46px;text-align:center;font-size:190px;line-height:1;letter-spacing:-.05em;opacity:0;z-index:15');
    /* split-flap clock */
    const clock = c.el('div', 's17-clock', c.world, '', 'opacity:0');
    function flap(ch) {
      const f = c.el('div', 's17-fl', clock,
        `<div class="h t"><span>${ch}</span></div><div class="h b"><span>${ch}</span></div>
         <div class="h ft"><span>${ch}</span></div><div class="h fb"><span>${ch}</span></div>
         <div class="seam"></div><div class="pin" style="left:-3px"></div><div class="pin" style="right:-3px"></div>`);
      const q = s => f.querySelector(s + ' span');
      const o = { f, v: ch, t: q('.t'), b: q('.b'), ft: q('.ft'), fb: q('.fb'), FT: f.querySelector('.ft'), FB: f.querySelector('.fb') };
      gsap.set(o.FT, { rotationX: 0 }); gsap.set(o.FB, { rotationX: 90 });
      return o;
    }
    const dM = flap('3');
    c.el('div', 's17-colon', clock, '<i></i><i></i>');
    const dS1 = flap('0'), dS2 = flap('0');
    function setDigit(o, v) {
      v = String(v); if (o.v === v) return;
      const old = o.v; o.v = v;
      o.t.textContent = v; o.b.textContent = old; o.ft.textContent = old; o.fb.textContent = v;
      gsap.killTweensOf([o.FT, o.FB]);
      gsap.set(o.FT, { rotationX: 0, opacity: 1 }); gsap.set(o.FB, { rotationX: 90, opacity: 1 });
      gsap.timeline()
        .to(o.FT, { rotationX: -90, duration: 0.16, ease: 'power1.in' })
        .to(o.FB, { rotationX: 0, duration: 0.22, ease: 'back.out(2.2)' })
        .add(() => { o.b.textContent = v; gsap.set(o.FT, { rotationX: 0 }); o.ft.textContent = v; });
    }
    let started = false, finished = false;
    function startClock() {
      if (started) return; started = true;
      const t0 = performance.now(), TOTAL = window.__s17total || 180;
      let lastShown = TOTAL;
      timer = setInterval(() => {
        if (!alive) return;
        const left = Math.max(0, TOTAL - Math.floor((performance.now() - t0) / 1000));
        if (left === lastShown) return;
        lastShown = left;
        const m = Math.floor(left / 60), s = left % 60;
        setDigit(dM, m); setDigit(dS1, Math.floor(s / 10)); setDigit(dS2, s % 10);
        if (left <= 30) clock.classList.add('red');
        if (left === 0 && !finished) {
          finished = true; clearInterval(timer);
          const s2 = c.stamp('TIME', { x: 960, y: 560, size: 330, rot: -10, big: true }); s2.style.zIndex = 60;
        }
      }, 100);
    }

    return [
      { cue: "Now it's your turn", hold: 9, run() {
          settle();
          const tl = T();
          lt.forEach((d, i) => tl.to(d, { x: +d.dataset.x, y: +d.dataset.y, rotation: +d.dataset.r, opacity: 1, duration: R(0.6, 0.9), ease: 'power3.out' }, 0.05 + i * 0.05));
          tl.fromTo(head, { opacity: 0, scale: 2, y: -20 }, { opacity: 1, scale: 1, y: 0, duration: 0.35, ease: 'power4.in' }, 0.2)
            .add(() => c.shake(16), 0.55)
            .fromTo(slot, { opacity: 0, scaleX: 0.2 }, { opacity: 1, scaleX: 1, duration: 0.5, ease: 'power3.out' }, 0.5)
            .to(ask, { y: 0, duration: 2.0, ease: 'steps(14)' }, 1.0)
            .to(ask, { y: 8, duration: 0.15, ease: 'power2.out' }, 3.0)
            .to(slot, { opacity: 0, y: -20, duration: 0.4 }, 3.2)
            .fromTo(rowEls, { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 0.45, ease: 'power3.out', stagger: 0.18 }, 1.2)
            .fromTo(urlBar, { opacity: 0, y: 140 }, { opacity: 1, y: 0, duration: 0.6, ease: 'back.out(1.6)' }, 2.6)
            .add(syncCount, 3.2);
        } },
      { cue: 'You have three minutes', hold: 185, run() {
          settle();
          const tl = T();
          tl.to(head, { y: -300, opacity: 0, duration: 0.4, ease: 'power3.in' }, 0)
            .fromTo(clock, { opacity: 1, y: -320 }, { y: 0, duration: 0.7, ease: 'back.out(1.4)' }, 0.3)
            .add(() => c.shake(10), 0.75)
            .add(startClock, 0.8);
          gsap.set(urlBar, { opacity: 1, y: 0 });
          syncCount();
        } },
    ];
  });
})();
