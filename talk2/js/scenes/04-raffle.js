/* 04 THE RAFFLE (v2): a red sun opens into real Tokyo, the school vs. Mr. Cancella, Healthy Habits, two crazy ideas
   (real Apple Watch), the school ID, emails that all say NO, the head of IT's door (NO NO NO NO), the door opens: YES,
   slot-machine reels spin while the room guesses, lock on 323 and the tickets pour, the real winner photo, the real
   sales numbers (x2), and the real Table for Two receipt "in honor of Mr. Cancella" over a real Table for Two photo. */
(() => {
  const st = document.createElement('style');
  st.textContent = `
  .s04-full{position:absolute;inset:0;overflow:hidden}
  .s04-pile .tk.sm b{font:800 24px Archivo;font-stretch:78%;top:8px}
  .s04-cond{position:absolute;font-family:Archivo;font-weight:900;font-stretch:64%;line-height:.82;white-space:nowrap;letter-spacing:0}
  .s04-ser{position:absolute;font-family:'Bodoni Moda',Fraunces,serif;line-height:.95;letter-spacing:-.02em;white-space:nowrap}
  .s04-card{position:absolute;background:linear-gradient(170deg,#fffcf3,#f5ecd8);border-radius:18px;
    box-shadow:0 34px 50px rgba(40,20,5,.3),0 4px 8px rgba(40,20,5,.16)}
  .s04-tk{position:absolute;width:500px;height:360px;background:linear-gradient(170deg,#fffcf3,#f5ecd8);border-radius:20px;box-shadow:0 34px 50px rgba(60,10,5,.35);
    -webkit-mask:radial-gradient(circle at 0 62%,#0000 26px,#000 26.5px),radial-gradient(circle at 100% 62%,#0000 26px,#000 26.5px);-webkit-mask-composite:source-in;mask-composite:intersect}
  .s04-tk .ic{position:absolute;left:0;right:0;top:20px;text-align:center}
  .s04-tk .nm{position:absolute;left:0;right:0;bottom:34px;text-align:center;font:600 66px 'Bodoni Moda',serif;letter-spacing:-.02em;color:var(--ink)}
  .s04-tk:after{content:"";position:absolute;left:40px;right:40px;top:62%;border-top:3px dotted #d6cbb4}
  .s04-mail{position:absolute;width:1200px;height:520px;background:#fffdf7;border-radius:22px;overflow:hidden;
    box-shadow:0 40px 60px rgba(40,20,5,.3),0 4px 8px rgba(40,20,5,.15)}
  .s04-mail .bar{position:absolute;left:0;right:0;top:0;height:76px;background:#ece3cf;display:flex;align-items:center;padding-left:34px;gap:16px}
  .s04-mail .bar i{width:24px;height:24px;border-radius:50%;background:#d6cbb4}
  .s04-mail .bar i:first-child{background:#D33A2C}
  .s04-mail .to{position:absolute;left:60px;top:120px;font:800 54px Archivo;font-stretch:80%;color:var(--mute)}
  .s04-mail .to b{color:var(--ink);font-weight:900}
  .s04-mail .sub{position:absolute;left:58px;right:60px;top:220px;font:600 92px/1.02 'Bodoni Moda',serif;letter-spacing:-.02em;color:var(--ink)}
  .s04-door{position:absolute;left:640px;top:110px;width:640px;height:900px;transform-origin:0 50%;
    background:linear-gradient(90deg,#7b5a39,#8f6a45 40%,#7d5b3a);border-radius:8px 8px 0 0;box-shadow:inset 0 0 0 14px #6a4c30,0 30px 50px rgba(30,15,5,.4)}
  .s04-door .pn{position:absolute;left:70px;right:70px;border-radius:6px;box-shadow:inset 0 0 0 10px rgba(50,30,15,.35),inset 0 0 30px rgba(0,0,0,.15)}
  .s04-door .knob{position:absolute;right:56px;top:480px;width:56px;height:56px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#f6dd8c,#b8913a 60%,#7a5c1c)}
  .s04-door .sign{position:absolute;left:110px;right:110px;top:90px;height:150px;background:#FBF6EA;border-radius:10px;display:flex;align-items:center;justify-content:center;
    font:900 84px Archivo;font-stretch:66%;color:var(--ink);box-shadow:0 6px 10px rgba(0,0,0,.25)}
  .s04-reel{position:absolute;top:0;width:330px;height:460px;overflow:hidden;border-radius:22px;background:linear-gradient(#e9e0cb,#fffdf6 22%,#fffdf6 78%,#e9e0cb);
    box-shadow:inset 0 14px 20px rgba(60,40,10,.25),inset 0 -14px 20px rgba(60,40,10,.25)}
  .s04-reel .col{position:absolute;left:0;right:0;top:0}
  .s04-reel .col div{height:460px;display:flex;align-items:center;justify-content:center;font:900 400px/1 Archivo,sans-serif;font-stretch:66%;color:var(--ink)}
  .s04-slot{position:absolute;left:370px;top:240px;width:1180px;height:560px;border-radius:44px;background:var(--red);
    box-shadow:0 40px 70px rgba(90,20,10,.4),inset 0 -12px 0 rgba(0,0,0,.18),inset 0 6px 0 rgba(255,255,255,.2);z-index:30}
  .s04-col{position:absolute;bottom:0;width:340px;transform-origin:50% 100%;background:linear-gradient(170deg,#fffcf3,#f1e6cf);border-radius:14px 14px 0 0;
    box-shadow:0 -10px 40px rgba(60,10,5,.3)}
  .s04-rc{position:absolute;width:820px;background:#fffdf7;box-shadow:0 40px 60px rgba(0,0,0,.4);transform-origin:50% 0;
    -webkit-mask:linear-gradient(#000,#000) top/100% calc(100% - 18px) no-repeat,radial-gradient(circle at 18px 100%,#000 12px,#0000 12.5px) bottom/36px 18px repeat-x}
  .s04-rc .m{font:600 40px ui-monospace,Menlo,monospace;color:#2a2622}
  .s04-rc .row{display:flex;justify-content:space-between;margin-top:14px}
  .s04-rc .dash{border-bottom:4px dashed #c9bfae;margin:30px 0}
  `;
  document.head.appendChild(st);

  const R = gsap.utils.random;
  // warm the cache so real photos never pop in late
  ['img/s04/tokyo.jpg', 'img/s04/apple-watch.png', 'img/raffle-winner.jpg', 'img/s04/tfat-kids-alt.jpg', 'img/s04/tablefortwo-logo.png', 'img/faces/cancella.png', 'img/faces/ryan.png']
    .forEach(src => { const i = new Image(); i.src = src; });

  // paper icons for the Healthy Habits menu
  const ICON = {
    cotton: `<svg width="190" height="190" viewBox="0 0 150 150"><path d="M75 148 L62 80 L88 80Z" fill="#c9a36b"/><circle cx="52" cy="60" r="36" fill="#F6C6D6"/><circle cx="98" cy="58" r="36" fill="#F3B3C9"/><circle cx="75" cy="34" r="34" fill="#F8D3E0"/></svg>`,
    boba: `<svg width="190" height="190" viewBox="0 0 150 150"><rect x="70" y="2" width="12" height="60" rx="5" fill="#D33A2C" transform="rotate(12 76 32)"/><path d="M36 44 L114 44 L104 146 L46 146Z" fill="#E9D2B4"/><path d="M40 84 L110 84 L104 146 L46 146Z" fill="#C79A6B"/><g fill="#3a2a22"><circle cx="58" cy="132" r="8"/><circle cx="76" cy="136" r="8"/><circle cx="94" cy="131" r="8"/><circle cx="66" cy="118" r="8"/><circle cx="86" cy="119" r="8"/></g><rect x="32" y="36" width="86" height="12" rx="6" fill="#fff"/></svg>`,
    lemon: `<svg width="190" height="190" viewBox="0 0 150 150"><path d="M40 30 L110 30 L102 146 L48 146Z" fill="#FBEFA4"/><path d="M43 60 L107 60 L102 146 L48 146Z" fill="#F7DF5E"/><circle cx="104" cy="40" r="26" fill="#F2C531"/><circle cx="104" cy="40" r="18" fill="#FBE58A"/><path d="M104 22 V58 M86 40 H122 M91 27 L117 53 M117 27 L91 53" stroke="#F2C531" stroke-width="2.5"/></svg>`,
  };

  DECK.addScene('The raffle', c => {
    const { el } = c;
    let live = [];
    const track = t => { live.push(t); return t; };
    const finish = () => { live.forEach(t => { try { t.progress(1); } catch (e) { } }); live = []; if (D) { try { D.flush(); } catch (e) { } } };
    const fresh = () => { finish(); gsap.killTweensOf(c.camF); c.world.innerHTML = ''; gsap.set(c.camF, { x: 0, y: 0, scale: 1, rotation: 0 }); D = null; };
    let D = null, mails = [], P = null, slot = null, reels = [];
    const cast = {
      school: { name: 'The school', x: 520, color: '#5B6B7D', hairStyle: 'bun', hair: '#3b2b22', skin: '#F2CFAE' },
      cancella: { name: 'Mr. Cancella', x: 1400, color: '#2F4B8C', face: 'img/faces/cancella.png', hairStyle: 'short', skin: '#E8B98F', tie: '#D33A2C' },
      ryan: { name: 'Ryan', x: 520, color: '#8E1A22', dark: '#6E1218', face: 'img/faces/ryan.png', hairStyle: 'short', hair: '#2B211B', skin: '#D19C72' },
      jonah: { name: 'Jonah', x: 1400, color: '#7A4E8C', hairStyle: 'short', hair: '#1a1410', skin: '#E8B98F' },
      it: { name: 'Head of IT', x: 960, color: '#3a3a3a', hairStyle: 'bald', glasses: true, beard: true, hair: '#6b5a4a', skin: '#F2CFAE' },
    };
    const mk = ids => { D = DECK.dialogue(c, Object.fromEntries(ids.map(k => [k, cast[k]]))); return D; };

    /* ================= 0 · Tokyo ================= */
    function s0() {
      fresh();
      const box = el('div', 's04-full', c.world, '', 'background:#FBF6EA');
      const ph = el('div', 'abs', box, '', 'inset:-30px;background:url(img/s04/tokyo.jpg) center 62%/cover');
      const shade = el('div', 'abs', box, '', 'inset:0;background:linear-gradient(180deg,rgba(28,26,22,0) 30%,rgba(28,26,22,.72));');
      el('div', 'abs', box, 'Photo: Morio / Wikimedia Commons, CC BY-SA 3.0', 'right:16px;bottom:10px;font:500 14px Archivo;color:rgba(255,255,255,.55)');
      const sun = el('div', 'abs', box, '', 'left:960px;top:540px;width:440px;height:440px;margin:-220px 0 0 -220px;border-radius:50%;background:#D33A2C;z-index:2');
      const title = el('div', 's04-cond', box, [...'TOKYO'].map(ch => `<span style="display:inline-block">${ch}</span>`).join(''), 'left:90px;top:560px;font-size:390px;color:#FBF6EA;z-index:3;text-shadow:0 20px 50px rgba(0,0,0,.35)');
      const yr = el('div', 's04-ser', box, '2023', 'left:118px;top:370px;font-size:170px;font-style:italic;font-weight:500;color:#FBF6EA;z-index:3;text-shadow:0 10px 30px rgba(0,0,0,.4)');
      gsap.set([ph, shade], { clipPath: 'circle(0px at 960px 540px)' });
      const tl = track(gsap.timeline());
      tl.fromTo(sun, { scale: 0 }, { scale: 1, duration: 0.7, ease: 'back.out(2.2)' }, 0.1)
        .add(() => c.shake(10), 0.45)
        .to([ph, shade], { clipPath: 'circle(1200px at 960px 540px)', duration: 1.3, ease: 'power3.inOut' }, 0.95)
        .to(sun, { left: 1580, top: 250, scale: 0.6, duration: 1.3, ease: 'power3.inOut' }, 0.95)
        .fromTo(title.children, { yPercent: 120, opacity: 0, rotation: () => R(-12, 12) }, { yPercent: 0, opacity: 1, rotation: 0, duration: 0.6, ease: 'power4.out', stagger: 0.08 }, 1.6)
        .add(() => c.shake(12), 1.9)
        .fromTo(yr, { x: -120, opacity: 0 }, { x: 0, opacity: 1, duration: 0.7, ease: 'power3.out' }, 2.2)
        .fromTo(ph, { scale: 1.12 }, { scale: 1, duration: 2.4, ease: 'power2.out' }, 0.95);
      c.at(3.4, () => {
        gsap.to(ph, { scale: 1.12, x: -40, duration: 30, ease: 'sine.inOut' });
        gsap.to(sun, { y: -30, duration: 5, yoyo: true, repeat: -1, ease: 'sine.inOut' });
      });
      // "two weeks" / "only one rule: help the world" / "we got to keep the money"
      const beats = [
        { at: 8.5, html: '<div class="s04-cond" style="left:44px;top:40px;font-size:240px;color:var(--red)">2</div><div class="s04-cond" style="left:190px;top:84px;font-size:150px">WEEKS</div>', x: 1200, y: 130, r: -5 },
        { at: 12.5, html: '<div class="s04-cond" style="left:44px;top:40px;font-size:240px;color:var(--red)">1</div><div class="s04-cond" style="left:170px;top:62px;font-size:96px">RULE:</div><div class="s04-ser" style="left:172px;top:150px;font-size:76px;font-style:italic">help the world</div>', x: 1230, y: 380, r: 4 },
        { at: 16.5, html: '<div class="s04-cond" style="left:48px;top:64px;font-size:150px">KEEP THE</div><div class="s04-cond" style="left:48px;top:150px;font-size:150px;color:var(--red)">MONEY</div>', x: 1190, y: 640, r: -3 },
      ];
      beats.forEach(b => c.at(b.at, () => {
        const k = el('div', 's04-card', box, b.html, `left:${b.x}px;top:${b.y}px;width:660px;height:280px;z-index:4`);
        gsap.fromTo(k, { x: 900, rotation: b.r + 25, scale: 1.2 }, { x: 0, rotation: b.r, scale: 1, duration: 0.55, ease: 'power3.out', onComplete: () => c.shake(8) });
      }));
    }

    /* ================= 1 · the school vs. Mr. Cancella ================= */
    function s1() {
      finish();
      const old = c.world.firstChild;
      if (old) gsap.to(old, { yPercent: -100, duration: 0.6, ease: 'power3.in', onComplete: () => old.remove() });
      const d = mk(['school', 'cancella']); d.set('classroom');
      d.enter('school', { delay: 0.3 }); d.enter('cancella', { delay: 0.5 });
      c.at(1.1, () => d.say('school', 'So the money is going to charity, right?', { react: { cancella: 'nod' } }));
      c.at(4.2, () => d.say('cancella', 'Nope. They’re entrepreneurs. They keep the money.', { react: { school: 'shock' } }));
      c.at(7.8, () => d.cam(null));
    }

    /* ================= 2 · Healthy Habits ================= */
    function s2() {
      fresh();
      const box = el('div', 's04-full', c.world, '', 'background:#D33A2C');
      const t1 = el('div', 's04-ser', box, 'Healthy', 'left:0;right:0;top:70px;text-align:center;font-size:200px;font-style:italic;font-weight:500;color:#FBF6EA');
      const t2 = el('div', 's04-cond', box, 'HABITS', 'left:0;right:0;top:250px;text-align:center;font-size:190px;color:#1C1A16');
      const strip = el('div', 'abs', box, '<div class="s04-cond" style="position:static;font-size:84px;color:#D33A2C">SUGAR-FREE</div>', 'left:1290px;top:300px;padding:22px 40px 14px;background:#FBF6EA;box-shadow:0 14px 24px rgba(60,10,5,.35);z-index:3');
      const tks = [['cotton', 'cotton candy'], ['boba', 'boba'], ['lemon', 'lemonade']].map(([ic, nm], i) =>
        el('div', 's04-tk', box, `<div class="ic">${ICON[ic]}</div><div class="nm">${nm}</div>`, `left:${170 + i * 560}px;top:560px`));
      gsap.set(tks, { y: 900 }); gsap.set(strip, { opacity: 0 });
      const tl = track(gsap.timeline());
      tl.fromTo(box, { clipPath: 'circle(0px at 960px 540px)' }, { clipPath: 'circle(1200px at 960px 540px)', duration: 0.8, ease: 'power3.inOut' }, 0)
        .fromTo(t1, { y: -300, rotation: -6, opacity: 0 }, { y: 0, rotation: 0, opacity: 1, duration: 0.7, ease: 'back.out(1.6)' }, 0.35)
        .fromTo(t2, { scale: 2.4, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.3, ease: 'power4.in' }, 0.75)
        .add(() => c.shake(14), 1.05)
        .fromTo(strip, { opacity: 0, scale: 2.2, rotation: 20 }, { opacity: 1, scale: 1, rotation: -6, duration: 0.3, ease: 'power4.in' }, 2.2)
        .add(() => c.shake(10), 2.5);
      tks.forEach((t, i) => tl.fromTo(t, { y: 900, rotation: R(-30, 30) }, { y: 0, rotation: [-4, 2, -2][i], duration: 0.7, ease: 'back.out(1.4)' }, 3.4 + i * 0.75)
        .add(() => c.shake(6), 3.8 + i * 0.75));
      c.at(6.5, () => tks.forEach((t, i) => gsap.to(t, { y: -16, rotation: [-2, 4, -4][i], duration: 2 + i * 0.4, yoyo: true, repeat: -1, ease: 'sine.inOut' })));
    }

    /* ================= 3 · two crazy ideas (Apple Watch) ================= */
    let watch = null;
    function s3() {
      fresh();
      const box = el('div', 's04-full', c.world, '', 'z-index:30;background:#1C1A16');
      const two = el('div', 's04-ser', box, '2', 'left:0;right:0;top:-40px;text-align:center;font-size:760px;font-weight:600;color:#D33A2C');
      const cr = el('div', 's04-cond', box, 'CRAZY IDEAS', 'left:0;right:0;top:720px;text-align:center;font-size:240px;color:#FBF6EA');
      const d = mk(['ryan', 'jonah']); d.set('classroom');
      watch = el('div', 'abs', c.world, '<img src="img/s04/apple-watch.png" style="width:100%;height:100%;display:block">', 'left:1050px;top:540px;width:330px;height:330px;z-index:25;filter:drop-shadow(0 30px 30px rgba(0,0,0,.3))');
      gsap.set(watch, { scale: 0 });
      const tl = track(gsap.timeline());
      tl.fromTo(two, { scale: 3, opacity: 0, rotation: -20 }, { scale: 1, opacity: 1, rotation: 0, duration: 0.3, ease: 'power4.in' }, 0.05)
        .add(() => c.shake(26), 0.35)
        .fromTo(cr, { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.45, ease: 'power4.out' }, 0.45)
        .to(box, { clipPath: 'inset(0 0 100% 0)', duration: 0.7, ease: 'power4.inOut' }, 2.2)
        .add(() => { d.enter('ryan'); d.enter('jonah', { delay: 0.15 }); }, 2.4)
        .to(watch, { scale: 1, rotation: 0, duration: 0.8, ease: 'back.out(2.2)' }, 3.0)
        .add(() => c.shake(8), 3.3);
      gsap.set(box, { clipPath: 'inset(0 0 0% 0)' });
      c.at(3.9, () => {
        gsap.to(watch, { y: -20, rotation: 3, duration: 1.6, yoyo: true, repeat: -1, ease: 'sine.inOut' });
        d.say('ryan', 'Let’s raffle off a brand-new Apple Watch!', { cam: false });
      });
      c.at(8.8, () => { gsap.to(watch, { opacity: 0, scale: 0.6, duration: 0.25 }); d.say('jonah', 'That’s the stupidest idea I’ve ever heard.', { shout: true, cam: false, react: { ryan: 'sink' } }); });
    }

    /* ================= 4 · "then you buy the Apple Watch" ================= */
    function s4() {
      finish();
      if (!D) { s3(); finish(); }
      const d = D;
      if (watch) gsap.to(watch, { opacity: 0, scale: 0.6, duration: 0.3 });
      d.say('jonah', 'Then YOU buy the Apple Watch.', { cam: false, react: { ryan: 'stare' } });
      c.at(2.8, () => d.say('ryan', 'Sure. But when it works, I keep all the money.', { cam: false, react: { jonah: 'shock' } }));
      c.at(6.2, () => d.say('jonah', 'Fine. I know you’re crazy. Let’s do it.', { cam: false, react: { ryan: 'stand' } }));
    }

    /* ================= 5 · the school ID ================= */
    function s5() {
      fresh();
      const box = el('div', 's04-full', c.world, '', 'perspective:2200px');
      const id = el('div', 'abs', box, `
        <div style="position:absolute;left:0;right:0;top:0;height:150px;background:#1f3b33"></div>
        <div class="s04-cond" style="left:56px;top:42px;font-size:84px;color:#FBF6EA">STUDENT ID</div>
        <svg width="250" height="300" viewBox="0 0 250 300" style="position:absolute;left:56px;top:200px;border-radius:16px;background:#d9cdb5">
          <circle cx="125" cy="118" r="62" fill="#b9aa8c"/><path d="M20 300 C30 200 220 200 230 300Z" fill="#b9aa8c"/></svg>
        <div style="position:absolute;left:350px;top:215px;width:380px;height:30px;border-radius:15px;background:#e2d7c1"></div>
        <div style="position:absolute;left:350px;top:270px;width:280px;height:30px;border-radius:15px;background:#e2d7c1"></div>
        <div class="s04-cond s04-lunch" style="left:350px;top:350px;font-size:70px;color:var(--mute)">LUNCH</div>
        <div class="s04-cond s04-bal" style="left:350px;top:425px;font-size:150px;color:#1f3b33">¥4,800</div>
        <div style="position:absolute;right:60px;top:210px;width:130px;height:100px;border-radius:16px;background:linear-gradient(135deg,#efd27a,#b8913a)"></div>`,
        'left:230px;top:200px;width:1000px;height:630px;border-radius:40px;background:linear-gradient(135deg,#fffcf3,#efe6d2);overflow:hidden;box-shadow:0 50px 70px rgba(40,20,5,.3)');
      const tk = el('div', 'abs', box, '<div class="s04-cond" style="left:40px;top:34px;font-size:110px;color:var(--red)">RAFFLE</div><div class="s04-cond" style="left:40px;top:150px;font-size:100px;color:var(--ink)">$2</div>',
        'left:1330px;top:380px;width:440px;height:280px;background:#FBF6EA;border-radius:18px;box-shadow:0 30px 40px rgba(40,20,5,.25);-webkit-mask:radial-gradient(circle at 0 50%,#0000 24px,#000 24.5px),radial-gradient(circle at 100% 50%,#0000 24px,#000 24.5px);-webkit-mask-composite:source-in;mask-composite:intersect');
      const q = el('div', 's04-ser', box, '?', 'left:1440px;top:-40px;font-size:420px;font-weight:600;font-style:italic;color:var(--red);z-index:3');
      const bal = id.querySelector('.s04-bal');
      gsap.set(id, { scale: 1.1, transformOrigin: '30% 50%' });
      gsap.set([tk, q], { opacity: 0 });
      const tl = track(gsap.timeline());
      tl.fromTo(id, { rotationY: -95, rotationX: 20, x: -700, y: 120 }, { rotationY: 12, rotationX: 6, x: 0, y: 0, duration: 1.0, ease: 'power3.out' }, 0.1)
        .to(id, { rotationY: 8, rotationX: 4, duration: 0.6, ease: 'sine.inOut' })
        .fromTo(bal, { scale: 1 }, { scale: 1.15, duration: 0.25, yoyo: true, repeat: 1, ease: 'power2.out', transformOrigin: '0 50%' }, 2.4)
        .fromTo(tk, { opacity: 1, x: 700, rotation: 40 }, { opacity: 1, x: 0, rotation: -8, duration: 0.7, ease: 'back.out(1.6)' }, 3.6)
        .fromTo(q, { opacity: 0, scale: 2.5, rotation: 30 }, { opacity: 1, scale: 1, rotation: 6, duration: 0.3, ease: 'power4.in' }, 4.5)
        .add(() => c.shake(16), 4.8);
      c.at(5.6, () => {
        gsap.to(id, { rotationY: -6, rotationX: -3, y: -12, duration: 3.2, yoyo: true, repeat: -1, ease: 'sine.inOut' });
        gsap.to(q, { rotation: -6, duration: 0.9, yoyo: true, repeat: -1, ease: 'sine.inOut' });
        gsap.to(tk, { y: -14, rotation: -5, duration: 2.1, yoyo: true, repeat: -1, ease: 'sine.inOut' });
      });
    }

    /* ================= 6-8 · the emails ================= */
    const TO = ['the school office', 'the IT department'];
    function mail(to, o = {}) {
      const { x = 360 + R(-40, 40), y = 270 + R(-30, 30), s = 1, rot = R(-5, 5), from = 'bottom', delay = 0, stampSize = 300, fast = false } = o;
      const m = el('div', 's04-mail', c.world, `<div class="bar"><i></i><i></i><i></i></div><div class="to">To: <b>${to}</b></div><div class="sub">Can students buy raffle tickets with their school ID?</div>`,
        `left:${x}px;top:${y}px;z-index:${10 + mails.length}`);
      if (!fast) mails.forEach(p => gsap.to(p, { scale: '-=0.04', yPercent: '+=5', duration: 0.5, overwrite: false }));
      mails.push(m);
      const fx = from === 'left' ? -1700 : from === 'right' ? 1700 : 0, fy = from === 'bottom' ? 1000 : from === 'top' ? -1000 : 0;
      const tl = gsap.timeline({ delay });
      tl.fromTo(m, { x: fx, y: fy, rotation: rot + R(-25, 25), scale: s * 1.15 }, { x: 0, y: 0, rotation: rot, scale: s, duration: fast ? 0.3 : 0.5, ease: 'power3.out' })
        .add(() => {
          const st = c.stamp('NO', { parent: m, x: 820 + R(-60, 40), y: 330 + R(-30, 30), size: stampSize, rot: R(-20, -6), quiet: true });
          st.style.zIndex = 5;
        }, fast ? 0.32 : 0.75);
      return track(tl);
    }
    function s6() { fresh(); mails = []; gsap.to(c.camF, { scale: 1.04, duration: 8, ease: 'sine.inOut' }); mail(TO[0]); }
    function s7() { finish(); mail(TO[1], { from: 'right', x: 320, y: 300 }); gsap.fromTo(c.camF, { rotation: -1.5 }, { rotation: 0, duration: 0.8, ease: 'power3.out' }); }
    function s8() {
      finish();
      const who = ['the principal', 'the cafeteria', 'the front desk', 'the business office', 'student council', 'the vice principal', 'the tech desk', 'the finance team', 'the counselors', 'the head of school'];
      const froms = ['left', 'right', 'top', 'bottom'];
      who.forEach((w, i) => mail(w, { s: 0.62, x: R(-120, 840), y: R(-60, 560), from: froms[i % 4], delay: 0.15 + i * 0.16, stampSize: 300, fast: true, rot: R(-14, 14) }));
      gsap.to(c.camF, { scale: 0.96, duration: 2.2, ease: 'power2.out' });
    }

    /* ================= 9 · the head of IT's door: again, and again, and again ================= */
    let door = null, doorBox = null, ryanPeek = null;
    function buildDoor() {
      doorBox = el('div', 's04-full', c.world, '', 'background:#E6DCC8;z-index:60;perspective:2400px');
      el('div', 'abs', doorBox, '', 'left:0;right:0;bottom:0;height:70px;background:#CDBE9F');
      el('div', 'abs', doorBox, '', 'left:610px;top:80px;width:700px;height:930px;background:#FBF6EA;border-radius:10px 10px 0 0;box-shadow:inset 0 0 0 16px #e0d5bf');
      el('div', 'abs', doorBox, '', 'left:640px;top:110px;width:640px;height:900px;background:linear-gradient(#fff7e6,#ffe7c2)');
      door = el('div', 's04-door', doorBox, `<div class="pn" style="top:300px;height:250px"></div><div class="pn" style="top:600px;height:240px"></div><div class="sign">HEAD OF IT</div><div class="knob"></div>`);
      ryanPeek = el('img', 'abs', doorBox, '', 'left:1340px;top:330px;height:560px;filter:drop-shadow(5px 0 0 #fffdf6) drop-shadow(-5px 0 0 #fffdf6) drop-shadow(0 -5px 0 #fffdf6) drop-shadow(0 20px 20px rgba(40,20,5,.3))');
      ryanPeek.src = 'img/faces/ryan.png';
    }
    function s9() {
      finish();
      buildDoor();
      gsap.set(ryanPeek, { x: 700 });
      const cnt = el('div', 's04-cond', doorBox, '', 'left:90px;top:120px;font-size:300px;color:var(--red)');
      const tl = track(gsap.timeline());
      tl.fromTo(doorBox, { yPercent: 100 }, { yPercent: 0, duration: 0.55, ease: 'power3.out' }, 0)
        .to(ryanPeek, { x: 0, rotation: -4, duration: 0.45, ease: 'back.out(1.6)' }, 0.35);
      const hits = [0.75, 1.35, 1.85, 2.3];
      hits.forEach((t, i) => tl.add(() => {
        c.stamp('NO', { parent: doorBox, x: 960 + R(-200, 200), y: 330 + i * 150 + R(-30, 30), size: 260 - i * 20, rot: R(-24, 10), quiet: true });
        cnt.textContent = '×' + (i + 1);
        gsap.fromTo(cnt, { scale: 1.4 }, { scale: 1, duration: 0.3, ease: 'back.out(3)' });
        gsap.fromTo(ryanPeek, { x: 60, rotation: 4 }, { x: 0, rotation: -4, duration: 0.35, ease: 'back.out(2)' });
        gsap.fromTo(door, { rotationY: 0 }, { rotationY: -7, duration: 0.08, yoyo: true, repeat: 1 });
      }, t));
      // the definition of insanity: he keeps going back
      let n = 4;
      const more = () => {
        if (!cnt.isConnected || n >= 14) return;
        n++; cnt.textContent = '×' + n;
        gsap.fromTo(cnt, { scale: 1.3 }, { scale: 1, duration: 0.3, ease: 'back.out(3)' });
        c.stamp('NO', { parent: doorBox, x: R(700, 1220), y: R(250, 900), size: R(120, 180), rot: R(-30, 20), quiet: true });
        gsap.fromTo(ryanPeek, { x: 50 }, { x: 0, duration: 0.35, ease: 'back.out(2)' });
        c.at(R(1.1, 1.8), more);
      };
      c.at(3.6, more);
    }

    /* ================= 10 · and he said yes ================= */
    function s10() {
      finish();
      if (!door || !door.isConnected) { buildDoor(); }
      doorBox.querySelectorAll('.stamp').forEach(s => gsap.to(s, { opacity: 0, scale: 1.4, duration: 0.3 }));
      const host = el('div', 'abs', doorBox, '', 'left:0;top:0;width:1920px;height:1080px;z-index:1');
      doorBox.insertBefore(host, door); door.style.zIndex = 2; ryanPeek.style.zIndex = 3;
      const d = DECK.dialogue(c, { it: Object.assign({}, cast.it, { x: 960, y: 1010 }) }, { parent: host });
      d.enter('it', { from: 'bottom', delay: 0.35 });
      const tl = track(gsap.timeline());
      tl.to(door, { rotationY: -104, duration: 0.9, ease: 'power3.inOut' }, 0)
        .to(door.querySelector('.sign'), { opacity: 0, duration: 0.25 }, 0.3)
        .to(ryanPeek, { x: 120, rotation: 6, duration: 0.5 }, 0)
        .add(() => d.say('it', '…Yes.', { cam: false }), 1.0)
        .add(() => {
          d.hush();
          const yes = el('div', 'abs', doorBox, '', 'inset:0;z-index:20;background:rgba(251,246,234,.0)');
          gsap.to(yes, { background: 'rgba(251,246,234,.86)', duration: 0.2 });
          c.stamp('YES', { size: 620, rot: -9, big: true, parent: yes, x: 960, y: 500 });
          c.scraps({ pts: [[600, 300], [1320, 300], [960, 800]], n: 60, color: '#D33A2C', power: 1.4 });
          c.scraps({ pts: [[700, 500], [1200, 600]], n: 30, color: '#FBF6EA', power: 1.2 });
        }, 2.2)
        .fromTo(c.camF, { scale: 1.18 }, { scale: 1, duration: 1.2, ease: 'power3.out' }, 2.35);
      // "He gave us a card reader and an iPad"
      c.at(4.2, () => {
        const ipad = el('div', 'abs', doorBox, `<div style="position:absolute;inset:22px;border-radius:20px;background:#FBF6EA">
            <div class="s04-cond" style="left:40px;top:40px;font-size:84px;color:var(--ink)">RAFFLE</div>
            <div class="s04-cond" style="left:40px;top:150px;font-size:120px;color:var(--red)">$2</div>
            <div style="position:absolute;right:40px;top:60px;width:120px;height:120px;border-radius:50%;background:#2e8b57;color:#fff;font:900 90px/120px Archivo;text-align:center">✓</div></div>`,
          'left:110px;top:560px;width:560px;height:400px;border-radius:40px;background:#1a1a1a;z-index:25;box-shadow:0 30px 50px rgba(0,0,0,.35)');
        const rd = el('div', 'abs', doorBox, '<div style="position:absolute;left:28px;top:28px;right:28px;height:90px;border-radius:12px;background:#9fd3b0"></div><div style="position:absolute;left:28px;right:28px;top:140px;bottom:30px;border-radius:12px;background:repeating-linear-gradient(90deg,#3a3a3a 0 50px,#2a2a2a 50px 64px)"></div>',
          'left:1330px;top:600px;width:240px;height:360px;border-radius:30px;background:#222;z-index:25;box-shadow:0 30px 40px rgba(0,0,0,.35)');
        gsap.fromTo(ipad, { y: 700, rotation: -25 }, { y: 0, rotation: -6, duration: 0.7, ease: 'back.out(1.5)' });
        gsap.fromTo(rd, { y: 700, rotation: 25 }, { y: 0, rotation: 8, duration: 0.7, ease: 'back.out(1.5)', delay: 0.18 });
        gsap.to([ipad, rd], { y: -12, duration: 2, yoyo: true, repeat: -1, ease: 'sine.inOut', delay: 1 });
      });
    }

    /* ================= 11-12 · the slot machine and the 323 pour ================= */
    function physics() {
      const { Engine, Bodies, Composite, Body, Sleeping } = Matter;
      const TW = 104, TH = 44, COUNT = 323;
      const eng = Engine.create({ enableSleeping: true }); eng.gravity.y = 1.15;
      Composite.add(eng.world, [Bodies.rectangle(960, 1140, 2600, 120, { isStatic: true, friction: 0.9 }), Bodies.rectangle(-60, 0, 120, 5000, { isStatic: true }), Bodies.rectangle(1980, 0, 120, 5000, { isStatic: true })]);
      const layer = el('div', 'pile s04-pile', c.world, '', 'z-index:20');
      const items = []; let running = true, spawned = 0, t0 = 0, last = 0, acc = 0, pouring = false;
      c.onClear(() => { running = false; Engine.clear(eng); });
      function spawn() {
        const b = Bodies.rectangle(R(90, 1830), R(-260, -60), TW, TH, { angle: R(0, 6.28), frictionAir: 0.015, restitution: 0.05, friction: 0.7, density: 0.0015, chamfer: { radius: 5 }, sleepThreshold: 40 });
        Body.setVelocity(b, { x: R(-3, 3), y: R(2, 9) }); Body.setAngularVelocity(b, R(-0.25, 0.25));
        Composite.add(eng.world, b);
        items.push({ b, d: el('div', 'tk sm' + (Math.random() < 0.14 ? ' r' : ''), layer, '<b>$2</b>') });
        spawned++;
      }
      function loop(now) {
        if (!running) return;
        if (pouring) {
          const p = Math.min(1, (now - t0) / 4000);
          const target = Math.min(COUNT, Math.round(COUNT * Math.pow(p, 1.2)));
          while (spawned < target) spawn();
          if (spawned >= COUNT) { pouring = false; c.shake(16); }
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
        items,
        pour() { t0 = performance.now(); pouring = true; },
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
            const dx = it.b.position.x - x, dy = it.b.position.y - y, dd = Math.hypot(dx, dy) || 1;
            if (dd < 460) { Sleeping.set(it.b, false); Body.setVelocity(it.b, { x: dx / dd * 10 * (1 - dd / 460), y: -15 * (1 - dd / 460) }); Body.setAngularVelocity(it.b, R(-0.3, 0.3)); }
          }
          return { x, y, a };
        },
      };
    }
    function buildSlot() {
      slot = el('div', 's04-slot', c.world);
      reels = [0, 1, 2].map(i => {
        const r = el('div', 's04-reel', slot, '', `left:${55 + i * 365}px;top:50px`);
        const col = el('div', 'col', r, [...Array(20)].map((_, k) => `<div>${k % 10}</div>`).join(''));
        return { r, col, spin: null };
      });
    }
    function s11() {
      fresh();
      P = physics();
      buildSlot();
      const q = el('div', 's04-cond', c.world, 'HOW MANY?', 'left:0;right:0;top:60px;text-align:center;font-size:180px;color:var(--ink);z-index:31');
      const tl = track(gsap.timeline());
      tl.fromTo(slot, { y: 1100, rotation: 6 }, { y: 0, rotation: 0, duration: 0.8, ease: 'back.out(1.3)' }, 0.1)
        .fromTo(q, { yPercent: -150, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }, 0.5)
        .add(() => c.shake(10), 0.7);
      reels.forEach((rl, i) => {
        gsap.set(rl.col, { y: -460 * R(0, 9, 1) });
        rl.spin = gsap.to(rl.col, { y: '-=4600', duration: 0.55 + i * 0.08, ease: 'none', repeat: -1, modifiers: { y: v => (parseFloat(v) % 4600) + 'px' }, delay: 0.5 + i * 0.12 });
      });
      gsap.to(slot, { rotation: 0.35, duration: 0.12, yoyo: true, repeat: -1, ease: 'none', delay: 1 });
      P.q = q;
    }
    function s12() {
      finish();
      if (!slot || !slot.isConnected) { s11(); finish(); }
      gsap.killTweensOf(slot); gsap.set(slot, { rotation: 0 });
      if (P.q) gsap.to(P.q, { yPercent: -160, opacity: 0, duration: 0.4, ease: 'power3.in' });
      const digits = [3, 2, 3];
      reels.forEach((rl, i) => c.at(0.15 + i * 0.5, () => {
        if (rl.spin) rl.spin.kill();
        const cur = gsap.getProperty(rl.col, 'y');
        let target = -(10 + digits[i]) * 460;
        if (target > cur) target -= 4600;
        gsap.fromTo(rl.col, { y: cur }, { y: target, duration: 0.5, ease: 'back.out(1.4)', onComplete: () => c.shake(14) });
      }));
      c.at(1.7, () => {
        gsap.to(slot, { scale: 1.06, duration: 0.15, yoyo: true, repeat: 1 });
        P.pour();
        gsap.to(slot, { y: -150, scale: 0.8, duration: 1.4, ease: 'power3.inOut', delay: 0.3 });
      });
      // never stuck if Ryan taps through early
      track(gsap.timeline().add(() => { reels.forEach((rl, i) => { if (rl.spin) rl.spin.kill(); gsap.set(rl.col, { y: -(10 + digits[i]) * 460 }); }); }, 3));
    }

    /* ================= 13 · the winner ================= */
    function s13() {
      finish();
      if (!P) { s11(); finish(); s12(); finish(); }
      P.finish();
      const { x, y, a } = P.pluck();
      if (slot) gsap.to(slot, { y: -1100, duration: 0.7, ease: 'power3.in' });
      const wrap = el('div', 'vtwrap', c.world, '', 'left:660px;top:100px;width:600px;height:880px;z-index:40');
      const big = el('div', 'vt', wrap,
        `<div class="face front">
           <div class="s04-cond" style="left:50px;top:60px;font-size:130px;color:var(--ink)">APPLE</div>
           <div class="s04-cond" style="left:50px;top:170px;font-size:130px;color:var(--ink)">WATCH</div>
           <div class="s04-cond" style="left:50px;top:360px;font-size:260px;color:var(--red)">$2</div>
           <div class="perf"></div>
           <div class="s04-cond" style="left:0;right:0;top:752px;text-align:center;font-size:96px;color:var(--mute)">RAFFLE</div>
         </div>
         <div class="face back">
           <div style="position:absolute;left:26px;right:26px;top:26px;height:650px;border-radius:14px;background:url(img/raffle-winner.jpg) center 18%/cover"></div>
           <div class="perf"></div>
           <div class="s04-cond" style="left:0;right:0;top:748px;text-align:center;font-size:110px;color:var(--red)">WINNER</div>
         </div>`);
      gsap.set(wrap, { x: x - 960, y: y - 540, scale: 104 / 600, rotation: a * 57.3 - 90 });
      gsap.set(big, { transformPerspective: 2400 });
      const tl = track(gsap.timeline());
      tl.to(wrap, { x: 0, y: 0, scale: 1, rotation: -3, duration: 1.0, ease: 'power3.out' })
        .to(big, { rotationY: 180, duration: 0.9, ease: 'power2.inOut' }, '+=0.3')
        .to(wrap, { scale: 1.06, duration: 0.45, yoyo: true, repeat: 1, ease: 'sine.inOut' }, '<')
        .add(() => { c.shake(14); c.scraps({ pts: [[700, 300], [1220, 300], [960, 120]], n: 50, color: '#D33A2C', power: 1.3 }); c.scraps({ pts: [[800, 500], [1120, 500]], n: 24, color: '#FBF6EA' }); }, '-=0.3')
        .fromTo(c.camF, { scale: 1 }, { scale: 1.08, duration: 6, ease: 'sine.inOut' });
      c.at(3, () => gsap.to(wrap, { rotation: 1, y: -10, duration: 2.6, yoyo: true, repeat: -1, ease: 'sine.inOut' }));
    }

    /* ================= 14 · x2 (real sales numbers from the Healthy Habits deck) ================= */
    function s14() {
      finish();
      gsap.killTweensOf(c.camF); gsap.to(c.camF, { scale: 1, x: 0, y: 0, duration: 0.6 });
      const fl = c.flood({ x: 960, y: 560 });
      fl.style.zIndex = 50;
      const box = el('div', 's04-full', c.world, '', 'z-index:51');
      const H = 640, other = 46250, raffle = 95400, k = H / raffle;
      const mkCol = (x, val, lab, segs) => {
        const col = el('div', 's04-col', box, '', `left:${x}px;height:${val * k}px;bottom:70px`);
        if (segs) { let acc = 0; segs.forEach(s => { acc += s; el('div', 'abs', col, '', `left:0;right:0;bottom:${acc * k}px;border-top:4px dotted #cdbfa3`); }); }
        const num = el('div', 's04-cond', box, '¥0', `left:${x - 60}px;width:460px;text-align:center;bottom:${70 + val * k + 76}px;font-size:120px;color:#FBF6EA`);
        const lb = el('div', 's04-cond', box, lab, `left:${x - 60}px;width:460px;text-align:center;bottom:${70 + val * k + 14}px;font-size:58px;color:#1C1A16`);
        return { col, num, lb, val };
      };
      const L = mkCol(1000, other, 'EVERYTHING ELSE', [2400, 17600]);
      const Rr = mkCol(1460, raffle, 'THE RAFFLE');
      const x2 = el('div', 's04-cond', box, '×2', 'left:70px;top:190px;font-size:780px;color:#FBF6EA;text-shadow:0 30px 60px rgba(80,10,5,.35)');
      gsap.set([L.col, Rr.col], { scaleY: 0 }); gsap.set([L.num, L.lb, Rr.num, Rr.lb, x2], { opacity: 0 });
      const tl = track(gsap.timeline());
      [[L, 0.9, 0.9], [Rr, 1.5, 1.3]].forEach(([o, at, dur]) => {
        const v = { n: 0 };
        tl.to(o.col, { scaleY: 1, duration: dur, ease: 'power3.out' }, at)
          .fromTo([o.num, o.lb], { opacity: 0, y: o.val * k }, { opacity: 1, y: 0, duration: dur, ease: 'power3.out' }, at)
          .to(v, { n: o.val, duration: dur, ease: 'power3.out', onUpdate: () => { o.num.textContent = '¥' + Math.round(v.n).toLocaleString('en-US'); } }, at);
      });
      tl.fromTo(x2, { opacity: 0, scale: 2.6, rotation: -12 }, { opacity: 1, scale: 1, rotation: -4, duration: 0.3, ease: 'power4.in' }, 3.0)
        .add(() => c.shake(34), 3.3);
      c.at(4, () => {
        gsap.to(x2, { scale: 1.05, rotation: -2, duration: 1.1, yoyo: true, repeat: -1, ease: 'sine.inOut' });
        gsap.to(c.camF, { scale: 1.04, duration: 8, ease: 'sine.inOut' });
      });
    }

    /* ================= 15 · Table for Two ================= */
    function s15() {
      fresh();
      const box = el('div', 's04-full', c.world, '', 'background:#1C1A16');
      const ph = el('div', 'abs', box, '', 'inset:-20px;background:url(img/s04/tfat-kids-alt.jpg) center/cover');
      el('div', 'abs', box, '', 'inset:0;background:linear-gradient(90deg,rgba(28,26,22,.15),rgba(28,26,22,.15) 40%,rgba(28,26,22,.6))');
      const rc = el('div', 's04-rc', box, `
        <div style="padding:46px 56px 70px" class="m">
          <img src="img/s04/tablefortwo-logo.png" style="display:block;width:600px;margin:0 auto 6px">
          <div class="dash"></div>
          <div class="row"><span>Donation</span><span>05/23/2023</span></div>
          <div class="row"><span>From</span><span>Healthy Habits</span></div>
          <div class="dash"></div>
          <div style="text-align:center;font-size:44px;letter-spacing:.08em;color:#6d665b">IN HONOR OF</div>
          <div class="s04-hon" style="text-align:center;font:italic 600 112px/1.1 'Bodoni Moda',serif;letter-spacing:-.02em;margin-top:10px;color:var(--ink);min-height:124px"></div>
          <div class="dash"></div>
          <div class="row" style="font-size:64px;font-weight:800"><span>TOTAL</span><span>$101.00</span></div>
        </div>`, 'left:1010px;top:40px');
      const tl = track(gsap.timeline());
      tl.fromTo(ph, { scale: 1.15, opacity: 0 }, { scale: 1.03, opacity: 1, duration: 1.4, ease: 'power2.out' }, 0)
        .fromTo(rc, { clipPath: 'inset(0 0 100% 0)', y: -60 }, { clipPath: 'inset(0 0 0% 0)', y: 0, duration: 1.6, ease: 'steps(16)' }, 0.5)
        .fromTo(rc, { rotation: 0 }, { rotation: -1.5, duration: 0.8, ease: 'back.out(2)' }, 2.1);
      const hon = rc.querySelector('.s04-hon'), txt = 'Mr. Cancella';
      let i = 0;
      c.at(2.4, function type() {
        if (!hon.isConnected) return; hon.textContent = txt.slice(0, ++i);
        if (i < txt.length) c.at(0.08, type);
        else c.at(0.5, () => {
          c.shake(6); gsap.fromTo(hon, { scale: 1.1 }, { scale: 1, duration: 0.5, ease: 'elastic.out(1,.5)' });
          const stk = el('div', 'abs', box, '', 'left:700px;top:640px;width:330px;height:330px;border-radius:50%;z-index:5;background:#e9dfc9 url(img/faces/cancella.png) 50% 30%/150% auto no-repeat;box-shadow:0 0 0 14px #FBF6EA,0 30px 40px rgba(0,0,0,.45)');
          gsap.fromTo(stk, { scale: 0, rotation: -40 }, { scale: 1, rotation: -8, duration: 0.7, ease: 'back.out(2)' });
          gsap.to(stk, { rotation: -3, y: -10, duration: 2.4, yoyo: true, repeat: -1, ease: 'sine.inOut', delay: 0.8 });
        });
      });
      c.at(3, () => {
        gsap.to(ph, { scale: 1.12, x: -30, duration: 25, ease: 'sine.inOut' });
        gsap.to(rc, { y: -10, rotation: -0.5, duration: 3, yoyo: true, repeat: -1, ease: 'sine.inOut' });
      });
    }

    return [
      { cue: 'So let\'s go back to Mr. Cancella\'s class', hold: 8, run: s0 },
      { cue: 'The school asked, "Oh, so the money is going to charity, right?"', hold: 9, run: s1 },
      { cue: 'So my best friend Jonah and I started a business called Healthy Habits', hold: 8, run: s2 },
      { cue: 'But then I had two crazy ideas', hold: 11, run: s3 },
      { cue: '"Alright, Ryan, if this idea is so great, then you buy the Apple Watch."', hold: 9, run: s4 },
      { cue: 'Not every middle schooler carries cash', hold: 7, run: s5 },
      { cue: 'I emailed the school office', hold: 2.6, run: s6 },
      { cue: 'I emailed the IT department', hold: 2.6, run: s7 },
      { cue: 'I emailed pretty much everyone', hold: 3.5, run: s8 },
      { cue: 'I went again, and again, and again', hold: 6, run: s9 },
      { cue: 'and he said yes', hold: 7, run: s10 },
      { cue: 'How many raffle tickets do you think we sold?', hold: 4, run: s11 },
      { cue: 'We sold three hundred and twenty-three tickets', hold: 7, run: s12 },
      { cue: 'And that\'s the student who won the Apple Watch', hold: 6, run: s13 },
      { cue: 'made twice as much money as everything else we sold, combined', hold: 6, run: s14 },
      { cue: 'we donated part of the money to Table for Two', hold: 8, run: s15 },
    ];
  });
})();
