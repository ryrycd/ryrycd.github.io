/* 04 THE RAFFLE: Tokyo pop-up, the school vs. Mr. Cancella, Ryan vs. Jonah, the school ID,
   NO NO NO, YES, 323 tickets, the winner, x2, the receipt for Mr. Cancella. */
(() => {
  const st = document.createElement('style');
  st.textContent = `
  .s04-layer{position:absolute;left:0;bottom:0;width:1920px;transform-origin:50% 100%}
  .s04-title{position:absolute;left:0;right:0;text-align:center;font-family:Fraunces;font-variation-settings:"opsz" 144;letter-spacing:-.04em;color:var(--ink)}
  .s04-tk{position:absolute;width:420px;height:250px;background:var(--stock);border-radius:16px;box-shadow:0 26px 40px rgba(60,40,10,.2);
    -webkit-mask:radial-gradient(circle at 0 50%,#0000 22px,#000 22.5px),radial-gradient(circle at 100% 50%,#0000 22px,#000 22.5px);-webkit-mask-composite:source-in;mask-composite:intersect}
  .s04-tk .ic{position:absolute;left:0;right:0;top:26px;text-align:center}
  .s04-tk .nm{position:absolute;left:0;right:0;bottom:30px;text-align:center;font:400 46px Fraunces;letter-spacing:-.02em}
  .s04-tk .sf{position:absolute;left:0;right:0;bottom:12px;text-align:center;font:700 12px Inter;letter-spacing:.3em;color:var(--red)}
  .s04-banner{position:absolute;left:460px;top:70px;width:1000px;height:150px;background:var(--red);color:#fff7ec;display:flex;align-items:center;justify-content:center;
    font:400 84px Fraunces;letter-spacing:-.02em;box-shadow:0 20px 30px rgba(120,30,20,.25);clip-path:polygon(0 0,100% 0,96% 50%,100% 100%,0 100%,4% 50%)}
  .s04-id{position:absolute;left:560px;top:250px;width:800px;height:500px;border-radius:34px;background:linear-gradient(135deg,#fdfaf2,#efe6d2);
    box-shadow:0 40px 60px rgba(60,40,10,.25),inset 0 0 0 3px rgba(120,100,70,.15);overflow:hidden}
  .s04-id .top{position:absolute;left:0;right:0;top:0;height:120px;background:#1f3b33;color:#f4ecdc;font:700 22px Inter;letter-spacing:.3em;display:flex;align-items:center;padding-left:50px}
  .s04-id .ph{position:absolute;left:50px;top:160px;width:220px;height:280px;border-radius:14px;background:#d9cdb5}
  .s04-id .ln{position:absolute;left:310px;height:22px;border-radius:11px;background:#d9cdb5}
  .s04-id .bal{position:absolute;left:310px;top:330px;font:400 74px Fraunces;letter-spacing:-.03em;color:#1f3b33}
  .s04-id .bal small{display:block;font:700 15px Inter;letter-spacing:.25em;color:var(--mute)}
  .s04-id .chip{position:absolute;right:56px;top:170px;width:110px;height:84px;border-radius:14px;background:linear-gradient(135deg,#e8c96a,#b8913a)}
  `;
  document.head.appendChild(st);

  const R = gsap.utils.random;

  // simple paper icons
  const ICON = {
    cotton: `<svg width="150" height="150" viewBox="0 0 150 150"><path d="M75 145 L62 80 L88 80Z" fill="#c9a36b"/><circle cx="55" cy="58" r="34" fill="#F6C6D6"/><circle cx="95" cy="56" r="34" fill="#F3B3C9"/><circle cx="75" cy="34" r="32" fill="#F8D3E0"/></svg>`,
    boba: `<svg width="150" height="150" viewBox="0 0 150 150"><rect x="70" y="2" width="12" height="60" rx="5" fill="#D33A2C" transform="rotate(12 76 32)"/><path d="M36 44 L114 44 L104 146 L46 146Z" fill="#E9D2B4"/><path d="M40 84 L110 84 L104 146 L46 146Z" fill="#C79A6B"/><g fill="#3a2a22"><circle cx="58" cy="132" r="8"/><circle cx="76" cy="136" r="8"/><circle cx="94" cy="131" r="8"/><circle cx="66" cy="118" r="8"/><circle cx="86" cy="119" r="8"/></g><rect x="32" y="36" width="86" height="12" rx="6" fill="#fff"/></svg>`,
    lemon: `<svg width="150" height="150" viewBox="0 0 150 150"><path d="M40 30 L110 30 L102 146 L48 146Z" fill="#FBEFA4"/><path d="M43 60 L107 60 L102 146 L48 146Z" fill="#F7DF5E"/><circle cx="104" cy="40" r="26" fill="#F2C531"/><circle cx="104" cy="40" r="18" fill="#FBE58A"/><path d="M104 22 V58 M86 40 H122 M91 27 L117 53 M117 27 L91 53" stroke="#F2C531" stroke-width="2.5"/></svg>`,
  };

  function skyline(c) {
    const wrap = c.el('div', 'abs', c.world, '', 'inset:0;perspective:1600px;perspective-origin:50% 120%');
    const sun = c.el('div', 'abs', wrap, '', 'left:1180px;top:150px;width:360px;height:360px;border-radius:50%;background:radial-gradient(circle at 40% 35%,#e65a49,#c93222 70%);box-shadow:0 20px 40px rgba(150,40,20,.25)');
    const L = [];
    const rand = (seed) => { let x = seed; return () => (x = (x * 9301 + 49297) % 233280) / 233280; };
    const layer = (y0, hMin, hMax, w, col, seed, tower) => {
      const r = rand(seed); let x = -20, d = '';
      while (x < 1940) { const bw = w * (0.6 + r() * 0.9), bh = hMin + r() * (hMax - hMin); d += `M${x} 1080 L${x} ${1080 - bh} L${x + bw} ${1080 - bh} L${x + bw} 1080Z`; x += bw + 4; }
      let t = '';
      if (tower) t = `<g transform="translate(${tower} 0)"><path d="M0 1080 L60 560 L80 560 L140 1080Z M40 760 L100 760 L104 790 L36 790Z" fill="#D33A2C"/><path d="M52 640 L88 640 L91 660 L49 660Z M30 880 L110 880 L114 910 L26 910Z" fill="#FBF6EA"/><rect x="66" y="470" width="8" height="90" fill="#D33A2C"/></g>`;
      const pid = 'w' + seed;
      const div = c.el('div', 's04-layer', wrap, `<svg width="1920" height="1080" style="position:absolute;left:0;bottom:0"><defs><pattern id="${pid}" width="34" height="40" patternUnits="userSpaceOnUse"><rect x="8" y="10" width="14" height="18" rx="2" fill="rgba(255,250,235,.55)"/></pattern><clipPath id="c${pid}"><path d="${d}"/></clipPath></defs>${t}<path d="${d}" fill="${col}"/><rect width="1920" height="1080" fill="url(#${pid})" clip-path="url(#c${pid})" opacity="${seed === 29 ? .9 : .5}"/></svg>`, `height:1080px;bottom:${-y0}px`);
      div.style.filter = 'drop-shadow(0 -6px 10px rgba(60,40,10,.12))';
      L.push(div); return div;
    };
    layer(0, 260, 520, 120, '#DCCFB6', 3, 1340);
    layer(60, 200, 420, 150, '#CBBB9C', 11);
    layer(140, 120, 300, 180, '#B9A683', 29);
    const t1 = c.el('div', 's04-title', wrap, 'Tokyo', 'top:170px;font-size:300px;font-weight:300;font-style:italic;text-align:left;left:200px');
    const t2 = c.el('div', 'lab', wrap, 'Mr. Cancella’s class · 2023', 'position:absolute;left:214px;top:500px;font-size:24px;color:var(--ink)');
    gsap.set(L, { rotationX: -92 });
    gsap.set(sun, { y: 600 });
    gsap.timeline()
      .to(sun, { y: 0, duration: 1.2, ease: 'power3.out' })
      .to(L, { rotationX: 0, duration: 0.9, ease: 'back.out(1.6)', stagger: 0.18 }, 0.15)
      .fromTo(t1, { y: 80, opacity: 0, rotationX: -60 }, { y: 0, opacity: 1, rotationX: 0, duration: 0.9, ease: 'power3.out' }, 0.5)
      .fromTo(t2, { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 0.6 }, 1.0);
    return wrap;
  }

  DECK.addScene('The raffle', c => {
    const smallTicket = () => `<b>¥300</b><i>ADMIT ONE</i>`;
    let tokyo, D, banner, tks = [], idCard;
    const cast = {
      school: { name: 'The school', x: 520, color: '#5B6B7D', hairStyle: 'bun', hair: '#3b2b22', skin: '#F2CFAE' },
      cancella: { name: 'Mr. Cancella', x: 1400, color: '#2F4B8C', face: 'img/faces/cancella.png', hairStyle: 'short', skin: '#E8B98F', tie: '#D33A2C' },
      ryan: { name: 'Ryan', x: 560, color: '#8E1A22', dark: '#6E1218', face: 'img/faces/ryan.png', hairStyle: 'short', hair: '#2B211B', skin: '#D19C72' },
      jonah: { name: 'Jonah', x: 1360, color: '#7A4E8C', face: 'img/faces/jonah.png', hairStyle: 'short', hair: '#1a1410', skin: '#E8B98F' },
      it: { name: 'Head of IT', x: 1400, color: '#3a3a3a', hairStyle: 'bald', glasses: true, beard: true, hair: '#6b5a4a', skin: '#F2CFAE' },
    };
    const fresh = () => { c.world.innerHTML = ''; gsap.set(c.camF, { x: 0, y: 0, scale: 1 }); };
    const mk = (ids) => { D = DECK.dialogue(c, Object.fromEntries(ids.map(k => [k, cast[k]]))); return D; };

    // NO cards
    const to = ['School office', 'IT department', 'Everyone', 'Head of IT', 'Head of IT · again', 'Head of IT · again', 'Head of IT · again'];
    let n = 0;
    function card(fast = false) {
      const i = n++;
      const k = c.el('div', 'card', c.world,
        `<div class="lab" style="position:absolute;left:64px;top:56px;color:var(--red)">To: ${to[Math.min(i, to.length - 1)]}</div>
         <div class="lab" style="position:absolute;right:64px;top:56px">From: Ryan · Healthy Habits</div>
         <div class="serif" style="position:absolute;left:60px;right:60px;top:130px;font-size:84px;line-height:1.02;letter-spacing:-.025em">Can students buy raffle tickets with their school ID?</div>`,
        `width:1180px;height:470px;left:${370 + R(-60, 60)}px;top:${300 + R(-50, 50)}px`);
      gsap.fromTo(k, { y: 900, rotation: R(-14, 14) }, { y: 0, rotation: R(-5, 5), duration: fast ? 0.28 : 0.45, ease: 'power3.out' });
      c.at(fast ? 0.3 : 0.55, () => c.stamp('NO', { parent: c.world, x: parseFloat(k.style.left) + R(700, 960), y: parseFloat(k.style.top) + R(250, 340), size: fast ? 190 : 230, rot: R(-22, -6) }));
    }

    // 323 physics
    let P = null;
    function physics() {
      const { Engine, Bodies, Composite, Body, Sleeping } = Matter;
      const TW = 104, TH = 44, COUNT = 323;
      const eng = Engine.create({ enableSleeping: true }); eng.gravity.y = 1.15;
      Composite.add(eng.world, [Bodies.rectangle(960, 1140, 2600, 120, { isStatic: true, friction: 0.9 }), Bodies.rectangle(-60, 0, 120, 5000, { isStatic: true }), Bodies.rectangle(1980, 0, 120, 5000, { isStatic: true })]);
      const layer = c.el('div', 'pile');
      const counter = c.el('div', 'serif', c.world, '0', 'position:absolute;left:0;right:0;top:360px;text-align:center;font-size:330px;line-height:1;letter-spacing:-.05em;opacity:0;text-shadow:0 0 60px var(--paper),0 0 30px var(--paper);z-index:5');
      const items = []; let running = true, spawned = 0, t0 = 0, last = 0, acc = 0, pouring = false;
      c.onClear(() => { running = false; Engine.clear(eng); });
      function spawn() {
        const b = Bodies.rectangle(R(90, 1830), R(-260, -60), TW, TH, { angle: R(0, 6.28), frictionAir: 0.015, restitution: 0.05, friction: 0.7, density: 0.0015, chamfer: { radius: 5 }, sleepThreshold: 40 });
        Body.setVelocity(b, { x: R(-3, 3), y: R(2, 9) }); Body.setAngularVelocity(b, R(-0.25, 0.25));
        Composite.add(eng.world, b);
        items.push({ b, d: c.el('div', 'tk sm' + (Math.random() < 0.12 ? ' r' : ''), layer, smallTicket()) });
        counter.textContent = ++spawned;
      }
      function loop(now) {
        if (!running) return;
        if (pouring) {
          const p = Math.min(1, (now - t0) / 4300);
          const target = Math.min(COUNT, Math.round(COUNT * Math.pow(p, 1.25)));
          while (spawned < target) spawn();
          if (spawned >= COUNT) { pouring = false; gsap.fromTo(counter, { scale: 1.25 }, { scale: 1, duration: 0.6, ease: 'elastic.out(1,.5)' }); c.shake(16); }
        }
        acc += Math.min(50, now - (last || now)); last = now;
        let k = 0; while (acc >= 16.667 && k++ < 3) { Engine.update(eng, 16.667); acc -= 16.667; }
        if (k >= 3) acc = 0;
        for (const it of items) {
          if (it.gone) continue;
          const b = it.b;
          if (!b.isSleeping || !it.slept) { it.d.style.transform = `translate(${b.position.x - TW / 2}px,${b.position.y - TH / 2}px) rotate(${b.angle}rad)`; it.slept = b.isSleeping; }
        }
        requestAnimationFrame(loop);
      }
      requestAnimationFrame(loop);
      return {
        counter, items, eng,
        pour() { gsap.to(counter, { opacity: 1, duration: 0.3 }); t0 = performance.now(); pouring = true; },
        finish() { while (spawned < COUNT) spawn(); pouring = false; },
        pluck() {
          let best = null;
          for (const it of items) if (!it.gone && it.b.position.x > 600 && it.b.position.x < 1320 && (!best || it.b.position.y < best.b.position.y)) best = it;
          if (!best) best = items[items.length - 1];
          if (!best) return { x: 960, y: 800, a: 0 };
          const { x, y } = best.b.position, a = best.b.angle;
          best.gone = true; best.d.remove(); Composite.remove(eng.world, best.b);
          for (const it of items) {
            if (it.gone) continue;
            const dx = it.b.position.x - x, dy = it.b.position.y - y, d = Math.hypot(dx, dy) || 1;
            if (d < 420) { Sleeping.set(it.b, false); Body.setVelocity(it.b, { x: dx / d * 9 * (1 - d / 420), y: -14 * (1 - d / 420) }); Body.setAngularVelocity(it.b, R(-0.3, 0.3)); }
          }
          return { x, y, a };
        },
      };
    }

    return [
      { cue: 'So let\'s go back to Mr. Cancella\'s class', hold: 4, run() { fresh(); tokyo = skyline(c); } },
      { cue: 'The school asked, "Oh, so the money is going to charity, right?"', hold: 7, run() {
          gsap.to(tokyo, { opacity: 0, duration: 0.5 });
          const d = mk(['school', 'cancella']); d.set('classroom');
          d.enter('school'); d.enter('cancella', { delay: 0.25 });
          c.at(0.9, () => d.say('school', 'So the money is going to charity, right?', { react: { cancella: 'nod' } }));
          c.at(3.9, () => d.say('cancella', 'Nope. They’re entrepreneurs. They keep the money.', { shout: false, react: { school: 'shock' } }));
          c.at(7.2, () => d.P.school.root.isConnected && d.cam(null));
        } },
      { cue: 'So my best friend Jonah and I started a business called Healthy Habits', hold: 5, run() {
          fresh();
          banner = c.el('div', 's04-banner', c.world, 'Healthy Habits');
          c.el('div', 'lab', c.world, 'everything sugar-free', 'position:absolute;left:0;right:0;top:236px;text-align:center;color:var(--red);font-size:20px');
          gsap.fromTo(banner, { y: -300, rotation: -4 }, { y: 0, rotation: 0, duration: 0.8, ease: 'elastic.out(1,.6)' });
          [['cotton', 'cotton candy'], ['boba', 'boba'], ['lemon', 'lemonade']].forEach(([ic, nm], i) => {
            const t = c.el('div', 's04-tk', c.world, `<div class="ic">${ICON[ic]}</div><div class="nm">${nm}</div><div class="sf">SUGAR-FREE</div>`, `left:${250 + i * 520}px;top:430px`);
            tks.push(t);
            gsap.fromTo(t, { y: 800, rotation: R(-30, 30) }, { y: 0, rotation: R(-5, 5), duration: 0.7, ease: 'back.out(1.4)', delay: 0.5 + i * 0.22 });
          });
        } },
      { cue: 'But then I had two crazy ideas', hold: 7, run() {
          gsap.killTweensOf(tks); banner && gsap.killTweensOf(banner);
          tks.forEach((t, i) => gsap.to(t, { y: 900, rotation: R(-40, 40), duration: 0.5, ease: 'power2.in', delay: i * 0.05 }));
          gsap.to(banner, { y: -320, duration: 0.5, ease: 'power2.in' });
          const d = mk(['ryan', 'jonah']); d.set('classroom');
          d.enter('ryan', { delay: 0.4 }); d.enter('jonah', { delay: 0.6 });
          // the Apple Watch prize floats between them
          const w = c.el('div', 'abs', c.world, `<svg width="200" height="260" viewBox="0 0 200 260"><rect x="55" y="0" width="90" height="70" rx="16" fill="#2a2a2a"/><rect x="55" y="190" width="90" height="70" rx="16" fill="#2a2a2a"/><rect x="20" y="40" width="160" height="180" rx="44" fill="#1c1c1c"/><rect x="34" y="54" width="132" height="152" rx="34" fill="#0d0d0d"/><circle cx="100" cy="130" r="44" fill="none" stroke="#D33A2C" stroke-width="12" stroke-dasharray="210 80"/><rect x="180" y="100" width="12" height="40" rx="5" fill="#333"/></svg>`, 'left:860px;top:330px;z-index:4');
          gsap.fromTo(w, { scale: 0, rotation: -30 }, { scale: 1, rotation: 0, duration: 0.6, ease: 'back.out(3)', delay: 1.0 });
          gsap.to(w, { y: -16, duration: 1.2, yoyo: true, repeat: -1, ease: 'sine.inOut', delay: 1.6 });
          c.at(1.2, () => d.say('ryan', 'Let’s raffle off a brand-new Apple Watch!', { cam: false }));
          c.at(4.1, () => { gsap.to(w, { opacity: 0.35, duration: 0.4 }); d.say('jonah', 'That’s the stupidest idea I’ve ever heard.', { shout: true, cam: false, react: { ryan: 'sink' } }); });
        } },
      { cue: '"Alright, Ryan, if this idea is so great, then you buy the Apple Watch."', hold: 9, run() {
          const d = D; if (!d) return; d.flush();
          d.say('jonah', 'Then YOU buy the Apple Watch.', { cam: false, react: { ryan: 'stare' } });
          c.at(2.6, () => d.say('ryan', 'Sure. But when it works, I keep all the money.', { cam: false, react: { jonah: 'shock' } }));
          c.at(5.8, () => d.say('jonah', 'Fine. I know you’re crazy. Let’s do it.', { cam: false, react: { ryan: 'stand' } }));
        } },
      { cue: 'Not every middle schooler carries cash', hold: 5, run() {
          fresh();
          idCard = c.el('div', 's04-id', c.world,
            `<div class="top">STUDENT ID</div><div class="ph"></div><div class="ln" style="top:170px;width:330px"></div><div class="ln" style="top:212px;width:240px"></div><div class="ln" style="top:254px;width:280px"></div>
             <div class="bal"><small>Lunch balance</small>¥ 4,800</div><div class="chip"></div>`);
          gsap.fromTo(idCard, { rotationY: -100, x: -600, transformPerspective: 2000 }, { rotationY: 0, x: 0, duration: 0.9, ease: 'power3.out' });
          const t = c.el('div', 'tk sm', c.world, smallTicket(), 'transform:scale(3.4);left:1520px;top:500px;z-index:5');
          gsap.fromTo(t, { x: 600, rotation: 40 }, { x: 0, rotation: -8, duration: 0.7, ease: 'back.out(1.6)', delay: 0.9 });
          const eq = c.el('div', 'big-type', c.world, '=?', 'left:1440px;top:280px;font-size:200px;color:var(--red);font-style:italic;opacity:0');
          gsap.to(eq, { opacity: 1, duration: 0.3, delay: 1.5 });
        } },
      { cue: 'I emailed the school office', hold: 2.4, run: () => { fresh(); n = 0; card(); } },
      { cue: 'I emailed the IT department', hold: 2.4, run: () => card() },
      { cue: 'I emailed pretty much everyone', hold: 2.4, run: () => card() },
      { cue: 'I went again, and again, and again', hold: 3, run: () => { card(true); c.at(0.55, () => card(true)); c.at(1.1, () => card(true)); c.at(1.65, () => card(true)); } },
      { cue: 'and he said yes', hold: 6, run() {
          // head of IT finally answers
          const dim = c.el('div', 'abs', c.world, '', 'inset:0;background:rgba(239,231,214,.82);z-index:9');
          gsap.fromTo(dim, { opacity: 0 }, { opacity: 1, duration: 0.4 });
          const host = c.el('div', 'abs', c.world, '', 'inset:0;z-index:10');
          const d = DECK.dialogue(c, { it: Object.assign({}, cast.it, { x: 1380 }) }, { parent: host });
          d.set('office'); d.enter('it', { from: 'right' });
          c.at(0.9, () => d.say('it', '…Yes.', { cam: false }));
          c.at(2.0, () => { d.hush(); c.stamp('YES', { size: 560, rot: -9, big: true, parent: host }); });
          // card reader + iPad
          const ipad = c.el('div', 'abs', c.world, '<div style="position:absolute;inset:18px;border-radius:18px;background:linear-gradient(135deg,#2b3a55,#11161f)"></div>', 'left:120px;top:600px;width:420px;height:300px;border-radius:30px;background:#1a1a1a;z-index:12;box-shadow:0 30px 40px rgba(0,0,0,.3)');
          const rd = c.el('div', 'abs', c.world, '<div style="position:absolute;left:30px;top:24px;right:30px;height:60px;border-radius:10px;background:#3f6;opacity:.7"></div>', 'left:450px;top:780px;width:190px;height:240px;border-radius:24px;background:#2a2a2a;z-index:13;box-shadow:0 20px 30px rgba(0,0,0,.3)');
          gsap.fromTo([ipad, rd], { y: 600, rotation: -20 }, { y: 0, rotation: -6, duration: 0.6, ease: 'back.out(1.5)', delay: 3.0, stagger: 0.15 });
        } },
      { cue: 'How many raffle tickets do you think we sold?', hold: 3, run() {
          fresh();
          P = physics();
          const q = c.el('div', 'serif', c.world, 'How many raffle tickets?', 'position:absolute;left:0;right:0;top:250px;text-align:center;font-size:96px;font-style:italic;font-weight:300;letter-spacing:-.02em');
          gsap.from(q, { opacity: 0, y: 30, duration: 0.8 });
          P.q = q;
        } },
      { cue: 'We sold three hundred and twenty-three tickets', hold: 7, run() {
          if (!P) P = physics();
          P.q && gsap.to(P.q, { opacity: 0, y: -30, duration: 0.4 });
          P.pour();
        } },
      { cue: 'And that\'s the student who won the Apple Watch', hold: 5, run() {
          if (!P) { P = physics(); P.finish(); }
          const { x, y, a } = P.pluck();
          const wrap = c.el('div', 'vtwrap', c.world, '', 'left:660px;top:100px;width:600px;height:880px;z-index:20');
          const big = c.el('div', 'vt', wrap,
            `<div class="face front">
               <div class="lab" style="position:absolute;left:52px;top:56px;color:var(--red)">Healthy Habits · Raffle</div>
               <div class="serif" style="position:absolute;left:46px;top:110px;font-size:110px;line-height:.95;letter-spacing:-.03em">Apple<br>Watch</div>
               <div class="serif" style="position:absolute;left:48px;top:420px;font-size:220px;line-height:1;letter-spacing:-.05em;color:var(--red)">¥300</div>
               <div class="lab" style="position:absolute;left:52px;top:650px">Tokyo · 2023</div>
               <div class="perf"></div>
               <div class="lab" style="position:absolute;left:0;right:0;top:770px;text-align:center;letter-spacing:.35em">Admit one chance</div>
             </div>
             <div class="face back">
               <div style="position:absolute;left:30px;right:30px;top:30px;height:640px;border-radius:14px;background:url(img/raffle-winner.jpg) center 22%/cover"></div>
               <div class="perf"></div>
               <div class="lab" style="position:absolute;left:52px;top:772px;color:var(--red)">The winner</div>
               <div class="serif" style="position:absolute;right:50px;top:748px;font-size:56px;font-style:italic;font-weight:300">Apple Watch</div>
             </div>`);
          gsap.set(wrap, { x: x - 960, y: y - 540, scale: 104 / 600, rotation: a * 57.3 - 90 });
          gsap.set(big, { transformPerspective: 2400 });
          gsap.timeline()
            .to(wrap, { x: 0, y: 0, scale: 1, rotation: -3, duration: 1.0, ease: 'power3.out' })
            .to(P.counter, { opacity: 0, duration: 0.4 }, 0)
            .to(big, { rotationY: 180, duration: 1.0, ease: 'power2.inOut' }, '+=0.35')
            .to(wrap, { scale: 1.04, duration: 0.5, yoyo: true, repeat: 1, ease: 'sine.inOut' }, '<');
        } },
      { cue: 'made twice as much money as everything else we sold, combined', hold: 5, run() {
          c.flood({ x: 960, y: 560 });
          const t = c.el('div', 'big-type', c.world, '×2', 'left:0;right:0;top:250px;text-align:center;font-size:520px;color:var(--stock);opacity:0;z-index:30');
          const s = c.el('div', 'serif', c.world, 'vs. everything else we sold. Combined.', 'position:absolute;left:0;right:0;top:820px;text-align:center;font-size:52px;font-style:italic;font-weight:300;color:var(--stock);opacity:0;z-index:30');
          gsap.fromTo(t, { scale: 2.2, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.35, ease: 'power4.in', delay: 0.75, onComplete: () => c.shake(30) });
          gsap.to(s, { opacity: 0.9, duration: 0.8, delay: 1.4 });
        } },
      { cue: 'we donated part of the money to Table for Two', hold: 7, run() {
          fresh();
          // a paper donation receipt (no email addresses on screen)
          const rc = c.el('div', 'abs', c.world, `
            <div style="padding:56px 60px 70px;font:500 30px ui-monospace,Menlo,monospace;color:#2a2622">
              <div style="text-align:center;font:800 54px ui-monospace,Menlo;letter-spacing:-.01em">TABLE FOR TWO</div>
              <div style="text-align:center;font-size:20px;letter-spacing:.2em;color:#6d665b;margin-top:6px">SCHOOL LUNCHES FOR KIDS IN NEED</div>
              <div style="border-bottom:3px dashed #bbb2a2;margin:34px 0"></div>
              <div style="display:flex;justify-content:space-between"><span>One-time donation</span><span>05/23/2023</span></div>
              <div style="display:flex;justify-content:space-between;margin-top:18px"><span>From</span><span>Ryan · Healthy Habits</span></div>
              <div style="border-bottom:3px dashed #bbb2a2;margin:34px 0"></div>
              <div style="text-align:center;font-size:20px;letter-spacing:.3em;color:#6d665b">IN HONOR OF</div>
              <div class="s04-hon" style="text-align:center;font:italic 400 96px/1.05 Fraunces;letter-spacing:-.03em;margin-top:14px;color:var(--ink)"></div>
              <div style="border-bottom:3px dashed #bbb2a2;margin:34px 0"></div>
              <div style="display:flex;justify-content:space-between;font:800 54px ui-monospace,Menlo"><span>TOTAL</span><span>$101.00</span></div>
            </div>`, 'left:510px;top:80px;width:900px;background:#fffdf7;box-shadow:0 30px 50px rgba(60,40,10,.22);transform-origin:50% 0');
          gsap.fromTo(rc, { y: -1100, rotation: 4 }, { y: 0, rotation: -1, duration: 1.3, ease: 'power3.out' });
          const hon = rc.querySelector('.s04-hon'), txt = 'Mr. Cancella';
          let i = 0;
          c.at(1.5, function type() { if (!hon.isConnected) return; hon.textContent = txt.slice(0, ++i); if (i < txt.length) c.at(0.07, type); else c.at(0.5, () => c.stamp('THANK YOU', { x: 1300, y: 860, size: 92, rot: -12 })); });
        } },
    ];
  });
})();
