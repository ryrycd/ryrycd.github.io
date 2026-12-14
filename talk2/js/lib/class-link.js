/* class-link.js : the students' laptop channel (they have laptops, not phones).
 *
 * Students open ryrycd.github.io/ask on their laptops. That page and this deck talk over the same public MQTT brokers
 * as the phone remote, but on a SEPARATE public topic, so the student page never learns the remote's room and can't
 * drive the deck.
 *
 *   deck -> laptops (retained, so a page opened later still gets it):
 *       {t:'pub', s:<scene index>, items:[{p,r,c,u,m,l,d,at,b}, ...newest first, max 8]}
 *       items = the live-Claude results of today's sessions (p person, r role, c contact label, u contact url,
 *       m message, l love, d dream, at ms, b 1 = backup). Also posted (cached) to ntfy as a fallback for school
 *       networks that block the MQTT ports.
 *   laptops -> deck:
 *       {t:'done', id}   a student finished their ask. Only counted (never shown): DECK.emit('asked', {n}).
 *
 *   CLASS.publishLive(result, vol)   called by scene 16 when a result (live or backup) shows
 *   CLASS.count()                    asks written this session (reset when the deck goes back before scene 16)
 *   Reset show clears today's items (and the retained copy), so each class only sees its own volunteer's message.
 *   ?ask=<topic> overrides the topic (tests). ?noask turns this off.
 */
(function () {
  'use strict';
  var Q = new URLSearchParams(location.search);
  if (window.CLASS || Q.has('norelay') || Q.has('noask') || !window.__JARelay) return;
  var TOPIC = Q.get('ask') || 'nido-ask-Hq3v8ZkT2m';
  var KEY = 'ja-ask-items:' + TOPIC, DAY = 14 * 3600 * 1000;
  var items = [];
  try { items = JSON.parse(localStorage.getItem(KEY) || '[]') || []; } catch (e) { items = []; }
  var scene = -1, ids = {}, n = 0, lastBump = 0;

  function fresh() { var now = Date.now(); items = items.filter(function (x) { return x && now - (x.at || 0) < DAY; }).slice(0, 8); }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(items)); } catch (e) { } }
  function msg() { fresh(); return { f: 'd', t: 'pub', s: scene, items: items }; }
  function send(withNtfy) { try { relay.send(msg(), withNtfy ? 'both' : 'mqttOnly', true); } catch (e) { } }

  var relay = window.__JARelay('d', TOPIC, onMsg, function () { }, { noSse: true });
  var sentOnce = false;
  function onMsg(m) {
    if (!m || m.t !== 'done' || !m.id) return;
    var id = String(m.id).slice(0, 40);
    if (ids[id]) return;
    ids[id] = 1;
    if (n >= 300) return;
    n++;
    var d = window.DECK; if (d && typeof d.emit === 'function') d.emit('asked', { n: n });
  }
  // keep the retained copy on every broker (one may have been down when a result was published)
  setInterval(function () { if (relay.mask()) { send(false); sentOnce = true; } }, 30000);
  setTimeout(function () { if (relay.mask() && !sentOnce) send(false); }, 4000);

  function hook() {
    var d = window.DECK;
    if (!d || typeof d.on !== 'function') { setTimeout(hook, 300); return; }
    // Reset show (Home / the phone's Reset button): the next class starts clean, and a test run leaves nothing behind.
    // (Each student's own laptop keeps any message it already showed.)
    d.on('reset', function () { items = []; save(); ids = {}; n = 0; scene = -1; send(true); });
    d.on('state', function (e) {
      if (!e || typeof e.scene !== 'number') return;
      if (e.sceneName && /standby/i.test(e.sceneName)) { if (scene !== -1) { scene = -1; ids = {}; n = 0; send(false); } return; }
      if (e.scene < 15 && n) { ids = {}; n = 0; }
      if (e.scene !== scene) { scene = e.scene; send(false); }
    });
  }
  hook();

  window.CLASS = {
    topic: TOPIC,
    count: function () { return n; },
    items: function () { fresh(); return items.slice(); },
    publishLive: function (r, vol) {
      if (!r) return;
      var it = { p: r.person || '', r: r.role || '', c: r.contact || '', u: r.contact_url || '', m: r.message || '',
        l: (vol && vol.love) || r.love || '', d: (vol && vol.dream) || r.dream || '', at: Date.now(), b: r.backup ? 1 : 0 };
      if (!it.p && !it.m) return;
      if (items[0] && items[0].p === it.p && items[0].m === it.m && Date.now() - items[0].at < 600000) return;
      items.unshift(it); fresh(); save(); send(true);
    },
    _test: { onMsg: onMsg, msg: msg, relay: function () { return relay; } }
  };
})();
