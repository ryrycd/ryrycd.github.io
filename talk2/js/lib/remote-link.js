/* remote-link.js : the deck's side of Ryan's phone remote (remote/index.html).
 *
 * Transport: three free public MQTT-over-WebSocket brokers at once (HiveMQ :8884, EMQX :8084, shiftr.io :443),
 * no daily message cap, ~0.2-0.4 s round trip. ntfy.sh (same as the Spinelli show) is only a backup, used when the
 * phone and the deck share no broker, because ntfy allows ~250 messages per network per day.
 * Every message goes to every connected broker; the receiver drops duplicates (phone: state counter; deck: command key).
 *
 * Phone -> deck: {f:'r', id, k, t:'hello'|'next'|'prev'|'reset'|'mute'|'love'|'vol'|'redo'|'backup', ...}
 *   plus the phone mic (fire-and-forget, never acked): {t:'hear', text, fin:0|1} and a heartbeat {t:'mic', on:0|1}
 * Deck -> phone: {f:'d', t:'s', b:bootId, q:counter, on:started, sc, n, ns, st, ss, cue, nx, mu, li, lm, pm, cl, ak:[keys]}
 * A command is acted on once per key (id:k), so the phone can resend safely; 'ak' confirms it.
 * Room: fixed long random id (same constant in remote/index.html). ?room=... overrides, ?norelay turns this off.
 */
