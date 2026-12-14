/* 16 · Live: Claude finds one student's person (hands-free: listen -> tickets print -> 3 s countdown -> real searches -> name + letter + QR) */
DECK.addScene('Live Claude', ctx => {
  const { el, R, world, later } = ctx;
  const { Engine, Bodies, Composite, Body } = Matter;
  const D = window.DECK;
  const S = D.state || (D.state = {});
  if (!Array.isArray(S.loves)) S.loves = [];
  const status = (text, stage) => { try { D.emit && D.emit('claude-status', { text, stage }); } catch (e) { } };

  if (!document.getElementById('s16-style')) {
    const st = document.createElement('style'); st.id = 's16-style';
    st.textContent = `
.s16-pile{position:absolute;inset:0;filter:drop-shadow(0 4px 5px rgba(70,50,20,.22))}
.s16-b{position:absolute;left:0;top:0;will-change:transform}
.s16-t{position:absolute;left:0;top:0;background:var(--stock);border-radius:7px;
  -webkit-mask:radial-gradient(circle at calc(100% - 64px) 0,#0000 9px,#000 9.5px),radial-gradient(circle at calc(100% - 64px) 100%,#0000 9px,#000 9.5px);
  -webkit-mask-composite:source-in;mask-composite:intersect;box-shadow:inset 0 -3px 0 rgba(120,100,70,.1)}
.s16-t:after{content:"";position:absolute;right:64px;top:10px;bottom:10px;border-left:2px dotted #cdbfa3}
.s16-t .lab{position:absolute;left:20px;top:10px;font:700 10px Inter;letter-spacing:.26em;color:var(--red)}
.s16-t .w{position:absolute;left:18px;bottom:10px;font-family:Fraunces,serif;font-variation-settings:"opsz" 144;font-weight:420;letter-spacing:-.025em;white-space:nowrap;line-height:1}
.s16-env{position:absolute;left:470px;top:440px;width:980px;height:590px}
.s16-env .bk{position:absolute;inset:0;background:linear-gradient(#e9dfc8,#f1e8d5);border-radius:10px;box-shadow:inset 0 0 40px rgba(110,85,50,.18)}
.s16-env .fr{position:absolute;inset:0}
.s16-env .flw{position:absolute;left:0;top:0;width:980px;height:0;perspective:2200px}
.s16-env .fl{position:absolute;left:0;top:0;width:980px;height:380px;transform-origin:50% 0;background:linear-gradient(#f7f0e1,#fbf6ea);clip-path:polygon(0 0,100% 0,52% 100%,48% 100%)}
.s16-env .shadow{position:absolute;left:30px;right:30px;bottom:-40px;height:60px;border-radius:50%;background:rgba(70,50,20,.28);filter:blur(22px)}
.s16-stk{position:absolute;left:400px;top:290px;width:180px;height:180px;border-radius:50%;background:radial-gradient(circle at 38% 32%,#e5584a,#c4301f 70%);
  box-shadow:0 10px 18px rgba(90,20,10,.35),inset 0 2px 0 rgba(255,255,255,.25);display:flex;align-items:center;justify-content:center;color:#fff7ec;
  font-family:Archivo;font-stretch:72%;font-weight:900;font-size:50px;letter-spacing:.04em}
.s16-vtw{position:absolute;left:150px;filter:drop-shadow(0 30px 40px rgba(60,40,10,.2)) drop-shadow(0 4px 6px rgba(60,40,10,.12))}
.s16-vt{position:relative;width:1260px;background:var(--stock);border-radius:16px;transform-origin:50% 0;
  -webkit-mask:radial-gradient(circle at 0 50%,#0000 22px,#000 22.5px),radial-gradient(circle at 100% 50%,#0000 22px,#000 22.5px);-webkit-mask-composite:source-in;mask-composite:intersect}
.s16-vt:after{content:"";position:absolute;right:190px;top:22px;bottom:22px;border-left:3px dotted var(--line)}
.s16-vt .lab{position:absolute;left:64px;top:30px;font-family:Archivo;font-stretch:72%;font-weight:900;font-size:34px;letter-spacing:.06em;color:var(--red)}
.s16-vt .tx{position:absolute;left:62px;right:230px;bottom:30px;font-family:Fraunces,serif;font-variation-settings:"opsz" 144;font-weight:400;letter-spacing:-.03em;line-height:1.02;color:var(--ink)}
.s16-vt .tx .ph{color:#d9cdb5}
.s16-vt .tx i{display:inline-block;width:5px;height:.78em;background:var(--red);margin-left:5px;vertical-align:-.04em;animation:s16blink .7s steps(1) infinite}
.s16-vt .stub{position:absolute;right:0;top:0;bottom:0;width:190px;display:flex;align-items:center;justify-content:center;font:600 26px ui-monospace,Menlo,monospace;color:var(--mute);letter-spacing:.12em}
@keyframes s16blink{50%{opacity:0}}
.s16-pad{position:absolute;left:1530px;top:150px;width:290px;height:340px}
.s16-pad .sh{position:absolute;inset:0;background:var(--stock);border-radius:10px;box-shadow:0 2px 0 #e4d9c3,0 4px 0 #ece3d0,0 6px 0 #e4d9c3,0 30px 40px rgba(60,40,10,.2);
  display:flex;align-items:center;justify-content:center;font-family:Fraunces,serif;font-variation-settings:"opsz" 144;font-size:270px;line-height:1;letter-spacing:-.05em;color:var(--ink);transform-origin:50% 0}
.s16-pad .sh:before{content:"";position:absolute;left:0;right:0;top:0;height:34px;background:var(--red);border-radius:10px 10px 0 0}
.s16-slip{position:absolute;left:0;top:0;height:118px;background:var(--stock);
  clip-path:polygon(0 4%,2% 0,4% 5%,6% 0,8% 4%,10% 0,100% 0,100% 100%,10% 100%,8% 96%,6% 100%,4% 95%,2% 100%,0 96%);
  filter:drop-shadow(0 20px 22px rgba(60,40,10,.18))}
.s16-slip .k{position:absolute;left:78px;top:16px;font:700 13px Inter;letter-spacing:.28em;color:var(--red)}
.s16-slip .qq{position:absolute;left:76px;top:44px;font:500 42px ui-monospace,Menlo,monospace;letter-spacing:-.02em;color:var(--ink);white-space:nowrap}
.s16-slip .qq i{display:inline-block;width:4px;height:.85em;background:var(--red);margin-left:4px;vertical-align:-.08em;animation:s16blink .6s steps(1) infinite}
.s16-chip{position:absolute;left:0;top:0;padding:9px 18px 9px 34px;background:#fffaf0;border-radius:40px;font:600 20px Inter;color:#5d564a;white-space:nowrap;
  box-shadow:0 8px 14px rgba(60,40,10,.14)}
.s16-chip:before{content:"";position:absolute;left:15px;top:50%;width:9px;height:9px;margin-top:-4.5px;border-radius:50%;background:var(--red)}
.s16-clock{position:absolute;right:74px;top:26px;font:600 20px ui-monospace,Menlo,monospace;color:var(--mute);letter-spacing:.06em}
.s16-what{position:absolute;left:0;right:0;top:170px;text-align:center;font-family:Fraunces,serif;font-variation-settings:"opsz" 144;font-style:italic;font-weight:300;font-size:58px;letter-spacing:-.02em;color:var(--ink)}
.s16-what b{font-weight:300;color:var(--red)}
.s16-left{position:absolute;left:0;top:0;width:960px;height:1080px}
.s16-role{position:absolute;left:70px;width:820px;top:470px;text-align:center;font-family:Fraunces,serif;font-variation-settings:"opsz" 144;font-style:italic;font-weight:350;font-size:46px;line-height:1.1;letter-spacing:-.02em;color:var(--ink)}
.s16-why{position:absolute;left:120px;width:720px;top:600px;text-align:center;font:400 25px/1.4 Inter;color:#6f675a}
.s16-mini{position:absolute;left:110px;top:790px;width:740px}
.s16-mini div{font:600 15px Inter;letter-spacing:.22em;color:var(--red);margin-top:18px}
.s16-mini p{margin:4px 0 0;font-family:Fraunces,serif;font-size:36px;line-height:1.1;letter-spacing:-.02em;color:var(--ink);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.s16-letter{position:absolute;left:985px;top:52px;width:870px;height:976px;background:#fffcf4;border-radius:6px;
  box-shadow:0 40px 60px rgba(60,40,10,.22),0 4px 8px rgba(60,40,10,.12);
  background-image:repeating-linear-gradient(transparent 0 49px,rgba(160,140,110,.10) 49px 50px)}
.s16-letter .to{position:absolute;left:64px;top:52px;font:700 14px Inter;letter-spacing:.26em;color:var(--red)}
.s16-letter .msg{position:absolute;left:62px;right:62px;top:92px;font-family:Fraunces,serif;font-variation-settings:"opsz" 30;font-weight:380;color:#24211b;letter-spacing:-.005em;white-space:pre-wrap}
.s16-letter .msg i{display:inline-block;width:3px;height:.9em;background:var(--red);margin-left:2px;vertical-align:-.1em;animation:s16blink .6s steps(1) infinite}
.s16-letter .foot{position:absolute;left:64px;right:300px;bottom:58px}
.s16-letter .foot .l{font:700 13px Inter;letter-spacing:.26em;color:var(--mute)}
.s16-letter .foot .c{font:500 27px/1.25 Inter;color:var(--ink);margin-top:8px;word-break:break-word}
.s16-letter .qr{position:absolute;right:52px;bottom:52px;width:220px;height:220px;background:#fffcf4}
.s16-letter .qr svg{width:100%;height:100%;display:block}
.s16-letter .qrl{position:absolute;right:52px;bottom:24px;width:220px;text-align:center;font:700 12px Inter;letter-spacing:.24em;color:var(--red)}
.s16-big{position:absolute;left:180px;top:268px;width:600px;height:600px;background:#fffcf4;border-radius:22px;padding:34px;
  box-shadow:0 50px 70px rgba(60,40,10,.25),0 4px 8px rgba(60,40,10,.12)}
.s16-big svg{width:100%;height:100%;display:block}
.s16-scan{position:absolute;left:70px;width:820px;top:900px;text-align:center;font-family:Fraunces,serif;font-variation-settings:"opsz" 144;font-size:76px;letter-spacing:-.035em;color:var(--ink)}
.s16-scan b{font-weight:400;font-style:italic;color:var(--red)}
`;
    document.head.appendChild(st);
  }

  /* ================= physics pile of the room's love tickets ================= */
  const eng = Engine.create();
  eng.gravity.y = 1.25;
  const floor = Bodies.rectangle(960, 1080 + 60, 3000, 120, { isStatic: true, friction: 0.9 });
  const walls = [Bodies.rectangle(-60, 0, 120, 6000, { isStatic: true }), Bodies.rectangle(1980, 0, 120, 6000, { isStatic: true })];
  Composite.add(eng.world, [floor, ...walls]);
  const pile = el('div', 's16-pile', world);
  const items = [];
  let physics = true, last = 0, acc = 0;
  function loop(now) {
    if (!physics) return;
    acc += Math.min(50, now - (last || now)); last = now;
    let k = 0; while (acc >= 16.667 && k++ < 3) { Engine.update(eng, 16.667); acc -= 16.667; }
    if (k >= 3) acc = 0;
    let alive = 0;
    for (const it of items) {
      if (it.gone) continue;
      const b = it.b;
      if (b.position.y > 1500) { it.gone = true; it.d.remove(); Composite.remove(eng.world, b); continue; }
      alive++;
      it.d.style.transform = `translate(${b.position.x - it.w / 2}px,${b.position.y - it.h / 2}px) rotate(${b.angle}rad)`;
    }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
  ctx.onClear(() => { physics = false; try { Engine.clear(eng); } catch (e) { } });
  const meas = document.createElement('canvas').getContext('2d');
  function loveTicket(word, n, x, y) {
    let fs = 38; meas.font = `420 ${fs}px Fraunces`;
    let tw = meas.measureText(word).width;
    if (tw > 330) { fs = Math.max(24, fs * 330 / tw); meas.font = `420 ${fs}px Fraunces`; tw = meas.measureText(word).width; }
    const w = Math.round(Math.max(200, tw + 18 + 64 + 34)), h = 80;
    const d = el('div', 's16-b', pile, '', `width:${w}px;height:${h}px`);
    el('div', 's16-t', d, `<div class="lab">I LOVE</div><div class="w" style="font-size:${fs}px"></div>`, `width:${w}px;height:${h}px`).querySelector('.w').textContent = word;
    const b = Bodies.rectangle(x, y, w, h, { chamfer: { radius: 8 }, restitution: 0.2, friction: 0.4, frictionAir: 0.012, density: 0.002, angle: R(-0.2, 0.2) });
    Composite.add(eng.world, b);
    const it = { d, w, h, b, word };
    items.push(it);
    d.style.transform = `translate(${x - w / 2}px,${y - h / 2}px)`;
    return it;
  }

  /* ================= envelope (sealed in scene 03) ================= */
  const env = el('div', 's16-env', world);
  world.insertBefore(env, pile);
  el('div', 'shadow', env); el('div', 'bk', env);
  const flw = el('div', 'flw', env), fl = el('div', 'fl', flw);
  const fr = el('div', 'fr', env, `<svg width="980" height="590" viewBox="0 0 980 590" style="position:absolute;inset:0;overflow:visible">
    <defs><linearGradient id="s16L" x1="0" x2="1"><stop offset="0" stop-color="#ece2cd"/><stop offset="1" stop-color="#f6efe0"/></linearGradient>
          <linearGradient id="s16R" x1="1" x2="0"><stop offset="0" stop-color="#ece2cd"/><stop offset="1" stop-color="#f6efe0"/></linearGradient>
          <linearGradient id="s16B" y1="1" y2="0" x1="0" x2="0"><stop offset="0" stop-color="#f3ead9"/><stop offset="1" stop-color="#fbf6ea"/></linearGradient></defs>
    <path d="M0 10 Q0 0 10 0 L490 330 L10 590 Q0 590 0 580Z" fill="url(#s16L)"/>
    <path d="M980 10 Q980 0 970 0 L490 330 L970 590 Q980 590 980 580Z" fill="url(#s16R)"/>
    <path d="M0 580 L490 300 L980 580 Q980 590 970 590 L10 590 Q0 590 0 580Z" fill="url(#s16B)"/>
    <polyline points="0,586 490,300 980,586" fill="none" stroke="rgba(110,90,60,.25)" stroke-width="2.5"/></svg>`);
  const stk = el('div', 's16-stk', env, 'LATER');
  gsap.set(flw, { zIndex: 5 }); gsap.set(fr, { zIndex: 3 }); gsap.set(stk, { zIndex: 6 });
  gsap.set(fl, { rotationX: 0 });
  gsap.set(env, { y: 1000, rotation: 3 });

  /* ================= the two big volunteer tickets ================= */
  function bigTicket(label, top, h, fs, ph) {
    const wrap = el('div', 's16-vtw', world, '', `top:${top}px`);
    const t = el('div', 's16-vt', wrap, `<div class="lab">${label}</div><div class="tx" style="font-size:${fs}px"><span class="ph">${ph}</span></div><div class="stub">№ 16</div>`, `height:${h}px`);
    gsap.set(wrap, { y: -top - h - 80 });
    return { wrap, t, tx: t.querySelector('.tx'), text: '', shown: false, fs, h, top, ph };
  }
  const T1 = bigTicket('I LOVE', 70, 200, 104, '________');
  const T2 = bigTicket('MY CRAZIEST DREAM', 300, 270, 92, '________________');
  const pad = el('div', 's16-pad', world);
  const clock = el('div', 's16-clock', world, '', 'opacity:0');
  gsap.set(pad, { opacity: 0 });

  function fitDream(t, s) {
    // shrink the dream text until it fits two lines
    let fs = t === T2 ? 92 : 104;
    meas.font = `400 ${fs}px Fraunces`;
    const maxW = 1260 - 62 - 230, lines = t === T2 ? 2 : 1;
    while (fs > 34 && meas.measureText(s).width > maxW * lines * 0.92) { fs -= 4; meas.font = `400 ${fs}px Fraunces`; }
    t.tx.style.fontSize = fs + 'px';
  }
  function printTicket(t) {
    if (t.shown) return;
    t.shown = true;
    gsap.timeline()
      .to(t.wrap, { y: 0, duration: 0.7, ease: 'power3.out' })
      .fromTo(t.t, { rotation: -2.5 }, { rotation: 0, duration: 0.9, ease: 'elastic.out(1,.4)' }, 0.3);
  }
  function setText(t, s) {
    s = String(s || '').trim();
    if (!s || s === t.text) return;
    const prev = t.text; t.text = s;
    printTicket(t);
    fitDream(t, s);
    if (t.typer) t.typer.kill();
    const common = prev && s.toLowerCase().startsWith(prev.toLowerCase()) ? prev.length : 0;
    const o = { n: common };
    const esc = x => x.replace(/&/g, '&amp;').replace(/</g, '&lt;');
    t.typer = gsap.to(o, {
      n: s.length, duration: Math.min(1.4, 0.05 * (s.length - common) + 0.1), ease: 'none', delay: t.shown && !prev ? 0.45 : 0,
      onUpdate: () => { t.tx.innerHTML = esc(s.slice(0, Math.round(o.n))) + '<i></i>'; },
      onComplete: () => { t.tx.textContent = s; gsap.fromTo(t.t, { scale: 1.035 }, { scale: 1, duration: 0.5, ease: 'elastic.out(1,.5)' }); }
    });
  }
  function clearTicket(t) {
    if (t.typer) t.typer.kill();
    t.text = ''; t.shown = false;
    gsap.to(t.wrap, { y: -t.top - t.h - 80, duration: 0.45, ease: 'power3.in', onComplete: () => { t.tx.innerHTML = `<span class="ph">${t.ph}</span>`; } });
  }

  /* ================= state machine ================= */
  let phase = 'idle';            // idle -> listening -> countdown -> asking -> result
  const vol = { love: '', dream: '', final: false };
  let cdTl = null, job = null, result = null, wantBig = false, t0 = 0, clockT = null, waitT = null;

  function onVolunteer(d, fromMic) {
    if (!d || phase === 'asking' || phase === 'result') return;
    if (d.love) vol.love = String(d.love).trim();
    if (d.dream) vol.dream = String(d.dream).trim();
    S.volunteer = { love: vol.love, dream: vol.dream };
    if (vol.love) setText(T1, cap(vol.love));
    if (vol.dream) setText(T2, cap(vol.dream));
    if (vol.love && vol.dream && !d.partial) startCountdown();
    else if (phase === 'countdown' && d.partial) { /* still talking: hold the countdown */ restartCountdownSoon(); }
  }
  const cap = s => String(s).replace(/^\s*\w/, c => c.toUpperCase());
  let restartT = null;
  function restartCountdownSoon() {
    if (cdTl) { cdTl.kill(); cdTl = null; }
    gsap.to(pad, { opacity: 0, duration: 0.2 });
    phase = 'listening';
  }

  function startCountdown() {
    if (phase === 'asking' || phase === 'result') return;
    if (cdTl) cdTl.kill();
    phase = 'countdown';
    status('Starting in 3… (Redo if it misheard)', 'countdown');
    pad.innerHTML = '';
    const sheets = [3, 2, 1].map((n, i) => el('div', 'sh', pad, String(n), `z-index:${10 - i}`));
    gsap.set(pad, { opacity: 1 });
    const tl = cdTl = gsap.timeline({ onComplete: () => { cdTl = null; ask(); } });
    tl.fromTo(pad, { y: -500, rotation: 8 }, { y: 0, rotation: 2, duration: 0.5, ease: 'back.out(1.4)' });
    sheets.forEach((s, i) => {
      // each second the top sheet rips off and falls away
      tl.to(s, { rotationX: -70, rotation: R(-30, 30), y: 900, x: R(-300, 300), opacity: 0.9, duration: 0.7, ease: 'power2.in' }, 0.5 + (i + 1) * 1.0 - 0.35)
        .add(() => ctx.shake(4), 0.5 + (i + 1) * 1.0 - 0.3);
    });
    tl.to(pad, { opacity: 0, duration: 0.15 }, '-=0.1');
  }
  function cancelAll() {
    if (cdTl) { cdTl.kill(); cdTl = null; }
    if (job) { try { job.cancel(); } catch (e) { } job = null; }
    clearTimeout(waitT);
  }
  function redo() {
    if (phase === 'result' || phase === 'asking') {
      // start over from listening
      cancelAll();
      killSearchUI();
      resetResultUI();
    }
    cancelAll();
    gsap.to(pad, { opacity: 0, duration: 0.2 });
    vol.love = ''; vol.dream = ''; S.volunteer = null;
    clearTicket(T1); clearTicket(T2);
    gsap.to([T1.wrap, T2.wrap], { scale: 1, x: 0, opacity: 1, duration: 0.3 });
    phase = 'listening';
    try { window.LISTEN && (LISTEN.resetVolunteer && LISTEN.resetVolunteer(), LISTEN.start('volunteer')); } catch (e) { }
    status('Listening', 'listening');
  }

  /* ================= searching ================= */
  const searchLayer = el('div', 'abs', world, '', 'inset:0');
  const what = el('div', 's16-what', searchLayer, 'Looking for <b>one real person</b> who could make it happen…', 'opacity:0');
  const slips = [];
  function addSlip(query) {
    const i = slips.length;
    meas.font = '500 42px Menlo';
    const qw = meas.measureText(query).width, qfs = qw > 1330 ? Math.max(26, 42 * 1330 / qw) : 42;
    const w = Math.min(1500, Math.max(760, qw * qfs / 42 + 150));
    const s = el('div', 's16-slip', searchLayer, `<div class="k">SEARCH ${i + 1}</div><div class="qq" style="font-size:${qfs}px"></div>`, `width:${w}px`);
    const qq = s.querySelector('.qq');
    const row = Math.min(i, 3);
    // older slips slide up if there are more than four
    if (i >= 4) slips.slice(-3).forEach(o => gsap.to(o.s, { y: '-=170', duration: 0.5, ease: 'power3.inOut' }));
    if (i >= 4) gsap.to(slips[i - 4].s, { opacity: 0, x: '+=300', duration: 0.4 });
    const x = 960 - w / 2 + R(-60, 60), y = 300 + row * 170;
    const o = { s, w, x, y, chips: 0 };
    slips.push(o);
    gsap.set(s, { x: -w - 200, y: y + 80, rotation: -14 });
    const typ = { n: 0 };
    gsap.timeline()
      .to(s, { x, y, rotation: R(-2.2, 2.2), duration: 0.65, ease: 'power4.out' })
      .to(typ, { n: query.length, duration: Math.min(1.6, query.length * 0.035), ease: 'none',
        onUpdate: () => { qq.innerHTML = query.slice(0, Math.round(typ.n)).replace(/&/g, '&amp;').replace(/</g, '&lt;') + '<i></i>'; },
        onComplete: () => { qq.textContent = query; } }, 0.25);
    return o;
  }
  function addChips(urls) {
    const o = slips[slips.length - 1]; if (!o) return;
    const doms = [];
    (urls || []).forEach(u => { try { const h = new URL(u).hostname.replace(/^www\./, ''); if (h && !doms.includes(h)) doms.push(h); } catch (e) { } });
    let cx = o.x + 70 + o.chips * 10;
    doms.slice(0, 3).forEach((dm, k) => {
      if (o.chips >= 4) return;
      const c = el('div', 's16-chip', searchLayer, dm);
      const cw = Math.max(140, dm.length * 11 + 60);
      const px = o.x + o.w - 40 - (o.chips + 1) * (cw + 14) + R(-10, 10);
      o.chips++;
      gsap.fromTo(c, { x: px + 200, y: o.y - 40, scale: 0.3, rotation: R(-30, 30), opacity: 0 },
        { x: px, y: o.y + 96 + R(-6, 6), scale: 1, rotation: R(-5, 5), opacity: 1, duration: 0.55, ease: 'back.out(2)', delay: k * 0.12 });
      o.chipEls = (o.chipEls || []).concat(c);
    });
  }
  function killSearchUI(animated) {
    const els = slips.map(o => o.s).concat(...slips.map(o => o.chipEls || []));
    if (animated) {
      els.forEach((e, i) => gsap.to(e, { x: '+=' + R(1500, 2200), y: '-=' + R(100, 500), rotation: R(20, 60), duration: R(0.6, 0.9), ease: 'power3.in', delay: i * 0.03, onComplete: () => e.remove() }));
    } else els.forEach(e => e.remove());
    slips.length = 0;
    gsap.to(what, { opacity: 0, duration: 0.3 });
  }
  function tickClock() {
    const s = Math.floor((Date.now() - t0) / 1000);
    clock.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  }

  function ask(opts = {}) {
    if (phase === 'asking' || phase === 'result') return;
    if (cdTl) { cdTl.kill(); cdTl = null; gsap.set(pad, { opacity: 0 }); }
    clearTimeout(waitT);
    phase = 'asking';
    try { window.LISTEN && LISTEN.stop(); } catch (e) { }
    const love = vol.love || (S.volunteer && S.volunteer.love) || '';
    const dream = vol.dream || (S.volunteer && S.volunteer.dream) || '';
    if (love) setText(T1, cap(love));
    if (dream) setText(T2, cap(dream));
    // the pile drops away, the tickets shrink to the corner, the searching begins
    Composite.remove(eng.world, floor);
    items.forEach(it => Body.setVelocity(it.b, { x: R(-2, 2), y: R(2, 8) }));
    if (T1.shown) gsap.to(T1.wrap, { x: -110, y: -52, scale: 0.5, duration: 0.8, ease: 'power3.inOut', transformOrigin: '0 0' });
    if (T2.shown) gsap.to(T2.wrap, { x: T1.shown ? 545 : -110, y: -282, scale: 0.5, duration: 0.8, ease: 'power3.inOut', transformOrigin: '0 0' });
    gsap.to(what, { opacity: 1, duration: 0.6, delay: 0.5 });
    t0 = Date.now(); tickClock();
    gsap.to(clock, { opacity: 1, duration: 0.4 });
    clearInterval(clockT); clockT = setInterval(tickClock, 250);
    ctx.onClear(() => clearInterval(clockT));
    const L = window.LIVE;
    if (!L) { showResult(null); return; }
    const useBackup = opts.backup || (!love && !dream);
    // nothing heard at all: straight to the first pre-made message (Claude needs at least one answer)
    job = L.ask({ love, dream }, { timeout: 75, backup: useBackup });
    const my = job;
    job.on('search', d => { if (job === my && phase === 'asking') addSlip(d.query || ''); })
      .on('sources', d => { if (job === my && phase === 'asking') addChips(d.urls); })
      .on('result', r => { if (job === my) showResult(r); });
  }

  /* ================= result ================= */
  const left = el('div', 's16-left', world);
  const letter = el('div', 's16-letter', world, '<div class="to">TO</div><div class="msg"></div><div class="foot"><div class="l">SEND IT TO</div><div class="c"></div></div><div class="qr"></div><div class="qrl">SCAN · SEND</div>');
  gsap.set(letter, { x: 1100, rotation: 8, opacity: 0 });
  let resultTl = null, bigQR = null;
  function resetResultUI() {
    if (resultTl) resultTl.kill();
    left.innerHTML = '';
    gsap.set(left, { y: 0, scale: 1 });
    gsap.to(letter, { x: 1100, rotation: 8, opacity: 0, duration: 0.4 });
    if (bigQR) { bigQR.remove(); bigQR = null; }
    result = null; wantBig = false; bigBusy = false;
    gsap.to(clock, { opacity: 0, duration: 0.3 });
    clearInterval(clockT);
  }
  function showResult(r) {
    if (phase === 'result') return;
    phase = 'result';
    clearInterval(clockT);
    if (!r) r = { person: 'Ask one person', role: '', why: '', contact: '', contact_url: '', message: '', url: '' };
    result = r;
    status((r.backup ? 'Backup shown: ' : 'Claude found: ') + r.person, 'result');
    killSearchUI(true);
    gsap.to(clock, { opacity: 0, duration: 0.6, delay: 1 });
    gsap.to([T1.wrap, T2.wrap], { opacity: 0, y: '-=200', duration: 0.5, ease: 'power2.in' });

    // the name, stamped
    const name = String(r.person || '').trim();
    meas.font = '900 100px Archivo';
    const nw = meas.measureText(name.toUpperCase()).width * 0.72 + 40;
    const size = Math.max(64, Math.min(190, 100 * 760 / Math.max(1, nw)));
    const role = el('div', 's16-role', left, '', 'opacity:0'); role.textContent = r.role || '';
    const why = el('div', 's16-why', left, '', 'opacity:0'); why.textContent = r.why || '';
    const mini = el('div', 's16-mini', left, '', 'opacity:0');
    mini.innerHTML = (vol.love || S.volunteer && S.volunteer.love ? '<div>I LOVE</div><p></p>' : '') + (vol.dream || S.volunteer && S.volunteer.dream ? '<div>MY CRAZIEST DREAM</div><p></p>' : '');
    const ps = mini.querySelectorAll('p');
    if (ps[0]) ps[0].textContent = cap(vol.love || S.volunteer.love);
    if (ps[1]) ps[1].textContent = cap(vol.dream || S.volunteer.dream);
    const roleY = 335 + size * 0.62;
    role.style.top = roleY + 'px';
    let rfs = 46; role.style.fontSize = rfs + 'px';
    while (role.offsetHeight > rfs * 1.1 * 2.2 && rfs > 28) { rfs -= 2; role.style.fontSize = rfs + 'px'; }
    why.style.top = (roleY + role.offsetHeight + 28) + 'px';

    // the letter
    const msg = letter.querySelector('.msg'), to = letter.querySelector('.to');
    to.textContent = 'TO: ' + name.toUpperCase();
    const text = String(r.message || '');
    let fs = 38; const boxW = 870 - 124, boxH = 600;
    meas.font = `380 ${fs}px Fraunces`;
    const fits = f => { meas.font = `380 ${f}px Fraunces`; const words = text.split(/\s+/); let lines = 1, lw = 0; const sp = meas.measureText(' ').width;
      words.forEach(w => { const ww = meas.measureText(w).width; if (lw + ww > boxW) { lines++; lw = ww + sp; } else lw += ww + sp; });
      lines += (text.match(/\n/g) || []).length; return lines * f * 1.36 <= boxH; };
    while (fs > 24 && !fits(fs)) fs -= 1;
    msg.style.fontSize = fs + 'px'; msg.style.lineHeight = '1.36';
    msg.innerHTML = '';
    letter.querySelector('.foot .c').textContent = r.contact || (r.contact_url || '').replace(/^https?:\/\/(www\.)?/, '');
    const qrBox = letter.querySelector('.qr');
    const drawQR = () => { const svg = window.LIVE && r.url ? LIVE.qrSvg(r.url) : ''; qrBox.innerHTML = svg; return svg; };
    if (!drawQR() && window.LIVE) LIVE.ensureQR().then(drawQR);
    gsap.set(qrBox, { opacity: 0, scale: 0.6 });

    const tl = resultTl = gsap.timeline({ delay: 0.5 });
    tl.add(() => { ctx.stamp(esc(name.toUpperCase()), { parent: left, x: 480, y: 300, size, rot: -5, big: true }); }, 0)
      .to(role, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, 0.55)
      .fromTo(role, { y: 30 }, { y: 0, duration: 0.6, ease: 'power3.out' }, 0.55)
      .to(why, { opacity: 1, duration: 0.6 }, 0.9)
      .to(mini, { opacity: 1, duration: 0.6 }, 1.1)
      .to(letter, { x: 0, rotation: 1.2, opacity: 1, duration: 0.85, ease: 'power4.out' }, 0.8);
    const typ = { n: 0 };
    tl.to(typ, { n: text.length, duration: wantBig ? 2.2 : Math.min(7, Math.max(3, text.length / 95)), ease: 'none',
      onUpdate: () => { msg.innerHTML = esc(text.slice(0, Math.round(typ.n))) + '<i></i>'; },
      onComplete: () => { msg.textContent = text; } }, 1.5)
      .to(qrBox, { opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(2)' })
      .add(() => { if (wantBig) showBigQR(); });
  }
  const esc = x => String(x).replace(/&/g, '&amp;').replace(/</g, '&lt;');

  let bigBusy = false;
  function showBigQR() {
    if (!result || bigQR || bigBusy) return;
    bigBusy = true;
    if (resultTl && resultTl.progress() < 1) { resultTl.progress(1); }
    const svg = window.LIVE && result.url ? LIVE.qrSvg(result.url) : '';
    bigQR = el('div', 'abs', world, '', 'inset:0;pointer-events:none');
    const box = el('div', 's16-big', bigQR, svg);
    const scan = el('div', 's16-scan', bigQR, 'Scan it. <b>Send it.</b>');
    // the left column makes room: name and role move up and shrink
    gsap.to(left, { y: -90, scale: 0.62, transformOrigin: '480px 0', duration: 0.7, ease: 'power3.inOut' });
    gsap.to(left.querySelectorAll('.s16-why,.s16-mini'), { opacity: 0, duration: 0.3 });
    const qb = letter.querySelector('.qr').getBoundingClientRect();
    gsap.fromTo(box, { x: 860, y: 520, scale: 0.34, rotation: 6 }, { x: 0, y: 0, scale: 1, rotation: -1.5, duration: 0.9, ease: 'power4.out', delay: 0.1 });
    gsap.fromTo(scan, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out', delay: 0.7 });
    gsap.to(letter.querySelector('.qr'), { opacity: 0.25, duration: 0.4 });
  }

  /* ================= events ================= */
  const offs = [];
  const sub = (n, f) => { if (D && typeof D.on === 'function') { const off = D.on(n, f); if (typeof off === 'function') offs.push(off); } };
  ctx.onClear(() => { offs.forEach(f => { try { f(); } catch (e) { } }); cancelAll(); clearInterval(clockT); try { window.LISTEN && LISTEN.mode === 'volunteer' && LISTEN.stop(); } catch (e) { } });
  sub('volunteer', d => onVolunteer(d));
  sub('live-redo', () => redo());
  sub('live-backup', () => {
    if (phase === 'asking' && job) job.backup('remote');
    else if (phase !== 'result') ask({ backup: true });
  });
  sub('live-go', () => ask());

  /* ================= intro: the envelope opens, the tickets spill back out ================= */
  function intro() {
    let words = S.loves.slice(0, 26);
    if (!words.length) words = ['Football', 'Music', 'Drawing', 'Gaming', 'Cooking', 'Dance'];
    const tl = gsap.timeline();
    tl.to(env, { y: 0, rotation: 0, duration: 0.85, ease: 'power3.out' })
      .to(stk, { x: 380, y: -620, rotation: 200, scale: 0.7, duration: 0.7, ease: 'power2.in' }, '+=0.15')
      .to(fl, { rotationX: 90, duration: 0.22, ease: 'power2.in' }, '-=0.35')
      .add(() => gsap.set(flw, { zIndex: 0 }))
      .to(fl, { rotationX: 178, duration: 0.35, ease: 'power2.out' })
      .add(() => {
        ctx.shake(10);
        words.forEach((w, i) => {
          const it = loveTicket(w, i + 1, 960 + R(-260, 260), 640 + R(-30, 30));
          Body.setVelocity(it.b, { x: R(-14, 14), y: R(-21, -13) });
          Body.setAngularVelocity(it.b, R(-0.04, 0.04));
        });
      }, '-=0.15')
      .to(env, { y: 1500, rotation: -3, duration: 0.8, ease: 'power3.in' }, '+=0.35')
      .set(env, { display: 'none' });
  }

  return [
    {
      cue: 'Remember the things you told me you love?', hold: 14, run() {
        intro();
        phase = 'listening';
        if (S.volunteer && (S.volunteer.love || S.volunteer.dream)) later(1.4, () => onVolunteer(Object.assign({ partial: true }, S.volunteer)));
        try { window.LISTEN && LISTEN.start('volunteer'); } catch (e) { }
        status('Listening', 'listening');
        if (window.LIVE) LIVE.health(true);   // fresh sign-in check while the volunteer walks up
      }
    },
    {
      cue: 'So your craziest dream is', hold: 22, run() {
        if (phase === 'countdown' || phase === 'asking' || phase === 'result') return;
        // manual trigger: give the mic a few seconds to catch the dream, then go with what we have
        const go = () => {
          if (phase === 'asking' || phase === 'result') return;
          const sv = S.volunteer || {};
          if (!vol.love && sv.love) vol.love = sv.love;
          if (!vol.dream && sv.dream) vol.dream = sv.dream;
          ask();
        };
        if (vol.love && vol.dream) { startCountdown(); return; }
        const until = Date.now() + 7000;
        const poll = () => {
          if (phase !== 'listening' && phase !== 'idle') return;
          if (vol.love && vol.dream) return startCountdown();
          if (Date.now() > until) return go();
          waitT = setTimeout(poll, 250);
        };
        poll();
      }
    },
    {
      cue: "That's a real person", hold: 10, run() {
        wantBig = true;
        if (phase === 'result' && result) { showBigQR(); return; }
        // hard stop: whatever is happening, show a message now
        if (phase === 'asking' && job) { job.backup('hard-stop'); return; }
        ask({ backup: !(vol.love || vol.dream) });
        if (job) job.backup('hard-stop');
      }
    }
  ];
});
