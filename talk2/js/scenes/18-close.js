/* 18 — CLOSE: the ticket stub (ryrycd.github.io/ask, for laptops) tears off and flies at the camera; "Go be crazy." with paper confetti from the whole talk. */
(() => {
  const R = gsap.utils.random;
  const css = `
  .s18-body{position:absolute;left:660px;top:80px;width:600px;height:580px;background:#FBF6EA;border-radius:24px 24px 0 0;
    -webkit-mask:radial-gradient(circle at 50% 100%,#0000 9px,#000 9.5px) bottom/30px 100% repeat-x;
    box-shadow:0 30px 44px rgba(60,40,10,.18)}
  .s18-body .a{position:absolute;left:56px;top:50px;font:700 26px Inter;letter-spacing:.3em;color:#D33A2C}
  .s18-body .b{position:absolute;left:50px;top:118px;font:400 170px/.9 Fraunces;font-variation-settings:"opsz" 144;letter-spacing:-.05em;color:#1C1A16}
  .s18-body .b i{font-weight:300;color:#D33A2C}
  .s18-body .c{position:absolute;left:56px;bottom:56px;font:600 26px Inter;letter-spacing:.26em;color:#8E8574}
  .s18-wrap{position:absolute;left:80px;top:40px;width:1760px;height:1000px;filter:drop-shadow(0 40px 50px rgba(60,40,10,.22)) drop-shadow(0 5px 8px rgba(60,40,10,.12))}
  .s18-card{position:absolute;inset:0;background:#FBF6EA;border-radius:0 0 40px 40px;
    -webkit-mask:radial-gradient(circle at 50% 0,#0000 26px,#000 27px) top/88px 100% repeat-x}
  .s18-qr{position:absolute;left:70px;top:70px;width:860px;height:860px;background:#1C1A16;border-radius:22px;overflow:hidden}
  .s18-qr .k{position:absolute;left:70px;top:84px;font:700 40px/1 Archivo;letter-spacing:.22em;color:#F6D9CF}
  .s18-qr .h{position:absolute;left:62px;top:180px;font:900 190px/1 Archivo;font-stretch:72%;color:#FBF6EA;white-space:nowrap}
  .s18-qr .a{position:absolute;left:50px;top:360px;font:900 246px/1 Archivo;font-stretch:64%;letter-spacing:-.01em;color:#FF6B57;white-space:nowrap}
  .s18-qr .o{position:absolute;left:70px;top:650px;font:700 34px/1 Archivo;color:#b9ad95}
  .s18-qr .b{position:absolute;left:70px;bottom:74px;right:70px;display:flex;gap:16px}
  .s18-qr .b span{flex:1;padding:18px 0 14px;border:3px solid #FBF6EA;border-radius:16px;text-align:center;font:800 34px/1 Archivo;font-stretch:80%;color:#FBF6EA}
  .s18-tx{position:absolute;left:1010px;top:120px;width:700px}
  .s18-tx .t{font:900 150px/.86 Archivo;font-stretch:72%;letter-spacing:.005em;color:#1C1A16;text-transform:uppercase}
  .s18-tx .t em{font-style:normal;color:#D33A2C}
  .s18-tx .u{margin-top:56px;font:800 68px Archivo;font-stretch:78%;color:#1C1A16;letter-spacing:.005em}
  .s18-tx .v{margin-top:18px;font:600 34px Archivo;letter-spacing:.06em;color:#8E8574}
  .s18-go{position:absolute;left:110px;top:120px;font:400 290px/.86 Fraunces;font-variation-settings:"opsz" 144;letter-spacing:-.055em;color:#1C1A16;z-index:25;text-shadow:0 0 40px #EFE7D6,0 0 18px #EFE7D6}
  .s18-go i{font-weight:300;color:#D33A2C}
  .s18-go span{display:inline-block;margin-right:.18em}
  .s18-cf{position:absolute;left:0;top:0;will-change:transform;backface-visibility:visible}
  .s18-cf.tk{width:84px;height:36px;background:#FBF6EA;border-radius:4px;box-shadow:inset -18px 0 0 #F6D9CF}
  .s18-cf.tk:after{content:"";position:absolute;left:10px;top:12px;width:34px;height:6px;border-radius:3px;background:#1C1A16;opacity:.75}
  .s18-cf.rc{width:34px;height:88px;background:repeating-linear-gradient(#fffdf7 0 9px,#d8cfbe 9px 11px);border-radius:2px}
  .s18-cf.ev{width:64px;height:42px;background:linear-gradient(32deg,transparent 48%,rgba(110,90,60,.35) 49%,transparent 51%),linear-gradient(-32deg,transparent 48%,rgba(110,90,60,.35) 49%,transparent 51%),#F7F0E1;background-size:50% 100%,50% 100%,auto;background-position:0 0,100% 0,0 0;background-repeat:no-repeat;border-radius:3px}
  .s18-cf.pl{width:54px;height:62px;background:#fff;padding:5px 5px 14px}
  .s18-cf.pl div{width:100%;height:100%;background-size:cover;background-position:center}
  .s18-cf.no{width:58px;height:44px;background:#FBF6EA;border-radius:3px;color:#D33A2C;font:900 22px/44px Archivo;font-stretch:72%;text-align:center}
  .s18-cf.rd{width:22px;height:30px;background:#D33A2C;border-radius:2px}
  `;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  const PH = ['img/s10/tiki-dock-hero-wa.jpg', 'img/s12/plane-cabin-all-seven.jpg', 'img/s12/car-selfie-all-seven.jpg', 'img/raffle-winner.jpg', 'img/class-at-taste-of-asia-buffet.jpg', 'img/s10/tiki-rail-closeup.jpg'];

  DECK.addScene('Close', c => {
    let cur = [];
    const settle = () => { const a = cur; cur = []; a.forEach(t => { try { t.progress(1); } catch (e) { } }); };
    const T = o => { const t = gsap.timeline(o); cur.push(t); return t; };

    const body = c.el('div', 's18-body', c.world,
      `<div class="a">ADMIT ONE</div><div class="b">Just<br><i>ask.</i></div><div class="c">SEND YOURS TONIGHT</div>`, 'opacity:0');
    const wrap = c.el('div', 's18-wrap', c.world,
      `<div class="s18-card">
         <div class="s18-qr"><div class="k">ON YOUR LAPTOP</div><div class="h">is.gd/</div><div class="a">nidoask</div><div class="o">or ryrycd.github.io/ask</div>
           <div class="b"><span>WhatsApp</span><span>iMessage</span><span>LinkedIn</span></div></div>
         <div class="s18-tx"><div class="t">Tell me<br>when they<br><em>say yes.</em></div>
           <div class="u">is.gd/nidoask</div><div class="v">Tap <b style="color:#D33A2C">Tell Ryan</b> at the bottom</div></div>
       </div>`, 'opacity:0;z-index:30');
    // the stub sits under the body at 600px wide (scale 600/1760), centred at y = 660 + 170
    const S0 = 600 / 1760;
    gsap.set(wrap, { scale: S0, y: 830 - 540, transformOrigin: '50% 50%' });

    const go = c.el('div', 's18-go', c.world, '<span>Go</span> <span>be</span><br><span><i>crazy.</i></span>', 'opacity:0');
    const goW = [...go.querySelectorAll('span')];
    /* paper confetti on a canvas: tickets, receipts, envelopes, polaroids, NO/YES slips, red bits */
    const cv = c.el('canvas', 'abs', c.world, '', 'left:0;top:0;width:1920px;height:1080px;z-index:20;pointer-events:none');
    cv.width = 1920; cv.height = 1080;
    const g = cv.getContext('2d');
    const imgs = PH.map(src => { const im = new Image(); im.src = src; return im; });
    function spr(w, h, draw) {
      const s = document.createElement('canvas'); s.width = w * 2; s.height = h * 2;
      const x = s.getContext('2d'); x.scale(2, 2); draw(x, w, h); return s;
    }
    const rr = (x, X, Y, w, h, r) => { x.beginPath(); x.roundRect(X, Y, w, h, r); };
    function makeSprites() {
      const out = [];
      const tk = (red) => spr(84, 36, (x, w, h) => { rr(x, 0, 0, w, h, 4); x.fillStyle = red ? '#F6D9CF' : '#FBF6EA'; x.fill();
        x.fillStyle = red ? '#D33A2C' : '#F6D9CF'; x.fillRect(w - 18, 0, 18, h); x.fillStyle = '#1C1A16'; x.globalAlpha = .75; rr(x, 10, 12, 34, 6, 3); x.fill(); x.globalAlpha = 1;
        x.setLineDash([2, 3]); x.strokeStyle = '#cdbfa4'; x.beginPath(); x.moveTo(w - 19, 3); x.lineTo(w - 19, h - 3); x.stroke(); });
      const rc = () => spr(34, 88, (x, w, h) => { x.fillStyle = '#fffdf7'; x.fillRect(0, 0, w, h); x.fillStyle = '#d8cfbe'; for (let y = 10; y < h - 6; y += 11) x.fillRect(4, y, w - 8 - (y % 3) * 4, 2); });
      const ev = () => spr(64, 42, (x, w, h) => { rr(x, 0, 0, w, h, 3); x.fillStyle = '#F7F0E1'; x.fill(); x.strokeStyle = 'rgba(110,90,60,.35)'; x.lineWidth = 1.5;
        x.beginPath(); x.moveTo(2, 2); x.lineTo(w / 2, h * .62); x.lineTo(w - 2, 2); x.stroke(); x.fillStyle = '#D33A2C'; x.fillRect(w - 14, 5, 8, 10); });
      const sl = (t) => spr(58, 44, (x, w, h) => { rr(x, 0, 0, w, h, 3); x.fillStyle = '#FBF6EA'; x.fill(); x.strokeStyle = '#D33A2C'; x.lineWidth = 2.5; rr(x, 6, 7, w - 12, h - 14, 3); x.stroke();
        x.fillStyle = '#D33A2C'; x.font = '900 20px Archivo'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(t, w / 2, h / 2 + 1); });
      const rd = () => spr(22, 30, (x, w, h) => { x.fillStyle = '#D33A2C'; x.fillRect(0, 0, w, h); });
      const pl = (im) => spr(54, 62, (x, w, h) => { x.fillStyle = '#fff'; x.fillRect(0, 0, w, h);
        if (im.complete && im.naturalWidth) { const k = Math.max(44 / im.naturalWidth, 44 / im.naturalHeight), iw = im.naturalWidth * k, ih = im.naturalHeight * k;
          x.save(); x.beginPath(); x.rect(5, 5, 44, 44); x.clip(); x.drawImage(im, 5 + (44 - iw) / 2, 5 + (44 - ih) / 2, iw, ih); x.restore(); } else { x.fillStyle = '#8E8574'; x.fillRect(5, 5, 44, 44); } });
      out.push(tk(0), tk(0), tk(1), rc(), ev(), ev(), sl('NO'), sl('YES'), rd(), rd(), rd());
      imgs.forEach(im => out.push(pl(im)));
      return out;
    }
    let parts = [], rafC = 0, lastC = 0, aliveC = true;
    c.onClear(() => { aliveC = false; cancelAnimationFrame(rafC); });
    function confetti() {
      const SP = makeSprites();
      for (let i = 0; i < 180; i++) {
        const burst = i < 130, left = i % 2 === 0;
        parts.push({
          s: SP[i % SP.length], x: burst ? (left ? R(-40, 120) : R(1800, 1960)) : R(0, 1920), y: burst ? R(1090, 1180) : R(-900, -40),
          vx: burst ? (left ? R(4, 19) : R(-19, -4)) : R(-1, 1), vy: burst ? R(-34, -20) : R(1, 3),
          r: R(0, 6.28), vr: R(-0.12, 0.12), f: R(0, 6.28), vf: R(0.05, 0.16), ph: R(0, 6.28), sc: R(0.8, 1.25), wait: burst ? R(0, 0.45) : 0 });
      }
      lastC = 0;
      const step = now => {
        if (!aliveC) return;
        rafC = requestAnimationFrame(step);
        const dt = Math.min(40, now - (lastC || now)) / 16.667; lastC = now;
        g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, 1920, 1080);
        for (const p of parts) {
          if (p.wait > 0) { p.wait -= dt / 60; continue; }
          p.vy += 0.55 * dt; p.vx *= Math.pow(0.975, dt);
          const term = 2.2 + Math.abs(Math.cos(p.f)) * 1.6;
          if (p.vy > term) p.vy += (term - p.vy) * 0.12 * dt;
          p.ph += 0.03 * dt;
          p.x += (p.vx + Math.sin(p.ph) * 0.9) * dt; p.y += p.vy * dt; p.r += p.vr * dt; p.f += p.vf * dt;
          if (p.y > 1160) { p.y = R(-120, -40); p.x = R(0, 1920); p.vx = R(-1, 1); p.vy = R(1, 3); }
          const cs = Math.cos(p.r), sn = Math.sin(p.r), fy = Math.cos(p.f), k = p.sc * 0.5;
          g.setTransform(cs * k, sn * k, -sn * k * fy, cs * k * fy, p.x, p.y);
          g.drawImage(p.s, -p.s.width / 2, -p.s.height / 2);
        }
      };
      rafC = requestAnimationFrame(step);
    }

    return [
      { cue: 'Send yours tonight', hold: 10, run() {
          settle();
          const tl = T();
          tl.fromTo([body, wrap], { opacity: 1, y: (i) => (i ? 830 - 540 : 0) + 1100, rotation: 8 },
              { y: (i) => (i ? 830 - 540 : 0), rotation: 0, duration: 0.9, ease: 'power3.out' }, 0)
            // a tug on the stub
            .to(wrap, { rotation: -2.5, y: 830 - 540 + 14, duration: 0.25, ease: 'power2.out' }, 1.5)
            .to(wrap, { rotation: 1.5, y: 830 - 540 + 4, duration: 0.2, ease: 'power2.inOut' }, 1.75)
            .add(() => { c.scraps({ pts: [...Array(10)].map((_, k) => [660 + k * 60, 662]), n: 34, power: 0.8 }); c.shake(14); }, 1.95)
            .to(body, { y: -1300, rotation: -24, x: -300, duration: 0.9, ease: 'power3.in' }, 2.0)
            // at the camera
            .to(wrap, { scale: 1.18, y: 0, rotation: 3, duration: 0.55, ease: 'power3.in' }, 2.0)
            .add(() => c.shake(30), 2.55)
            .to(wrap, { scale: 1, rotation: 0, duration: 0.7, ease: 'power3.out' }, 2.55)
            .fromTo(wrap.querySelector('.s18-tx em'), { scale: 1 }, { scale: 1.06, duration: 0.18, yoyo: true, repeat: 1, ease: 'power2.out', transformOrigin: '0 50%' }, 3.3);
        } },
      { cue: 'Go be crazy', hold: 20, run() {
          settle();
          const tl = T();
          tl.to(wrap, { scale: 0.46, x: 1455 - 960, y: 800 - 540, rotation: 0, duration: 0.8, ease: 'power3.inOut' }, 0)
            .set(go, { opacity: 1 }, 0.35)
            .fromTo(goW, { opacity: 0, scale: 2.2, y: -40 }, { opacity: 1, scale: 1, y: 0, duration: 0.3, ease: 'power4.in', stagger: 0.28, transformOrigin: '50% 60%' }, 0.35)
            .add(() => c.shake(18), 0.65).add(() => c.shake(18), 0.93).add(() => c.shake(40), 1.21)
            .add(confetti, 1.15);
        } },
    ];
  });
})();
