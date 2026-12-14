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
.s16-t .lab{position:absolute;left:20px;top:10px;font:800 17px Archivo;letter-spacing:.14em;color:var(--red)}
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

.s16-hl{position:absolute;left:0;right:0;top:150px;text-align:center;pointer-events:none;z-index:2}
.s16-hl b{display:inline-block;font:900 230px/.9 Archivo;font-stretch:64%;letter-spacing:-.005em;color:#1C1A16}
.s16-hl i{display:block;margin-top:14px;font:italic 500 104px/1 'Bodoni Moda';color:#D33A2C}
.s16-res{position:absolute;left:104px;top:86px;right:0;bottom:0;background:#FAF9F5;z-index:5;perspective:2000px}
.s16-res .lft{position:absolute;left:60px;top:30px;width:700px;bottom:40px}
.s16-res .hd{display:flex;align-items:center;gap:22px;font:500 46px/1 Archivo;color:#5E5D59}
.s16-res .nm{margin-top:36px;font:600 118px/1.02 'Source Serif',serif;letter-spacing:-.025em;color:#141413}
.s16-res .ro{margin-top:22px;font:italic 400 50px/1.15 'Source Serif',serif;color:#3D3D3A}
.s16-res .wy{margin-top:22px;font:400 40px/1.3 Archivo;color:#5E5D59}
.s16-res .art{position:absolute;left:800px;right:36px;top:24px;bottom:34px;background:#fff;border-radius:28px;border:2px solid rgba(31,30,29,.12);
  box-shadow:0 30px 60px rgba(60,40,20,.14)}
.s16-res .ah{display:flex;align-items:center;gap:16px;padding:26px 34px;border-bottom:2px solid rgba(31,30,29,.08);font:600 42px/1.1 Archivo;color:#141413}
.s16-res .ah .at{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.s16-res .ah .ic{flex:none;width:46px;height:56px;border-radius:8px;background:#F0EEE6;box-shadow:inset 0 0 0 2px rgba(31,30,29,.12)}
.s16-res .msg{position:absolute;left:38px;right:38px;top:124px;height:660px;overflow:hidden;font:400 44px/1.34 'Source Serif',serif;color:#141413;white-space:pre-wrap}
.s16-res .msg i{display:inline-block;width:4px;height:.9em;background:#D97757;margin-left:3px;vertical-align:-.1em;animation:s16blink .6s steps(1) infinite}
.s16-res .ft{position:absolute;left:0;right:0;bottom:0;height:230px;display:flex;align-items:center;gap:28px}
.s16-res .ct{flex:1;font:500 32px/1.25 Archivo;color:#3D3D3A;overflow:hidden;max-height:220px}
.s16-res .ct b{display:block;font:700 40px/1.2 Archivo;color:#C96442;margin-bottom:6px}
.s16-res .qr{flex:none;width:330px;height:200px;background:#fff;border-radius:18px;padding:22px 24px;box-sizing:border-box;box-shadow:0 0 0 3px #D97757}
.s16-res .qr .k{font:700 22px/1 Archivo;letter-spacing:.2em;color:#C96442}
.s16-res .qr .h{margin-top:14px;font:800 40px/1 Archivo;font-stretch:80%;color:#141413}
.s16-res .qr .a{font:900 84px/1 Archivo;font-stretch:72%;color:#C96442}
.s16-bigw{position:absolute;left:1070px;top:60px;width:820px;height:980px;z-index:60;pointer-events:none}
.s16-lap{position:absolute;left:30px;top:20px;width:760px;height:560px;filter:drop-shadow(0 50px 60px rgba(40,25,10,.4))}
.s16-lap .scr{position:absolute;left:40px;top:0;width:680px;height:470px;background:#1C1A16;border-radius:30px 30px 8px 8px;padding:24px 24px 30px;box-sizing:border-box}
.s16-lap .win{position:relative;width:100%;height:100%;background:#EFE7D6;border-radius:10px;overflow:hidden}
.s16-lap .bar{display:flex;align-items:center;gap:10px;height:62px;padding:0 16px;background:#fff;border-bottom:2px solid rgba(31,30,29,.12)}
.s16-lap .bar i{width:14px;height:14px;border-radius:50%;background:#e2dccf}
.s16-lap .bar span{flex:1;margin-left:10px;height:42px;border-radius:21px;background:#F0EEE6;display:flex;align-items:center;padding:0 20px;font:700 28px/1 Archivo;color:#141413;white-space:nowrap}
.s16-lap .bar span b{color:#C96442;font-weight:900}
.s16-lap .bar span u{display:inline-block;width:3px;height:30px;background:#C96442;margin-left:3px;text-decoration:none;animation:s16blink .6s steps(1) infinite}
.s16-lap .pg{position:absolute;left:60px;right:60px;top:92px;bottom:20px;background:#FBF6EA;border-radius:6px;padding:26px 30px;box-shadow:0 14px 24px rgba(60,40,10,.18)}
.s16-lap .pg .k{font:700 18px/1 Archivo;letter-spacing:.24em;color:#D33A2C}
.s16-lap .pg .w{margin-top:10px;font:600 46px/1.05 'Source Serif',serif;color:#141413;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.s16-lap .pg .ln{height:12px;border-radius:6px;background:#ddd3c0;margin-top:16px}
.s16-lap .pg .bt{position:absolute;left:30px;bottom:22px;padding:12px 22px;border-radius:12px;background:#1C1A16;color:#FBF6EA;font:700 24px/1 Archivo}
.s16-lap .base{position:absolute;left:0;right:0;top:470px;height:34px;background:linear-gradient(#d9d3c6,#b9b2a3);border-radius:4px 4px 26px 26px}
.s16-lap .base:after{content:"";position:absolute;left:50%;top:0;width:130px;height:12px;margin-left:-65px;background:#a39c8e;border-radius:0 0 10px 10px}
.s16-url{position:absolute;left:0;right:0;top:545px;text-align:center;white-space:nowrap;font:900 124px/1 Archivo;font-stretch:70%;color:#141413;text-shadow:0 0 30px #EFE7D6}
.s16-alt{position:absolute;left:0;right:0;top:700px;text-align:center;font:700 30px/1 Archivo;letter-spacing:.04em;color:#5E5D59}
.s16-url b{color:#C96442;font-weight:900}
.s16-lapk{position:absolute;left:0;right:0;top:520px;text-align:center;font:700 30px/1 Archivo;letter-spacing:.24em;color:#C96442}
.s16-bigw .s16-big{position:absolute;left:40px;top:0;width:660px;height:660px;background:#fff;border-radius:34px;padding:40px;box-sizing:border-box;
  box-shadow:0 60px 100px rgba(40,25,10,.4),0 0 0 6px #D97757}
.s16-bigw .s16-big svg{width:100%;height:100%;display:block}
.s16-bigw .s16-scan{position:absolute;left:0;right:0;top:770px;white-space:nowrap;text-align:center;font:500 96px/1 'Bodoni Moda',serif;letter-spacing:-.03em;color:#1C1A16;text-shadow:0 0 30px #EFE7D6}
.s16-bigw .s16-scan b{font-weight:500;font-style:italic;color:#C96442}
.s16-vt .lab{font-size:46px !important;top:22px !important}
.s16-vt .stub{font:700 34px Archivo !important}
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
    let fs = 54; meas.font = `420 ${fs}px Fraunces`;
    let tw = meas.measureText(word).width;
    if (tw > 420) { fs = Math.max(30, fs * 420 / tw); meas.font = `420 ${fs}px Fraunces`; tw = meas.measureText(word).width; }
    const w = Math.round(Math.max(240, tw + 18 + 64 + 34)), h = 104;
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
  const clock = el('div', 's16-clock', world, '', 'display:none');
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
    hideHL();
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
  let cdTl = null, job = null, result = null, wantBig = false, t0 = 0, clockT = null, waitT = null, hardT = null;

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
    ctx.later(0.7, showHL);
  }

  /* ================= searching: the real Claude app, working ================= */
  const cwL = el('div', 'abs', world, '', 'inset:0;z-index:30;pointer-events:none');
  let thinkRow = null, cw = null, cwReady = false, pend = [], curTool = null, nSearch = 0, clockT2 = null, resEl = null;
  function whenReady(fn) { if (cwReady) fn(); else pend.push(fn); }
  function promptFor(love, dream) {
    const a = [];
    if (love) a.push('I love ' + love.replace(/[.!]+$/, '') + '.');
    if (dream) a.push('My craziest dream: ' + dream.replace(/[.!]+$/, '') + '.');
    a.push('Find one real person who could help, and write my message to them.');
    return a.join(' ');
  }
  function openClaude(love, dream) {
    cwReady = false; pend = []; curTool = null; nSearch = 0;
    cw = D.claudeWindow(ctx, { parent: cwL, x: 100, y: 64, w: 1720, h: 960, greeting: 'Good morning, Nido' });
    const me = cw;
    const txt = promptFor(love, dream);
    const tl = gsap.timeline();
    tl.add(cw.enter('swing'), 0)
      .fromTo(ctx.camF, { scale: 1.08 }, { scale: 1, duration: 1.2, ease: 'power3.out' }, 0)
      .add(cw.typePrompt(txt, { dur: 1.3, size: txt.length > 120 ? 50 : 56 }), 0.75)
      .add(() => { if (cw === me) cw.send(); }, 2.2)
      .add(() => { if (cw !== me) return; cwReady = true; cw.busy(true); thinkRow = cw.think('Thinking'); const q = pend; pend = []; q.forEach(f => { try { f(); } catch (e) { console.error(e); } }); }, 2.9);
    // the two tickets fly into the composer
    [T1, T2].forEach((t, i) => { if (t.shown) gsap.to(t.wrap, { x: 330 + i * 40, y: 640 - t.top, scale: 0.18, opacity: 0, duration: 0.8, ease: 'power3.in', delay: 0.35 + i * 0.1 }); });
  }
  function addSlip(query) {
    whenReady(() => {
      if (!cw || phase !== 'asking') return;
      if (thinkRow) { thinkRow.stop(); thinkRow = null; }
      if (curTool) curTool.done('Searched the web');
      nSearch++;
      curTool = cw.tool('Searching the web', [], { query: query || '…', maxChips: 3 });
      ctx.shake(3);
    });
  }
  function addChips(urls) {
    whenReady(() => { if (curTool && phase === 'asking') curTool.chips(urls || [], 3); });
  }
  function killSearchUI(animated) {
    pend = []; curTool = null; thinkRow = null;
    if (!cw) return;
    const old = cw; cw = null; cwReady = false;
    if (animated) gsap.to(old.root, { y: 1200, rotation: -5, duration: 0.6, ease: 'power3.in', onComplete: () => { old.kill(); old.root.remove(); } });
    else { old.kill(); old.root.remove(); }
  }
  function tickClock() { }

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
    // the pile drops away, the tickets fly into Claude, the searching begins
    Composite.remove(eng.world, floor);
    items.forEach(it => Body.setVelocity(it.b, { x: R(-2, 2), y: R(2, 8) }));
    t0 = Date.now();
    hideHL();
    killSearchUI(false);
    openClaude(love, dream);
    const L = window.LIVE;
    if (!L) { showResult(null); return; }
    const useBackup = opts.backup || (!love && !dream);
    // nothing heard at all: straight to the first pre-made message (Claude needs at least one answer)
    job = L.ask({ love, dream }, { timeout: 75, backup: useBackup });
    const my = job;
    job.on('search', d => { if (job === my && phase === 'asking') addSlip(d.query || ''); })
      .on('sources', d => { if (job === my && phase === 'asking') addChips(d.urls); })
      .on('result', r => { if (job === my) whenReady(() => { if (job === my) showResult(r); }); });
  }

  /* ================= result: Claude's answer + the message as an artifact with a QR ================= */
  let resultTl = null, bigQR = null;
  function resetResultUI() {
    if (resultTl) resultTl.kill();
    if (resEl) { resEl.remove(); resEl = null; }
    if (bigQR) { bigQR.remove(); bigQR = null; }
    result = null; wantBig = false; bigBusy = false;
    clearInterval(clockT);
  }
  const hideContact = s => /\S+@\S+\.\S+/.test(s) || /\+?\d[\d\s().-]{7,}\d/.test(s);
  function fitText(node, maxFs, minFs, maxH) {
    let f = maxFs; node.style.fontSize = f + 'px';
    while (f > minFs && node.scrollHeight > maxH) { f -= 2; node.style.fontSize = f + 'px'; }
    return f;
  }
  function showResult(r) {
    if (phase === 'result') return;
    phase = 'result';
    clearTimeout(hardT);
    clearInterval(clockT);
    if (!r) r = { person: 'Ask one person', role: '', why: '', contact: '', contact_url: '', message: '', url: '' };
    result = r;
    status((r.backup ? 'Backup shown: ' : 'Claude found: ') + r.person, 'result');
    if (!cw) openClaude(vol.love, vol.dream);
    if (thinkRow) { thinkRow.stop(); thinkRow = null; }
    if (curTool) { curTool.done(nSearch > 1 ? 'Searched the web · ' + nSearch + ' searches' : 'Searched the web'); curTool = null; }
    cw.busy(false);
    gsap.to([T1.wrap, T2.wrap], { opacity: 0, duration: 0.3 });
    const name = String(r.person || '').trim();
    const text = String(r.message || '');
    const contact = r.contact && !hideContact(r.contact) ? r.contact : '';
    // the answer view sits inside the Claude window (chat on the left, the message as an artifact on the right)
    resEl = el('div', 's16-res', cw.win, `
      <div class="lft"><div class="hd">${D.claudeSpark ? D.claudeSpark(64) : ''}<span>Found your person</span></div>
        <div class="nm"></div><div class="ro"></div><div class="wy"></div>
        <div class="ft"><div class="qr"></div><div class="ct"></div></div></div>
      <div class="art"><div class="ah"><span class="ic"></span><span class="at"></span></div>
        <div class="msg"></div></div>`);
    const nm = resEl.querySelector('.nm'), ro = resEl.querySelector('.ro'), wy = resEl.querySelector('.wy');
    const art = resEl.querySelector('.art'), msg = resEl.querySelector('.msg'), qrBox = resEl.querySelector('.qr');
    nm.textContent = name; ro.textContent = r.role || ''; wy.textContent = r.why || '';
    resEl.querySelector('.at').textContent = 'Message to ' + name;
    resEl.querySelector('.ct').innerHTML = contact ? '<b>Send it to</b>' + esc(contact) : '<b>Open it on your laptop</b>';
    if (window.CLASS) { try { CLASS.publishLive(r, vol); } catch (e) { } }
    // fit everything (left column 700 px wide)
    fitText(nm, 118, 56, 250);
    const nmH = nm.offsetHeight;
    fitText(ro, 50, 36, 130);
    const left = 790 - 100 - nmH - ro.offsetHeight - 60 - 250;
    if (left > 90) fitText(wy, 38, 30, left); else wy.style.display = 'none';
    msg.textContent = text;
    const mfs = fitText(msg, 46, 28, 660);
    msg.innerHTML = '';
    qrBox.innerHTML = '<div class="k">ON YOUR LAPTOP</div><div class="h">is.gd/</div><div class="a">nidoask</div>';
    gsap.set(qrBox, { opacity: 0, scale: 0.6 });

    const tl = resultTl = gsap.timeline({ delay: 0.3 });
    tl.fromTo(resEl, { opacity: 0 }, { opacity: 1, duration: 0.35 }, 0)
      .fromTo(resEl.querySelector('.lft .hd'), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' }, 0.1)
      .fromTo(nm, { opacity: 0, scale: 1.5, y: 30 }, { opacity: 1, scale: 1, y: 0, duration: 0.45, ease: 'power4.in', transformOrigin: '0 50%' }, 0.3)
      .add(() => ctx.shake(22), 0.75)
      .fromTo(ro, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, 0.9)
      .fromTo(wy, { opacity: 0 }, { opacity: 1, duration: 0.6 }, 1.2)
      .fromTo(art, { x: 900, rotationY: -40, opacity: 0 }, { x: 0, rotationY: 0, opacity: 1, duration: 0.9, ease: 'power4.out' }, 0.9);
    const typ = { n: 0 };
    tl.to(typ, { n: text.length, duration: wantBig ? 2.0 : Math.min(7, Math.max(3, text.length / 90)), ease: 'none',
      onUpdate: () => { msg.innerHTML = esc(text.slice(0, Math.round(typ.n))) + '<i></i>'; },
      onComplete: () => { msg.textContent = text; } }, 1.6)
      .to(qrBox, { opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(2)' })
      .add(() => { if (wantBig) showBigQR(); });
  }
  const esc = x => String(x).replace(/&/g, '&amp;').replace(/</g, '&lt;');

  let bigBusy = false;
  function showBigQR() {
    if (!result || bigQR || bigBusy) return;
    bigBusy = true;
    if (resultTl && resultTl.progress() < 1) { resultTl.progress(1); }
    bigQR = el('div', 's16-bigw', world, '');
    const lap = el('div', 's16-lap', bigQR, `<div class="scr"><div class="win">
        <div class="bar"><i></i><i></i><i></i><span class="ty"></span></div>
        <div class="pg"><div class="k">MESSAGE TO</div><div class="w"></div><div class="ln"></div><div class="ln"></div><div class="ln" style="width:62%"></div><div class="bt">Copy message</div></div>
      </div></div><div class="base"></div>`);
    lap.querySelector('.w').textContent = String(result.person || '');
    el('div', 's16-url', bigQR, 'is.gd/<b>nidoask</b>');
    el('div', 's16-alt', bigQR, 'or ryrycd.github.io/ask');
    el('div', 's16-scan', bigQR, 'Open it. <b>Send it.</b>');
    const ty = lap.querySelector('.ty'), pg = lap.querySelector('.pg'), URL_T = 'is.gd/nidoask', tyo = { n: 0 };
    gsap.set(pg, { opacity: 0, y: 40 });
    gsap.to(tyo, { n: URL_T.length, duration: 1.1, delay: 0.6, ease: 'none', onUpdate: () => {
      const k = Math.round(tyo.n), t = URL_T.slice(0, k);
      ty.innerHTML = (k > 6 ? esc(t.slice(0, 6)) + '<b>' + esc(t.slice(6)) + '</b>' : esc(t)) + '<u></u>'; } });
    gsap.to(pg, { opacity: 1, y: 0, duration: 0.6, delay: 1.9, ease: 'back.out(1.6)' });
    const qb = resEl && resEl.querySelector('.qr');
    gsap.fromTo(bigQR, { x: 300, y: 380, scale: 0.4, rotation: 8, opacity: 0 }, { x: 0, y: 0, scale: 1, rotation: -2, opacity: 1, duration: 0.9, ease: 'power4.out' });
    if (qb) gsap.to(qb, { opacity: 0.2, duration: 0.4 });
    if (cw) gsap.to(cw.root, { x: -60, scale: 0.6, transformOrigin: '0% 50%', duration: 0.9, ease: 'power3.inOut' });
    gsap.to(bigQR, { y: -12, rotation: -1, duration: 2.4, yoyo: true, repeat: -1, ease: 'sine.inOut', delay: 1 });
  }

  /* ================= events ================= */
  const offs = [];
  const sub = (n, f) => { if (D && typeof D.on === 'function') { const off = D.on(n, f); if (typeof off === 'function') offs.push(off); } };
  ctx.onClear(() => { clearTimeout(hardT); offs.forEach(f => { try { f(); } catch (e) { } }); cancelAll(); clearInterval(clockT); try { window.LISTEN && LISTEN.mode === 'volunteer' && LISTEN.stop(); } catch (e) { } });
  sub('volunteer', d => onVolunteer(d));
  sub('live-redo', () => redo());
  sub('live-backup', () => {
    if (phase === 'asking' && job) job.backup('remote');
    else if (phase !== 'result') ask({ backup: true });
  });
  sub('live-go', () => ask());

  /* ================= intro: the envelope opens, the tickets spill back out ================= */
  /* the big ask while the volunteer walks up */
  const hl = el('div', 's16-hl', world, '<b>One volunteer.</b><i>with a crazy dream</i>', 'opacity:0');
  let hlOn = false, hlFloat = null;
  function showHL() {
    if (hlOn || T1.shown || T2.shown || phase === 'asking' || phase === 'result') return;
    hlOn = true;
    gsap.timeline()
      .fromTo(hl.firstChild, { scale: 2.4, opacity: 0, rotation: -6 }, { scale: 1, opacity: 1, rotation: -2, duration: 0.32, ease: 'power4.in' })
      .add(() => ctx.shake(30))
      .fromTo(hl.lastChild, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '+=0.15');
    gsap.set(hl, { opacity: 1 });
    hlFloat = gsap.to(hl, { y: -14, rotation: 0.6, duration: 2.6, yoyo: true, repeat: -1, ease: 'sine.inOut' });
  }
  function hideHL() {
    if (!hlOn) return; hlOn = false;
    if (hlFloat) hlFloat.kill();
    gsap.to(hl, { opacity: 0, y: -200, scale: 0.8, duration: 0.4, ease: 'power3.in' });
  }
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
        ctx.at(3.0, showHL);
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
        // Claude is still working: let it finish (it shows up by itself, big). Only after 50 s from the start does the
        // backup take over. (Session 1: this tap came 2 s into the search and forced the backup.)
        const holdOn = () => {
          const my = job;
          clearTimeout(hardT);
          hardT = setTimeout(() => { if (job === my && phase === 'asking') job.backup('hard-stop'); }, Math.max(0, 50000 - (Date.now() - t0)));
          status('Claude is still searching: the answer comes up by itself', 'asking');
        };
        if (phase === 'asking' && job) { holdOn(); return; }
        const heard = !!(vol.love || vol.dream || (S.volunteer && (S.volunteer.love || S.volunteer.dream)));
        ask({ backup: !heard });
        if (job && heard) holdOn();
        else if (job) job.backup('hard-stop');
      }
    }
  ];
});
