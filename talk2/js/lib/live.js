/* live.js : the live Claude ask (scene 16) and its backups.
 *
 *   var job = LIVE.ask({love, dream}, {timeout: 75, mock: false, backup: false})
 *   job.on('status',  {text})                 'Asking Claude', 'Using backup: football', ...
 *       .on('search',  {query, fake})         one per web search (fake: true for the backup animation)
 *       .on('sources', {urls, fake})
 *       .on('result',  {person, role, why, contact, contact_url, message, love, dream, backup, mock, elapsed, url})
 *   job.cancel()   job.backup()   (jump straight to the backup)
 *
 *   LIVE.health(recheck) -> Promise<{signedIn,...}|null>
 *   LIVE.pickFallback(love, dream) -> Promise<fallback>
 *   LIVE.save(obj)   LIVE.msgUrl(result) -> url   LIVE.qrSvg(url) -> svg string ('' if the QR lib is missing)
 *
 * Mock: add ?mock=1 to the deck URL (or LIVE.mock = true) and /api/ask replays a ~12 s stream.
 * Every stage also emits DECK.emit('claude-status', {text, stage}).
 */
(function () {
  'use strict';
  var emitDeck = function (n, d) { try { if (window.DECK && typeof DECK.emit === 'function') DECK.emit(n, d); } catch (e) { } };
  var MOCK = /[?&]mock=1/.test(location.search);
  var FORCE_BACKUP = /[?&]backup=1/.test(location.search);

  /* ---------- QR + message link (msg-url.js and vendor/qrcode.js, loaded on demand) ---------- */
  function loadScript(src) {
    return new Promise(function (res) {
      var s = document.createElement('script'); s.src = src; s.onload = function () { res(true); }; s.onerror = function () { res(false); };
      document.head.appendChild(s);
    });
  }
  var qrReady = null;
  function ensureQR() {
    if (window.QRSVG && window.MSGURL && window.qrcode) return Promise.resolve(true);
    if (!qrReady) {
      qrReady = (window.qrcode ? Promise.resolve(true) : loadScript('vendor/qrcode.js'))
        .then(function () { return window.MSGURL ? true : loadScript('js/lib/msg-url.js'); })
        .then(function () { return !!(window.QRSVG && window.MSGURL); });
    }
    return qrReady;
  }
  ensureQR();
  function b64url(str) {
    var bytes = new TextEncoder().encode(String(str)), bin = '';
    for (var i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function msgUrl(r) {
    var o = { p: r.person, r: r.role, c: r.contact, u: r.contact_url, m: r.message, l: r.love, d: r.dream };
    try { if (window.MSGURL) return window.MSGURL(o); } catch (e) { }
    var c = {}; Object.keys(o).forEach(function (k) { if (o[k]) c[k] = String(o[k]); });
    return 'https://ryrycd.github.io/m/#' + b64url(JSON.stringify(c));
  }
  function qrSvg(url, opts) {
    try { if (window.QRSVG) return window.QRSVG(url, opts || { ecl: 'L', margin: 2, color: '#1C1A16' }); } catch (e) { console.warn('[live] QR failed', e); }
    return '';
  }

  /* ---------- server bits ---------- */
  var lastHealth = null;
  function health(recheck) {
    return fetch('api/health' + (recheck ? '?recheck=1' : ''), { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (h) { if (h && h.server === 'justask') { lastHealth = h; return h; } return null; })
      .catch(function () { return null; });
  }
  function save(obj) {
    try {
      return fetch('api/save', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(obj) }).catch(function () { });
    } catch (e) { return Promise.resolve(); }
  }

  /* ---------- fallbacks ---------- */
  var EMERGENCY = {
    interest: 'anything', keywords: [], dream: '',
    person: 'Ryan Cokerdem-DePriest', role: 'Babson College student who asked for an alligator, and got one',
    why: 'He just showed you how he asks. He will tell you exactly who to ask next.',
    contact: 'LinkedIn: ryan-cokerdem-depriest', contact_url: 'https://www.linkedin.com/in/ryan-cokerdem-depriest',
    message: "Hi Ryan, I'm the student from your talk at Nido de Águilas. I love {love}, and my craziest dream is {dream}. " +
      'Who is the one person I should ask first, and how would you ask them? I will send that message this week. ' +
      'Thank you! A student at Nido de Águilas'
  };
  var fbCache = null;
  function fallbacks() {
    if (fbCache) return Promise.resolve(fbCache);
    return fetch('data/fallbacks.json', { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : []; })
      .then(function (d) { d = Array.isArray(d) ? d : (d && d.fallbacks) || []; fbCache = d.filter(function (f) { return f && f.person && f.message; }); return fbCache; })
      .catch(function () { return []; });
  }
  fallbacks();
  function esc(s) { return String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  function pickFallback(love, dream) {
    return fallbacks().then(function (list) {
      if (!list.length) return null;
      var L = ' ' + String(love || '').toLowerCase() + ' ', D = ' ' + String(dream || '').toLowerCase() + ' ';
      var best = list[0], score = 0;
      list.forEach(function (f) {
        var s = 0;
        [f.interest].concat(f.keywords || []).forEach(function (k) {
          k = String(k || '').toLowerCase().trim(); if (!k) return;
          var re = new RegExp('(^|[^a-záéíóúñü])' + esc(k), 'i');
          if (re.test(L)) s += 3;
          if (re.test(D)) s += 1;
        });
        if (s > score) { best = f; score = s; }
      });
      return best;
    });
  }
  function fill(s, love, dream) {
    return String(s || '').replace(/\{love\}/g, love || 'this').replace(/\{dream\}/g, dream || 'to make it real');
  }
  function domainOf(u) { try { return new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return ''; } }

  /* ---------- the job ---------- */
  function Job(input, opts) {
    var self = this;
    opts = opts || {};
    this.input = { love: String(input.love || '').trim(), dream: String(input.dream || '').trim() };
    this.handlers = {};
    this.done = false;
    this.t0 = Date.now();
    this.ctrl = null;
    this.timers = [];
    this.stage = 'start';
    var timeout = (opts.timeout || 75) * 1000;
    this.timers.push(setTimeout(function () { if (!self.done) self.backup('timeout'); }, timeout));
    setTimeout(function () {
      if (self.done) return;
      if (opts.backup || FORCE_BACKUP) return self.backup('forced');
      self.status('Asking Claude', 'asking');
      var mock = opts.mock || MOCK || LIVE.mock;
      var go = function () { self.stream(mock); };
      if (mock) return go();
      // signed out (or not our server): straight to the backup, no waiting
      health(false).then(function (h2) {
        if (self.done) return;
        if (!h2) return self.backup('no-server');
        if (h2.signedIn === false) return self.backup('signed-out');
        go();
      });
    }, 0);
  }
  Job.prototype.on = function (n, f) { (this.handlers[n] = this.handlers[n] || []).push(f); return this; };
  Job.prototype.fire = function (n, d) {
    (this.handlers[n] || []).slice().forEach(function (f) { try { f(d); } catch (e) { console.error('[live]', e); } });
  };
  Job.prototype.status = function (text, stage) {
    this.stage = stage || this.stage;
    this.fire('status', { text: text, stage: stage });
    emitDeck('claude-status', { text: text, stage: stage });
  };
  Job.prototype.cancel = function () {
    this.done = true;
    this.timers.forEach(clearTimeout);
    try { this.ctrl && this.ctrl.abort(); } catch (e) { }
  };
  Job.prototype.elapsed = function () { return (Date.now() - this.t0) / 1000; };
  Job.prototype.stream = function (mock) {
    var self = this;
    var ctrl = this.ctrl = new AbortController();
    var gotResult = false;
    fetch('api/ask' + (mock ? '?mock=1' : ''), {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(this.input), signal: ctrl.signal
    }).then(function (res) {
      if (!res.ok || !res.body) throw new Error('HTTP ' + res.status);
      var reader = res.body.getReader(), dec = new TextDecoder(), buf = '';
      function pump() {
        return reader.read().then(function (r) {
          if (r.done) { if (!gotResult && !self.done) self.backup('ended'); return; }
          buf += dec.decode(r.value, { stream: true });
          var i;
          while ((i = buf.indexOf('\n\n')) >= 0) {
            var chunk = buf.slice(0, i); buf = buf.slice(i + 2);
            chunk.split('\n').forEach(function (line) {
              if (line.indexOf('data:') !== 0 || self.done) return;
              var ev; try { ev = JSON.parse(line.slice(5)); } catch (e) { return; }
              if (ev.type === 'start') self.status(mock ? 'Asking Claude (mock)' : 'Asking Claude', 'asking');
              else if (ev.type === 'search') { self.status('Searching: ' + ev.query, 'search'); self.fire('search', { query: ev.query, fake: false }); }
              else if (ev.type === 'sources') self.fire('sources', { urls: ev.urls || [], fake: false });
              else if (ev.type === 'result') { gotResult = true; self.finish(ev, false); }
              else if (ev.type === 'error') { console.warn('[live] claude error:', ev.text); if (!gotResult) self.backup('error'); }
            });
          }
          if (!self.done) return pump();
        });
      }
      return pump();
    }).catch(function (e) {
      if (self.done) return;
      console.warn('[live] ask failed:', e);
      self.backup('network');
    });
  };
  Job.prototype.finish = function (r, isBackup) {
    if (this.done) return;
    this.done = true;
    this.timers.forEach(clearTimeout);
    try { if (!isBackup) { /* stream already ended */ } else this.ctrl && this.ctrl.abort(); } catch (e) { }
    var out = {
      person: r.person || '', role: r.role || '', why: r.why || '', contact: r.contact || '', contact_url: r.contact_url || '',
      message: r.message || '', love: (!isBackup && r.love) || this.input.love, dream: (!isBackup && r.dream) || this.input.dream,
      backup: !!isBackup, mock: !!r.mock, interest: r.interest || '', elapsed: Math.round(this.elapsed())
    };
    out.url = msgUrl(out);
    try { if (window.DECK && DECK.state) DECK.state.result = out; } catch (e) { }
    this.status(isBackup ? 'Backup: ' + out.person : 'Claude found ' + out.person, 'result');
    this.fire('result', out);
    save(Object.assign({ at: new Date().toISOString() }, out));
  };
  Job.prototype.backup = function (why) {
    var self = this;
    if (this.done || this.backingUp) return;
    this.backingUp = true;
    this.timers.forEach(clearTimeout);
    try { this.ctrl && this.ctrl.abort(); } catch (e) { }
    pickFallback(this.input.love, this.input.dream).then(function (f) {
      if (self.done) return;
      var fb = f || EMERGENCY;
      var label = fb.interest || 'backup';
      self.status('Using backup: ' + label + (why ? ' (' + why + ')' : ''), 'backup');
      // a short fake "search" built from the backup's own sources, so the screen still shows the work
      var srcs = [fb.contact_url].concat(fb.sources || []).filter(Boolean);
      var doms = srcs.map(domainOf).filter(Boolean);
      var qs = [
        (self.input.dream || fb.dream || label) + '',
        (fb.person || '') + ' ' + (fb.role ? fb.role.split(/[,(]/)[0] : ''),
        (fb.person || '') + ' contact'
      ].map(function (q) { return q.trim().split(/\s+/).slice(0, 8).join(' '); });
      var already = why === 'forced' || why === 'signed-out' || why === 'no-server' ? 0 : 1;   // keep it short if we already waited
      var step = already ? 0.9 : 1.6;
      qs.slice(0, already ? 2 : 3).forEach(function (q, i) {
        self.timers.push(setTimeout(function () {
          if (self.done) return;
          self.fire('search', { query: q, fake: true });
          var d = doms[i % Math.max(1, doms.length)];
          if (d) self.timers.push(setTimeout(function () { if (!self.done) self.fire('sources', { urls: ['https://' + d + '/'], fake: true }); }, step * 500));
        }, 200 + i * step * 1000));
      });
      var n = already ? 2 : 3;
      self.timers.push(setTimeout(function () {
        var love = self.input.love, dream = self.input.dream;
        self.finish({
          person: fb.person, role: fb.role, why: fb.why, contact: fb.contact, contact_url: fb.contact_url, interest: fb.interest,
          message: fill(fb.message, love, dream)
        }, true);
      }, 200 + n * step * 1000 + 400));
    });
  };

  var LIVE = {
    mock: false,
    ask: function (input, opts) { return new Job(input || {}, opts); },
    health: health,
    get lastHealth() { return lastHealth; },
    pickFallback: function (l, d) { return pickFallback(l, d).then(function (f) { return f || EMERGENCY; }); },
    fallbacks: fallbacks,
    save: save, msgUrl: msgUrl, qrSvg: qrSvg, ensureQR: ensureQR
  };
  window.LIVE = LIVE;
  health(false);
})();
