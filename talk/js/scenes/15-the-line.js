/* 15 — THE LINE: a pile of every paper from the talk, a gust blows it all away; NO, NO, NO… one NO flips to YES;
   "The worst that can happen is someone says no." */
(() => {
  const R = gsap.utils.random;
  const css = `
  .s15-p{position:absolute;left:0;top:0;will-change:transform;box-shadow:0 14px 22px rgba(60,40,10,.18),0 2px 4px rgba(60,40,10,.12)}
  .s15-tk{width:230px;height:96px;background:#FBF6EA;border-radius:8px;box-shadow:inset -52px 0 0 #F6D9CF,0 14px 22px rgba(60,40,10,.18)}
  .s15-tk b{position:absolute;left:18px;top:12px;font:400 46px/1 Fraunces;letter-spacing:-.03em;color:#1C1A16}
  .s15-tk i{position:absolute;left:20px;bottom:12px;font:700 10px Inter;letter-spacing:.24em;color:#D33A2C;font-style:normal}
  .s15-rc{width:200px;height:440px;background:#FFFDF7;padding:24px 20px;font:500 15px/2.2 ui-monospace,Menlo,monospace;color:#5d564b}
  .s15-rc b{display:block;font:800 40px/1.3 ui-monospace,Menlo,monospace;color:#1C1A16;margin-top:8px}
  .s15-ck{width:560px;height:250px;background:linear-gradient(135deg,#eef3e8,#e3ecdf 60%,#eef1e2);color:#1d3a36;padding:26px 30px;font:600 18px Fraunces;letter-spacing:.06em}
  .s15-ck b{display:block;margin-top:44px;font:500 34px ui-monospace,Menlo;letter-spacing:-.02em}
  .s15-pl{width:340px;height:380px;background:#fff;padding:14px 14px 58px}
  .s15-pl div{width:100%;height:100%;background-size:cover;background-position:center}
  .s15-sh{width:340px;height:240px;background:#FBF6EA;border-radius:6px}
  .s15-sh span{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%) rotate(-12deg);font:900 96px/.85 Archivo;font-stretch:72%;color:#D33A2C;border:6px solid #D33A2C;border-radius:8px;padding:8px 18px 2px;opacity:.9}
  .s15-ev{width:320px;height:210px;background:#F7F0E1;border-radius:6px;overflow:hidden}
  .s15-ev:before{content:"";position:absolute;left:0;top:0;width:100%;height:100%;background:linear-gradient(33deg,transparent 49.3%,rgba(110,90,60,.3) 49.6%,transparent 50.2%) left/50% 100% no-repeat,linear-gradient(-33deg,transparent 49.3%,rgba(110,90,60,.3) 49.6%,transparent 50.2%) right/50% 100% no-repeat}
  .s15-ev:after{content:"";position:absolute;right:22px;top:20px;width:46px;height:56px;background:#D33A2C;opacity:.85}
  .s15-wind{position:absolute;height:3px;border-radius:3px;background:linear-gradient(90deg,transparent,rgba(142,133,116,.5),transparent);z-index:60}
  .s15-ask{position:absolute;width:440px;height:300px}
  .s15-ask .f{position:absolute;inset:0;background:#FBF6EA;border-radius:14px;box-shadow:0 26px 40px rgba(60,40,10,.2),0 3px 6px rgba(60,40,10,.12)}
  .s15-ask .k{position:absolute;left:36px;top:34px;font:700 14px Inter;letter-spacing:.26em;color:#8E8574}
  .s15-ask .q{position:absolute;left:34px;right:34px;top:70px;font:400 44px/1.05 Fraunces;font-variation-settings:"opsz" 144;letter-spacing:-.02em;color:#1C1A16}
  .s15-line{position:absolute;left:0;right:0;top:380px;text-align:center;font:400 150px/1.02 Fraunces;font-variation-settings:"opsz" 144;letter-spacing:-.045em;color:#1C1A16;z-index:20}
  .s15-line em{font-style:italic;font-weight:300;color:#D33A2C}
  .s15-caret{display:inline-block;width:6px;height:120px;background:#D33A2C;vertical-align:-14px;margin-left:6px;animation:s15b .9s steps(1) infinite}
  @keyframes s15b{50%{opacity:0}}
  `;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  const PH = ['img/raffle-winner.jpg', 'img/class-at-taste-of-asia-buffet.jpg', 'img/thai-owners.jpg', 'img/s10/tiki-dock-hero-wa.jpg',
    'img/s12/plane-cabin-all-seven.jpg', 'img/charm-owner-and-team.jpg', 'img/s10/tiki-rail-closeup.jpg', 'img/s12/airport-gate-all-seven.jpg'];

  DECK.addScene('The line', c => {
    let cur = [];
    const settle = () => { const a = cur; cur = []; a.forEach(t => { try { t.progress(1); } catch (e) { } }); };
    const T = o => { const t = gsap.timeline(o); cur.push(t); return t; };

    /* the pile */
    const pile = c.el('div', 'abs', c.world, '', 'inset:0;perspective:1600px');
    const pieces = [];
    const make = (i) => {
      const t = i % 7;
      if (t === 0) return c.el('div', 's15-p s15-tk', pile, `<b>¥300</b><i>ADMIT ONE</i>`);
      if (t === 1) return c.el('div', 's15-p s15-rc', pile, `TASTE OF ASIA<br>CHINA ··· TEA<br>JAPAN ··· RICE<br>KOREA ··· BIBIMBAP<br>TOTAL<b>$0.00</b>`);
      if (t === 2) return c.el('div', 's15-p s15-pl', pile, `<div style="background-image:url(${PH[(i / 7 | 0) % PH.length]})"></div>`);
      if (t === 3) return c.el('div', 's15-p s15-sh', pile, `<span>${i % 3 ? 'NO' : 'YES'}</span>`);
      if (t === 4) return c.el('div', 's15-p s15-ev', pile, '');
      if (t === 5) {
        const left = i % 2;
        const d = c.el('div', 's15-p s15-ck', pile, `GENERAL MILLS, INC.<b>$${left ? '2,400,000,0' : '8,000,000,000.00'}</b>`);
        const pts = [...Array(9)].map((_, k) => `${left ? 62 + R(-4, 4) : 38 + R(-4, 4)}% ${k * 12.5}%`);
        d.style.clipPath = left ? `polygon(0 0,${pts.join(',')},0 100%)` : `polygon(100% 0,${pts.join(',')},100% 100%)`;
        return d;
      }
      return c.el('div', 's15-p s15-tk', pile, `<b>¥300</b><i>ADMIT ONE</i>`);
    };
    for (let i = 0; i < 56; i++) {
      const d = make(i);
      // dense in the middle, loose at the edges
      const x = 960 + R(-1, 1) * R(0, 1) * 980, y = 540 + R(-1, 1) * R(0, 1) * 520;
      gsap.set(d, { x: x - d.offsetWidth / 2, y: y - d.offsetHeight / 2, rotation: R(-35, 35), transformPerspective: 1600 });
      d.style.zIndex = Math.floor(R(1, 50));
      pieces.push({ d, x });
    }
    const winds = [...Array(9)].map(() => c.el('div', 's15-wind', c.world, '', `left:-900px;top:${R(80, 1000)}px;width:${R(400, 900)}px;opacity:0`));

    /* NO cards */
    const asks = [
      ['ASK #1', 'The person who makes the rules', 430, 640, -5],
      ['ASK #2', 'The next person', 960, 720, 3],
      ['ASK #3', 'The next person', 1490, 640, -2]];
    const qc = c.el('div', 'card', c.world,
      `<div class="lab" style="position:absolute;left:56px;top:46px;color:var(--red)">The question</div>
       <div class="serif" style="position:absolute;left:52px;right:52px;top:92px;font-size:70px;line-height:1.02;letter-spacing:-.025em">Can middle schoolers buy raffle tickets with their lunch accounts?</div>`,
      'left:460px;top:330px;width:1000px;height:330px;opacity:0;z-index:12');
    const cards = asks.map(([k, q, x, y, r]) => {
      const a = c.el('div', 's15-ask', c.world, `<div class="f"><div class="k">${k}</div><div class="q">${q}</div></div>`,
        `left:${x - 220}px;top:${y - 150}px;opacity:0;z-index:10`);
      a.dataset.r = r; return a;
    });
    const line = c.el('div', 's15-line', c.world, '', 'opacity:0');
    const LINE = ['The worst that can happen', 'is someone says <em>no.</em>'];

    function stampOn(card, word, size, rot) {
      const s = c.stamp(word, { parent: card.querySelector('.f'), x: 300, y: 190, size, rot });
      s.style.mixBlendMode = 'normal';
      return s;
    }

    return [
      { cue: "So here's the thing", hold: 12, run() {
          settle();
          const tl = T();
          tl.fromTo(pile, { scale: 1.06 }, { scale: 1, duration: 1.2, ease: 'power2.out' }, 0);
          // the gust: left to right
          winds.forEach((w, i) => tl.fromTo(w, { x: 0, opacity: 0 }, { x: 3000, opacity: 1, duration: R(0.7, 1.1), ease: 'power1.in' }, 0.9 + i * 0.09));
          pieces.forEach(({ d, x }) => {
            const at = 1.0 + (x / 1920) * 0.55 + R(0, 0.18);
            tl.to(d, { y: '-=' + R(20, 70), rotationX: R(-50, 50), rotationY: R(-30, 30), duration: 0.22, ease: 'power2.out' }, at)
              .to(d, { x: '+=' + R(2300, 2900), y: '+=' + R(-520, 260), rotation: '+=' + R(-180, 420), rotationX: '+=' + R(200, 800),
                rotationY: '+=' + R(-400, 400), duration: R(1.0, 1.6), ease: 'power2.in' }, at + 0.12);
          });
          tl.add(() => c.shake(8), 1.1).set(pile, { display: 'none' }, 3.6);
          // NO, NO, NO (paced to "you go to the person who makes the rules… the next person…")
          tl.fromTo(qc, { opacity: 1, y: 900, rotation: 8 }, { y: 0, rotation: -1.5, duration: 0.6, ease: 'power3.out' }, 3.9)
            .add(() => { const s = c.stamp('AGAINST THE RULES', { parent: qc, x: 700, y: 268, size: 46, rot: -7 }); s.style.mixBlendMode = 'normal'; }, 6.2)
            .to(qc, { y: -235, scale: 0.72, duration: 0.7, ease: 'power3.inOut' }, 8.0);
          cards.forEach((a, i) => {
            const at = 8.6 + i * 2.1;
            tl.fromTo(a, { opacity: 1, y: 1000, rotation: R(-14, 14) }, { y: 0, rotation: +a.dataset.r, duration: 0.55, ease: 'power3.out' }, at)
              .add(() => stampOn(a, 'NO', 120, R(-18, -6)), at + 0.7);
          });
        } },
      { cue: "one of those no's turns into a yes", hold: 6, run() {
          settle();
          const tl = T();
          const keep = cards[1];
          tl.to(cards[0], { x: -1100, rotation: -40, duration: 0.6, ease: 'power3.in' }, 0)
            .to(cards[2], { x: 1100, rotation: 40, duration: 0.6, ease: 'power3.in' }, 0)
            .to(keep, { x: 0, y: 690 - 720, scale: 1.7, rotation: 0, duration: 0.7, ease: 'power3.inOut' }, 0.2)
            .to(keep, { scaleX: 0, skewY: 6, duration: 0.2, ease: 'power2.in' }, 0.95)
            .add(() => {
              const f = keep.querySelector('.f');
              f.querySelectorAll('.stamp').forEach(s => s.remove());
              f.querySelector('.k').textContent = 'ASK #' + (12 + Math.floor(R(0, 30)));
              f.querySelector('.q').textContent = 'The next person';
            }, 1.17)
            .to(keep, { scaleX: 1.7, skewY: 0, duration: 0.32, ease: 'back.out(2)' }, 1.17)
            .add(() => { stampOn(keep, 'YES', 150, -10); c.shake(26); }, 1.6);
        } },
      { cue: 'The worst that can happen', hold: 8, run() {
          settle();
          const tl = T();
          const full = LINE.join('\n');
          const plain = full.replace(/<[^>]+>/g, '');
          tl.to(cards[1], { y: 900, rotation: 12, duration: 0.6, ease: 'power3.in' }, 0)
            .to(qc, { y: -900, rotation: -8, duration: 0.6, ease: 'power3.in' }, 0)
            .set(line, { opacity: 1 }, 0.3)
            .to({ n: 0 }, { n: plain.length, duration: 2.2, ease: 'none', onUpdate() {
                const n = Math.round(this.targets()[0].n);
                const a = plain.slice(0, n);
                const lines = a.split('\n');
                let html = lines[0];
                if (lines.length > 1) {
                  const l2 = lines[1];
                  html += '<br>' + (l2.length > 16 ? l2.slice(0, 16) + '<em>' + l2.slice(16) + '</em>' : l2);
                }
                line.innerHTML = html + '<span class="s15-caret"></span>';
              } }, 0.35)
            .add(() => { line.innerHTML = LINE[0] + '<br>' + LINE[1]; c.shake(10); }, 2.7)
            .fromTo(line, { scale: 1 }, { scale: 1.02, duration: 0.2, yoyo: true, repeat: 1, ease: 'power2.out' }, 2.7);
        } },
    ];
  });
})();