(function () {
  'use strict';
  window.__JARelay = window.__JARelay || Relay;   // reused by class-link.js (the students' laptop channel)
  if (window.__remoteLink) return;
  var Q = new URLSearchParams(location.search);
  if (Q.has('norelay')) return;
  var ROOM = Q.get('room') || 'ja2-Mexum7stOJo4uLlj7usPC3ha6O';

  /* ================= relay (identical block in remote/index.html) ================= */
  function Relay(side, room, onMsg, onChange, opts) {
    opts = opts || {};
    var other = side === 'd' ? 'r' : 'd';
    var BROKERS = [
      { k: 'h', name: 'HiveMQ', url: 'wss://broker.hivemq.com:8884/mqtt' },
      { k: 'e', name: 'EMQX', url: 'wss://broker.emqx.io:8084/mqtt' },
      { k: 's', name: 'shiftr', url: 'wss://public.cloud.shiftr.io', user: 'public', pass: 'public' }
    ];
    if (/[?&]nomqtt/.test(location.search)) BROKERS = [];   // test / emergency: ntfy only
    var TOP_IN = 'ja/' + room + '/' + other, TOP_OUT = 'ja/' + room + '/' + side;
    var NTFY = 'https://ntfy.sh/' + room;
    var enc = new TextEncoder(), dec = new TextDecoder();
    var R = { brokers: BROKERS, ntfy: 'connecting', count: { msgs: 0, ntfy: 0 }, lastRx: 0 };

    function vlen(n) { var o = []; do { var b = n % 128; n = Math.floor(n / 128); if (n > 0) b |= 128; o.push(b); } while (n > 0); return o; }
    function str(s) { var b = enc.encode(s), o = [b.length >> 8, b.length & 255]; for (var i = 0; i < b.length; i++) o.push(b[i]); return o; }
    function pkt(h, body) { var head = [h].concat(vlen(body.length)), u = new Uint8Array(head.length + body.length); u.set(head); u.set(body, head.length); return u; }

    function open(b) {
      clearTimeout(b.retryT);
      b.st = 'connecting'; b.buf = new Uint8Array(0); onChange();
      var ws;
      try { ws = new WebSocket(b.url, ['mqtt']); } catch (e) { b.st = 'off'; retry(b); return; }
      b.ws = ws; ws.binaryType = 'arraybuffer';
      var ct = setTimeout(function () { if (b.ws === ws && b.st !== 'ok') { try { ws.close(); } catch (e) { } } }, 12000);
      ws.onopen = function () {
        var body = str('MQTT').concat([4, b.user ? 0xC2 : 0x02, 0, 45], str(side + Math.random().toString(36).slice(2, 12)));
        if (b.user) body = body.concat(str(b.user), str(b.pass));
        ws.send(pkt(0x10, body));
      };
      ws.onmessage = function (e) { if (b.ws === ws) { try { feed(b, new Uint8Array(e.data)); } catch (x) { } } };
      ws.onerror = function () { };
      ws.onclose = function () {
        clearTimeout(ct);
        if (b.ws !== ws) return;
        b.ws = null; clearInterval(b.ping); b.st = 'off'; onChange(); retry(b);
      };
    }
    function retry(b) { clearTimeout(b.retryT); b.retryMs = Math.min((b.retryMs || 1500) * 1.7, 20000); b.retryT = setTimeout(function () { open(b); }, b.retryMs); }
    function feed(b, a) {
      var buf = new Uint8Array(b.buf.length + a.length); buf.set(b.buf); buf.set(a, b.buf.length);
      var off = 0;
      while (buf.length - off >= 2) {
        var mul = 1, len = 0, i = off + 1, byte = 0, ok = true;
        do { if (i >= buf.length || i - off > 4) { ok = false; break; } byte = buf[i++]; len += (byte & 127) * mul; mul *= 128; } while (byte & 128);
        if (!ok || buf.length < i + len) break;
        var h = buf[off], type = h >> 4, body = buf.subarray(i, i + len);
        off = i + len;
        b.rx = Date.now();
        if (type === 2) {                                       // CONNACK -> SUBSCRIBE
          if (body[1] !== 0) { try { b.ws.close(); } catch (e) { } return; }
          b.ws.send(pkt(0x82, [0, 1].concat(str(TOP_IN), [0])));
        } else if (type === 9) {                                // SUBACK -> ready
          b.st = 'ok'; b.retryMs = 1500; clearInterval(b.ping);
          b.ping = setInterval(function () {
            if (!b.ws) return;
            if (Date.now() - b.rx > 50000) { try { b.ws.close(); } catch (e) { } return; }   // dead line: reconnect
            try { b.ws.send(new Uint8Array([0xC0, 0])); } catch (e) { }
          }, 20000);
          onChange();
        } else if (type === 3) {                                // PUBLISH (QoS 0)
          var tl = (body[0] << 8) | body[1], p = 2 + tl + (((h >> 1) & 3) ? 2 : 0);
          if (dec.decode(body.subarray(2, 2 + tl)) !== TOP_IN) continue;
          var m; try { m = JSON.parse(dec.decode(body.subarray(p))); } catch (e) { continue; }
          R.lastRx = Date.now(); onMsg(m, b.k);
        }
      }
      b.buf = buf.slice(off);
    }

    var es = null, esRetry = 4000;
    function ntfyOpen() {
      try { if (es) es.close(); } catch (e) { }
      var src;
      try { src = new EventSource(NTFY + '/sse'); } catch (e) { R.ntfy = 'off'; return; }
      es = src;
      src.onopen = function () { if (es === src) { R.ntfy = 'ok'; esRetry = 4000; onChange(); } };
      src.onerror = function () {
        if (es !== src) return;
        R.ntfy = 'off'; onChange();
        if (src.readyState === 2) { setTimeout(ntfyOpen, esRetry); esRetry = Math.min(esRetry * 2, 60000); }
      };
      src.onmessage = function (e) {
        if (es !== src) return;
        var d, m;
        try { d = JSON.parse(e.data); if (d.event && d.event !== 'message') return; m = JSON.parse(d.message); } catch (x) { return; }
        if (!m || m.f !== other) return;
        R.lastRx = Date.now(); onMsg(m, 'n');
      };
    }

    R.mask = function () { return BROKERS.filter(function (b) { return b.st === 'ok'; }).map(function (b) { return b.k; }).join(''); };
    R.shares = function (peerMask) {
      var mine = R.mask(); if (peerMask == null) return !!mine;
      for (var i = 0; i < peerMask.length; i++) if (mine.indexOf(peerMask[i]) >= 0) return true;
      return false;
    };
    // mode 'mqtt' = brokers only; 'both' = brokers + ntfy. Falls back to ntfy when no broker is up (unless mqttOnly).
    // retain: the brokers keep it for late subscribers, and ntfy caches it (12 h) for polling.
    R.send = function (obj, mode, retain) {
      obj.m = R.mask();
      var s = JSON.stringify(obj), sent = 0, payload = Array.prototype.slice.call(enc.encode(s));
      BROKERS.forEach(function (b) {
        if (b.st === 'ok' && b.ws && b.ws.readyState === 1) { try { b.ws.send(pkt(retain ? 0x31 : 0x30, str(TOP_OUT).concat(payload))); sent++; } catch (e) { } }
      });
      var viaN = mode === 'both' || (!sent && mode !== 'mqttOnly');
      if (viaN) {
        R.count.ntfy++;
        fetch(retain ? NTFY : NTFY + '?cache=no', { method: 'POST', body: s }).then(function (r) { R.ntfyErr = r.ok ? '' : ('ntfy ' + r.status); onChange(); })
          .catch(function () { R.ntfyErr = 'ntfy send failed'; onChange(); });
      }
      if (sent || viaN) R.count.msgs++;
      return sent;
    };
    R.wake = function () { BROKERS.forEach(function (b) { if (!b.ws || b.ws.readyState > 1) open(b); }); if (!opts.noSse && (!es || es.readyState === 2)) ntfyOpen(); };
    BROKERS.forEach(open);
    if (!opts.noSse) ntfyOpen(); else R.ntfy = 'off';
    return R;
  }
  /* ================= end relay ================= */

  var BOOT = Math.random().toString(36).slice(2, 8);
  var q = 0, acks = [], seen = {}, seenList = [], peers = {}, lastNtfyPush = 0;
  var st = { sc: -1, n: '', ns: 0, st: 0, ss: 0, cue: '', nx: '', mu: false, li: false, lm: '', pm: 0, cl: '' };

  function D() { return window.DECK || {}; }
  function call(fn) { if (typeof fn === 'function') { fn(); return true; } return false; }
  function emit(name, data) { var d = D(); if (typeof d.emit === 'function') d.emit(name, data || {}); }
  function startEl() { return document.getElementById('start'); }
  function started() { var s = startEl(); return !s || !s.isConnected || getComputedStyle(s).display === 'none'; }
  function startDeck() { var s = startEl(); if (s) s.click(); }
  function clean(s, n) { return String(s == null ? '' : s).replace(/\s+/g, ' ').trim().slice(0, n); }

  /* ---------- deck -> phone ---------- */
  function needNtfy() {   // some phone seen in the last 30 min shares no broker with the deck
    var now = Date.now();
    return Object.keys(peers).some(function (id) { var p = peers[id]; return now - p.seen < 1800000 && !relay.shares(p.m); });
  }
  function stateMsg() {
    return { f: 'd', t: 's', b: BOOT, q: ++q, on: started(), sc: st.sc, n: st.n, ns: st.ns, st: st.st, ss: st.ss,
      cue: st.cue, nx: st.nx, mu: st.mu, li: st.li, lm: st.lm, pm: st.pm, cl: st.cl, ak: acks.slice(-8) };
  }
  var pushT = null, pushUrgent = false;
  // urgent (moves, confirmations): ~60 ms. Mic / Claude status: coalesced 400 ms, and at most one per 2.5 s on ntfy.
  function push(urgent) {
    if (pushT && (!urgent || pushUrgent)) return;
    clearTimeout(pushT); pushUrgent = !!urgent;
    var delay = urgent ? 60 : 400;
    if (!urgent && needNtfy()) delay = Math.max(400, 2500 - (Date.now() - lastNtfyPush));
    pushT = setTimeout(flush, delay);
  }
  function flush() {
    pushT = null; pushUrgent = false;
    var n = needNtfy();
    if (n) lastNtfyPush = Date.now();
    relay.send(stateMsg(), n ? 'both' : 'mqttOnly');
  }

  /* ---------- phone -> deck ---------- */
  function act(m) {
    var d = D();
    switch (m.t) {
      case 'hello': break;
      case 'next': if (!started()) startDeck(); else call(d.next); break;
      case 'prev': if (started()) call(d.prev); break;
      case 'reset':
        if (!started()) startDeck();
        if (!call(d.reset)) { if (typeof d.goto === 'function') d.goto(0); }
        st.cl = '';
        break;
      case 'mute': if (typeof d.setMuted === 'function') d.setMuted(!!m.on); st.mu = !!m.on; break;
      case 'love': { var t = clean(m.text, 48); if (t) emit('love', { text: t }); break; }
      case 'vol': { var a = clean(m.love, 80), b = clean(m.dream, 160); if (a || b) emit('volunteer', { love: a, dream: b }); break; }
      case 'redo': emit('live-redo', {}); break;
      case 'backup': emit('live-backup', {}); break;
    }
  }
  function onMsg(m) {
    if (!m || m.f !== 'r' || typeof m.id !== 'string' || m.k == null) return;
    var p = peers[m.id], fresh = !p;
    if (!p) p = peers[m.id] = {};
    p.seen = Date.now(); p.m = typeof m.m === 'string' ? m.m : '';
    if (fresh) flash('Phone connected');
    if (m.t === 'ping') return;                      // phone keep-alive: no reply needed
    var key = m.id + ':' + m.k;
    if (m.t === 'hear' || m.t === 'mic') {           // phone mic: each copy (3 brokers) handled once, no ack
      if (seen[key]) return;
      seen[key] = 1; seenList.push(key); if (seenList.length > 400) delete seen[seenList.shift()];
      var L = window.LISTEN;
      try {
        if (m.t === 'mic') { if (L && L.phone) L.phone(!!m.on); var pm = m.on ? 1 : 0; if (pm !== st.pm) { st.pm = pm; push(false); } }
        else if (L && L.remote) {
          if (L.remote(clean(m.text, 400), !!m.fin) && !st.pm) { st.pm = 1; push(false); }
        }
      } catch (e) { console.error('[remote-link] mic', e); }
      return;
    }
    if (seen[key]) { push(true); return; }          // a resend of something already done: confirm again, don't repeat it
    seen[key] = 1; seenList.push(key); if (seenList.length > 400) delete seen[seenList.shift()];
    try { act(m); } catch (e) { console.error('[remote-link]', e); }
    acks.push(key); if (acks.length > 8) acks.shift();
    push(true);
  }

  /* ---------- tiny corner badge (hides itself; P shows it) ---------- */
  var badge = document.createElement('div');
  badge.id = 'rl-badge';
  badge.style.cssText = 'position:fixed;top:12px;right:14px;z-index:70;display:flex;align-items:center;gap:8px;padding:7px 12px 7px 10px;' +
    'border-radius:99px;background:rgba(251,246,234,.94);color:#1C1A16;font:600 12px/1.2 Inter,system-ui,sans-serif;letter-spacing:.02em;' +
    'box-shadow:0 4px 14px rgba(60,40,10,.22);pointer-events:none;transition:opacity .45s;opacity:1;max-width:46vw;white-space:nowrap;overflow:hidden;text-overflow:ellipsis';
  var dot = document.createElement('i');
  dot.style.cssText = 'width:8px;height:8px;border-radius:50%;flex:none;display:block';
  var label = document.createElement('span');
  badge.appendChild(dot); badge.appendChild(label);
  var pinned = false, hideT = null, flashText = '', flashT = null;
  function mount() { if (!badge.isConnected && document.body) document.body.appendChild(badge); }
  function anyPhone() { var now = Date.now(); return Object.keys(peers).some(function (id) { return now - peers[id].seen < 600000; }); }
  function phoneAge() { var t = 0; Object.keys(peers).forEach(function (id) { t = Math.max(t, peers[id].seen); }); return t ? Math.round((Date.now() - t) / 1000) : -1; }
  function paint() {
    mount();
    var mk = relay.mask(), up = mk.length + (relay.ntfy === 'ok' ? 1 : 0);
    var text, color;
    if (!up) { text = 'Remote: no relay yet (check Wi-Fi)'; color = '#D33A2C'; }
    else if (anyPhone()) { text = 'Remote: phone connected'; color = '#1C1A16'; }
    else { text = 'Remote: ready, open the phone remote'; color = '#8E8574'; }
    if (flashText) text = 'Remote: ' + flashText.toLowerCase();
    if (pinned) {
      text += ' · relays ' + relay.brokers.map(function (b) { return b.name + (b.st === 'ok' ? ' ✓' : ' ✗'); }).join(' ') +
        ' · ntfy ' + (relay.ntfy === 'ok' ? '✓' : '✗') + ' · phone ' + (phoneAge() < 0 ? 'never' : phoneAge() + 's ago') +
        ' · sent ' + relay.count.msgs + ' (ntfy ' + relay.count.ntfy + ')';
      badge.style.maxWidth = '92vw';
    } else badge.style.maxWidth = '46vw';
    label.textContent = text; dot.style.background = color;
  }
  function show(sec) {
    paint(); badge.style.opacity = '1';
    clearTimeout(hideT);
    if (!pinned && started()) hideT = setTimeout(function () { if (!pinned) badge.style.opacity = '0'; }, (sec || 5) * 1000);
  }
  function flash(t) { flashText = t; clearTimeout(flashT); flashT = setTimeout(function () { flashText = ''; paint(); }, 5000); show(5); }
  var lastUp = -1;
  function onChange() {
    if (!relay) return;
    var up = relay.mask().length + (relay.ntfy === 'ok' ? 1 : 0);
    if (lastUp > 0 && up === 0) flash('Relay lost, reconnecting');
    else if (lastUp === 0 && up > 0) flash('Relay back');
    if (up !== lastUp) { lastUp = up; }
    if (badge.style.opacity !== '0' || pinned) paint();
  }
  addEventListener('keydown', function (e) {
    if (e.key === 'p' || e.key === 'P') { pinned = !pinned; if (pinned) { clearTimeout(hideT); paint(); badge.style.opacity = '1'; } else show(0.01); }
  });
  // before the deck is started the badge stays; once started it fades after 5 s
  var startWatch = setInterval(function () { if (started()) { clearInterval(startWatch); show(5); } }, 500);

  /* ---------- hook into the deck ---------- */
  var relay = null;
  function hook() {
    var d = D();
    if (typeof d.on === 'function') {
      d.on('state', function (s) {
        s = s || {};
        st.sc = +s.scene || 0; st.n = clean(s.sceneName, 60); st.ns = +s.scenes || (d.scenes && d.scenes.length) || 0;
        st.st = +s.step || 0; st.ss = +s.steps || 0; st.cue = clean(s.cue, 140); st.nx = clean(s.nextCue, 140);
        push(true);
      });
      d.on('muted', function (x) { st.mu = !!(x && x.muted); push(true); });
      d.on('listening', function (x) { var v = !!(x && x.on), md = v ? String((x && x.mode) || '') : ''; if (v !== st.li || md !== st.lm) { st.li = v; st.lm = md; push(false); } });
      d.on('claude-status', function (x) { var v = clean(x && x.text, 160); if (v !== st.cl) { st.cl = v; push(false); } });
    }
    if (typeof d.isMuted === 'function') st.mu = !!d.isMuted();
  }
  relay = Relay('d', ROOM, onMsg, onChange);
  hook();
  setInterval(function () { if (relay.mask()) relay.send(stateMsg(), 'mqttOnly'); }, 10000);   // heartbeat on the brokers only (free)
  setInterval(function () { var L = window.LISTEN, pm = L && L.phoneActive ? 1 : 0; if (pm !== st.pm) { st.pm = pm; push(false); } }, 2000);
  addEventListener('pagehide', function () { try { relay.send({ f: 'd', t: 'bye', b: BOOT }, 'mqttOnly'); } catch (e) { } });
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') relay.wake(); });
  addEventListener('online', function () { relay.wake(); });
  if (document.body) paint(); else addEventListener('DOMContentLoaded', paint);

  window.__remoteLink = { relay: relay, peers: peers, state: st, room: ROOM, push: push };
})();
