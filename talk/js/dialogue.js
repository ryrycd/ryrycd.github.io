/* Paper-puppet dialogue: characters with real sticker faces (or drawn paper faces), typed speech bubbles,
   camera cuts and reactions. Usage inside a scene:
     const D = DECK.dialogue(ctx, { ryan: { name:'Ryan', face:'img/faces/ryan.png', color:'#2F4B8C', x:560 }, ... });
     D.enter('ryan'); D.say('len', "That's a disrespectful offer.", { react: { ryan: 'shock' } });
   Every call returns a GSAP timeline; D.flush() fast-forwards everything (call it at the start of each step). */
(() => {
  const css = `
  .pp{position:absolute;width:0;height:0;z-index:5}
  .pp-in{position:absolute;left:-170px;bottom:0;width:340px;height:620px;transform-origin:50% 100%;
    filter:drop-shadow(0 18px 16px rgba(60,40,10,.28)) drop-shadow(0 3px 3px rgba(60,40,10,.18))}
  .pp-shadow{position:absolute;left:-150px;width:300px;height:34px;bottom:-14px;border-radius:50%;
    background:radial-gradient(closest-side,rgba(60,40,10,.28),transparent);z-index:-1}
  .pp-body{position:absolute;left:0;bottom:0;width:340px;height:330px}
  .pp-head{position:absolute;left:50%;bottom:285px;transform-origin:50% 92%}
  .pp-head.photo img{display:block;height:330px;width:auto;
    filter:drop-shadow(4px 0 0 #fffdf6) drop-shadow(-4px 0 0 #fffdf6) drop-shadow(0 4px 0 #fffdf6) drop-shadow(0 -4px 0 #fffdf6)}
  .pp-head.drawn svg{display:block}
  .pp-tag{position:absolute;left:50%;bottom:-62px;transform:translateX(-50%) rotate(-2deg);white-space:nowrap;
    background:#FBF6EA;padding:8px 18px 7px;font:700 17px Inter;letter-spacing:.2em;text-transform:uppercase;color:#1C1A16;
    box-shadow:0 6px 10px rgba(60,40,10,.18)}
  .pp-mark{position:absolute;left:50%;bottom:640px;font:900 120px/1 Archivo;font-stretch:72%;color:#D33A2C;opacity:0;
    transform:translateX(-50%)}
  .bub{position:absolute;z-index:20;background:#FBF6EA;border-radius:34px;padding:30px 40px 32px;max-width:780px;
    font:400 62px/1.08 Fraunces;font-variation-settings:"opsz" 144;letter-spacing:-.015em;color:#1C1A16;
    box-shadow:0 26px 40px rgba(60,40,10,.22),0 3px 6px rgba(60,40,10,.14)}
  .bub:after{content:"";position:absolute;bottom:-26px;width:56px;height:56px;background:#FBF6EA;
    clip-path:polygon(0 0,100% 0,var(--tx,20%) 100%);left:var(--tl,60px)}
  .bub.shout{font-weight:600;font-size:74px;background:#fff;border:5px solid #1C1A16}
  .bub.shout:after{background:#1C1A16}
  .bub.small{font-size:42px;max-width:620px}
  .bub .w{display:inline-block;opacity:0;white-space:pre}
  .bub .who{display:block;font:700 15px Inter;letter-spacing:.24em;text-transform:uppercase;color:#D33A2C;margin-bottom:10px}
  `;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  const SKIN = ['#F2CFAE', '#E8B98F', '#D19C72', '#A8714B', '#7A4E31'];
  function drawnFace(o) {
    const skin = o.skin || SKIN[1], hair = o.hair || '#2B211B';
    const hairPath = {
      short: `<path d="M48 108 C40 40 190 22 194 104 C176 70 120 58 70 80 C60 86 54 96 48 108Z" fill="${hair}"/>`,
      long: `<path d="M40 150 C24 40 200 20 202 150 L206 230 C190 200 190 150 180 110 C140 70 90 76 62 108 C54 150 52 200 36 232Z" fill="${hair}"/>`,
      bald: `<path d="M40 128 C38 116 44 110 50 112 L52 150Z M204 128 C206 116 200 110 194 112 L192 150Z" fill="${hair}"/>`,
      bun: `<circle cx="122" cy="30" r="30" fill="${hair}"/><path d="M46 112 C40 44 200 40 198 112 C170 76 80 74 46 112Z" fill="${hair}"/>`,
      cap: `<path d="M44 104 C44 40 200 34 200 104Z" fill="${o.capColor || '#D33A2C'}"/><path d="M150 100 L232 108 L228 120 L150 116Z" fill="${o.capColor || '#D33A2C'}"/>`,
    }[o.hairStyle || 'short'] || '';
    const glasses = o.glasses ? `<g fill="none" stroke="#1C1A16" stroke-width="5"><circle cx="92" cy="138" r="22"/><circle cx="152" cy="138" r="22"/><path d="M114 136 L130 136"/></g>` : '';
    return `<svg width="244" height="260" viewBox="0 0 244 260">
      <ellipse cx="122" cy="146" rx="84" ry="96" fill="${skin}"/>
      <ellipse cx="38" cy="150" rx="14" ry="20" fill="${skin}"/><ellipse cx="206" cy="150" rx="14" ry="20" fill="${skin}"/>
      ${hairPath}
      <g class="eyes"><ellipse cx="92" cy="140" rx="8" ry="10" fill="#1C1A16"/><ellipse cx="152" cy="140" rx="8" ry="10" fill="#1C1A16"/></g>
      <path class="brows" d="M74 112 Q92 102 108 110 M136 110 Q152 102 170 112" stroke="#1C1A16" stroke-width="6" fill="none" stroke-linecap="round"/>
      ${glasses}
      <ellipse cx="72" cy="178" rx="14" ry="8" fill="#E58B7A" opacity=".45"/><ellipse cx="172" cy="178" rx="14" ry="8" fill="#E58B7A" opacity=".45"/>
      <path class="m-closed" d="M100 196 Q122 210 144 196" stroke="#1C1A16" stroke-width="6" fill="none" stroke-linecap="round"/>
      <ellipse class="m-open" cx="122" cy="200" rx="18" ry="14" fill="#5A1E18" opacity="0"/>
      ${o.beard ? `<path d="M60 170 Q122 290 184 170 Q170 232 122 236 Q74 232 60 170Z" fill="${hair}"/>` : ''}
    </svg>`;
  }
  function bodySvg(o) {
    const c = o.color || '#2F4B8C', d = o.dark || shade(c, -0.22), shirt = o.shirt || '#FBF6EA';
    const tie = o.tie ? `<path d="M170 92 L182 104 L176 190 L170 202 L164 190 L158 104Z" fill="${o.tie}"/>` : '';
    return `<svg width="340" height="330" viewBox="0 0 340 330">
      <g class="arm-l" style="transform-origin:78px 120px"><rect x="40" y="110" width="56" height="190" rx="28" fill="${d}"/><circle cx="68" cy="300" r="26" fill="${o.skin || SKIN[1]}"/></g>
      <g class="arm-r" style="transform-origin:262px 120px"><rect x="244" y="110" width="56" height="190" rx="28" fill="${d}"/><circle cx="272" cy="300" r="26" fill="${o.skin || SKIN[1]}"/></g>
      <path d="M80 100 C80 70 260 70 260 100 L282 330 L58 330Z" fill="${c}"/>
      <path d="M140 76 L170 120 L200 76Z" fill="${shirt}"/>${tie}
      <path d="M140 76 L170 124 L150 170 L118 92Z M200 76 L170 124 L190 170 L222 92Z" fill="${d}" opacity=".55"/>
      <text class="jersey" x="170" y="270" text-anchor="middle" font-family="Archivo" font-weight="900" font-size="120" fill="#FBF6EA" opacity="0">${o.jersey || ''}</text>
    </svg>`;
  }
  function shade(hex, k) {
    const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    const f = v => Math.max(0, Math.min(255, Math.round(v + (k < 0 ? v * k : (255 - v) * k))));
    return '#' + [f(r), f(g), f(b)].map(v => v.toString(16).padStart(2, '0')).join('');
  }

  DECK.dialogue = function (ctx, cast, opts = {}) {
    const floor = opts.floor || 935;
    const P = {}; const live = []; let bubble = null, talkTimer = null;
    const track = tl => { live.push(tl); return tl; };

    Object.keys(cast).forEach(id => {
      const o = cast[id];
      const root = ctx.el('div', 'pp', opts.parent || ctx.world, '', `left:${o.x || 960}px;top:${o.y || floor}px`);
      root.innerHTML = `<div class="pp-shadow"></div><div class="pp-in"><div class="pp-body">${bodySvg(o)}</div>
        <div class="pp-head drawn">${drawnFace(o)}</div><div class="pp-mark">!</div></div>
        ${o.name ? `<div class="pp-tag">${o.name}</div>` : ''}`;
      const inner = root.querySelector('.pp-in'), head = root.querySelector('.pp-head');
      gsap.set(head, { xPercent: -50 });
      const p = { id, o, root, inner, head, x: o.x || 960, scale: o.scale || opts.scale || 1.22, photo: false };
      if (o.face) {
        const img = new Image();
        img.onload = () => {
          head.className = 'pp-head photo'; head.innerHTML = ''; head.appendChild(img);
          p.photo = true;
          gsap.set(head, { xPercent: -50, y: 40 });
        };
        img.src = o.face;
      }
      gsap.set(inner, { scale: p.scale });
      if (o.hidden !== false) gsap.set(root, { autoAlpha: 0 });
      // idle breathing + blinking
      p.idle = gsap.to(inner, { scaleY: p.scale * 1.012, duration: 1.6 + Math.random(), yoyo: true, repeat: -1, ease: 'sine.inOut' });
      const blink = () => {
        if (!root.isConnected) return;
        const e = root.querySelector('.eyes'); if (e) gsap.fromTo(e, { scaleY: 1 }, { scaleY: 0.1, transformOrigin: '50% 50%', duration: 0.07, yoyo: true, repeat: 1 });
        ctx.later(2 + Math.random() * 3, blink);
      };
      ctx.later(1 + Math.random() * 2, blink);
      P[id] = p;
    });

    function headTop(p) { return (p.o.y || floor) - 620 * p.scale; }
    function mouth(p, open) {
      const a = p.root.querySelector('.m-open'), b = p.root.querySelector('.m-closed');
      if (a) a.setAttribute('opacity', open ? 1 : 0); if (b) b.setAttribute('opacity', open ? 0 : 1);
    }
    function stopTalk() { if (talkTimer) { clearInterval(talkTimer.i); mouth(talkTimer.p, false); talkTimer = null; } }

    const SETS = {
      classroom: `<rect x="0" y="0" width="1920" height="1080" fill="#E9DFCB"/><rect x="0" y="820" width="1920" height="260" fill="#D8CBB1"/>
        <rect x="560" y="150" width="800" height="420" rx="10" fill="#8B6A45"/><rect x="580" y="170" width="760" height="380" fill="#2F4A3F"/>
        <path d="M640 260 q60 -40 120 0 t120 0 M640 330 h260 M640 400 h180" stroke="rgba(255,255,255,.35)" stroke-width="6" fill="none" stroke-linecap="round"/>
        <rect x="120" y="190" width="230" height="300" rx="8" fill="#F6EFDF" stroke="#CDBE9F" stroke-width="6"/><rect x="1580" y="200" width="200" height="200" rx="100" fill="#F6EFDF" stroke="#CDBE9F" stroke-width="8"/><path d="M1680 300 v-60 M1680 300 h45" stroke="#1C1A16" stroke-width="8" stroke-linecap="round"/>`,
      office: `<rect width="1920" height="1080" fill="#E6DCC8"/><rect x="0" y="830" width="1920" height="250" fill="#CDBE9F"/>
        <rect x="700" y="120" width="520" height="440" rx="8" fill="#BFD3D9"/><g stroke="#F6EFDF" stroke-width="14">${[...Array(9)].map((_, i) => `<path d="M700 ${150 + i * 48} h520"/>`).join('')}</g><rect x="700" y="120" width="520" height="440" rx="8" fill="none" stroke="#A88E68" stroke-width="16"/>
        <rect x="160" y="300" width="280" height="40" fill="#A88E68"/><rect x="190" y="200" width="70" height="100" fill="#D33A2C"/><rect x="270" y="230" width="60" height="70" fill="#2F4B8C"/>`,
      cafe: `<rect width="1920" height="1080" fill="#EADFC9"/><rect x="0" y="760" width="1920" height="320" fill="#9C7650"/><rect x="0" y="740" width="1920" height="40" fill="#B48A5E"/>
        <rect x="610" y="110" width="700" height="330" rx="14" fill="#2B2A26"/><text x="960" y="200" text-anchor="middle" font-family="Fraunces" font-size="64" fill="#F6EFDF" font-style="italic">menu</text>
        <g fill="rgba(246,239,223,.5)">${[0, 1, 2, 3].map(i => `<rect x="680" y="${240 + i * 46}" width="${300 + (i % 2) * 120}" height="16" rx="8"/><rect x="1160" y="${240 + i * 46}" width="80" height="16" rx="8"/>`).join('')}</g>
        ${[0, 1, 2, 3, 4].map(i => `<path d="M${220 + i * 70} 740 l8 -90 h44 l8 90z" fill="${['#F3E3B5', '#C9E0C0', '#F2C6B5', '#E9D2B4', '#CFE0E8'][i]}"/>`).join('')}`,
      diner: `<rect width="1920" height="1080" fill="#F0E2C2"/><rect x="0" y="0" width="1920" height="120" fill="#7FB7B0"/><rect x="200" y="150" width="420" height="300" rx="16" fill="#BFE0E8" stroke="#F6EFDF" stroke-width="14"/><rect x="1300" y="150" width="420" height="300" rx="16" fill="#BFE0E8" stroke="#F6EFDF" stroke-width="14"/>
        <circle cx="1590" cy="250" r="50" fill="#F6C04A"/><path d="M220 420 q80 -90 180 -20 t200 -10 v30 h-380z M1320 420 q100 -80 190 -10 t190 -20 v30 h-380z" fill="#5E9C6A"/>
        <rect x="0" y="860" width="1920" height="220" fill="#C99A6B"/>`,
      hallway: `<rect width="1920" height="1080" fill="#E4D9C3"/><rect x="0" y="840" width="1920" height="240" fill="#BFAE8D"/>
        ${[160, 760, 1360].map(x => `<rect x="${x}" y="300" width="400" height="540" rx="6" fill="#A6845C"/><circle cx="${x + 350}" cy="580" r="14" fill="#E8C96A"/><rect x="${x + 60}" y="360" width="280" height="160" rx="6" fill="#C6D5DA"/>`).join('')}`,
    };
    const D = {
      P,
      set(name) {
        const host = opts.parent || ctx.world;
        const d = ctx.el('div', 'abs', host, `<svg width="1920" height="1080" viewBox="0 0 1920 1080">${SETS[name] || ''}</svg>`, 'inset:0;z-index:0');
        host.insertBefore(d, host.firstChild);
        return track(gsap.fromTo(d, { opacity: 0, scale: 1.04 }, { opacity: 1, scale: 1, duration: 0.6, ease: 'power2.out' }));
      },
      flush() { live.splice(0).forEach(t => { try { t.progress(1); } catch (e) { } }); stopTalk(); },
      enter(id, o = {}) {
        if (!P[id] || !P[id].root.isConnected) return gsap.timeline();
        const p = P[id], from = o.from || (p.x < 960 ? 'left' : 'right');
        const dx = from === 'left' ? -900 : from === 'right' ? 900 : 0, dy = from === 'bottom' ? 700 : 0;
        return track(gsap.timeline({ delay: o.delay || 0 })
          .set(p.root, { autoAlpha: 1, x: dx, y: dy })
          .to(p.root, { x: 0, y: 0, duration: o.dur || 0.7, ease: 'power3.out' })
          .fromTo(p.inner, { rotation: dx ? (dx < 0 ? 8 : -8) : 0 }, { rotation: 0, duration: 0.9, ease: 'elastic.out(1,.45)' }, '<0.25')
          .fromTo(p.inner, { scaleY: p.scale * 0.86, scaleX: p.scale * 1.08 }, { scaleY: p.scale, scaleX: p.scale, duration: 0.5, ease: 'back.out(3)' }, '<'));
      },
      exit(id, dir = 'right', o = {}) {
        if (!P[id] || !P[id].root.isConnected) return gsap.timeline();
        const p = P[id];
        return track(gsap.timeline({ delay: o.delay || 0 })
          .to(p.inner, { rotation: dir === 'right' ? -6 : 6, duration: 0.15 })
          .to(p.root, { x: dir === 'right' ? 1300 : -1300, duration: o.dur || 1.1, ease: 'power2.in' })
          .to(p.inner, { y: -26, duration: 0.14, yoyo: true, repeat: 7, ease: 'sine.inOut' }, '<'));
      },
      move(id, x, o = {}) {
        if (!P[id] || !P[id].root.isConnected) return gsap.timeline();
        const p = P[id], dx = x - p.x; p.x = x;
        return track(gsap.timeline()
          .to(p.root, { left: x, duration: o.dur || 0.8, ease: 'power2.inOut' })
          .to(p.inner, { y: -22, duration: 0.12, yoyo: true, repeat: Math.max(1, Math.round((o.dur || 0.8) / 0.24) * 2 - 1), ease: 'sine.inOut' }, '<')
          .to(p.inner, { rotation: dx > 0 ? -4 : 4, duration: 0.2 }, '<').to(p.inner, { rotation: 0, duration: 0.3 }));
      },
      arm(id, which, angle, o = {}) {
        if (!P[id] || !P[id].root.isConnected) return gsap.timeline();
        const a = P[id].root.querySelector(which === 'r' ? '.arm-r' : '.arm-l');
        return track(gsap.to(a, { rotation: angle, duration: o.dur || 0.35, ease: 'back.out(2)', svgOrigin: which === 'r' ? '262 120' : '78 120' }));
      },
      jersey(id) {
        if (!P[id] || !P[id].root.isConnected) return gsap.timeline();
        const j = P[id].root.querySelector('.jersey');
        return track(gsap.fromTo(j, { opacity: 0, scale: 2.4, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, duration: 0.4, ease: 'power4.in', onComplete: () => ctx.shake(14) }));
      },
      react(id, kind) {
        if (!P[id] || !P[id].root.isConnected) return gsap.timeline();
        const p = P[id], m = p.root.querySelector('.pp-mark'), tl = gsap.timeline();
        if (kind === 'shock') {
          m.textContent = '!';
          tl.to(p.inner, { y: -70, duration: 0.16, ease: 'power2.out' }).to(p.inner, { y: 0, duration: 0.4, ease: 'bounce.out' })
            .fromTo(m, { opacity: 0, scale: 0.2, y: 20 }, { opacity: 1, scale: 1, y: 0, duration: 0.3, ease: 'back.out(3)' }, 0)
            .to(m, { opacity: 0, duration: 0.3 }, 1.4);
        } else if (kind === 'question') {
          m.textContent = '?';
          tl.fromTo(m, { opacity: 0, scale: 0.2, rotation: -30 }, { opacity: 1, scale: 1, rotation: 0, duration: 0.4, ease: 'back.out(3)' })
            .to(p.inner, { rotation: -7, duration: 0.3 }, 0).to(m, { opacity: 0, duration: 0.3 }, 1.6).to(p.inner, { rotation: 0, duration: 0.4 }, 1.4);
        } else if (kind === 'laugh') {
          tl.to(p.inner, { rotation: 5, duration: 0.07, yoyo: true, repeat: 13, ease: 'none' })
            .to(p.inner, { y: -14, duration: 0.09, yoyo: true, repeat: 9 }, 0).set(p.inner, { rotation: 0 });
          // HA HA pops out at chest height (above heads it would cover the speech bubble)
          const ha = ctx.el('div', '', opts.parent || ctx.world, 'HA HA', `position:absolute;left:${p.x}px;top:${(p.o.y || floor) - 300 * p.scale}px;font:900 76px Archivo;font-stretch:72%;color:#D33A2C;z-index:25;white-space:nowrap;text-shadow:0 0 8px #FBF6EA,0 0 3px #FBF6EA,0 0 1px #FBF6EA`);
          tl.fromTo(ha, { xPercent: -50, scale: 0.3, opacity: 0, rotation: -12 }, { scale: 1, opacity: 1, rotation: 8, duration: 0.35, ease: 'back.out(3)' }, 0)
            .to(ha, { scale: 1.12, rotation: -6, duration: 0.12, yoyo: true, repeat: 5 }, 0.4)
            .to(ha, { y: -24, opacity: 0, duration: 0.5 }, 2.2).add(() => ha.remove());
        } else if (kind === 'nod') {
          tl.to(p.head, { rotation: 8, duration: 0.14, yoyo: true, repeat: 3, ease: 'sine.inOut' });
        } else if (kind === 'shake') {
          tl.to(p.head, { rotation: -9, duration: 0.11, yoyo: true, repeat: 5, ease: 'sine.inOut' }).to(p.head, { rotation: 0, duration: 0.1 });
        } else if (kind === 'stare') {
          tl.to(p.inner, { rotation: p.x < 960 ? 4 : -4, duration: 0.4 }).to(p.inner, { rotation: 0, duration: 0.6 }, 1.6);
        } else if (kind === 'stand') {
          tl.to(p.inner, { scaleY: p.scale * 1.12, duration: 0.25, ease: 'back.out(3)' });
        } else if (kind === 'sink') {
          tl.to(p.inner, { scaleY: p.scale * 0.9, duration: 0.4 }).to(p.inner, { scaleY: p.scale, duration: 0.5 }, 1.2);
        }
        return track(tl);
      },
      cam(id, zoom = 1.12, o = {}) {
        if (id && (!P[id] || !P[id].root.isConnected)) return gsap.timeline();
        if (!id) return track(gsap.to(ctx.camF, { x: 0, y: 0, scale: 1, duration: o.dur || 0.8, ease: 'power3.inOut' }));
        const p = P[id];
        const cx = p.x, cy = (p.o.y || floor) - 360 * p.scale;
        return track(gsap.to(ctx.camF, { scale: zoom, x: (960 - cx) * (zoom - 1) / zoom * 1.6, y: (540 - cy) * (zoom - 1) * 0.8,
          duration: o.dur || 0.7, ease: 'power3.inOut' }));
      },
      say(id, text, o = {}) {
        if (!P[id] || !P[id].root.isConnected) return gsap.timeline();
        stopTalk();
        if (bubble) { const b = bubble; gsap.to(b, { scale: 0.85, opacity: 0, duration: 0.2, onComplete: () => b.remove() }); }
        const p = P[id];
        const b = ctx.el('div', 'bub' + (o.shout ? ' shout' : '') + (o.small ? ' small' : ''), opts.parent || ctx.world,
          (o.who ? `<span class="who">${o.who}</span>` : '') + text.split(/(\s+)/).map(w => w.trim() ? `<span class="w">${w}</span>` : w).join(''));
        bubble = b;
        // place above the speaker, clamped to the stage, tail pointing at the head
        const bw = Math.min(b.offsetWidth, 780), bh = b.offsetHeight;
        const side = o.side || (p.x < 960 ? 'right' : 'left');
        let left = side === 'right' ? p.x - 90 : p.x - bw + 90;
        left = Math.max(40, Math.min(1880 - bw, left));
        let top = headTop(p) - bh - 20 + (o.dy || 0);
        top = Math.max(84, top);
        b.style.left = left + 'px'; b.style.top = top + 'px';
        const tailX = Math.max(30, Math.min(bw - 90, p.x - left - 28));
        b.style.setProperty('--tl', tailX + 'px'); b.style.setProperty('--tx', side === 'right' ? '15%' : '85%');
        const words = b.querySelectorAll('.w');
        const per = o.speed || 0.09;
        const tl = gsap.timeline()
          .fromTo(b, { scale: 0.4, opacity: 0, rotation: side === 'right' ? -6 : 6, transformOrigin: `${tailX}px 110%` },
            { scale: 1, opacity: 1, rotation: o.shout ? (side === 'right' ? -2 : 2) : 0, duration: 0.42, ease: 'back.out(2.4)' })
          .to(words, { opacity: 1, duration: 0.01, stagger: per }, 0.12)
          .fromTo(words, { y: 10 }, { y: 0, duration: 0.25, stagger: per, ease: 'back.out(3)' }, 0.12);
        // talking: puppet bounce + mouth flaps while the words type
        const talkDur = 0.12 + words.length * per + 0.25;
        tl.to(p.inner, { y: -12, duration: 0.11, yoyo: true, repeat: Math.max(1, Math.round(talkDur / 0.11)) | 1, ease: 'sine.inOut' }, 0)
          .to(p.head, { rotation: 3, duration: 0.16, yoyo: true, repeat: Math.max(1, Math.round(talkDur / 0.16)) | 1, ease: 'sine.inOut' }, 0)
          .set(p.head, { rotation: 0 });
        let open = false;
        talkTimer = { p, i: setInterval(() => { open = !open; mouth(p, open); }, 110) };
        const tt = talkTimer; ctx.later(talkDur, () => { if (talkTimer === tt) stopTalk(); });
        if (o.shout) { tl.add(() => ctx.shake(18), 0.2); }
        if (o.cam !== false) D.cam(id, o.zoom || 1.06);
        if (o.react) Object.keys(o.react).forEach(k => tl.add(() => D.react(k, o.react[k]), o.reactAt != null ? o.reactAt : talkDur * 0.6));
        return track(tl);
      },
      hush() { stopTalk(); if (bubble) { const b = bubble; bubble = null; return track(gsap.to(b, { opacity: 0, scale: 0.9, duration: 0.25, onComplete: () => b.remove() })); } return gsap.timeline(); },
    };
    return D;
  };
})();
