/* 09 TASTE OF ASIA: the real show's opener plays under the kimbap story, the receipt rapid-fires
   every country, Korea NO x5, the sixth call (animated), "Beef, chicken, or veggie?", TOTAL $0.00,
   the real 3D food finale, the class at the buffet. */
DECK.addScene('Taste of Asia', c => {
  const R = gsap.utils.random;
  const RTOP = 118;
  let printer, rc, inner, printing = false, Q = Promise.resolve(), alive = true, camY = 0;
  let introF = null, finF = null, finReady = false, wantFin = false;
  c.onClear(() => { alive = false; });
  const wait = s => new Promise(r => c.later(s, r));
  const job = fn => { Q = Q.then(fn).catch(() => { }); return Q; };

  // preload the 3D finale (paused) so it starts instantly later
  finF = c.el('iframe', 'abs', c.world, '', 'left:0;top:0;width:1920px;height:1080px;border:0;visibility:hidden;z-index:60;background:#000');
  finF.src = 'toa/play.html?part=finale&autoplay=0';
  const onMsg = e => {
    const m = e.data || {};
    if (m.toa === 'ready' && m.part === 'finale') { finReady = true; if (wantFin) finF.contentWindow.postMessage({ toa: 'play' }, '*'); }
  };
  addEventListener('message', onMsg); c.onClear(() => removeEventListener('message', onMsg));

  function ensureReceipt() {
    if (rc) return;
    printer = c.el('div', 'printer', c.world, '<div class="led"></div>');
    rc = c.el('div', 'rcpt', c.world, '<div class="in"></div>');
    inner = rc.querySelector('.in');
    gsap.fromTo(printer, { y: -240 }, { y: 0, duration: 0.6, ease: 'power3.out' });
  }
  const camTo = gsap.quickTo(c.camF, 'y', { duration: 0.5, ease: 'power2.out' });
  function addLine(html, cls) { const d = document.createElement('div'); d.className = cls; d.innerHTML = html; inner.appendChild(d); return d; }
  function grow(to, dur) {
    return new Promise(res => {
      gsap.to(rc, { height: to, duration: dur, ease: 'none', onUpdate() {
        const bottom = RTOP + rc.offsetHeight;
        if (bottom - camY > 990) { camY = bottom - 990; camTo(-camY); }
      }, onComplete: res });
    });
  }
  async function print(lines, gap) {
    for (const L of lines) {
      if (!alive) return;
      const d = addLine(L.html, L.cls || 'ln');
      const target = inner.offsetHeight + 12;
      await grow(target, L.cls && L.cls.includes('big') ? 0.4 : 0.24);
      if (L.photo) polaroid(L.photo, L.cap, RTOP + target);
      if (L.after) L.after(d, RTOP + d.offsetTop + d.offsetHeight / 2);
      await wait(L.gap != null ? L.gap : gap);
    }
  }
  const lastTop = [-1e9, -1e9]; let side = 0;
  function polaroid(src, cap, y) {
    const s = side++ % 2;
    const top = Math.max(y - 320, lastTop[s] + 400); lastTop[s] = top;
    const p = c.el('div', 'polaroid', c.world, `<div style="background-image:url(${src})"></div><p>${cap}</p>`,
      `width:420px;height:500px;left:${s === 0 ? R(100, 140) : R(1390, 1420)}px;top:${top}px`);
    gsap.fromTo(p, { scale: 1.7, opacity: 0, rotation: R(-30, 30) }, { scale: 1, opacity: 1, rotation: s === 0 ? R(-8, -3) : R(3, 8), duration: 0.3, ease: 'power3.in', onComplete: () => c.shake(7) });
  }
  const item = (a, b) => ({ html: `<span>${a}</span><span style="flex:1;margin:0 18px;border-bottom:3px dotted #cfc5b2;height:22px"></span><span>${b}</span>` });

  // dialogue host pinned to the screen (outside the receipt camera)
  let host = null, D = null;
  function openCall() {
    host = c.el('div', 'abs', c.overlay || c.world, '', 'inset:0;pointer-events:none');
    c.onClear(() => host && host.remove());
    gsap.fromTo(host, { clipPath: 'circle(0% at 50% 50%)' }, { clipPath: 'circle(80% at 50% 50%)', duration: 0.6, ease: 'power2.inOut' });
    D = DECK.dialogue(c, {
      ryan: { name: 'Ryan', x: 480, color: '#8E1A22', dark: '#6E1218', face: 'img/faces/ryan.png', hairStyle: 'short', skin: '#D19C72' },
      owner: { name: 'Restaurant #6', x: 1440, color: '#2F6B5E', hairStyle: 'short', hair: '#1a1410', skin: '#E8B98F', glasses: true },
    }, { parent: host });
    D.set('cafe');
    D.enter('ryan'); D.enter('owner', { delay: 0.2 });
    // phone cord between them
    const cord = c.el('div', 'abs', host, `<svg width="1920" height="400" viewBox="0 0 1920 400"><path d="M640 200 C 800 80, 900 320, 1000 200 S 1180 80, 1280 200" stroke="#1C1A16" stroke-width="6" fill="none" stroke-dasharray="14 12"/><text x="960" y="120" text-anchor="middle" font-family="Inter" font-weight="700" font-size="22" letter-spacing="6" fill="#8E8574">CALL #6</text></svg>`, 'left:0;top:260px;z-index:2');
    gsap.from(cord, { opacity: 0, duration: 0.5, delay: 0.6 });
  }
  function closeCall() { if (!host) return; const h = host; host = null; gsap.to(h, { clipPath: 'circle(0% at 50% 50%)', duration: 0.5, ease: 'power2.in', onComplete: () => h.remove() }); }

  return [
    { cue: 'So I decided to test it. (the Taste of Asia opener plays under the kimbap story)', hold: 40, run() {
        introF = c.el('iframe', 'abs', c.world, '', 'left:0;top:0;width:1920px;height:1080px;border:0;z-index:50;background:#fff');
        introF.src = 'toa/play.html?part=intro';
        gsap.from(introF, { opacity: 0, duration: 0.4 });
      } },
    { cue: 'I started with China', hold: 9, run() {
        if (introF) { const f = introF; introF = null; gsap.to(f, { opacity: 0, duration: 0.5, onComplete: () => f.remove() }); }
        ensureReceipt();
        job(async () => {
          await wait(0.5);
          await print([
            { html: 'TASTE OF ASIA', cls: 'ln c big' },
            { html: 'FOR: LEN GREEN’S CLASS · 60 STUDENTS', cls: 'ln c sm' },
            { html: '', cls: 'rule' },
            { ...item('CHINA', '$10,000 tea'), photo: 'toa/img/render-china-gongfu-tea.png', cap: 'China' },
            { ...item('TAIWAN', '60 pork buns'), photo: 'toa/img/photo-taiwan-formosa-buns-flyer.jpg', cap: 'Formosa' },
            { ...item('THAILAND', '3 restaurants'), photo: 'img/thai-owners.jpg', cap: 'Thailand' },
            { ...item('JAPAN', '60 rice bowls'), photo: 'img/charm-owner-and-team.jpg', cap: 'Charm Ramen' },
            { ...item('VIETNAM', '20 bowls of pho'), photo: 'img/thankyou-flyer-phostation.jpg', cap: 'Pho Station' },
          ], 0.45);
        });
      } },
    { cue: 'Korea was the hardest. I tried five different Korean restaurants', hold: 4, run() {
        ensureReceipt();
        job(async () => {
          await print([{ html: '<span>KOREA</span><span></span>', gap: 0, after: (d, y) => {
            [0, 1, 2, 3, 4].forEach(i => c.later(0.1 + i * 0.22, () => c.stamp('NO', { x: 1010 + i * 66, y, size: 62, rot: R(-24, 12) })));
          } }], 0);
          await wait(1.3);
        });
      } },
    { cue: 'So I called a sixth one', hold: 6, run() {
        openCall();
        c.at(1.0, () => D && D.say('ryan', 'Can we get sixty bibimbap bowls, so every student gets a full meal?', { cam: false }));
        c.at(5.0, () => D && D.say('owner', '…', { cam: false }));
      } },
    { cue: '"Beef, chicken, or veggie?"', hold: 7, run() {
        if (!host) openCall();
        D.flush();
        D.say('owner', 'Beef, chicken, or veggie?', { shout: true, cam: false, react: { ryan: 'shock' } });
        c.later(2.4, closeCall);
        job(async () => {
          await wait(2.8);
          ensureReceipt();
          await print([
            { ...item('KOREA', '60 bibimbap'), photo: 'toa/img/render-korea-bibimbap.png', cap: 'Korea' },
            { html: '30 beef · 15 chicken · 15 veggie', cls: 'ln c sm' },
            { html: '', cls: 'rule' },
            { html: '<span>TOTAL</span><span>$0.00</span>', cls: 'ln big', after: (d, y) => {
              c.later(0.45, () => c.stamp('FREE', { x: 960, y: y - 200, size: 300, rot: -10, big: true }));
            } },
          ], 0.15);
        });
      } },
    { cue: 'We got thirty beef, fifteen chicken and fifteen veggie (the 3D food)', hold: 30, run() {
        gsap.set(finF, { y: camY });
        finF.style.visibility = 'visible';
        gsap.fromTo(finF, { opacity: 0 }, { opacity: 1, duration: 0.6 });
        wantFin = true;
        if (finReady) finF.contentWindow.postMessage({ toa: 'play' }, '*');
        else c.later(4, () => { if (!finReady) { finF.src = 'toa/play.html?part=finale'; } });
      } },
    { cue: 'I ate leftovers from my favorite restaurants for three weeks', hold: 5, run() {
        gsap.to(finF, { opacity: 0, duration: 0.5, onComplete: () => { try { finF.contentWindow.postMessage({ toa: 'pause' }, '*'); } catch (e) { } finF.style.visibility = 'hidden'; } });
        const p = c.el('div', 'polaroid', c.world, `<div style="background-image:url(img/class-at-taste-of-asia-buffet.jpg)"></div><p>Taste of Asia</p>`,
          `width:1240px;height:780px;left:340px;top:${camY + 130}px;z-index:80`);
        gsap.fromTo(p, { y: 1100, rotation: 14 }, { y: 0, rotation: -2.5, duration: 0.55, ease: 'power3.out', onComplete: () => c.shake(20) });
      } },
  ];
});
