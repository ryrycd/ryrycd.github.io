/* 06 LEN GREEN (v2): a jet draws a contrail loop and LEN GREEN slams in with his real face; 90 → a wall of 42 company
   tickets; the $1 paycheck that faculty-meeting invites bounce off; every General Mills brand rains into a pile; the $2.4B check;
   Len walks out (dialogue); the rip leaves a struck-out $2.4 billion; a giant 8 with rising question marks; Len in his #8
   jersey on a football field; the $8B check with the 8 flying into the memo; PAID under a rain of cereal logos. */
(() => {
  const st = document.createElement('style');
  st.textContent = `
  .s06-logo{position:absolute;left:0;top:0;width:280px;height:190px;background:#fff;border-radius:20px;display:flex;align-items:center;justify-content:center;
    box-shadow:0 12px 20px rgba(60,40,10,.22),inset 0 0 0 2px rgba(120,100,70,.08);will-change:transform}
  .s06-logo img{max-width:224px;max-height:136px;object-fit:contain}
  .s06-co{position:absolute;width:236px;height:140px;background:#FBF6EA;border-radius:12px;box-shadow:0 12px 18px rgba(60,40,10,.2);display:flex;align-items:center;justify-content:center;
    font:900 76px Archivo;font-stretch:72%;color:#1C1A16;letter-spacing:0;will-change:transform}
  .s06-co:after{content:"";position:absolute;left:74%;top:10px;bottom:10px;border-left:3px dotted #d2c6ae}
  .s06-co.r{color:#D33A2C}
  .s06-big{position:absolute;font-family:'Bodoni Moda';font-weight:700;line-height:.86;letter-spacing:-.04em;white-space:nowrap}
  .s06-cond{position:absolute;font-family:Archivo;font-weight:900;font-stretch:64%;line-height:.84;letter-spacing:-.005em;white-space:nowrap;color:#1C1A16}
  .s06-face{position:absolute;background-size:contain;background-repeat:no-repeat;background-position:50% 0;
    filter:drop-shadow(6px 0 0 #fffdf6) drop-shadow(-6px 0 0 #fffdf6) drop-shadow(0 -6px 0 #fffdf6) drop-shadow(0 30px 30px rgba(60,40,10,.35))}
  .s06-pay{position:absolute;left:210px;top:170px;width:1500px;height:640px;border-radius:14px;color:#1c2f5e;
    background:repeating-linear-gradient(0deg,rgba(47,75,140,.05) 0 2px,transparent 2px 8px),linear-gradient(135deg,#f6f2e7,#e7e1cf);
    box-shadow:0 50px 70px rgba(60,40,10,.3),inset 0 0 0 14px rgba(255,255,255,.5),inset 0 0 0 17px rgba(47,75,140,.25)}
  .s06-pay .hd{position:absolute;left:70px;top:56px;font:700 64px 'Bodoni Moda';letter-spacing:-.01em}
  .s06-pay .to{position:absolute;left:70px;top:250px;font:italic 500 100px 'Bodoni Moda';letter-spacing:-.02em;color:#14306b}
  .s06-pay .am{position:absolute;right:70px;top:150px;width:620px;height:250px;border:4px solid rgba(47,75,140,.4);background:rgba(255,255,255,.65);border-radius:12px;
    display:flex;align-items:center;justify-content:center;font:700 200px 'Bodoni Moda';letter-spacing:-.04em;color:#1C1A16;font-variant-numeric:lining-nums}
  .s06-pay .yr{position:absolute;right:70px;top:420px;width:620px;text-align:center;font:italic 500 72px 'Bodoni Moda';color:#14306b}
  .s06-inv{position:absolute;left:0;top:0;width:470px;height:170px;background:#fff;border-radius:14px;overflow:hidden;box-shadow:0 20px 30px rgba(60,40,10,.3);will-change:transform}
  .s06-inv:before{content:"";position:absolute;left:0;right:0;top:0;height:34px;background:#2F4B8C}
  .s06-inv b{position:absolute;left:0;right:0;top:46px;text-align:center;font:900 70px Archivo;font-stretch:66%;color:#1C1A16;letter-spacing:.01em}
  .s06-chk .amt{font:900 76px Archivo!important;font-stretch:74%!important;width:640px!important;height:120px!important;top:180px!important;letter-spacing:0!important;font-variant-numeric:lining-nums}
  .s06-chk .payee{width:600px!important}
  .s06-chk .words{font-size:46px!important}
  .s06-q{position:absolute;left:0;top:0;font:italic 700 160px 'Bodoni Moda';will-change:transform;line-height:1}
  .s06-scrap{position:absolute;left:0;top:0;will-change:transform;box-shadow:0 4px 6px rgba(60,40,10,.15)}
  .s06-field{position:absolute;inset:0;background:
    repeating-linear-gradient(90deg,transparent 0 186px,rgba(251,246,234,.75) 186px 194px),
    repeating-linear-gradient(0deg,rgba(0,0,0,.035) 0 70px,transparent 70px 140px),
    linear-gradient(#5f8a50,#47703c)}
  .s06-ball{position:absolute;left:0;top:0;width:170px;height:106px;will-change:transform;filter:drop-shadow(0 16px 12px rgba(0,0,0,.35))}
  `;
  document.head.appendChild(st);
  const R = gsap.utils.random;
  const BRANDS = ['cheerios', 'nature-valley', 'haagen-dazs', 'pillsbury', 'betty-crocker', 'old-el-paso', 'lucky-charms', 'cinnamon-toast-crunch',
    'totinos', 'trix', 'fruit-by-the-foot', 'gushers', 'chex', 'wheaties', 'bugles', 'progresso', 'annies', 'fiber-one', 'yoplait', 'blue-buffalo'];
  const EXT = { 'blue-buffalo': 'png', chex: 'png', 'lucky-charms': 'png', 'old-el-paso': 'png', trix: 'png', wheaties: 'png' };
  const logoSrc = b => `img/logos/${b}.${EXT[b] || 'svg'}`;

  const SIG = 'M10 80 C 30 10, 60 10, 55 70 S 70 110, 95 60 C 110 30, 120 90, 140 70 C 160 50, 150 100, 175 75 L 190 60 C 205 45, 215 95, 240 70 C 260 50, 280 40, 270 80 C 265 100, 300 95, 320 60 C 335 35, 350 85, 370 70 C 390 55, 400 80, 430 62 C 450 50, 470 75, 500 58';
  function check(c, amount, words, memo, sig) {
    return c.el('div', 'check s06-chk', c.world,
      `<div class="co">GENERAL MILLS, INC.<small>Minneapolis, Minnesota</small></div>
       <div class="no">No. 2018</div>
       <div class="pay">PAY TO THE<br>ORDER OF</div>
       <div class="payee">Blue Buffalo</div>
       <div class="amt">$${amount}</div>
       <div class="words">${words}</div>
       <div class="memo">MEMO<span>${memo}</span></div>
       <div class="sig">${sig ? `<svg width="520" height="110" viewBox="0 0 520 110"><path d="${SIG}" fill="none" stroke="#14306b" stroke-width="4" stroke-linecap="round"/></svg>` : ''}</div>
       <div class="micr">⑆0218⑆ 004 2018 ⑈ 0008</div>`,
      'left:210px;top:210px;z-index:20');
  }
  const JET = `<svg width="420" height="160" viewBox="0 0 420 160">
    <path d="M30 92 C 60 70, 300 62, 372 70 C 404 74, 414 88, 400 98 C 380 110, 120 112, 40 106 Z" fill="#FBF6EA" stroke="#1C1A16" stroke-width="4"/>
    <path d="M60 86 L 20 30 L 58 32 L 120 84 Z" fill="#D33A2C" stroke="#1C1A16" stroke-width="4"/>
    <path d="M180 96 L 120 150 L 160 150 L 250 98 Z" fill="#E9E1CF" stroke="#1C1A16" stroke-width="4"/>
    <g fill="#2F4B8C">${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${200 + i * 26}" y="76" width="14" height="10" rx="4"/>`).join('')}</g>
    <path d="M372 72 C 386 74, 396 80, 398 86 L 372 86 Z" fill="#2F4B8C"/>
    <rect x="70" y="92" width="70" height="20" rx="10" fill="#cfc5b2" stroke="#1C1A16" stroke-width="3"/></svg>`;
  const BALL = '<svg width="170" height="106" viewBox="0 0 120 76"><ellipse cx="60" cy="38" rx="58" ry="34" fill="#8B4A26" stroke="#5a2e16" stroke-width="3"/><path d="M40 38 H80 M48 30 V46 M56 30 V46 M64 30 V46 M72 30 V46" stroke="#fff" stroke-width="4"/></svg>';

  DECK.addScene('Len Green', c => {
    let D, c1, c2, eight, qm, eng, bodies = [], tls = [];
    const flushAll = () => { tls.splice(0).forEach(t => { try { t.progress(1); } catch (e) { } }); };
    const fresh = () => { flushAll(); gsap.killTweensOf(c.camF); c.world.innerHTML = ''; gsap.set(c.camF, { x: 0, y: 0, scale: 1, rotation: 0 }); };
    const T = () => { const t = gsap.timeline(); tls.push(t); return t; };
    const cast = {
      len: { name: 'Len Green', x: 1400, color: '#1C2533', face: 'img/faces/len.png', hairStyle: 'short', hair: '#9a948a', skin: '#F2CFAE', tie: '#8E1F2F' },
      a1: { name: 'General Mills', x: 380, color: '#2F4B8C', hairStyle: 'short', hair: '#3b2b22', skin: '#E8B98F', glasses: true, tie: '#1C1A16' },
      a2: { x: 640, color: '#3D5A99', hairStyle: 'bun', hair: '#6b4a2b', skin: '#F2CFAE', tie: '#1C1A16' },
      a3: { x: 900, color: '#28406f', hairStyle: 'bald', hair: '#3b2b22', skin: '#A8714B', glasses: true, tie: '#1C1A16' },
    };

    /* a jet that flies a path, optionally drawing a contrail */
    function jetPath(d, dur, o = {}) {
      const svgNS = 'http://www.w3.org/2000/svg';
      const host = c.el('div', 'abs', o.parent || c.world, '', `inset:0;z-index:${o.z || 8};pointer-events:none`);
      const svg = document.createElementNS(svgNS, 'svg');
      svg.setAttribute('width', 1920); svg.setAttribute('height', 1080); svg.style.cssText = 'position:absolute;inset:0;overflow:visible';
      const path = document.createElementNS(svgNS, 'path'); path.setAttribute('d', d);
      path.setAttribute('fill', 'none'); path.setAttribute('stroke', o.trail ? '#FBF6EA' : 'none'); path.setAttribute('stroke-width', o.tw || 46); path.setAttribute('stroke-linecap', 'round');
      path.style.filter = 'drop-shadow(0 14px 10px rgba(60,40,10,.18))';
      svg.appendChild(path); host.appendChild(svg);
      const L = path.getTotalLength();
      if (o.trail) gsap.set(path, { strokeDasharray: L, strokeDashoffset: L });
      const k = o.scale || 1.4;
      const jet = c.el('div', 'abs', host, JET, `left:0;top:0;width:420px;height:160px;filter:drop-shadow(0 22px 16px rgba(60,40,10,.3))`);
      const p = { v: 0 };
      const tw = gsap.to(p, { v: 1, duration: dur, ease: o.ease || 'power1.inOut', repeat: o.repeat || 0, onUpdate() {
        const dd = p.v * L, a = path.getPointAtLength(dd), b = path.getPointAtLength(Math.min(L, dd + 2));
        const ang = Math.atan2(b.y - a.y, b.x - a.x) * 57.3;
        jet.style.transform = `translate(${a.x - 210}px,${a.y - 80}px) rotate(${ang}deg) scale(${k})`;
        if (o.trail) path.style.strokeDashoffset = L - dd;
      } });
      return { host, jet, path, tw };
    }

    function logoRain(n, spread) {
      const { Engine, Bodies, Composite, Body } = Matter;
      eng = Engine.create(); eng.gravity.y = 1.3;
      Composite.add(eng.world, [Bodies.rectangle(960, 1110, 2600, 60, { isStatic: true }), Bodies.rectangle(-30, 0, 60, 4000, { isStatic: true }), Bodies.rectangle(1950, 0, 60, 4000, { isStatic: true })]);
      const layer = c.el('div', 'abs', c.world, '', 'inset:0;z-index:4');
      let alive = true, last = 0, acc = 0; c.onClear(() => { alive = false; });
      const list = [...Array(n)].map((_, i) => BRANDS[i % BRANDS.length]);
      list.forEach((b, i) => c.later(i * spread, () => {
        if (!alive || !layer.isConnected) return;
        const w = 280, h = 190;
        const bd = Bodies.rectangle(R(200, 1720), R(-500, -220), w, h, { angle: R(-0.6, 0.6), restitution: 0.2, friction: 0.6, chamfer: { radius: 18 } });
        Body.setAngularVelocity(bd, R(-0.06, 0.06));
        Composite.add(eng.world, bd);
        const d = c.el('div', 's06-logo', layer, `<img src="${logoSrc(b)}">`);
        bodies.push({ bd, d, w, h });
      }));
      (function loop(now) {
        if (!alive || !layer.isConnected) return;
        acc += Math.min(50, now - (last || now)); last = now;
        let k = 0; while (acc >= 16.667 && k++ < 3) { Engine.update(eng, 16.667); acc -= 16.667; }
        for (const o of bodies) o.d.style.transform = `translate(${o.bd.position.x - o.w / 2}px,${o.bd.position.y - o.h / 2}px) rotate(${o.bd.angle}rad)`;
        requestAnimationFrame(loop);
      })(performance.now());
      return layer;
    }

    function make8() {
      eight = c.el('div', 's06-big', c.world, '8', 'left:960px;top:560px;font-size:1080px;color:#1C1A16;z-index:40');
      gsap.set(eight, { xPercent: -50, yPercent: -50 });
      return eight;
    }

    return [
      /* 0 ---------- jet loop + LEN GREEN ---------- */
      { cue: 'Fast forward to this year at Babson', hold: 5, run() {
          fresh();
          const j = jetPath('M -300 820 C 300 820, 700 240, 1000 300 C 1320 370, 1240 760, 980 720 C 700 680, 780 320, 1240 260 S 1900 200, 2400 120', 3.0, { trail: true, tw: 54 });
          const name = c.el('div', 's06-cond', c.world, 'LEN GREEN', 'left:60px;top:340px;font-size:335px;z-index:12');
          const face = c.el('div', 's06-face', c.world, '', 'left:1400px;top:200px;width:520px;height:844px;background-image:url(img/faces/len.png);z-index:14');
          const sub = c.el('div', 's06-big', c.world, 'Babson College', 'left:90px;top:690px;font-size:140px;font-weight:600;font-style:italic;color:#D33A2C;z-index:13');
          const t = T();
          t.fromTo(name, { opacity: 0, scale: 2.4, rotation: -6, transformOrigin: '30% 50%' }, { opacity: 1, scale: 1, rotation: -2, duration: 0.24, ease: 'power4.in' }, 2.5)
            .add(() => c.shake(36), 2.74)
            .fromTo(face, { y: 900 }, { y: 0, duration: 0.9, ease: 'back.out(1.3)' }, 2.7)
            .fromTo(sub, { opacity: 0, x: -80 }, { opacity: 1, x: 0, duration: 0.6, ease: 'power3.out' }, 3.2)
            .to(j.host, { opacity: 0.35, duration: 1 }, 3.2);
          c.at(4.2, () => {
            gsap.to(face, { rotation: 2, duration: 2.6, ease: 'sine.inOut', yoyo: true, repeat: -1, transformOrigin: '50% 100%' });
            gsap.fromTo(c.camF, { scale: 1 }, { scale: 1.05, duration: 14, ease: 'sine.inOut' });
            jetPath('M -400 140 C 400 60, 1300 220, 2400 90', 6, { z: 6, repeat: -1, ease: 'none', scale: 0.8 });
          });
        } },

      /* 1 ---------- 90, then a wall of 42 companies ---------- */
      { cue: 'Len Green is ninety years old', hold: 7, run() {
          fresh();
          const wall = c.el('div', 'abs', c.world, '', 'inset:0;z-index:2');
          const pol = c.el('div', 'polaroid', c.world, '<div style="background-image:url(img/len-portrait.jpg);background-position:50% 20%"></div><p style="font-size:52px;bottom:14px">Len Green</p>', 'left:140px;top:120px;width:600px;height:840px;padding:20px 20px 96px;z-index:10');
          const age = c.el('div', 's06-cond', c.world, '90', 'left:1330px;top:500px;font-size:700px;color:#D33A2C;z-index:11');
          gsap.set(age, { xPercent: -50, yPercent: -50 });
          const t = T();
          t.fromTo(pol, { y: 1000, rotation: 14 }, { y: 0, rotation: -4, duration: 0.8, ease: 'power3.out' }, 0)
            .fromTo(age, { scale: 2.8, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.28, ease: 'power4.in' }, 0.7)
            .add(() => c.shake(30), 0.98);
          c.at(2.0, () => {
            const tks = [];
            for (let i = 0; i < 42; i++) {
              const col = i % 7, row = Math.floor(i / 7);
              const x = 30 + col * 270 + (row % 2) * 40, y = 20 + row * 178;
              const tk = c.el('div', 's06-co' + (i === 41 ? ' r' : ''), wall, `${i + 1}`, `left:${x}px;top:${y}px`);
              tks.push(tk);
              gsap.fromTo(tk, { x: 960 - x - 118, y: 540 - y - 70, scale: 0.2, rotation: R(-120, 120), opacity: 0 }, { x: 0, y: 0, scale: 1, rotation: R(-7, 7), opacity: 1, duration: 0.7, ease: 'back.out(1.4)', delay: i * 0.035 });
            }
            const n = { v: 90 };
            gsap.to(age, { scale: 1.06, duration: 0.15, yoyo: true, repeat: 1 });
            gsap.to(n, { v: 42, duration: 1.4, ease: 'power2.inOut', onUpdate: () => { age.textContent = Math.round(n.v); } });
            const lab = c.el('div', 's06-cond', c.world, 'COMPANIES', 'left:1040px;top:840px;font-size:150px;z-index:12;color:#1C1A16;opacity:0');
            gsap.fromTo(lab, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.5, delay: 1.4, ease: 'power3.out' });
            gsap.to(age, { textShadow: '0 0 40px #EFE7D6, 0 0 20px #EFE7D6', duration: 0.5 });
            c.at(3.8, () => {
              gsap.to(tks, { y: '+=10', rotation: () => R(-9, 9), duration: 2.2, ease: 'sine.inOut', yoyo: true, repeat: -1, stagger: { each: 0.05, from: 'random' } });
              gsap.to(pol, { rotation: -2, y: -10, duration: 3, ease: 'sine.inOut', yoyo: true, repeat: -1 });
            });
          });
          // every week: the private jet
          c.at(5.5, () => jetPath('M -500 980 C 400 880, 1200 1000, 2500 700', 4.5, { z: 20, scale: 1.3, repeat: -1, ease: 'none' }));
        } },

      /* 2 ---------- the $1 paycheck, faculty meetings bounce off ---------- */
      { cue: 'He negotiated his salary with Babson', hold: 7, run() {
          fresh();
          const pay = c.el('div', 's06-pay', c.world,
            `<div class="hd">Babson College</div>
             <div style="position:absolute;left:70px;top:180px;font:700 44px Archivo;font-stretch:70%;letter-spacing:.06em;opacity:.7">PAY TO</div>
             <div class="to">Len Green</div>
             <div class="am">$0.00</div>
             <div class="yr">per year</div>`, 'z-index:5');
          const amt = pay.querySelector('.am');
          const o = { v: 0 };
          const t = T();
          t.fromTo(pay, { y: -1000, rotationX: 60, rotation: -10, transformPerspective: 1800 }, { y: 0, rotationX: 0, rotation: 1.5, duration: 0.9, ease: 'power4.out' }, 0)
            .add(() => c.shake(14), 0.7)
            .to(o, { v: 1, duration: 1.0, ease: 'power2.out', onUpdate: () => { amt.textContent = '$' + o.v.toFixed(2); } }, 1.0)
            .fromTo(amt, { scale: 1.2 }, { scale: 1, duration: 0.6, ease: 'elastic.out(1,.4)', immediateRender: false }, 2.0)
            .add(() => { const s = c.stamp('NO FACULTY MEETINGS', { x: 960, y: 870, size: 150, rot: -6, big: true, quiet: true }); s.style.zIndex = 30; }, 3.0)
            .to(c.camF, { scale: 1.04, duration: 12, ease: 'sine.inOut' }, 1);
          // faculty-meeting invites keep flying in and bounce off the paycheck
          for (let i = 0; i < 9; i++) c.at(4.0 + i * 1.1, () => {
            const fromL = i % 2 === 0;
            const inv = c.el('div', 's06-inv', c.world, '<b>FACULTY MEETING</b>', 'z-index:25');
            const y0 = R(80, 900), hitX = fromL ? 120 : 1330, hitY = R(160, 640);
            gsap.timeline({ onComplete: () => inv.remove() })
              .fromTo(inv, { x: fromL ? -600 : 2100, y: y0, rotation: R(-30, 30) }, { x: hitX, y: hitY, rotation: R(-8, 8), duration: 0.45, ease: 'power2.in' })
              .add(() => c.shake(6))
              .to(inv, { x: fromL ? -900 : 2400, y: hitY + R(-500, 500), rotation: R(-260, 260), duration: 0.9, ease: 'power2.out' });
          });
        } },

      /* 3 ---------- every General Mills brand ---------- */
      { cue: 'You might not know the name General Mills', hold: 8, run() {
          fresh();
          const gm = c.el('div', 'abs', c.world, '<img src="img/logos/general-mills.svg" style="width:100%;height:100%;object-fit:contain">', 'left:560px;top:110px;width:800px;height:400px;z-index:6;background:#fff;border-radius:30px;padding:50px;box-sizing:border-box;box-shadow:0 40px 60px rgba(60,40,10,.3)');
          const t = T();
          t.fromTo(gm, { scale: 0, rotation: -14 }, { scale: 1, rotation: -2, duration: 0.7, ease: 'back.out(2)' }, 0.1)
            .add(() => c.shake(16), 0.5);
          c.at(1.6, () => {
            logoRain(40, 0.16);
            gsap.to(gm, { y: -60, scale: 0.8, duration: 1.2, ease: 'power3.inOut' });
            c.world.appendChild(gm); gm.style.zIndex = 8;
            gsap.to(gm, { rotation: 2, duration: 2.4, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 1.2 });
          });
        } },

      /* 4 ---------- the $2.4B check ---------- */
      { cue: 'and they offered two point four billion dollars', hold: 4, run() {
          flushAll();
          const dim = c.el('div', 'abs', c.world, '', 'inset:0;background:rgba(239,231,214,.82);z-index:15');
          c1 = check(c, '2,400,000,000', 'Two billion, four hundred million & 00/100', 'pet food', false);
          const amt = c1.querySelector('.amt'); const o = { v: 0 };
          const t = T();
          t.fromTo(dim, { opacity: 0 }, { opacity: 1, duration: 0.4 }, 0)
            .fromTo(c1, { y: 1100, rotationX: -50, rotation: 9, transformPerspective: 2000 }, { y: 0, rotationX: 0, rotation: -2, duration: 0.8, ease: 'power4.out' }, 0)
            .add(() => c.shake(16), 0.65)
            .to(o, { v: 2.4e9, duration: 1.2, ease: 'power3.out', onUpdate: () => { amt.textContent = '$' + (Math.round(o.v / 1e7) * 1e7).toLocaleString('en-US'); } }, 0.5)
            .to(c.camF, { scale: 1.35, x: -440, y: 120, duration: 1.4, ease: 'power3.inOut' }, 0.9)
            .to(c.camF, { scale: 1.42, x: -480, y: 130, duration: 10, ease: 'sine.inOut' }, 2.3);
        } },

      /* 5 ---------- Len walks out (dialogue) ---------- */
      { cue: 'And Len just got up and walked out of the room', hold: 8, run() {
          flushAll();
          gsap.killTweensOf(c.camF); gsap.to(c.camF, { scale: 1, x: 0, y: 0, duration: 0.5 });
          if (!c1) c1 = check(c, '2,400,000,000', 'Two billion, four hundred million & 00/100', 'pet food', false);
          const host = c.el('div', 'abs', c.world, '', 'inset:0;z-index:30');
          host.id = 's06-dlg';
          gsap.fromTo(host, { clipPath: 'circle(0% at 50% 50%)' }, { clipPath: 'circle(75% at 50% 50%)', duration: 0.7, ease: 'power2.inOut' });
          try {
            const d = D = DECK.dialogue(c, cast, { parent: host });
            d.set('office');
            ['a1', 'a2', 'a3', 'len'].forEach(k => { try { gsap.set(d.P[k].root, { autoAlpha: 1 }); } catch (e) { } });
            c.at(0.6, () => d.say('len', 'That’s a disrespectful offer.', { cam: false, react: { a1: 'shock', a2: 'shock', a3: 'shock' } }));
            c.at(3.0, () => { d.hush(); d.exit('len', 'right'); });
            c.at(3.6, () => { d.move('a1', 1100, { dur: 1.0 }); d.move('a2', 1300, { dur: 1.1 }); d.move('a3', 1500, { dur: 1.2 }); });
            c.at(4.0, () => d.say('a1', 'Wait, wait, wait! How much do you want?', { shout: true, cam: false }));
          } catch (e) { console.warn('06 dialogue', e); }
        } },

      /* 6 ---------- the rip ---------- */
      { cue: 'How much do you want? (the check rips)', hold: 3, run() {
          flushAll();
          try { if (D) D.flush && D.flush(); } catch (e) { }
          const host = document.getElementById('s06-dlg');
          if (host) gsap.to(host, { clipPath: 'circle(0% at 50% 50%)', duration: 0.45, ease: 'power2.in', onComplete: () => host.remove() });
          gsap.killTweensOf(c.camF); gsap.set(c.camF, { scale: 1, x: 0, y: 0 });
          if (!c1) c1 = check(c, '2,400,000,000', 'Two billion, four hundred million & 00/100', 'pet food', false);
          gsap.set(c1, { y: 0, rotation: -2, rotationX: 0 });
          const gone = c.el('div', 's06-cond', c.world, '$2.4 BILLION', 'left:0;right:0;top:340px;text-align:center;font-size:330px;color:#1C1A16;z-index:22;opacity:0;text-shadow:0 0 30px #EFE7D6');
          const strike = c.el('div', 'abs', c.world, '<svg width="1600" height="200" viewBox="0 0 1600 200"><path d="M20 150 C 400 120, 900 60, 1580 40" fill="none" stroke="#D33A2C" stroke-width="34" stroke-linecap="round"/></svg>', 'left:160px;top:330px;z-index:23');
          const sp = strike.querySelector('path'), L = sp.getTotalLength();
          gsap.set(sp, { strokeDasharray: L, strokeDashoffset: L });
          c.at(0.5, () => {
            c.tear(c1, { a: 0.53, b: 0.46, jag: 30, scrapColor: '#e6eee0', nScraps: 40, sound: false });
            gsap.fromTo(gone, { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.5, delay: 0.4, ease: 'power3.out' });
            gsap.to(sp, { strokeDashoffset: 0, duration: 0.45, delay: 1.0, ease: 'power2.inOut', onComplete: () => c.shake(16) });
            // check scraps keep fluttering down
            for (let i = 0; i < 26; i++) {
              const w = R(30, 80), h = R(20, 50);
              const s = c.el('div', 's06-scrap', c.world, '', `width:${w}px;height:${h}px;background:${i % 3 ? '#e6eee0' : '#f3f0e6'};clip-path:polygon(${R(0, 20)}% 0,100% ${R(0, 30)}%,${R(70, 100)}% 100%,0 ${R(60, 100)}%);z-index:14`);
              const x0 = R(0, 1900);
              gsap.set(s, { x: x0, y: R(-900, -60), rotation: R(0, 360) });
              gsap.to(s, { y: 1150, duration: R(4, 8), ease: 'none', delay: R(0, 2), repeat: -1 });
              gsap.to(s, { x: x0 + R(-140, 140), rotation: '+=' + R(-360, 360), duration: R(1.6, 3), ease: 'sine.inOut', yoyo: true, repeat: -1 });
            }
          });
        } },

      /* 7 ---------- 8? and the room guesses ---------- */
      { cue: '"Eight billion. Take it or leave it."', hold: 7, run() {
          fresh();
          make8();
          qm = c.el('div', 's06-big', c.world, '?', 'left:1500px;top:600px;font-size:560px;color:#D33A2C;font-style:italic;font-weight:500;z-index:41');
          gsap.set(qm, { xPercent: -50, yPercent: -50 });
          const t = T();
          t.fromTo(eight, { scale: 2.8, opacity: 0, rotation: -12 }, { scale: 1, opacity: 1, rotation: 0, duration: 0.3, ease: 'power4.in' }, 0)
            .add(() => c.shake(50), 0.3)
            .fromTo(qm, { scale: 0, rotation: 60 }, { scale: 1, rotation: 10, duration: 0.7, ease: 'back.out(3)' }, 1.8);
          c.at(2.6, () => {
            gsap.to(eight, { rotationY: 14, duration: 3, ease: 'sine.inOut', yoyo: true, repeat: -1, transformPerspective: 1600 });
            gsap.to(qm, { rotation: -6, y: -20, duration: 1.4, ease: 'sine.inOut', yoyo: true, repeat: -1 });
            // question marks keep rising while the room guesses
            for (let i = 0; i < 16; i++) {
              const q = c.el('div', 's06-q', c.world, '?', `z-index:${i % 2 ? 42 : 30};color:${i % 3 ? '#1C1A16' : '#D33A2C'};font-size:${R(90, 200)}px;opacity:.9`);
              const x0 = R(40, 1820);
              gsap.set(q, { x: x0, y: 1150, rotation: R(-20, 20) });
              gsap.to(q, { y: -300, duration: R(5, 9), ease: 'none', delay: i * 0.45, repeat: -1 });
              gsap.to(q, { x: x0 + R(-80, 80), rotation: R(-25, 25), duration: R(1.4, 2.4), ease: 'sine.inOut', yoyo: true, repeat: -1 });
            }
          });
        } },

      /* 8 ---------- #8 on his high-school football team ---------- */
      { cue: 'Because I was number eight on my high school football team', hold: 7, run() {
          flushAll();
          const host = c.el('div', 'abs', c.world, '', 'inset:0;z-index:50;overflow:hidden');
          host.id = 's06-field';
          const field = c.el('div', 's06-field', host);
          ['10', '20', '30', '40', '50'].forEach((n, i) => c.el('div', 's06-cond', host, n, `left:${150 + i * 380}px;top:860px;font-size:150px;color:rgba(251,246,234,.7)`));
          const jersey = c.el('div', 'abs', host, `<svg width="1000" height="760" viewBox="0 0 1000 760">
              <path d="M330 40 C 400 90, 600 90, 670 40 L 860 110 L 990 330 L 820 420 L 780 340 L 780 760 L 220 760 L 220 340 L 180 420 L 10 330 L 140 110 Z" fill="#D33A2C" stroke="#1C1A16" stroke-width="8" stroke-linejoin="round"/>
              <path d="M330 40 C 400 120, 600 120, 670 40" fill="none" stroke="#FBF6EA" stroke-width="22"/>
              <path d="M70 280 L 190 360 M930 280 L 810 360" stroke="#FBF6EA" stroke-width="26"/>
              <text x="500" y="640" text-anchor="middle" font-family="Archivo" font-weight="900" font-size="500" style="font-stretch:70%" fill="#FBF6EA" stroke="#1C1A16" stroke-width="8">8</text></svg>`,
            'left:460px;top:390px;width:1000px;height:760px;filter:drop-shadow(0 40px 40px rgba(0,0,0,.35))');
          const face = c.el('div', 'abs', host, '<div style="position:absolute;inset:0;background:url(img/faces/len.png) 50% 0/contain no-repeat;clip-path:ellipse(36% 28% at 50% 30%)"></div>', 'left:705px;top:120px;width:510px;height:712px;filter:drop-shadow(6px 0 0 #fffdf6) drop-shadow(-6px 0 0 #fffdf6) drop-shadow(0 -6px 0 #fffdf6) drop-shadow(0 6px 0 #fffdf6) drop-shadow(0 24px 24px rgba(0,0,0,.35))');
          const balls = [];
          const t = T();
          t.fromTo(host, { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 0.55, ease: 'power3.inOut' }, 0)
            .fromTo(jersey, { y: 900, rotation: 8 }, { y: 0, rotation: 0, duration: 0.8, ease: 'back.out(1.4)' }, 0.35)
            .fromTo(face, { y: -700, rotation: -10 }, { y: 0, rotation: 0, duration: 0.7, ease: 'bounce.out' }, 0.7)
            .add(() => c.shake(26), 1.2);
          c.at(1.4, () => {
            gsap.to([jersey, face], { y: -14, duration: 1.6, ease: 'sine.inOut', yoyo: true, repeat: -1 });
            for (let i = 0; i < 5; i++) {
              const b = c.el('div', 's06-ball', host, BALL);
              balls.push(b);
              const l2r = i % 2 === 0, y0 = R(100, 700);
              gsap.timeline({ repeat: -1, delay: i * 0.9 })
                .fromTo(b, { x: l2r ? -250 : 2100, y: y0 + 200, rotation: 0 }, { x: l2r ? 2100 : -250, duration: R(2.2, 3), ease: 'none' }, 0)
                .to(b, { y: y0 - 200, duration: 1.2, ease: 'power1.out', yoyo: true, repeat: 1 }, 0)
                .to(b, { rotation: l2r ? 720 : -720, duration: 2.6, ease: 'none' }, 0);
            }
          });
        } },

      /* 9 ---------- General Mills paid it: the 8 flies into the memo ---------- */
      { cue: 'And General Mills paid it', hold: 5, run() {
          flushAll();
          const host = document.getElementById('s06-field');
          if (host) gsap.to(host, { clipPath: 'inset(0 0 100% 0)', duration: 0.5, ease: 'power3.in', onComplete: () => host.remove() });
          c.world.querySelectorAll('.s06-q').forEach(q => { gsap.killTweensOf(q); gsap.to(q, { opacity: 0, duration: 0.3, onComplete: () => q.remove() }); });
          if (!eight || !eight.isConnected) make8();
          gsap.killTweensOf(eight); gsap.set(eight, { rotationY: 0, opacity: 1, scale: 1 });
          c2 = check(c, '8,000,000,000', 'Eight billion & 00/100', '#<b class="m8" style="font-weight:700;opacity:0;display:inline-block">8</b>', true);
          c2.style.zIndex = 41;
          const path = c2.querySelector('path'); const L = path.getTotalLength();
          gsap.set(path, { strokeDasharray: L, strokeDashoffset: L });
          const m8 = c2.querySelector('.m8');
          let x = 0, y = 0, n = m8;
          while (n && n !== c2) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent; }
          const tx = 210 + x + m8.offsetWidth / 2, ty = 210 + y + m8.offsetHeight / 2 + 4;
          c.world.appendChild(eight); eight.style.zIndex = 90;
          const t = T();
          if (qm && qm.isConnected) { gsap.killTweensOf(qm); t.to(qm, { scale: 0, rotation: -90, duration: 0.25, ease: 'back.in(2)' }, 0); }
          t.fromTo(c2, { x: 2000, rotation: 24 }, { x: 0, rotation: -1, duration: 0.55, ease: 'power4.out' }, 0.25)
            .add(() => c.shake(26), 0.72)
            .to(eight, { left: tx, top: ty, scale: 40 / 1080, color: '#14306b', duration: 0.85, ease: 'power3.inOut' }, 1.0)
            .add(() => { eight.remove(); gsap.set(m8, { opacity: 1 }); }, 1.85)
            .fromTo(m8, { scale: 2.2 }, { scale: 1, duration: 0.5, ease: 'back.out(3)' }, 1.85)
            .to(path, { strokeDashoffset: 0, duration: 1.1, ease: 'power1.inOut' }, 2.1)
            .to(c.camF, { scale: 1.06, duration: 10, ease: 'sine.inOut' }, 2.2);
        } },

      /* 10 ---------- PAID, and the brands rain ---------- */
      { cue: 'Eight billion dollars.', hold: 5, run() {
          flushAll();
          const layer = c.el('div', 'abs', c.world, '', 'inset:0;z-index:60;pointer-events:none');
          const top = c.el('div', 'abs', c.world, '', 'inset:0;z-index:95');
          c.stamp('PAID', { x: 1010, y: 520, size: 300, rot: -13, big: true, quiet: true, parent: top });
          for (let i = 0; i < 24; i++) {
            const b = BRANDS[i % BRANDS.length];
            const d = c.el('div', 's06-logo', layer, `<img src="${logoSrc(b)}">`, 'transform:scale(.6)');
            const x0 = R(-60, 1760);
            gsap.set(d, { x: x0, y: -260, rotation: R(-40, 40), scale: R(0.5, 0.75) });
            gsap.to(d, { y: 1200, duration: R(4, 7), ease: 'none', delay: 0.5 + i * 0.28, repeat: -1 });
            gsap.to(d, { x: x0 + R(-120, 120), rotation: '+=' + R(-90, 90), duration: R(2, 3), ease: 'sine.inOut', yoyo: true, repeat: -1 });
          }
        } },
    ];
  });
})();
