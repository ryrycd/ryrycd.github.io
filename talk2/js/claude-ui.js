/* claude-ui.js : a big, TV-readable Claude app window (claude.ai look: ivory canvas, terracotta spark, rounded composer,
   beige user bubble, serif replies, "Searched the web" rows with source chips).

   const cw = DECK.claudeWindow(ctx, { parent, x, y, w, h, greeting, model, title, size });
   cw.root          positioned wrapper (perspective) ; cw.win = the window itself (animate it in 3D)
   cw.enter(kind)   -> timeline  ('swing' | 'zoom' | 'flip' | 'drop' | 'none')
   cw.typePrompt(text, {dur}) -> timeline (types into the composer, caret blinking)
   cw.send()        -> timeline (send button pops, the text becomes the user's bubble, composer drops to the bottom)
   cw.user(text)    -> instantly shows a user bubble (no typing)
   cw.think(label)  -> {stop()}  the spark spins + a shimmering label ("Thinking", "Searching the web"...)
   cw.tool(label, chips, {query, count, icon}) -> {row, label(t), query(t), chips(urls|names), done(label)}
   cw.reply(html, {size, dur}) -> timeline (word-by-word stream, Claude's serif)
   cw.add(el)       append any element to the conversation (it scrolls)
   cw.busy(bool)    the little spark under the last message animates while busy
   cw.clear()       empty the conversation
   Text sizes default to TV scale (prompt 60px, reply 54px). All timelines are plain GSAP: .progress(1) fast-forwards them. */
