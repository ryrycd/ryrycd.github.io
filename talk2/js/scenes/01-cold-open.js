/* 01 COLD OPEN: the alligator charges, freezes on the best frame (2.20 s), prints as a photo,
   and gets sealed in an envelope: "Open later." */
DECK.addScene('Cold open', c => {
  const FREEZE = 2.2;
  const black = c.el('div', 'abs', c.world, '', 'inset:0;background:#0b0a09');
  // the vertical clip gets a blurred, darkened copy of itself filling the whole TV behind it
  const haze = c.el('div', 'abs', c.world, '', 'inset:-80px;background:url(img/gator-poster.jpg) center/cover;filter:blur(46px) brightness(.42) saturate(1.2);transform:scale(1.15)');
  gsap.to(haze, { scale: 1.25, duration: 9, ease: 'none' });
  const { box, v } = c.video('media/gator-on-carpet-6s.mp4', { poster: 'img/gator-poster.jpg' });
  v.volume = 0.8;
  // the frozen frame, as a printed photo (white border appears around it)
  const print = c.el('div', 'abs', c.world, '', 'left:660px;top:0;width:600px;height:1080px;opacity:0;background:#fff;box-shadow:0 60px 90px rgba(0,0,0,.55)');
  const still = c.el('div', 'abs', print, '', 'inset:0;background:url(img/gator-freeze.jpg) center/cover');
  const flash = c.el('div', 'abs', c.world, '', 'inset:0;background:#fff;opacity:0;pointer-events:none;z-index:40');
  const rec = c.el('div', 'lab', c.world, '<span style="display:inline-block;width:26px;height:26px;border-radius:50%;background:#ff3b30;margin-right:18px;vertical-align:-2px"></span>Babson College', 'left:64px;top:52px;font-size:34px;letter-spacing:.22em;color:rgba(255,255,255,.85);opacity:0;z-index:5');
  const E = c.envelope();
  // real envelope: dark inside, the photo slides in behind the front pocket, then the flap folds over
  const front = E.back.cloneNode(true); front.style.background = 'transparent';
  E.env.insertBefore(front, E.fw); E.env.insertBefore(print, front);
  E.back.innerHTML = ''; E.back.style.background = 'linear-gradient(#d9ccb2,#e6dbc5)';
  gsap.set([E.back, front], { y: 1180 });
  gsap.set(E.flap, { rotationX: 179, transformPerspective: 2600 });
  gsap.set(E.sticker, { opacity: 0 });
  gsap.set(E.fw, { opacity: 0 });
  const corners = [];
  [[0, 0], [1, 0], [0, 1], [1, 1]].forEach(([x, y]) => {
    corners.push(c.el('div', 'abs', print, '', `width:84px;height:84px;${x ? 'right' : 'left'}:-22px;${y ? 'bottom' : 'top'}:-22px;background:rgba(244,236,220,.92);transform:rotate(${x ^ y ? 45 : -45}deg);opacity:0;box-shadow:0 2px 4px rgba(0,0,0,.15)`));
  });

  let sealed = false;
  function seal() {
    if (sealed) return; sealed = true;
    v.pause();
    gsap.set(print, { opacity: 1 });
    gsap.set(box, { opacity: 0 });
    const tl = gsap.timeline();
    tl.to(flash, { opacity: 0.95, duration: 0.04 })
      .add(() => c.shake(26))
      .to(flash, { opacity: 0, duration: 0.7 })
      .to(rec, { opacity: 0, duration: 0.2 }, '<')
      // a beat on the frozen frame, then it becomes a photo print
      .to(still, { inset: 22, duration: 0.5, ease: 'power3.out' }, '+=1.1')
      .to(still, { filter: 'contrast(1.08) saturate(.9) sepia(.12)', duration: 0.5 }, '<')
      .to(print, { scale: 0.62, rotation: -4, duration: 1.0, ease: 'power3.inOut' }, '<0.1')
      .to(black, { background: '#2a2520', duration: 1.0 }, '<')
      .to(haze, { opacity: 0.35, duration: 1.0 }, '<')
      .to(corners, { opacity: 1, duration: 0.2, stagger: 0.06 }, '-=0.3')
      // envelope rises behind, photo drops in
      .set(E.fw, { opacity: 1 })
      .to([E.back, front], { y: 0, duration: 0.42, ease: 'power4.in' }, '+=0.2')
      .add(() => c.shake(34))
      .to(print, { y: 60, scale: 0.5, rotation: 1.5, duration: 0.55, ease: 'power2.in' }, '-=0.05')
      .to(E.flap, { rotationX: 0, duration: 0.6, ease: 'power2.in' }, '+=0.1')
      .add(() => { c.shake(14); })
      .fromTo(E.sticker, { opacity: 0, scale: 3, rotation: 50 }, { opacity: 1, scale: 1, rotation: -8, duration: 0.24, ease: 'power4.in' }, '+=0.35')
      .add(() => { c.shake(10); c.scraps({ pts: [[960, 700]], n: 10, color: '#f1e7d2', power: 0.6 }); })
      .to(E.sticker, { rotation: -5, scale: 1.03, duration: 0.6, yoyo: true, repeat: -1, ease: 'sine.inOut' }, '+=0.4');
  }
  gsap.set(E.env, { pointerEvents: 'none' });

  return [{
    cue: 'Start: the alligator video plays and freezes', hold: 10, run() {
      gsap.to(rec, { opacity: 1, duration: 0.5, delay: 0.2 });
      v.currentTime = 0.3;
      const p = v.play(); if (p && p.catch) p.catch(() => { v.muted = true; v.play(); });
      const watch = () => {
        if (sealed) return;
        if (v.currentTime >= FREEZE - 0.02) { v.pause(); seal(); }
        else if (v.requestVideoFrameCallback) v.requestVideoFrameCallback(watch); else requestAnimationFrame(watch);
      };
      if (v.requestVideoFrameCallback) v.requestVideoFrameCallback(watch); else requestAnimationFrame(watch);
      c.later(5, seal);
    }
  }];
});
