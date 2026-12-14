/* Cinematic comic dialogue (v2). Big bobble-head characters (real photo sticker heads or illustrated faces) on inked cartoon
   bodies with jointed arms, rich parallax sets, a dialogue camera that pushes in on whoever speaks, typed comic balloons with
   tails, jagged burst balloons + pop-art halftone + focus lines for shouts, and big caption cards for first appearances.
     const D = DECK.dialogue(ctx, { ryan: { name:'Ryan', face:'img/faces/ryan.png', color:'#8E1A22', x:560 }, ... }, {parent, floor, scale});
     D.set('classroom'); D.enter('ryan'); D.say('len', "That's a disrespectful offer.", { react: { ryan: 'shock' } });
   Public API (kept from v1): set, enter, exit, move, arm, jersey, react, cam, say, hush, flush, P[id].root/.inner/.head.
   Extras: pose(id, name), closeup(id, zoom), wide(), fx(id, kind), focusLines(id), popArt(id).
   Every call returns a GSAP timeline; D.flush() fast-forwards everything (call it at the start of each step). */
(() => {
  const INK = '#1C1A16';
  const css = `
  .dlg{position:absolute;left:0;top:0;width:1920px;height:1080px;z-index:5;transform-origin:0 0;pointer-events:none}
  .dlg-set{position:absolute;left:-160px;top:-80px;width:2240px;height:1240px;z-index:0;will-change:transform}
  .dlg-set svg{position:absolute;left:0;top:0;display:block}
  .dlg-set .dot{position:absolute;inset:0;background-image:radial-gradient(rgba(28,26,22,.11) 1.6px,transparent 2.2px);background-size:13px 13px}
  .dlg-set .vig{position:absolute;inset:0;background:radial-gradient(ellipse 62% 58% at 50% 44%,transparent 55%,rgba(30,18,6,.38) 100%)}
  .dlg-fg{position:absolute;left:-160px;top:-80px;width:2240px;height:1240px;z-index:12;will-change:transform}
  .dlg-pop{position:absolute;left:-160px;top:-80px;width:2240px;height:1240px;z-index:2;opacity:0;overflow:hidden}
  .pp{position:absolute;width:0;height:0;z-index:5}
  .pp-in{position:absolute;left:-350px;bottom:-150px;width:700px;height:1000px;transform-origin:350px 850px}
  .pp-body{position:absolute;left:0;top:0;width:700px;height:1000px}
  .pp-body svg{position:absolute;left:0;top:0;overflow:visible}
  .pp-head{position:absolute;left:350px;bottom:380px;transform-origin:50% 96%;will-change:transform}
  .pp-head img{display:block;height:470px;width:auto;filter:drop-shadow(16px 20px 0 rgba(28,26,22,.32))}
  .pp-head svg{display:block;overflow:visible}
  .dlg-bub{position:absolute;z-index:40;transform-origin:0 0}
  .dlg-bub .bx{position:relative;background:#fff;border:7px solid ${INK};border-radius:52px;padding:30px 46px 36px;max-width:880px;
    font:800 64px/1.06 Archivo;font-stretch:84%;letter-spacing:-.012em;color:${INK};
    box-shadow:14px 16px 0 rgba(28,26,22,.9)}
  .dlg-bub.small .bx{font-size:52px;max-width:800px;padding:26px 40px 30px}
  .dlg-bub.big .bx{font-size:124px;padding:30px 56px 40px}
  .dlg-bub.shout .bx{background:transparent;border:none;box-shadow:none;font:900 92px/0.98 Archivo;font-stretch:66%;
    text-transform:uppercase;letter-spacing:-.005em;padding:64px 84px 70px;max-width:980px;text-align:center}
  .dlg-bub.shout .burst{position:absolute;left:0;top:0;overflow:visible;z-index:-1}
  .dlg-bub .w{display:inline-block;opacity:0;white-space:pre}
  .dlg-bub .who{display:block;font:900 34px Archivo;font-stretch:70%;letter-spacing:.06em;text-transform:uppercase;color:#D33A2C;margin-bottom:6px}
  .dlg-tail{position:absolute;z-index:39;overflow:visible}
  .dlg-cap{position:absolute;z-index:45;background:#F6D33C;border:6px solid ${INK};padding:10px 30px 8px;white-space:nowrap;
    font:900 58px/1 Archivo;font-stretch:68%;text-transform:uppercase;letter-spacing:.01em;color:${INK};box-shadow:10px 10px 0 ${INK}}
  .dlg-mark{position:absolute;z-index:38;font:900 190px/1 Archivo;font-stretch:66%;color:#D33A2C;
    -webkit-text-stroke:8px ${INK};paint-order:stroke fill;text-shadow:10px 10px 0 ${INK}}
  .dlg-ha{position:absolute;z-index:38;white-space:nowrap;font:900 96px/1 Archivo;font-stretch:64%;color:#F6D33C;
    -webkit-text-stroke:7px ${INK};paint-order:stroke fill;text-shadow:8px 8px 0 ${INK}}
  `;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  const SKIN = ['#F2CFAE', '#E8B98F', '#D19C72', '#A8714B', '#7A4E31'];
  const HEADS = ['ryan', 'len', 'spinelli', 'spinelli-hat', 'cancella', 'adilson-flexing', 'stephen', 'adilson'];
  const seen = (window.__dlgSeen = window.__dlgSeen || new Set());
  let uid = 0;
  function shade(hex, k) {
    if (!hex || hex[0] !== '#' || hex.length < 7) return hex || '#333';
    const n = parseInt(hex.slice(1, 7), 16); let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    const f = v => Math.max(0, Math.min(255, Math.round(v + (k < 0 ? v * k : (255 - v) * k))));
    return '#' + [f(r), f(g), f(b)].map(v => v.toString(16).padStart(2, '0')).join('');
  }
  const headSrc = f => { const m = /img\/faces\/([\w-]+)\.png$/.exec(f || ''); return m && HEADS.includes(m[1]) ? `img/dlg/${m[1]}.png` : f; };

  /* ---------- illustrated face (400 x 470, chin ~392, neck to 470) ---------- */
  function drawnFace(o) {
    const id = 'df' + (++uid);
    const skin = o.skin || SKIN[1], sd = shade(skin, -0.18), hair = o.hair || '#2B211B', hd = shade(hair, 0.18);
    const cap = o.capColor || '#D33A2C';
    const hairBack = {
      long: `<path d="M70 230 C50 80 350 60 334 230 L348 430 C300 410 300 330 300 250 L100 250 C100 330 100 410 52 430Z" fill="${hair}"/>`,
      bun: `<circle cx="200" cy="52" r="52" fill="${hair}"/>`,
    }[o.hairStyle] || '';
    const hairFront = {
      short: `<path d="M74 236 C58 96 150 40 220 50 C300 58 346 120 326 238 C318 190 300 150 262 132 C214 150 150 148 104 128 C88 160 80 196 74 236Z" fill="${hair}"/>
              <path d="M130 92 C170 74 230 74 268 96" stroke="${hd}" stroke-width="9" fill="none" stroke-linecap="round" opacity=".6"/>`,
      long: `<path d="M72 240 C56 90 160 42 230 52 C310 64 348 130 330 244 C300 170 250 130 200 118 C150 130 104 170 72 240Z" fill="${hair}"/>
             <path d="M150 84 C190 70 240 74 280 100" stroke="${hd}" stroke-width="9" fill="none" stroke-linecap="round" opacity=".6"/>`,
      bun: `<path d="M74 230 C60 104 150 60 204 62 C270 64 340 110 326 232 C300 160 250 120 200 118 C150 120 100 160 74 230Z" fill="${hair}"/>`,
      bald: `<path d="M72 250 C66 200 80 186 92 184 L98 268Z M328 250 C334 200 320 186 308 184 L302 268Z" fill="${hair}"/>
             <ellipse cx="160" cy="104" rx="46" ry="18" fill="#fff" opacity=".22" transform="rotate(-18 160 104)"/>`,
      cap: `<path d="M70 200 C70 70 330 60 330 200 Z" fill="${cap}"/><path d="M196 70 L204 70 L204 196 L196 196Z" fill="${shade(cap, -0.25)}"/>
            <path d="M70 196 C150 176 260 176 336 196 L404 214 C410 230 396 238 380 232 C330 220 150 214 70 222Z" fill="${shade(cap, -0.15)}"/>
            <circle cx="200" cy="72" r="10" fill="${shade(cap, -0.3)}"/>`,
    }[o.hairStyle || 'short'] || '';
    const glasses = o.glasses ? `<g fill="rgba(255,255,255,.18)" stroke="${INK}" stroke-width="9"><rect x="104" y="206" width="94" height="70" rx="22"/><rect x="214" y="206" width="94" height="70" rx="22"/></g>
      <path d="M198 232 Q206 222 214 232 M104 226 L82 218 M308 226 L326 218" stroke="${INK}" stroke-width="8" fill="none"/>
      <path d="M120 222 L140 214 M230 222 L250 214" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".8"/>` : '';
    const beard = o.beard ? `<path d="M84 262 C92 360 140 410 200 412 C260 410 308 360 316 262 C300 300 280 320 262 330 C230 312 170 312 138 330 C120 320 100 300 84 262Z" fill="${hair}"/>` : '';
    return `<svg width="400" height="470" viewBox="0 0 400 470">
      <defs><g id="${id}">${hairBack}<rect x="158" y="330" width="84" height="140" rx="20" fill="${sd}"/>
        <ellipse cx="80" cy="252" rx="28" ry="38" fill="${skin}"/><ellipse cx="320" cy="252" rx="28" ry="38" fill="${skin}"/>
        <path d="M200 70 C300 70 330 150 326 244 C322 334 270 394 200 394 C130 394 78 334 74 244 C70 150 100 70 200 70Z" fill="${skin}"/>${o.hairStyle === 'cap' ? `<path d="M70 200 C70 70 330 60 330 200Z"/>` : ''}${o.hairStyle === 'bun' ? `<circle cx="200" cy="52" r="52"/>` : ''}</g></defs>
      <use href="#${id}" stroke="#FFFDF6" stroke-width="30" stroke-linejoin="round"/>
      <use href="#${id}"/>
      <path d="M262 100 C320 150 330 250 300 330 C280 370 240 392 200 394 C250 360 280 300 276 220 C274 170 268 130 262 100Z" fill="${sd}" opacity=".35"/>
      <ellipse cx="80" cy="256" rx="12" ry="20" fill="${sd}"/><ellipse cx="320" cy="256" rx="12" ry="20" fill="${sd}"/>
      ${hairFront}
      <g class="eyes">
        <g class="eye"><ellipse cx="152" cy="242" rx="25" ry="28" fill="#fff" stroke="${INK}" stroke-width="5"/><circle class="iris" cx="156" cy="246" r="14" fill="#3B2A20"/><circle cx="156" cy="246" r="7" fill="#0d0b09"/><circle cx="161" cy="240" r="5" fill="#fff"/></g>
        <g class="eye"><ellipse cx="248" cy="242" rx="25" ry="28" fill="#fff" stroke="${INK}" stroke-width="5"/><circle class="iris" cx="252" cy="246" r="14" fill="#3B2A20"/><circle cx="252" cy="246" r="7" fill="#0d0b09"/><circle cx="257" cy="240" r="5" fill="#fff"/></g>
      </g>
      <g class="brows"><path class="bl" d="M118 200 Q150 184 182 196" stroke="${shade(hair, -0.2)}" stroke-width="14" fill="none" stroke-linecap="round"/>
        <path class="br" d="M218 196 Q250 184 282 200" stroke="${shade(hair, -0.2)}" stroke-width="14" fill="none" stroke-linecap="round"/></g>
      <path d="M198 252 Q180 302 192 314 Q204 322 222 310" stroke="${sd}" stroke-width="8" fill="none" stroke-linecap="round"/>
      <ellipse cx="118" cy="306" rx="26" ry="14" fill="#E2725B" opacity=".32"/><ellipse cx="282" cy="306" rx="26" ry="14" fill="#E2725B" opacity=".32"/>
      ${beard}
      <g class="mouth">
        <path class="m-smile" d="M156 340 Q200 372 244 340" stroke="${INK}" stroke-width="9" fill="none" stroke-linecap="round"/>
        <g class="m-talk" opacity="0"><path d="M158 334 Q200 334 242 334 Q236 386 200 388 Q164 386 158 334Z" fill="#5A1E18" stroke="${INK}" stroke-width="7"/><ellipse cx="200" cy="372" rx="22" ry="10" fill="#E0756A"/></g>
        <g class="m-o" opacity="0"><ellipse cx="200" cy="352" rx="24" ry="32" fill="#5A1E18" stroke="${INK}" stroke-width="7"/></g>
        <g class="m-grin" opacity="0"><path d="M140 328 Q200 330 260 328 Q248 400 200 402 Q152 400 140 328Z" fill="#5A1E18" stroke="${INK}" stroke-width="7"/><path d="M150 334 Q200 340 250 334 L246 350 Q200 356 154 350Z" fill="#fff"/></g>
        <path class="m-frown" opacity="0" d="M160 362 Q200 334 240 362" stroke="${INK}" stroke-width="9" fill="none" stroke-linecap="round"/>
      </g>
      ${glasses}
    </svg>`;
  }
  function face(p, kind) {
    if (p.photo) return;
    const r = p.root;
    ['smile', 'talk', 'o', 'grin', 'frown'].forEach(k => { const m = r.querySelector('.m-' + k); if (m) m.setAttribute('opacity', k === kind ? 1 : 0); });
  }
  const sat = (el, t) => el && el.setAttribute('transform', t);
  function brows(p, dy, tilt = 0) {
    if (p.photo) return;
    sat(p.root.querySelector('.bl'), `translate(0 ${dy}) rotate(${tilt} 150 192)`);
    sat(p.root.querySelector('.br'), `translate(0 ${dy}) rotate(${-tilt} 250 192)`);
  }
  function eyes(p, sy) {
    if (p.photo) return;
    p.root.querySelectorAll('.eye').forEach((g, i) => { const cx = i ? 248 : 152; sat(g, `translate(${cx} 242) scale(${sy}) translate(${-cx} -242)`); });
  }
  /* ---------- inked cartoon body with jointed arms (700 x 1000, floor y=850) ---------- */
  function bodySvg(o) {
    const c = o.color || '#2F4B8C', d = o.dark || shade(c, -0.3), hi = shade(c, 0.16), shirt = o.shirt || '#FBF6EA', skin = o.skin || SKIN[1];
    const suit = !!o.tie;
    const chest = suit
      ? `<path d="M296 556 L350 700 L404 556Z" fill="${shirt}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
         <path d="M336 596 L364 596 L376 640 L362 818 L350 834 L338 818 L324 640Z" fill="${o.tie}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
         <path d="M292 552 L350 704 L296 780 L250 610Z M408 552 L350 704 L404 780 L450 610Z" fill="${d}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
         <circle cx="350" cy="880" r="10" fill="${d}"/><circle cx="350" cy="950" r="10" fill="${d}"/>
         <path d="M440 720 L520 712" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><path d="M446 714 L452 690 L470 712Z" fill="#FBF6EA"/>`
      : `<path d="M268 560 C300 606 400 606 432 560" stroke="${d}" stroke-width="22" fill="none" stroke-linecap="round"/>
         <path d="M262 556 C300 616 400 616 438 556" stroke="${INK}" stroke-width="6" fill="none"/>
         <path d="M300 640 L294 760 M400 640 L406 760" stroke="${d}" stroke-width="6" stroke-linecap="round" opacity=".7"/>`;
    const arm = (side) => {
      const x = side === 'L' ? 150 : 550;
      return `<g class="u${side}"><path d="M${x - 50} 640 C${x - 50} 600 ${x + 50} 600 ${x + 50} 640 L${x + 44} 840 C${x + 44} 868 ${x - 44} 868 ${x - 44} 840Z" fill="${c}" stroke="${INK}" stroke-width="7"/>
        <path d="M${x + (side === 'L' ? -38 : 20)} 640 L${x + (side === 'L' ? -32 : 26)} 836" stroke="${side === 'L' ? hi : d}" stroke-width="18" stroke-linecap="round" opacity=".55"/>
        <g class="f${side}"><path d="M${x - 44} 830 L${x + 44} 830 L${x + 38} 1000 C${x + 38} 1022 ${x - 38} 1022 ${x - 38} 1000Z" fill="${c}" stroke="${INK}" stroke-width="7"/>
          <rect x="${x - 40}" y="990" width="80" height="26" rx="8" fill="${shirt}" stroke="${INK}" stroke-width="6"/>
          <g class="h${side}"><ellipse cx="${x}" cy="1050" rx="44" ry="48" fill="${skin}" stroke="${INK}" stroke-width="7"/>
            <ellipse cx="${x + (side === 'L' ? 40 : -40)}" cy="1034" rx="16" ry="28" fill="${skin}" stroke="${INK}" stroke-width="6" transform="rotate(${side === 'L' ? -30 : 30} ${x + (side === 'L' ? 40 : -40)} 1034)"/>
            <path class="fing" opacity="0" d="M${x - 12} 1080 L${x - 12} 1150 C${x - 12} 1166 ${x + 12} 1166 ${x + 12} 1150 L${x + 12} 1080Z" fill="${skin}" stroke="${INK}" stroke-width="6"/></g>
        </g></g>`;
    };
    return `<svg width="700" height="1000" viewBox="0 0 700 1000">
      <path d="M262 580 C190 584 146 614 134 678 L108 1340 L636 1340 L610 678 C598 614 554 584 482 580Z" fill="rgba(28,26,22,.28)"/>
      <path class="torso" d="M240 552 C168 556 124 586 112 650 L86 1320 L614 1320 L588 650 C576 586 532 556 460 552Z" fill="${c}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>
      <path d="M520 600 C560 640 572 700 580 800 L600 1320 L470 1320 C500 1000 520 800 520 600Z" fill="${d}" opacity=".45"/>
      <path d="M170 620 C150 700 140 820 136 1000" stroke="${hi}" stroke-width="26" fill="none" stroke-linecap="round" opacity=".45"/>
      ${chest}
      <text class="jersey" x="350" y="960" text-anchor="middle" font-family="Archivo" font-weight="900" font-size="220" fill="#FBF6EA" stroke="${INK}" stroke-width="8" paint-order="stroke" opacity="0">${o.jersey || ''}</text>
      ${arm('L')}${arm('R')}
    </svg>`;
  }
  // arm angles: u = upper arm, f = forearm (relative), positive = outward; L arm at x150, R arm at x550
  const POSES = {
    rest: [8, -4, 8, -4], open: [24, -150, 8, -4], shrug: [12, 74, 12, 74], raise: [165, 4, 8, -4], both: [150, 18, 150, 18],
    point: [82, -34, 8, -4], reach: [70, -30, 8, -4], fist: [140, -60, 140, -60], hips: [30, -120, 30, -120], wave: [150, -40, 8, -4],
  };

  /* ---------- sets: back layer + foreground layer (2240 x 1240, offset -160,-80) ---------- */
  const V = 'viewBox="-160 -80 2240 1240" width="2240" height="1240"';
  const lit = (n, x0, y0, w, h, seed) => { let s = seed, o = ''; const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280; for (let i = 0; i < n; i++) o += `<rect x="${x0 + rnd() * w}" y="${y0 + rnd() * h}" width="14" height="18" fill="#FFD98A" opacity="${0.5 + rnd() * 0.5}"/>`; return o; };
  const SETS = {
    classroom: {
      bg: `<defs><linearGradient id="dcw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E9D7AE"/><stop offset="1" stop-color="#D6BF8E"/></linearGradient>
          <linearGradient id="dcb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#335A4A"/><stop offset="1" stop-color="#21392F"/></linearGradient>
          <linearGradient id="dsk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8FD0EA"/><stop offset="1" stop-color="#D8F0F2"/></linearGradient></defs>
        <rect x="-160" y="-80" width="2240" height="1240" fill="url(#dcw)"/>
        <rect x="-160" y="-80" width="2240" height="60" fill="#C9AF7C"/>
        <g><rect x="-110" y="150" width="330" height="440" rx="8" fill="url(#dsk)" stroke="#9C7A4E" stroke-width="22"/>
          <path d="M-90 520 C-20 420 60 470 120 400 C160 360 200 380 210 360 L210 580 L-100 580Z" fill="#6FA86A"/><circle cx="120" cy="250" r="60" fill="#5E9A5A"/>
          <path d="M55 150 V590 M-110 370 H220" stroke="#9C7A4E" stroke-width="14"/></g>
        <rect x="440" y="96" width="1040" height="540" rx="14" fill="#7A5634"/><rect x="466" y="122" width="988" height="488" rx="6" fill="url(#dcb)"/>
        <g fill="#fff" opacity=".07"><ellipse cx="700" cy="300" rx="220" ry="60"/><ellipse cx="1200" cy="480" rx="260" ry="70"/></g>
        <g stroke="#F4EFE2" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".85">
          <path d="M540 520 L700 430 L820 470 L1000 300 L1100 340 L1300 180"/><path d="M1260 180 L1300 180 L1296 222"/>
          <path d="M540 200 V540 H1380" opacity=".6"/>
          <circle cx="760" cy="230" r="44"/><path d="M742 280 H778 M746 296 H774 M760 168 V150 M712 186 L700 172 M808 186 L820 172"/></g>
        <text x="1120" y="250" font-family="Bodoni Moda" font-style="italic" font-size="84" fill="#F4EFE2" opacity=".85" text-anchor="middle">idea → ?</text>
        <rect x="430" y="636" width="1060" height="26" rx="6" fill="#5E4126"/><rect x="520" y="622" width="70" height="16" rx="5" fill="#fff"/><rect x="620" y="624" width="40" height="14" rx="5" fill="#F6D33C"/>
        <g transform="translate(1720 230)"><circle r="96" fill="#FBF6EA" stroke="#5E4126" stroke-width="16"/><path d="M0 0 V-62 M0 0 L44 22" stroke="${INK}" stroke-width="10" stroke-linecap="round"/><circle r="9" fill="#D33A2C"/></g>
        <g transform="translate(1590 380) rotate(3)"><rect width="330" height="270" fill="#B98552" stroke="#8C5F34" stroke-width="12"/>
          <rect x="30" y="30" width="110" height="140" fill="#FBF6EA" transform="rotate(-6 85 100)"/><rect x="170" y="40" width="130" height="90" fill="#F6D33C" transform="rotate(5 235 85)"/><rect x="160" y="150" width="120" height="90" fill="#9FC7E6" transform="rotate(-3 220 195)"/>
          <circle cx="85" cy="40" r="9" fill="#D33A2C"/><circle cx="235" cy="48" r="9" fill="#2F4B8C"/><circle cx="220" cy="156" r="9" fill="#D33A2C"/></g>
        <rect x="-160" y="740" width="2240" height="500" fill="#A77A4C"/><rect x="-160" y="728" width="2240" height="24" fill="#7A5634"/>
        <g stroke="#8C6238" stroke-width="5">${[...Array(12)].map((_, i) => `<path d="M${-160 + i * 200} 752 L${-900 + i * 340} 1160"/>`).join('')}</g>`,
      fg: `<g>${[[-60, '#2B211B', '#2F4B8C'], [260, '#6B4A2B', '#D33A2C'], [560, '#1a1410', '#3F7A4F'], [880, '#9A6A3A', '#F6D33C'], [1200, '#2B211B', '#7A4E8C'], [1500, '#4a3020', '#2F4B8C'], [1820, '#1a1410', '#D33A2C']].map(([x, h, s], i) =>
        `<g transform="translate(${x} ${1010 + (i % 2) * 26})"><path d="M-150 250 C-150 120 150 120 150 250Z" fill="${s}" stroke="${INK}" stroke-width="7"/><ellipse cx="0" cy="40" rx="92" ry="104" fill="${h}" stroke="${INK}" stroke-width="7"/><path d="M-50 -20 C-10 -40 30 -36 60 -10" stroke="#fff" stroke-width="8" fill="none" opacity=".18" stroke-linecap="round"/></g>`).join('')}</g>`,
    },
    office: {
      bg: `<defs><linearGradient id="dos" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F3A65A"/><stop offset=".55" stop-color="#E8705A"/><stop offset="1" stop-color="#7A5A86"/></linearGradient>
          <linearGradient id="dow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3F5A72"/><stop offset="1" stop-color="#2C4256"/></linearGradient></defs>
        <rect x="-160" y="-80" width="2240" height="1240" fill="url(#dow)"/>
        <rect x="470" y="70" width="980" height="680" fill="url(#dos)"/>
        <circle cx="1240" cy="520" r="90" fill="#FFD98A" opacity=".9"/>
        <g fill="#2A3346">${[[470, 380, 110], [580, 300, 90], [670, 420, 120], [790, 240, 100], [890, 360, 80], [970, 200, 120], [1090, 330, 100], [1190, 270, 90], [1280, 400, 170]].map(([x, y, w]) => `<rect x="${x}" y="${y}" width="${w}" height="${760 - y}"/>`).join('')}</g>
        ${lit(70, 480, 230, 960, 480, 7)}
        <g stroke="#E9DFCB" stroke-width="22" fill="none"><rect x="470" y="70" width="980" height="680"/><path d="M960 70 V750 M470 410 H1450"/></g>
        <rect x="440" y="744" width="1040" height="30" fill="#E9DFCB"/>
        <g transform="translate(-120 140)"><rect width="460" height="760" fill="#6B4A2E" stroke="#4A321E" stroke-width="14"/>
          ${[0, 1, 2, 3].map(r => `<rect x="10" y="${180 * r + 170}" width="440" height="16" fill="#4A321E"/>` + [...Array(7)].map((_, k) => `<rect x="${30 + k * 58}" y="${180 * r + 60 + (k % 3) * 10}" width="44" height="${110 - (k % 3) * 10}" fill="${['#D33A2C', '#2F4B8C', '#F6D33C', '#3F7A4F', '#FBF6EA', '#7A4E8C', '#C96442'][(k + r) % 7]}" stroke="${INK}" stroke-width="3"/>`).join('')).join('')}</g>
        <g transform="translate(1560 160)"><rect width="250" height="190" fill="#FBF6EA" stroke="#B48A3C" stroke-width="16"/><circle cx="125" cy="140" r="22" fill="#D33A2C"/><path d="M50 60 H200 M70 90 H180" stroke="#8E8574" stroke-width="8"/></g>
        <g transform="translate(1780 520)"><path d="M-40 380 L-60 220 L60 220 L40 380Z" fill="#C96442" stroke="${INK}" stroke-width="6"/>
          ${[-60, -20, 20, 60].map((a, i) => `<ellipse cx="${a * 1.4}" cy="${120 - i % 2 * 50}" rx="40" ry="110" fill="${i % 2 ? '#3F7A4F' : '#5E9A5A'}" transform="rotate(${a * 0.6} ${a} 220)"/>`).join('')}</g>
        <rect x="-160" y="900" width="2240" height="340" fill="#4E3E36"/><rect x="-160" y="890" width="2240" height="16" fill="#2C2420"/>`,
      fg: `<g transform="translate(0 0)"><rect x="200" y="1040" width="1520" height="200" rx="10" fill="#8B5E3C" stroke="${INK}" stroke-width="8"/><rect x="200" y="1040" width="1520" height="26" fill="#A87450"/>
        <g transform="translate(1330 930)"><rect x="0" y="40" width="70" height="82" rx="10" fill="#FBF6EA" stroke="${INK}" stroke-width="6"/><path d="M70 60 C100 60 100 100 70 100" stroke="${INK}" stroke-width="6" fill="none"/></g>
        <g transform="translate(420 972) rotate(-4)"><rect width="260" height="80" fill="#FBF6EA" stroke="${INK}" stroke-width="5"/><rect x="12" y="-14" width="250" height="80" fill="#fff" stroke="${INK}" stroke-width="5"/></g></g>`,
    },
    diner: {
      bg: `<defs><linearGradient id="dds" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6EC3E8"/><stop offset="1" stop-color="#CFEFF2"/></linearGradient>
          <pattern id="ddc" width="80" height="80" patternUnits="userSpaceOnUse"><rect width="80" height="80" fill="#FBF6EA"/><rect width="40" height="40" fill="${INK}"/><rect x="40" y="40" width="40" height="40" fill="${INK}"/></pattern></defs>
        <rect x="-160" y="-80" width="2240" height="1240" fill="#7FC4BD"/>
        <rect x="-160" y="-80" width="2240" height="90" fill="#D33A2C"/><rect x="-160" y="10" width="2240" height="16" fill="#FBF6EA"/>
        <rect x="200" y="110" width="1520" height="460" rx="24" fill="url(#dds)" stroke="#FBF6EA" stroke-width="24"/>
        <circle cx="1500" cy="230" r="70" fill="#FFD25A"/>
        <rect x="200" y="470" width="1520" height="100" fill="#79C08A"/><rect x="200" y="520" width="1520" height="50" fill="#5FA4D6"/>
        ${[420, 900, 1280].map(x => `<g transform="translate(${x} 520)"><path d="M0 0 C6 -120 10 -220 30 -300" stroke="#8B5E3C" stroke-width="22" fill="none"/>${[-60, -20, 25, 70, 120].map(a => `<path d="M30 -300 q${Math.cos(a * Math.PI / 180) * 90} ${Math.sin(a * Math.PI / 180) * 40 - 30} ${Math.cos(a * Math.PI / 180) * 170} ${Math.sin(a * Math.PI / 180) * 90 + 20}" stroke="#2F8A4A" stroke-width="26" fill="none" stroke-linecap="round"/>`).join('')}</g>`).join('')}
        <path d="M960 110 V570 M200 340 H1720" stroke="#FBF6EA" stroke-width="16"/>
        <text x="960" y="80" text-anchor="middle" font-family="Archivo" font-weight="900" font-size="64" font-stretch="70%" fill="#FBF6EA" letter-spacing="8">SARASOTA DINER</text>
        <rect x="-160" y="600" width="2240" height="40" fill="#FBF6EA"/>
        ${[-120, 520, 1160, 1800].map(x => `<g><rect x="${x}" y="560" width="520" height="420" rx="60" fill="#C8372D" stroke="${INK}" stroke-width="8"/>${[0, 1, 2].map(k => `<path d="M${x + 60 + k * 150} 600 V940" stroke="#A82A22" stroke-width="12" stroke-linecap="round"/>`).join('')}</g>`).join('')}
        <rect x="-160" y="960" width="2240" height="300" fill="url(#ddc)"/>`,
      fg: '',
    },
    hallway: {
      bg: `<defs><linearGradient id="dhf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B7A27E"/><stop offset="1" stop-color="#8C7654"/></linearGradient>
          <linearGradient id="dhw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EDE3CC"/><stop offset="1" stop-color="#D9C9A6"/></linearGradient></defs>
        <rect x="-160" y="-80" width="2240" height="1240" fill="url(#dhw)"/>
        <path d="M-160 -80 L760 330 L1160 330 L2080 -80Z" fill="#F4EEDD"/>
        ${[0, 1, 2, 3].map(i => { const t = i / 4, y = -40 + t * 330, w = 300 * (1 - t) + 40; return `<rect x="${960 - w / 2}" y="${y}" width="${w}" height="${14 * (1 - t) + 4}" rx="6" fill="#FFF7D6" stroke="#CDBE9F" stroke-width="3"/>`; }).join('')}
        <path d="M-160 1160 L760 600 L1160 600 L2080 1160Z" fill="url(#dhf)"/>
        <g stroke="#7E6A4A" stroke-width="4" opacity=".55">${[...Array(9)].map((_, i) => `<path d="M${760 + i * 50} 600 L${-160 + i * 280} 1160"/>`).join('')}<path d="M300 880 H1620 M560 720 H1360"/></g>
        <rect x="760" y="330" width="400" height="270" fill="#E4D6B6"/>
        <rect x="870" y="380" width="180" height="220" fill="#2F6B4A" stroke="${INK}" stroke-width="6"/><rect x="905" y="410" width="50" height="80" fill="#BFE0E8"/><rect x="965" y="410" width="50" height="80" fill="#BFE0E8"/>
        <rect x="910" y="340" width="100" height="32" rx="4" fill="#D33A2C"/><text x="960" y="366" text-anchor="middle" font-family="Archivo" font-weight="900" font-size="26" fill="#fff">EXIT</text>
        ${[0, 1].map(s => { const sg = s ? -1 : 1; return [...Array(7)].map((_, i) => { const x0 = 960 - sg * (800 + 120) + sg * i * 0, a = i / 7, b = (i + 1) / 7;
          const X = t => s ? 1160 + (2080 - 1160) * (1 - t) : 760 - (760 + 160) * (1 - t), Yt = t => 330 - (330 + 80) * (1 - t), Yb = t => 600 + (1160 - 600) * (1 - t);
          const t1 = 1 - a * 0.92, t2 = 1 - b * 0.92; void x0;
          return `<path d="M${X(t1)} ${Yt(t1) + (Yb(t1) - Yt(t1)) * 0.22} L${X(t2)} ${Yt(t2) + (Yb(t2) - Yt(t2)) * 0.22} L${X(t2)} ${Yb(t2) - (Yb(t2) - Yt(t2)) * 0.04} L${X(t1)} ${Yb(t1) - (Yb(t1) - Yt(t1)) * 0.04}Z" fill="${i % 2 ? '#2F5F8C' : '#3A6FA0'}" stroke="${INK}" stroke-width="5"/>`; }).join(''); }).join('')}
        <g transform="translate(300 150) rotate(-8)"><path d="M0 0 H330 L0 120Z" fill="#00643C" stroke="${INK}" stroke-width="6"/><text x="26" y="62" font-family="Archivo" font-weight="900" font-size="58" font-stretch="70%" fill="#fff">BABSON</text></g>
        <g transform="translate(1610 120) rotate(7)"><path d="M0 0 H300 L300 110Z" fill="#00643C" stroke="${INK}" stroke-width="6"/></g>`,
      fg: '',
    },
    cafe: {
      bg: `<defs><linearGradient id="dfw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F0A35E"/><stop offset="1" stop-color="#D9783E"/></linearGradient></defs>
        <rect x="-160" y="-80" width="2240" height="1240" fill="url(#dfw)"/>
        <g opacity=".18" stroke="#7A3A16" stroke-width="6">${[...Array(16)].map((_, i) => `<path d="M${-160 + i * 150} -80 V1160"/>`).join('')}</g>
        <rect x="500" y="70" width="920" height="470" rx="18" fill="#22201C" stroke="#6B4A2E" stroke-width="20"/>
        <text x="960" y="170" text-anchor="middle" font-family="Bodoni Moda" font-style="italic" font-size="88" fill="#FBF6EA">Menu</text>
        <g fill="#FBF6EA" opacity=".55">${[0, 1, 2, 3, 4].map(i => `<rect x="580" y="${220 + i * 58}" width="${320 + (i % 2) * 120}" height="18" rx="9"/><rect x="1240" y="${220 + i * 58}" width="100" height="18" rx="9"/>`).join('')}</g>
        <g>${['#F6D33C', '#D33A2C', '#7CC4A4', '#E58BB0', '#9FC7E6'].map((c, i) => `<g transform="translate(${560 + i * 72} 470)"><path d="M0 0 L8 56 H40 L48 0Z" fill="${c}" stroke="#FBF6EA" stroke-width="4"/></g>`).join('')}</g>
        <g transform="translate(-110 200)"><rect width="420" height="24" fill="#6B4A2E"/><rect y="200" width="420" height="24" fill="#6B4A2E"/>
          ${[0, 1, 2, 3, 4].map(i => `<path transform="translate(${30 + i * 78} 70)" d="M0 0 L8 128 H52 L60 0Z" fill="${['#F6D33C', '#7CC4A4', '#E58BB0', '#9FC7E6', '#D33A2C'][i]}" stroke="${INK}" stroke-width="5"/>`).join('')}</g>
        <g transform="translate(1560 150)"><rect width="300" height="400" rx="12" fill="#FBF6EA" stroke="${INK}" stroke-width="8" transform="rotate(4)"/><text x="150" y="150" text-anchor="middle" font-family="Archivo" font-weight="900" font-size="80" font-stretch="66%" fill="#D33A2C" transform="rotate(4)">OPEN</text></g>
        <rect x="-160" y="860" width="2240" height="400" fill="#6B4A2E"/>`,
      fg: `<g><rect x="-160" y="1020" width="2240" height="240" fill="#8B5E3C" stroke="${INK}" stroke-width="8"/><rect x="-160" y="1008" width="2240" height="30" fill="#B07A4E" stroke="${INK}" stroke-width="6"/>
        ${[[300, '#F6D33C'], [520, '#7CC4A4'], [1420, '#E58BB0'], [1640, '#D33A2C']].map(([x, c]) => `<g transform="translate(${x} 880)"><path d="M0 0 L12 132 H68 L80 0Z" fill="${c}" stroke="${INK}" stroke-width="6"/><path d="M-6 -6 H86" stroke="${INK}" stroke-width="10" stroke-linecap="round"/><path d="M50 -6 L66 -70" stroke="${INK}" stroke-width="8" stroke-linecap="round"/></g>`).join('')}</g>`,
    },
  };

  /* ---------- shapes ---------- */
  function burstPts(w, h, n = 22, jag = 0.22) {
    const cx = w / 2, cy = h / 2, pts = [];
    for (let i = 0; i < n * 2; i++) {
      const a = i / (n * 2) * Math.PI * 2, r = i % 2 ? 1 - jag * (0.7 + Math.random() * 0.6) : 1 + Math.random() * 0.08;
      pts.push(`${(cx + Math.cos(a) * cx * r * 1.12).toFixed(1)},${(cy + Math.sin(a) * cy * r * 1.18).toFixed(1)}`);
    }
    return pts.join(' ');
  }

  let lastScene = -1, lastStep = -1;
  DECK.dialogue = function (ctx, cast, opts = {}) {
    // caption cards show the first time a name appears; start over when a scene is (re)entered or replayed
    try { const cur = DECK.current && DECK.current(); if (cur) { if (cur.scene !== lastScene || cur.step < lastStep) seen.clear(); lastScene = cur.scene; lastStep = cur.step; } } catch (e) { }
    const floor = opts.floor || 935;
    const host = opts.parent || ctx.world;
    const P = {}; const live = []; let bubble = null, talkTimer = null;
    const track = tl => { live.push(tl); return tl; };
    const wrap = ctx.el('div', 'dlg', host);
    const cam = { x: 0, y: 0, s: 1 }; let camTw = null, setEl = null, fgEl = null, popEl = null;
    const applyCam = () => {
      gsap.set(wrap, { x: cam.x, y: cam.y, scale: cam.s });
      if (setEl) gsap.set(setEl, { x: -cam.x * 0.14 / cam.s, y: -cam.y * 0.1 / cam.s });
      if (fgEl) gsap.set(fgEl, { x: cam.x * 0.16 / cam.s, y: cam.y * 0.12 / cam.s });
    };
    const ids = Object.keys(cast);
    const xs = ids.map(k => cast[k].x || 960).sort((a, b) => a - b);
    let minGap = 2000; for (let i = 1; i < xs.length; i++) minGap = Math.min(minGap, xs[i] - xs[i - 1]);
    const crowd = opts.crowd || Math.max(0.62, Math.min(1, minGap / 560));

    ids.forEach(id => {
      const o = cast[id];
      const root = ctx.el('div', 'pp', wrap, '', `left:${o.x || 960}px;top:${o.y || floor}px`);
      root.innerHTML = `<div class="pp-in"><div class="pp-body">${bodySvg(o)}</div><div class="pp-head">${drawnFace(o)}</div></div>`;
      const inner = root.querySelector('.pp-in'), head = root.querySelector('.pp-head');
      gsap.set(head, { xPercent: -50 });
      const p = { id, o, root, inner, head, x: o.x || 960, scale: 0.92 * ((o.scale || opts.scale || 1.22) / 1.22) * crowd, photo: false, arm: { uL: 8, fL: -4, uR: 8, fR: -4 } };
      const g = k => root.querySelector(k);
      p.parts = { uL: g('.uL'), fL: g('.fL'), uR: g('.uR'), fR: g('.fR'), fingL: g('.hL .fing'), fingR: g('.hR .fing') };
      p.render = () => {
        const a = p.arm, q = p.parts;
        if (!q.uL) return;
        q.uL.setAttribute('transform', `rotate(${a.uL} 150 640)`); q.fL.setAttribute('transform', `rotate(${a.fL} 150 834)`);
        q.uR.setAttribute('transform', `rotate(${-a.uR} 550 640)`); q.fR.setAttribute('transform', `rotate(${-a.fR} 550 834)`);
      };
      p.render();
      if (o.face) {
        const img = new Image();
        img.onload = () => { if (!root.isConnected) return; head.innerHTML = ''; head.appendChild(img); p.photo = true; gsap.set(head, { xPercent: -50 }); };
        img.onerror = () => { if (o.face !== headSrc(o.face)) return; };
        const src = headSrc(o.face);
        img.onerror = () => { if (src !== o.face) img.src = o.face; };   // fall back to the raw face, then stay drawn
        img.src = src;
      }
      gsap.set(inner, { scale: p.scale });
      if (o.hidden !== false) gsap.set(root, { autoAlpha: 0 });
      p.idle = gsap.to(inner, { scaleY: p.scale * 1.012, scaleX: p.scale * 0.996, duration: 1.5 + Math.random() * 0.6, yoyo: true, repeat: -1, ease: 'sine.inOut' });
      p.bob = gsap.fromTo(head, { rotation: -1.4 }, { rotation: 1.4, y: -5, duration: 1.9 + Math.random() * 0.8, yoyo: true, repeat: -1, ease: 'sine.inOut' });
      const blink = () => {
        if (!root.isConnected) return;
        const e = root.querySelector('.eyes');
        if (e && !p.photo) { e.setAttribute('transform', 'translate(0 242) scale(1 0.1) translate(0 -242)'); setTimeout(() => e.setAttribute('transform', ''), 120); }
        ctx.later(2 + Math.random() * 3, blink);
      };
      ctx.later(1 + Math.random() * 2, blink);
      P[id] = p;
    });
    const ok = id => P[id] && P[id].root.isConnected;
    const fy = p => p.o.y || floor;
    const hs = p => p.scale;                                       // local px per design unit
    const headTop = p => fy(p) - 720 * hs(p);
    const headMid = p => fy(p) - 500 * hs(p);
    const headHalf = p => 175 * hs(p);
    const posX = p => p.x + (gsap.getProperty(p.root, 'x') || 0);
    function facing(p) {
      const others = Object.values(P).filter(q => q !== p && q.root.isConnected && +gsap.getProperty(q.root, 'opacity') > 0.05);
      if (!others.length) return p.x < 960 ? 1 : -1;
      const avg = others.reduce((s, q) => s + q.x, 0) / others.length;
      return avg >= p.x ? 1 : -1;
    }
    function pose(id, name, o = {}) {
      if (!ok(id)) return gsap.timeline();
      const p = P[id]; let v = POSES[name] || POSES.rest;
      // one-armed poses use the arm on the side the character faces (R arm = viewer's right)
      if (['open', 'raise', 'point', 'reach', 'wave'].includes(name) && (o.side ? o.side > 0 : facing(p) > 0)) v = [v[2], v[3], v[0], v[1]];
      const fing = name === 'point' || name === 'raise';
      if (p.parts.fingL) p.parts.fingL.setAttribute('opacity', fing && v[0] > 60 ? 1 : 0);
      if (p.parts.fingR) p.parts.fingR.setAttribute('opacity', fing && v[2] > 60 ? 1 : 0);
      gsap.killTweensOf(p.arm);
      return track(gsap.to(p.arm, { uL: v[0], fL: v[1], uR: v[2], fR: v[3], duration: o.dur || 0.4, ease: o.ease || 'back.out(1.7)', onUpdate: p.render }));
    }
    function stopTalk() {
      if (talkTimer) { clearInterval(talkTimer.i); const p = talkTimer.p; talkTimer = null; if (p.root.isConnected) { face(p, p.restFace || 'smile'); pose(p.id, p.restPose || 'rest', { dur: 0.5, ease: 'power2.inOut' }); } }
    }
    function camTo(t, dur, ease) {
      if (camTw) camTw.kill();
      if (dur <= 0) { Object.assign(cam, t); applyCam(); return gsap.timeline(); }
      camTw = gsap.to(cam, Object.assign({ duration: dur, ease: ease || 'power3.inOut', onUpdate: applyCam }, t));
      return track(camTw);
    }
    function camFor(p, z) {
      const lx = posX(p), ly = headMid(p);
      const dir = facing(p);
      const sx = 960 - dir * 330, sy = 560;
      let x = sx - z * lx, y = sy - z * ly;
      x = Math.max(1920 - 2080 * z, Math.min(160 * z, x));
      y = Math.max(1080 - 1160 * z, Math.min(80 * z, y));
      return { x, y, s: z };
    }
    const toLocal = (sx, sy, c = cam) => [(sx - c.x) / c.s, (sy - c.y) / c.s];
    const toScreen = (lx, ly, c = cam) => [c.x + lx * c.s, c.y + ly * c.s];

    function caption(p) {
      const nm = p.o.name; if (!nm || /^ryan/i.test(nm) || seen.has(nm) || p.o.intro === false) return;
      seen.add(nm);
      const k = ctx.el('div', 'dlg-cap', wrap, nm);
      const w = k.offsetWidth;
      const l = Math.max(30 - cam.x / cam.s, Math.min(1890 - w, posX(p) - w / 2));
      k.style.left = l + 'px'; k.style.top = (fy(p) - 150 * hs(p) - 20) + 'px';
      gsap.timeline().fromTo(k, { scale: 2.4, rotation: -14, opacity: 0 }, { scale: 1, rotation: -3, opacity: 1, duration: 0.32, ease: 'power4.in' })
        .add(() => ctx.shake(8)).to(k, { y: -10, duration: 1.2, ease: 'sine.inOut', yoyo: true, repeat: 1 })
        .to(k, { y: 220, rotation: 8, opacity: 0, duration: 0.45, ease: 'power2.in' }, 3.2).add(() => k.remove());
    }
    function mark(p, txt, cls = 'dlg-mark') {
      const m = ctx.el('div', cls, wrap, txt);
      const dir = facing(p);
      m.style.left = (posX(p) - dir * headHalf(p) * 1.1 - m.offsetWidth / 2) + 'px';
      m.style.top = (headTop(p) - 40) + 'px';
      return m;
    }
    function focusLines(id, o = {}) {
      if (!ok(id)) return gsap.timeline();
      const p = P[id];
      const cx = posX(p), cy = headMid(p);
      let d = ''; const n = 56;
      for (let i = 0; i < n; i++) {
        const a = i / n * Math.PI * 2 + Math.random() * 0.05, w = 0.012 + Math.random() * 0.02, r0 = 430 + Math.random() * 260, r1 = 2400;
        d += `M${(cx + Math.cos(a) * r0).toFixed(0)} ${(cy + Math.sin(a) * r0).toFixed(0)} L${(cx + Math.cos(a - w) * r1).toFixed(0)} ${(cy + Math.sin(a - w) * r1).toFixed(0)} L${(cx + Math.cos(a + w) * r1).toFixed(0)} ${(cy + Math.sin(a + w) * r1).toFixed(0)}Z`;
      }
      const s = ctx.el('div', '', wrap, `<svg width="1920" height="1080" style="overflow:visible;position:absolute;left:0;top:0"><path d="${d}" fill="${o.color || INK}"/></svg>`, 'position:absolute;left:0;top:0;z-index:3;pointer-events:none');
      return track(gsap.timeline().fromTo(s, { opacity: 0, scale: 1.25, transformOrigin: `${cx}px ${cy}px` }, { opacity: o.opacity || 0.85, scale: 1, duration: 0.18, ease: 'power3.out' })
        .to(s, { rotation: 2, duration: 1.2, ease: 'none' }, 0).to(s, { opacity: 0, duration: 0.5 }, o.hold || 1.3).add(() => s.remove()));
    }
    function popArt(id, o = {}) {
      if (!popEl || !ok(id)) return gsap.timeline();
      const p = P[id], cx = posX(p) + 160, cy = headMid(p) + 80;
      popEl.innerHTML = `<svg width="2240" height="1240" viewBox="-160 -80 2240 1240" style="position:absolute;inset:0">
        <rect x="-160" y="-80" width="2240" height="1240" fill="${o.bg || '#F6D33C'}"/>
        <g fill="${o.ray || '#D33A2C'}">${[...Array(18)].map((_, i) => { const a = i / 18 * Math.PI * 2, w = Math.PI / 18; return `<path d="M${cx} ${cy} L${cx + Math.cos(a - w / 2) * 2600} ${cy + Math.sin(a - w / 2) * 2600} L${cx + Math.cos(a + w / 2) * 2600} ${cy + Math.sin(a + w / 2) * 2600}Z"/>`; }).join('')}</g></svg>
        <div style="position:absolute;inset:0;background-image:radial-gradient(rgba(28,26,22,.32) 3px,transparent 3.6px);background-size:22px 22px"></div>`;
      const rays = popEl.querySelector('g');
      return track(gsap.timeline().set(popEl, { opacity: 1 })
        .fromTo(popEl, { clipPath: `circle(0% at ${cx + 160}px ${cy + 80}px)` }, { clipPath: `circle(140% at ${cx + 160}px ${cy + 80}px)`, duration: 0.28, ease: 'power3.out' })
        .to(rays, { rotation: 20, svgOrigin: `${cx} ${cy}`, duration: o.hold || 2.4, ease: 'none' }, 0)
        .to(popEl, { opacity: 0, duration: 0.5 }, o.hold || 2.4));
    }

    const D = {
      P, wrap, cam, pose, focusLines, popArt,
      set(name) {
        const S = SETS[name] || { bg: '', fg: '' };
        [setEl, fgEl, popEl].forEach(e => e && e.remove());
        setEl = ctx.el('div', 'dlg-set', wrap, `<svg ${V}>${S.bg}</svg><div class="dot"></div><div class="vig"></div>`);
        wrap.insertBefore(setEl, wrap.firstChild);
        popEl = ctx.el('div', 'dlg-pop', wrap); wrap.insertBefore(popEl, setEl.nextSibling);
        if (S.fg) fgEl = ctx.el('div', 'dlg-fg', wrap, `<svg ${V}>${S.fg}</svg>`);
        applyCam();
        const tl = gsap.timeline()
          .fromTo(setEl, { clipPath: 'polygon(0% 0%, 0% 0%, -20% 100%, -20% 100%)' }, { clipPath: 'polygon(0% 0%, 130% 0%, 110% 100%, -20% 100%)', duration: 0.55, ease: 'power3.inOut' })
          .fromTo(setEl, { scale: 1.08 }, { scale: 1, duration: 1.1, ease: 'power3.out' }, 0);
        if (fgEl) tl.fromTo(fgEl, { y: 320 }, { y: 0, duration: 0.7, ease: 'back.out(1.3)' }, 0.25);
        return track(tl);
      },
      flush() { live.splice(0).forEach(t => { try { t.progress(1); } catch (e) { } }); stopTalk(); },
      enter(id, o = {}) {
        if (!ok(id)) return gsap.timeline();
        const p = P[id], from = o.from || (p.x < 960 ? 'left' : 'right');
        const dx = from === 'left' ? -1100 : from === 'right' ? 1100 : 0, dy = from === 'bottom' ? 900 : 0;
        const tl = gsap.timeline({ delay: o.delay || 0 })
          .set(p.root, { autoAlpha: 1, x: dx, y: dy })
          .to(p.root, { x: 0, y: 0, duration: o.dur || 0.62, ease: 'power4.out' })
          .fromTo(p.inner, { rotation: dx ? (dx < 0 ? 12 : -12) : 0, skewX: dx ? (dx < 0 ? -10 : 10) : 0 }, { rotation: 0, skewX: 0, duration: 1.0, ease: 'elastic.out(1,.42)' }, 0.2)
          .fromTo(p.head, { y: dy ? 60 : 0, rotation: dx ? (dx < 0 ? -10 : 10) : 0 }, { y: 0, rotation: 0, duration: 0.9, ease: 'elastic.out(1,.4)' }, 0.3)
          .add(() => { pose(id, 'wave', { dur: 0.35 }); }, 0.35)
          .add(() => { if (!talkTimer || talkTimer.p !== p) pose(id, p.restPose || 'rest', { dur: 0.5 }); }, 1.5)
          .add(() => caption(p), 0.55);
        return track(tl);
      },
      exit(id, dir = 'right', o = {}) {
        if (!ok(id)) return gsap.timeline();
        const p = P[id];
        if (talkTimer && talkTimer.p === p) stopTalk();
        return track(gsap.timeline({ delay: o.delay || 0 })
          .to(p.inner, { rotation: dir === 'right' ? -7 : 7, duration: 0.18 })
          .to(p.root, { x: dir === 'right' ? 1500 : -1500, duration: o.dur || 1.1, ease: 'power2.in' })
          .to(p.inner, { y: -26, duration: 0.14, yoyo: true, repeat: 7, ease: 'sine.inOut' }, '<'));
      },
      move(id, x, o = {}) {
        if (!ok(id)) return gsap.timeline();
        const p = P[id], dx = x - p.x; p.x = x;
        return track(gsap.timeline()
          .to(p.root, { left: x, duration: o.dur || 0.8, ease: 'power2.inOut' })
          .to(p.inner, { y: -22, duration: 0.12, yoyo: true, repeat: Math.max(1, Math.round((o.dur || 0.8) / 0.24) * 2 - 1), ease: 'sine.inOut' }, '<')
          .to(p.inner, { rotation: dx > 0 ? -4 : 4, duration: 0.2 }, '<').to(p.inner, { rotation: 0, duration: 0.3 }));
      },
      arm(id, which, angle, o = {}) {
        if (!ok(id)) return gsap.timeline();
        const p = P[id], k = which === 'r' ? 'R' : 'L';
        const t = {}; t['u' + k] = angle; t['f' + k] = angle > 90 ? 6 : -4;
        if (p.parts['fing' + k]) p.parts['fing' + k].setAttribute('opacity', angle > 120 ? 1 : 0);
        return track(gsap.to(p.arm, Object.assign({ duration: o.dur || 0.35, ease: 'back.out(2)', onUpdate: p.render }, t)));
      },
      jersey(id) {
        if (!ok(id)) return gsap.timeline();
        const j = P[id].root.querySelector('.jersey');
        return track(gsap.fromTo(j, { opacity: 0, scale: 2.4, svgOrigin: '350 880' }, { opacity: 1, scale: 1, duration: 0.4, ease: 'power4.in', onComplete: () => ctx.shake(14) }));
      },
      react(id, kind) {
        if (!ok(id)) return gsap.timeline();
        const p = P[id], tl = gsap.timeline();
        if (kind === 'shock') {
          face(p, 'o'); eyes(p, 1.3); brows(p, -22);
          const m = mark(p, '!');
          tl.to(p.inner, { y: -90, duration: 0.14, ease: 'power2.out' }).to(p.inner, { y: 0, duration: 0.5, ease: 'bounce.out' })
            .fromTo(p.head, { scale: 1 }, { scale: 1.14, duration: 0.12, yoyo: true, repeat: 1 }, 0)
            .add(() => { pose(id, 'shrug', { dur: 0.2 }); focusLines(id, { opacity: 0.5, hold: 0.9 }); }, 0)
            .fromTo(m, { opacity: 0, scale: 0.2, y: 40, rotation: -20 }, { opacity: 1, scale: 1, y: 0, rotation: 8, duration: 0.3, ease: 'back.out(3)' }, 0)
            .to(m, { opacity: 0, y: -30, duration: 0.3 }, 1.6).add(() => m.remove())
            .add(() => { face(p, 'smile'); eyes(p, 1); brows(p, 0); pose(id, 'rest', { dur: 0.5 }); }, 2.0);
        } else if (kind === 'question') {
          brows(p, -10, 10);
          const m = mark(p, '?');
          tl.fromTo(m, { opacity: 0, scale: 0.2, rotation: -40 }, { opacity: 1, scale: 1, rotation: 10, duration: 0.45, ease: 'back.out(3)' })
            .to(p.head, { rotation: -9, duration: 0.3 }, 0).to(m, { rotation: -6, duration: 0.5, yoyo: true, repeat: 2, ease: 'sine.inOut' }, 0.45)
            .add(() => pose(id, 'shrug', { dur: 0.35 }), 0)
            .to(m, { opacity: 0, duration: 0.3 }, 2.2).add(() => m.remove()).to(p.head, { rotation: 0, duration: 0.4 }, 2.0)
            .add(() => { brows(p, 0); pose(id, 'rest'); }, 2.2);
        } else if (kind === 'laugh') {
          face(p, 'grin'); eyes(p, 0.25);
          tl.to(p.inner, { rotation: 4, duration: 0.07, yoyo: true, repeat: 15, ease: 'none' })
            .to(p.head, { rotation: -10, y: -16, duration: 0.09, yoyo: true, repeat: 11 }, 0).set(p.inner, { rotation: 0 })
            .add(() => pose(id, 'hips', { dur: 0.3 }), 0);
          const ha = ctx.el('div', 'dlg-ha', wrap, 'HA HA!', `left:${posX(p)}px;top:${fy(p) - 230 * hs(p)}px`);
          tl.fromTo(ha, { xPercent: -50, scale: 0.3, opacity: 0, rotation: -14 }, { scale: 1, opacity: 1, rotation: 6, duration: 0.35, ease: 'back.out(3)' }, 0)
            .to(ha, { scale: 1.12, rotation: -6, duration: 0.12, yoyo: true, repeat: 7 }, 0.4)
            .to(ha, { y: -30, opacity: 0, duration: 0.5 }, 2.4).add(() => { ha.remove(); face(p, 'smile'); eyes(p, 1); pose(id, 'rest'); });
        } else if (kind === 'nod') {
          tl.to(p.head, { rotation: 0, y: 18, duration: 0.14, yoyo: true, repeat: 5, ease: 'sine.inOut' });
        } else if (kind === 'shake') {
          face(p, 'frown');
          tl.to(p.head, { x: -16, rotation: -6, duration: 0.11, yoyo: true, repeat: 7, ease: 'sine.inOut' }).to(p.head, { x: 0, rotation: 0, duration: 0.1 })
            .add(() => face(p, 'smile'), 1.6);
        } else if (kind === 'stare') {
          eyes(p, 0.45); brows(p, 10, -6); face(p, 'frown');
          const m = mark(p, '...');
          tl.to(p.inner, { rotation: facing(p) * 4, duration: 0.4 }).fromTo(m, { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 0.4 }, 0)
            .to(p.inner, { rotation: 0, duration: 0.6 }, 2.0).to(m, { opacity: 0, duration: 0.3 }, 2.0).add(() => { m.remove(); eyes(p, 1); brows(p, 0); face(p, 'smile'); });
        } else if (kind === 'stand') {
          face(p, 'grin');
          tl.to(p.inner, { y: -60, duration: 0.18, ease: 'power2.out' }).to(p.inner, { y: 0, duration: 0.5, ease: 'bounce.out' })
            .add(() => pose(id, 'both', { dur: 0.3 }), 0).add(() => { pose(id, 'rest', { dur: 0.6 }); face(p, 'smile'); }, 2.2);
        } else if (kind === 'sink') {
          face(p, 'frown'); brows(p, 6, -10);
          tl.to(p.inner, { scaleY: p.scale * 0.88, y: 30, duration: 0.45, ease: 'power2.out' }).to(p.head, { rotation: facing(p) * -6, y: 20, duration: 0.45 }, 0)
            .to(p.inner, { scaleY: p.scale, y: 0, duration: 0.6 }, 2.0).to(p.head, { rotation: 0, y: 0, duration: 0.5 }, 2.0).add(() => { face(p, 'smile'); brows(p, 0); });
        }
        return track(tl);
      },
      cam(id, zoom = 1.14, o = {}) {
        if (id && !ok(id)) return gsap.timeline();
        if (!id) { if (bubble) D.hush(); return camTo({ x: 0, y: 0, s: 1 }, o.dur || 0.9); }
        return camTo(camFor(P[id], Math.max(1.02, zoom)), o.dur || 0.7, o.ease);
      },
      closeup(id, zoom = 1.6, o = {}) { return D.cam(id, zoom, o); },
      wide(o = {}) { return camTo({ x: 0, y: 0, s: 1 }, o.dur || 0.9); },
      fx(id, kind) {
        if (kind === 'lines') return focusLines(id);
        if (kind === 'pop') return popArt(id);
        return gsap.timeline();
      },
      say(id, text, o = {}) {
        if (!ok(id)) return gsap.timeline();
        stopTalk();
        if (bubble) { const b = bubble; bubble = null; gsap.to(b.els, { scale: '-=0.1', opacity: 0, duration: 0.18, onComplete: () => b.els.forEach(e => e.remove()) }); }
        const p = P[id], dir = facing(p);
        const shout = !!o.shout;
        caption(p);
        // camera: push in on the speaker (shouts snap closer)
        const still = o.cam === 'none' || opts.still;
        const prevFocus = D._focus; D._focus = id;
        let c = { x: cam.x, y: cam.y, s: cam.s };
        if (!still) {
          const z = o.zoom && o.zoom > 1.1 ? o.zoom : (shout ? 1.3 : 1.13);
          c = camFor(p, z);
          const cut = prevFocus && prevFocus !== id;
          camTo(c, shout ? 0.2 : (cut ? 0.42 : 0.7), shout ? 'power4.out' : 'power3.inOut');
        }
        // balloon (laid out in screen space, then mapped into the camera layer)
        const b = ctx.el('div', 'dlg-bub' + (shout ? ' shout' : '') + (o.small ? ' small' : '') + (o.big ? ' big' : ''), wrap,
          `<div class="bx">${o.who ? `<span class="who">${o.who}</span>` : ''}${text.split(/(\s+)/).map(w => w.trim() ? `<span class="w">${w}</span>` : w).join('')}</div>`);
        const bx = b.querySelector('.bx');
        const bw = bx.offsetWidth, bh = bx.offsetHeight;
        const [Hx, Ht] = toScreen(posX(p), headTop(p), c), Hh = headHalf(p) * c.s, [, Hm] = toScreen(0, headMid(p), c);
        let left = dir > 0 ? Hx - Hh * 0.2 : Hx + Hh * 0.2 - bw;
        let top = Ht + 70 - bh + (o.dy || 0);
        top = Math.max(o.minTop || (shout ? 70 : 34), top);
        if (top + bh > Ht + 150) left = dir > 0 ? Math.max(left, Hx + Hh * 0.85) : Math.min(left, Hx - Hh * 0.85 - bw);
        left = Math.max(shout ? 70 : 30, Math.min(1890 - bw - (shout ? 50 : 14), left));
        if (top + bh > 1040) top = 1040 - bh;
        const [ll, lt] = toLocal(left, top, c);
        b.style.left = ll + 'px'; b.style.top = lt + 'px';
        gsap.set(b, { scale: 1 / c.s });
        // tail: from the balloon edge to just beside the speaker's head
        const tipX = Hx + dir * Hh * 0.55, tipY = Math.max(Ht + 40, Math.min(Hm, top + bh + 120));
        const baseY = top + bh - 10, baseX = Math.max(left + 70, Math.min(left + bw - 70, tipX + dir * 90));
        const sideTail = baseY > tipY - 30;   // balloon beside the head: tail comes out of the side
        const bxL = dir > 0 ? left + 10 : left + bw - 10;
        const pts = sideTail
          ? [[bxL, Math.min(top + bh - 60, Math.max(top + 50, tipY - 30))], [bxL, Math.min(top + bh - 30, Math.max(top + 90, tipY + 30))], [Hx + dir * Hh * 1.05, tipY + 10]]
          : [[baseX - 36, baseY], [baseX + 36, baseY], [tipX, tipY]];
        const minx = Math.min(...pts.map(q => q[0])) - 20, miny = Math.min(...pts.map(q => q[1])) - 20;
        const tail = ctx.el('div', 'dlg-tail', wrap, `<svg width="10" height="10" style="overflow:visible;position:absolute;left:0;top:0"><polygon points="${pts.map(q => `${q[0] - minx},${q[1] - miny}`).join(' ')}" fill="${shout ? '#F6D33C' : '#fff'}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/></svg>`);
        const [tl0, tt0] = toLocal(minx, miny, c);
        tail.style.left = tl0 + 'px'; tail.style.top = tt0 + 'px'; gsap.set(tail, { scale: 1 / c.s, transformOrigin: '0 0' });
        if (shout) {
          const W = bw, H = bh;
          bx.insertAdjacentHTML('afterbegin', `<svg class="burst" width="${W}" height="${H}"><polygon points="${burstPts(W, H)}" fill="#D33A2C" transform="translate(14 16)"/><polygon points="${burstPts(W, H)}" fill="#F6D33C" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/></svg>`);
        }
        bubble = { els: [b, tail] };
        const words = b.querySelectorAll('.w');
        const per = o.speed || (shout ? 0.06 : 0.075);
        const ox = dir > 0 ? 0 : bw;
        const tl = gsap.timeline()
          .fromTo(bx, { scale: 0.2, opacity: 0, rotation: -dir * 10, transformOrigin: `${ox}px ${bh}px` },
            { scale: 1, opacity: 1, rotation: shout ? -dir * 3 : 0, duration: shout ? 0.3 : 0.42, ease: shout ? 'back.out(3.2)' : 'back.out(2.2)' })
          .fromTo(tail, { opacity: 0 }, { opacity: 1, duration: 0.12 }, 0.08)
          .to(words, { opacity: 1, duration: 0.01, stagger: per }, 0.12)
          .fromTo(words, { y: 14 }, { y: 0, duration: 0.25, stagger: per, ease: 'back.out(3)' }, 0.12);
        if (!shout) tl.to(bx, { y: -6, duration: 1.6, yoyo: true, repeat: 5, ease: 'sine.inOut' }, 0.5);
        else tl.to(bx, { scale: 1.04, duration: 0.09, yoyo: true, repeat: 5 }, 0.3);
        // talking: body bounce, head bob, gesture, mouth
        const talkDur = 0.12 + words.length * per + 0.35;
        tl.to(p.inner, { y: -10, duration: 0.12, yoyo: true, repeat: Math.max(1, Math.round(talkDur / 0.12)) | 1, ease: 'sine.inOut' }, 0)
          .to(p.head, { rotation: dir * 4, y: -8, duration: 0.17, yoyo: true, repeat: Math.max(1, Math.round(talkDur / 0.17)) | 1, ease: 'sine.inOut' }, 0)
          .set(p.head, { rotation: 0, y: 0 });
        const g = o.pose || (shout ? 'point' : ['open', 'shrug', 'open', 'point'][Math.floor(Math.random() * 4)]);
        pose(id, g, { dur: 0.3 });
        let open = false;
        talkTimer = { p, i: setInterval(() => { open = !open; face(p, open ? 'talk' : 'smile'); }, 110) };
        const tt = talkTimer; ctx.later(talkDur, () => { if (talkTimer === tt) stopTalk(); });
        if (shout) { tl.add(() => { ctx.shake(22); focusLines(id); popArt(id); }, 0.05); }
        if (o.react) Object.keys(o.react).forEach(k => tl.add(() => D.react(k, o.react[k]), o.reactAt != null ? o.reactAt : talkDur * 0.6));
        return track(tl);
      },
      hush(o = {}) {
        stopTalk();
        const out = gsap.timeline();
        if (bubble) { const b = bubble; bubble = null; out.to(b.els, { opacity: 0, y: '-=20', duration: 0.22, onComplete: () => b.els.forEach(e => e.remove()) }); }
        if (o.wide !== false && !opts.still && cam.s !== 1) out.add(camTo({ x: 0, y: 0, s: 1 }, 0.8), 0);
        D._focus = null;
        return track(out);
      },
    };
    return D;
  };
})();