(() => {
  const SPARK = 'm19.6 66.5 19.7-11 .3-1-.3-.5h-1l-3.3-.2-11.2-.3L14 53l-9.5-.5-2.4-.5L0 49l.2-1.5 2-1.3 2.9.2 6.3.5 9.5.6 6.9.4L38 49.1h1.6l.2-.7-.5-.4-.4-.4L29 41l-10.6-7-5.6-4.1-3-2-1.5-2-.6-4.2 2.7-3 3.7.3.9.2 3.7 2.9 8 6.1L37 36l1.5 1.2.6-.4.1-.3-.7-1.1L33 25l-6-10.4-2.7-4.3-.7-2.6c-.3-1-.4-2-.4-3l3-4.2L28 0l4.2.6L33.8 2l2.6 6 4.1 9.3L47 29.9l2 3.8 1 3.4.3 1h.7v-.5l.5-7.2 1-8.7 1-11.2.3-3.2 1.6-3.8 3-2L61 2.6l2 2.9-.3 1.8-1.1 7.7L59 27.1l-1.5 8.2h.9l1-1.1 4.1-5.4 6.9-8.6 3-3.5L77 13l2.3-1.8h4.3l3.1 4.7-1.4 4.9-4.4 5.6-3.7 4.7-5.3 7.1-3.2 5.7.3.4h.7l12-2.6 6.4-1.1 7.6-1.3 3.5 1.6.4 1.6-1.4 3.4-8.2 2-9.6 2-14.3 3.3-.2.1.2.3 6.4.6 2.8.2h6.8l12.6 1 3.3 2 1.9 2.7-.3 2-5.1 2.6-6.8-1.6-16-3.8-5.4-1.3h-.8v.4l4.6 4.5 8.3 7.5L89 80.1l.5 2.4-1.3 2-1.4-.2-9.2-7-3.6-3-8-6.8h-.5v.7l1.8 2.7 9.8 14.7.5 4.5-.7 1.4-2.6 1-2.7-.6-5.8-8-6-9-4.7-8.2-.5.4-2.9 30.2-1.3 1.5-3 1.2-2.5-2-1.4-3 1.4-6.2 1.6-8 1.3-6.4 1.2-7.9.7-2.6v-.2H49L43 72l-9 12.3-7.2 7.6-1.7.7-3-1.5.3-2.8L24 86l10-12.8 6-7.9 4-4.6-.1-.5h-.3L17.2 77.4l-4.7.6-2-2 .2-3 1-1 8-5.5Z';
  const spark = (size, color = '#D97757', cls = '') => `<svg class="${cls}" viewBox="0 0 100 100" width="${size}" height="${size}" fill="${color}" style="display:block;overflow:visible"><path d="${SPARK}"/></svg>`;
  const ICON = {
    globe: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.6 3.8 5.6 3.8 9s-1.2 6.4-3.8 9c-2.6-2.6-3.8-5.6-3.8-9S9.4 5.6 12 3z"/></svg>`,
    search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></svg>`,
    mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m4 7 8 6 8-6"/></svg>`,
    doc: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/></svg>`,
    post: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M7 9h10M7 13h6"/></svg>`,
    chev: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>`,
    plus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>`,
    sliders: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/></svg>`,
    clock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>`,
    up: `<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5.5 11.5 12 5l6.5 6.5"/></svg>`,
    edit: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>`,
    chats: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M4 5h16v11H9l-5 4z"/></svg>`,
    proj: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M3 7h7l2 2h9v10H3z"/></svg>`,
  };
  const css = `
  .cw-root{position:absolute;perspective:2600px;perspective-origin:50% 40%}
  .cw{position:absolute;inset:0;background:#FAF9F5;border-radius:30px;overflow:hidden;color:#141413;font-family:Archivo,sans-serif;font-stretch:100%;
    box-shadow:0 70px 140px rgba(40,25,10,.38),0 14px 34px rgba(40,25,10,.2),0 0 0 2px rgba(31,30,29,.09);transform-origin:50% 60%;will-change:transform}
  .cw-top{position:absolute;left:0;right:0;top:0;height:86px;display:flex;align-items:center;padding-left:30px;gap:14px;z-index:3;background:linear-gradient(#FAF9F5 70%,rgba(250,249,245,0))}
  .cw-top .tl{width:22px;height:22px;border-radius:50%;background:#E3DFD3}
  .cw-top .tl:nth-child(1){background:#FF5F57}.cw-top .tl:nth-child(2){background:#FEBC2E}.cw-top .tl:nth-child(3){background:#28C840}
  .cw-brand{display:flex;align-items:center;gap:16px;margin-left:34px}
  .cw-brand .wm{font:500 50px/1 'Source Serif',serif;letter-spacing:-.02em;color:#141413}
  .cw-title{position:absolute;left:50%;top:22px;transform:translateX(-50%);font:500 36px/1.2 Archivo;color:#3D3D3A;white-space:nowrap;max-width:60%;overflow:hidden;text-overflow:ellipsis}
  .cw-rail{position:absolute;left:0;top:86px;bottom:0;width:104px;display:flex;flex-direction:column;align-items:center;gap:26px;padding-top:24px;z-index:2}
  .cw-rail i{display:block;width:48px;height:48px;color:#73726C}
  .cw-rail i.nw{width:60px;height:60px;border-radius:50%;background:#C96442;color:#fff;padding:12px;box-sizing:border-box}
  .cw-rail .av{margin-top:auto;margin-bottom:28px;width:62px;height:62px;border-radius:50%;background:#3D3D3A;color:#FAF9F5;font:600 30px/62px Archivo;text-align:center}
  .cw-main{position:absolute;left:104px;right:0;top:0;bottom:0}
  .cw-msgs{position:absolute;left:0;right:0;top:96px;overflow:hidden}
  .cw-in{position:absolute;left:50%;top:0;transform:translateX(-50%)}
  .cw-greet{position:absolute;left:0;right:0;display:flex;align-items:center;justify-content:center;gap:28px;font:300 100px/1 'Source Serif',serif;letter-spacing:-.025em;color:#3D3D3A}
  .cw-comp{position:absolute;left:50%;transform:translateX(-50%);background:#fff;border-radius:34px;border:2px solid rgba(31,30,29,.12);
    box-shadow:0 10px 30px rgba(60,40,20,.08),0 2px 6px rgba(60,40,20,.05);z-index:4}
  .cw-comp .ta{padding:34px 44px 0;min-height:96px;font:400 60px/1.2 Archivo;letter-spacing:-.01em;color:#141413}
  .cw-comp .ta .ph{color:#9C9A92}
  .cw-comp .ta .car{display:inline-block;width:4px;height:1em;background:#141413;vertical-align:-.12em;margin-left:3px;animation:cwBlink 1s steps(1) infinite}
  .cw-comp .bar{display:flex;align-items:center;gap:16px;padding:18px 24px 22px}
  .cw-comp .bt{width:64px;height:64px;border-radius:18px;border:2px solid rgba(31,30,29,.13);color:#5E5D59;padding:14px;box-sizing:border-box}
  .cw-comp .model{margin-left:auto;font:500 38px Archivo;color:#5E5D59;display:flex;align-items:center;gap:6px}
  .cw-comp .model i{display:block;width:34px;height:34px;transform:rotate(90deg)}
  .cw-comp .send{width:76px;height:76px;border-radius:20px;background:#C96442;padding:17px;box-sizing:border-box;opacity:.45}
  .cw-comp .send.on{opacity:1}
  .cw-item{position:relative;margin-bottom:34px}
  .cw-item.cw-tail{margin-bottom:6px}
  .cw-user{display:flex;justify-content:flex-end}
  .cw-user .bb{max-width:84%;background:#F0EEE6;border-radius:34px;padding:26px 40px 28px;font:400 58px/1.22 Archivo;letter-spacing:-.01em;color:#141413}
  .cw-reply{font:400 54px/1.34 'Source Serif',serif;color:#141413;letter-spacing:-.005em}
  .cw-reply b{font-weight:650}
  .cw-reply .w{opacity:0}
  .cw-reply p{margin:0 0 .5em}
  .cw-tool{border:2px solid rgba(31,30,29,.12);border-radius:28px;padding:22px 30px 24px;background:rgba(255,255,255,.55)}
  .cw-tool .hd{display:flex;align-items:center;gap:18px;font:500 46px/1.2 Archivo;color:#3D3D3A}
  .cw-tool .hd i{display:block;width:50px;height:50px;color:#73726C;flex:none}
  .cw-tool .hd .ch{width:40px;height:40px;margin-left:auto;transform:rotate(90deg)}
  .cw-tool .q{display:flex;align-items:center;gap:16px;margin-top:16px;font:400 44px/1.2 Archivo;color:#5E5D59;white-space:nowrap;overflow:hidden}
  .cw-tool .q i{display:block;width:42px;height:42px;color:#9C9A92;flex:none}
  .cw-tool .q span{overflow:hidden;text-overflow:ellipsis}
  .cw-tool .q em{margin-left:auto;font-style:normal;color:#9C9A92;flex:none;padding-left:20px}
  .cw-tool .chips{display:flex;flex-wrap:wrap;gap:14px;margin-top:16px}
  .cw-chip{display:flex;align-items:center;gap:12px;background:#F0EEE6;border-radius:999px;padding:8px 24px 8px 10px;font:500 40px/1.15 Archivo;color:#3D3D3A;white-space:nowrap}
  .cw-chip b{display:block;width:46px;height:46px;border-radius:50%;color:#fff;font:700 26px/46px Archivo;text-align:center}
  .cw-shim{background:linear-gradient(90deg,#5E5D59 0%,#5E5D59 40%,#D8D5CB 50%,#5E5D59 60%,#5E5D59 100%);background-size:300% 100%;
    -webkit-background-clip:text;background-clip:text;color:transparent !important;animation:cwShim 1.6s linear infinite}
  .cw-think{display:flex;align-items:center;gap:24px;font:500 48px Archivo;color:#5E5D59}
  .cw-spk{display:inline-block;transform-origin:50% 50%}
  @keyframes cwBlink{50%{opacity:0}}
  @keyframes cwShim{0%{background-position:100% 0}100%{background-position:0 0}}
  `;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const domainOf = u => { if (/\s/.test(u) || !/\./.test(u)) return String(u); try { return new URL(/^https?:/.test(u) ? u : 'https://' + u).hostname.replace(/^www\./, ''); } catch (e) { return String(u); } };
  const CHIP_COL = ['#1A73E8', '#D33A2C', '#0F9D58', '#7A4E8C', '#E37400', '#2F4B8C', '#00897B', '#5E5D59'];
  const colFor = s => { let h = 0; for (const ch of String(s)) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return CHIP_COL[h % CHIP_COL.length]; };

  function claudeWindow(ctx, o = {}) {
    const parent = o.parent || ctx.world;
    const W = o.w || 1720, H = o.h || 960;
    const x = o.x != null ? o.x : (1920 - W) / 2, y = o.y != null ? o.y : (1080 - H) / 2;
    const colW = o.col || Math.min(1380, W - 104 - 150);
    const root = document.createElement('div'); root.className = 'cw-root';
    root.style.cssText = `left:${x}px;top:${y}px;width:${W}px;height:${H}px;${o.z != null ? 'z-index:' + o.z : ''}`;
    parent.appendChild(root);
    const win = document.createElement('div'); win.className = 'cw'; root.appendChild(win);
    win.innerHTML = `
      <div class="cw-top"><i class="tl"></i><i class="tl"></i><i class="tl"></i>
        <div class="cw-brand">${spark(50)}<span class="wm">Claude</span></div>
        <div class="cw-title"></div></div>
      <div class="cw-rail"><i class="nw">${ICON.plus}</i><i>${ICON.chats}</i><i>${ICON.proj}</i><div class="av">R</div></div>
      <div class="cw-main">
        <div class="cw-greet">${spark(104, '#D97757', 'cw-spk')}<span>${esc(o.greeting || 'Good morning, Ryan')}</span></div>
        <div class="cw-msgs"><div class="cw-in"></div></div>
        <div class="cw-comp"><div class="ta"><span class="ph">${esc(o.placeholder || 'How can I help you today?')}</span></div>
          <div class="bar"><i class="bt">${ICON.plus}</i><i class="bt">${ICON.sliders}</i><i class="bt">${ICON.clock}</i>
            <span class="model">${esc(o.model || 'Opus')}<i>${ICON.chev}</i></span><i class="send">${ICON.up}</i></div></div>
      </div>`;
    if (o.rail === false) { win.querySelector('.cw-rail').remove(); win.querySelector('.cw-main').style.left = '0'; }
    const mainW = W - (o.rail === false ? 0 : 104);
    const $ = s => win.querySelector(s);
    const greet = $('.cw-greet'), msgs = $('.cw-msgs'), inner = $('.cw-in'), comp = $('.cw-comp'), ta = $('.ta'), send = $('.send'), title = $('.cw-title');
    if (o.title) title.textContent = o.title;
    inner.style.width = colW + 'px';
    comp.style.width = Math.min(colW + 40, mainW - 80) + 'px';
    let compH = 0;
    const measureComp = () => { compH = comp.offsetHeight || 230; return compH; };
    const bottomTop = () => H - measureComp() - 34;
    let started = !!o.started;
    function layoutEmpty() {
      measureComp();
      const ct = Math.round(H * 0.5);
      comp.style.top = ct + 'px';
      greet.style.top = (ct - 190) + 'px';
      msgs.style.height = '0px';
    }
    function layoutChat() {
      greet.style.display = 'none';
      comp.style.top = bottomTop() + 'px';
      msgs.style.height = Math.max(100, bottomTop() - 96 - 20) + 'px';
    }
    if (started) { layoutChat(); ta.innerHTML = '<span class="ph">Reply to Claude…</span>'; } else layoutEmpty();

    const tweens = [];
    const keep = t => { tweens.push(t); return t; };
    /* keep the newest content visible above the composer */
    let scrollTw = null;
    function fit(instant) {
      const avail = msgs.offsetHeight, h = inner.scrollHeight;
      const ty = Math.min(0, avail - h - 10);
      if (scrollTw) scrollTw.kill();
      if (instant) gsap.set(inner, { y: ty });
      else scrollTw = gsap.to(inner, { y: ty, duration: 0.6, ease: 'power3.out' });
    }
    const ro = new ResizeObserver(() => fit());
    ro.observe(inner);
    if (ctx && ctx.onClear) ctx.onClear(() => { try { ro.disconnect(); } catch (e) { } });

    /* the spark under the last message */
    const tail = document.createElement('div'); tail.className = 'cw-item cw-tail';
    tail.innerHTML = spark(62, '#D97757', 'cw-spk');
    let tailTw = null;
    function busy(on) {
      if (!tail.parentNode) inner.appendChild(tail); else inner.appendChild(tail);
      const sp = tail.querySelector('.cw-spk');
      if (tailTw) { tailTw.kill(); tailTw = null; }
      if (on) {
        tailTw = gsap.timeline({ repeat: -1 })
          .to(sp, { rotation: '+=90', scale: 0.78, duration: 0.45, ease: 'power2.inOut' })
          .to(sp, { rotation: '+=90', scale: 1.08, duration: 0.45, ease: 'back.out(2)' });
      } else gsap.to(sp, { rotation: Math.round(gsap.getProperty(sp, 'rotation') / 360) * 360, scale: 1, duration: 0.5, ease: 'power2.out' });
      fit();
    }
    function add(el) { inner.insertBefore(el, tail.parentNode ? tail : null); fit(); return el; }

    const api = {
      root, win, comp, inner, greet, title, spark, fit,
      setTitle(t) { title.textContent = t; },
      enter(kind = 'swing', opt = {}) {
        const tl = keep(gsap.timeline({ delay: opt.delay || 0 }));
        if (kind === 'swing') tl.fromTo(win, { rotationX: 62, y: 760, z: -300, opacity: 0 }, { rotationX: 0, y: 0, z: 0, opacity: 1, duration: 1.1, ease: 'power4.out' });
        else if (kind === 'zoom') tl.fromTo(win, { scale: 0.08, rotation: -14, opacity: 0 }, { scale: 1, rotation: 0, opacity: 1, duration: 0.9, ease: 'expo.out' });
        else if (kind === 'flip') tl.fromTo(win, { rotationY: -78, x: -500, opacity: 0 }, { rotationY: 0, x: 0, opacity: 1, duration: 1.0, ease: 'power4.out' });
        else if (kind === 'drop') tl.fromTo(win, { y: -1200, rotation: 6 }, { y: 0, rotation: 0, duration: 0.7, ease: 'power3.in' }).add(() => ctx.shake && ctx.shake(26));
        else tl.set(win, { opacity: 1 });
        return tl;
      },
      typePrompt(text, opt = {}) {
        const s = String(text);
        const dur = opt.dur != null ? opt.dur : Math.min(4.2, 0.045 * s.length + 0.2);
        const fs = opt.size || (s.length > 90 ? 54 : 60);
        ta.style.fontSize = fs + 'px';
        const o2 = { n: 0 };
        const tl = keep(gsap.timeline({ delay: opt.delay || 0 }));
        tl.add(() => { send.classList.add('on'); }, 0.05)
          .to(o2, { n: s.length, duration: dur, ease: 'none', onUpdate: () => { ta.innerHTML = esc(s.slice(0, Math.round(o2.n))) + '<i class="car"></i>'; },
            onComplete: () => { ta.innerHTML = esc(s) + '<i class="car"></i>'; } })
          .add(() => { if (!started) { const nt = Math.round(H * 0.5) - Math.max(0, measureComp() - 230) / 2; comp.style.top = nt + 'px'; } });
        api._prompt = s;
        return tl;
      },
      user(text, opt = {}) {
        const it = document.createElement('div'); it.className = 'cw-item cw-user';
        it.innerHTML = `<div class="bb" style="${opt.size ? 'font-size:' + opt.size + 'px' : ''}">${esc(text)}</div>`;
        if (!started) { started = true; layoutChat(); }
        add(it);
        return it;
      },
      send(opt = {}) {
        const s = api._prompt || '';
        const tl = keep(gsap.timeline({ delay: opt.delay || 0 }));
        tl.to(send, { scale: 0.82, duration: 0.09, ease: 'power2.in' })
          .to(send, { scale: 1, duration: 0.35, ease: 'back.out(3)' })
          .add(() => {
            ta.innerHTML = '<span class="ph">Reply to Claude…</span>'; ta.style.fontSize = '';
            send.classList.remove('on');
            const fromTop = parseFloat(comp.style.top) || 0;
            const wasStarted = started;
            const it = api.user(s, opt);
            const bb = it.querySelector('.bb');
            if (!wasStarted) {
              gsap.fromTo(comp, { top: fromTop }, { top: bottomTop(), duration: 0.7, ease: 'power3.inOut' });
            }
            gsap.fromTo(bb, { y: 120, scale: 0.92, opacity: 0, transformOrigin: '100% 100%' }, { y: 0, scale: 1, opacity: 1, duration: 0.6, ease: 'power3.out' });
          }, 0.12);
        return tl;
      },
      think(label = 'Thinking', opt = {}) {
        busy(true);
        let row = null;
        if (label) {
          row = document.createElement('div'); row.className = 'cw-item cw-think';
          row.innerHTML = `<span class="cw-shim">${esc(label)}</span>`;
          add(row);
          gsap.fromTo(row, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4 });
        }
        return {
          row, label(t) { if (row) row.firstChild.textContent = t; },
          stop(remove = true) { if (row && remove) { row.remove(); fit(); } }
        };
      },
      tool(label, chips, opt = {}) {
        const row = document.createElement('div'); row.className = 'cw-item cw-tool';
        row.innerHTML = `<div class="hd"><i>${ICON[opt.icon || 'globe']}</i><span class="lb"></span><i class="ch">${ICON.chev}</i></div>`;
        const lb = row.querySelector('.lb');
        lb.textContent = label;
        if (opt.live !== false) lb.classList.add('cw-shim');
        let qEl = null, chipsEl = null, nChips = 0;
        const t = {
          row,
          label(s) { lb.textContent = s; fit(); return t; },
          query(s, count) {
            if (!qEl) { qEl = document.createElement('div'); qEl.className = 'q'; row.appendChild(qEl); if (chipsEl) row.appendChild(chipsEl); }
            qEl.innerHTML = `<i>${ICON.search}</i><span>${esc(s)}</span>${count ? `<em>${esc(count)}</em>` : ''}`;
            gsap.fromTo(qEl, { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 0.4, ease: 'power3.out' });
            fit(); return t;
          },
          chips(list, max = opt.maxChips || 4) {
            if (!list || !list.length) return t;
            if (!chipsEl) { chipsEl = document.createElement('div'); chipsEl.className = 'chips'; row.appendChild(chipsEl); }
            const seen = [...chipsEl.querySelectorAll('.cw-chip span')].map(e => e.textContent);
            list.map(domainOf).filter((d, i, a) => d && a.indexOf(d) === i && !seen.includes(d)).forEach((d, k) => {
              if (nChips >= max) return;
              nChips++;
              const c = document.createElement('div'); c.className = 'cw-chip';
              c.innerHTML = `<b style="background:${colFor(d)}">${esc(d[0].toUpperCase())}</b><span>${esc(d)}</span>`;
              chipsEl.appendChild(c);
              gsap.fromTo(c, { opacity: 0, scale: 0.5, y: 24 }, { opacity: 1, scale: 1, y: 0, duration: 0.45, ease: 'back.out(2.2)', delay: k * 0.12 });
            });
            fit(); return t;
          },
          done(s) { lb.classList.remove('cw-shim'); if (s) lb.textContent = s; return t; }
        };
        if (opt.query) t.query(opt.query, opt.count);
        if (chips && chips.length) t.chips(chips);
        add(row);
        gsap.fromTo(row, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' });
        return t;
      },
      reply(html, opt = {}) {
        const it = document.createElement('div'); it.className = 'cw-item cw-reply';
        if (opt.size) it.style.fontSize = opt.size + 'px';
        it.innerHTML = html;
        // wrap every word in a span so it can stream in
        const words = [];
        const walk = n => {
          [...n.childNodes].forEach(ch => {
            if (ch.nodeType === 3) {
              const parts = ch.textContent.split(/(\s+)/);
              const frag = document.createDocumentFragment();
              parts.forEach(p => {
                if (!p) return;
                if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(p)); return; }
                const sp = document.createElement('span'); sp.className = 'w'; sp.textContent = p; frag.appendChild(sp); words.push(sp);
              });
              ch.replaceWith(frag);
            } else if (ch.nodeType === 1) walk(ch);
          });
        };
        walk(it);
        add(it);
        const dur = opt.dur != null ? opt.dur : Math.min(5, words.length * 0.07 + 0.2);
        const tl = keep(gsap.timeline({ delay: opt.delay || 0, onStart: () => busy(true), onComplete: () => { busy(false); fit(); } }));
        if (words.length) tl.to(words, { opacity: 1, duration: 0.18, stagger: dur / words.length, ease: 'none', onUpdate: () => { } });
        tl.add(() => fit());
        it._tl = tl;
        return tl;
      },
      add, busy,
      clear() { inner.innerHTML = ''; gsap.set(inner, { y: 0 }); },
      settle() { tweens.splice(0).forEach(t => { try { t.progress(1); } catch (e) { } }); },
      kill() { tweens.splice(0).forEach(t => t.kill()); if (tailTw) tailTw.kill(); }
    };
    return api;
  }
  window.DECK = window.DECK || {};
  DECK.claudeWindow = claudeWindow;
  DECK.claudeSpark = spark;
})();
