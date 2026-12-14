/* listen.js : hands-free listening through Chrome's Web Speech API.
 *
 *   LISTEN.start('words')      scene 03: every answer Ryan repeats -> DECK.emit('love', {text, src:'mic'})
 *   LISTEN.start('volunteer')  scene 16: "so you love X" / "your craziest dream is Y" -> DECK.emit('volunteer', {love, dream, partial, src:'mic'})
 *   LISTEN.stop()
 *   LISTEN.active              true while listening
 *   LISTEN.parseWords(text) / LISTEN.parseVolunteer(text) are exposed for testing.
 *
 * Also emits DECK.emit('listening', {on, mode}) and DECK.emit('heard', {text, final}).
 * A small red dot sits in the top-right of #stage while it is on. Nothing happens (quietly) if the API is missing.
 *
 * PHONE MIC: the phone remote can do the hearing instead (Ryan may be far from the laptop). remote-link.js passes its words to
 *   LISTEN.remote(text, final) and its heartbeat to LISTEN.phone(on). While the phone is heard from (8 s window) the laptop
 *   recognizer is paused, so nothing is counted twice; if the phone goes quiet, the laptop takes over again within a second.
 */
(function () {
  'use strict';
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  var emit = function (n, d) { try { if (window.DECK && typeof DECK.emit === 'function') DECK.emit(n, d); } catch (e) { } };

  /* ---------------- word parsing (scene 03) ---------------- */
  var FILLER = ['okay', 'ok', 'so', 'yeah', 'yes', 'yep', 'um', 'uh', 'umm', 'uhh', 'hmm', 'oh', 'ah', 'alright', 'all right',
    'right', 'great', 'nice', 'cool', 'awesome', 'love it', 'i love', 'you love', 'we love', 'they love', 'love', 'loves',
    'got it', 'good', 'perfect', 'amazing', 'wow', 'another', 'next', 'someone', 'somebody', 'and', 'also', 'the', 'a', 'an',
    'i like', 'you like', 'like', 'doing', 'is', 'it\'s', 'its', 'that\'s', 'thats', 'one', 'more', 'please', 'over there',
    'what else', 'who else', 'anyone else', 'thank you', 'thanks'];
  // phrases that mean Ryan is talking, not repeating an answer
  var NOT_ANSWER = /\b(anything|could be|for example|shout it|i'll repeat|i will repeat|screen can hear|hold on|coming back|before i tell|hear about you|your pitch|project for|what do you|actually love|not talking|class)\b/i;
  // single-word interests, so "football music drawing" (no pauses) still splits into three tickets
  var VOCAB = ('football soccer futbol fútbol basketball volleyball tennis padel pádel golf rugby hockey baseball swimming surfing skiing ' +
    'snowboarding skating skateboarding climbing running boxing karate judo taekwondo cycling biking gym fitness dance dancing ballet ' +
    'music singing guitar piano drums violin rap djing drawing painting art photography film films movies cinema theater theatre acting ' +
    'writing reading poetry books gaming games videogames minecraft fortnite chess cooking baking food eating travel traveling travelling ' +
    'fashion design makeup science math maths physics chemistry biology coding programming robotics engineering computers tech technology ' +
    'business money investing crypto economics history politics law medicine animals dogs cats horses nature hiking camping fishing ' +
    'sleeping friends family anime manga kpop k-pop cars f1 formula1 motorsport sports space astronomy architecture languages ' +
    'psychology volunteering teaching youtube tiktok instagram editing streaming netflix shopping sneakers cars motorcycles').split(' ');
  var VSET = {}; VOCAB.forEach(function (w) { VSET[w] = 1; });
  var BIGRAMS = ['video games', 'rock climbing', 'ice skating', 'horse riding', 'table tennis', 'formula one', 'formula 1',
    'fashion design', 'graphic design', 'interior design', 'game design', 'social media', 'real estate', 'martial arts',
    'hanging out', 'playing guitar', 'playing piano', 'making music', 'computer science', 'film making', 'k pop', 'mountain biking',
    'scuba diving', 'figure skating', 'water polo', 'field hockey', 'track and field', 'stand up comedy', 'content creation'];

  function norm(s) {
    return String(s || '').replace(/[“”"¿?¡!.;:()]/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function stripFillers(s) {
    var t = ' ' + s + ' ', prev;
    do {
      prev = t;
      FILLER.forEach(function (f) {
        var re = new RegExp('^\\s*' + f.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s+', 'i');
        t = t.replace(re, ' ');
        var re2 = new RegExp('\\s+' + f.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s*$', 'i');
        t = t.replace(re2, ' ');
      });
      t = ' ' + t.trim() + ' ';
    } while (t !== prev && t.trim());
    return t.trim();
  }
  function splitRun(orig) {
    // group a run of words with no separators into 1-3 word items
    var out = [], i = 0, tokens = orig.map(function (w) { return w.toLowerCase(); });
    var keep = function (a, b) { return orig.slice(a, b).join(' '); };
    while (i < tokens.length) {
      var two = tokens.slice(i, i + 2).join(' '), three = tokens.slice(i, i + 3).join(' ');
      if (BIGRAMS.indexOf(three) >= 0) { out.push(keep(i, i + 3)); i += 3; continue; }
      if (BIGRAMS.indexOf(two) >= 0) { out.push(keep(i, i + 2)); i += 2; continue; }
      if (/ing$/.test(tokens[i]) && !VSET[tokens[i]] && tokens[i + 1]) { out.push(keep(i, i + 2)); i += 2; continue; }   // "making films"
      if (VSET[tokens[i]]) { out.push(orig[i]); i++; continue; }
      // unknown word: keep it with following unknown words (max 3), e.g. "colo colo", "marine biology"
      var j = i + 1;
      while (j < tokens.length && j - i < 3 && !VSET[tokens[j]]) j++;
      if (j < tokens.length && j - i < 3 && VSET[tokens[j]] && !VSET[tokens[i]]) { j++; }   // "marine biology"
      out.push(keep(i, j)); i = j;
    }
    return out;
  }
  function parseWords(text) {
    var s = norm(text);
    if (!s || NOT_ANSWER.test(s)) return [];
    var words = s.toLowerCase().split(' ');
    var vocabHits = words.filter(function (w) { return VSET[w]; }).length;
    // a long sentence with few interest words is Ryan talking, not an answer
    if (words.length > 6 && vocabHits < words.length / 2) return [];
    var parts = s.split(/\s*,\s*|\s+and\s+|\s+y\s+|\s+or\s+|\s+&\s+|\s+plus\s+/);
    var out = [];
    parts.forEach(function (p) {
      p = stripFillers(p);
      if (!p) return;
      var toks = p.split(' ').filter(Boolean);
      var lt = toks.map(function (w) { return w.toLowerCase(); });
      if (toks.length <= 3 && (toks.length === 1 || BIGRAMS.indexOf(lt.join(' ')) >= 0 || lt.filter(function (w) { return VSET[w]; }).length < 2)) {
        out.push(toks.join(' '));
      } else {
        splitRun(toks).forEach(function (x) { x = stripFillers(x); if (x) out.push(x); });
      }
    });
    return out.filter(function (w) { return w.length > 1 && w.split(' ').length <= 3; });
  }

  /* ---------------- volunteer parsing (scene 16) ---------------- */
  var LOVE_RE = /\b(?:so\s+)?(?:you|u|ya|he|she)\s+(?:really\s+)?(?:love|loves|like|likes|lav|laugh)\s+(.+)$/i;
  var DREAM_RE = /\b(?:dream|dreams|stream|drink|dreamt?)\s*(?:is|was|would be|'s|s|will be|it's|its)\s+(.+)$/i;
  var LOVE_STOP = /\s+(?:and|so|what|if|but|right|okay|ok|now|cool|nice|great|awesome|yeah|perfect)\b.*$/i;
  // speech recognition mishears Chilean names (Colo-Colo comes out as "Coca-Cola")
  function fixNames(s) {
    return s.replace(/\b(?:coca|cola|kolo|colo|polo)[\s-]*(?:cola|colo|kolo)\b/gi, 'Colo-Colo');
  }
  function cleanAnswer(s, maxWords) {
    s = fixNames(norm(s)).replace(/^(?:um|uh|like)\s+/i, '');
    var w = s.split(' ').filter(Boolean).slice(0, maxWords);
    return w.join(' ').replace(/\s+(?:um|uh|okay|ok|right|yeah)$/i, '').trim();
  }
  // where the volunteer's answer ends and Ryan starts talking again ("…Olympics. And you know what, this is exactly…")
  var DREAM_STOP = /\s+(?:and\s+)?(?:you\s+know|this\s+is|that\s+is|that's|thats|it's\s+(?:amazing|great|awesome)|okay|ok|alright|all\s+right|right|cool|nice|wow|amazing|awesome|great|perfect|beautiful|incredible|exactly|love\s+(?:it|that)|i\s+love|thank\s+you|thanks|so\s+let's|let's|let\s+us|claude|everybody|everyone|guys|yes|yeah)\b.*$/i;
  function parseVolunteer(text) {
    var s = norm(text), out = {};
    var d = s.match(DREAM_RE);
    if (d) {
      var dream = cleanAnswer(d[1], 24).replace(DREAM_STOP, '');
      dream = dream.split(' ').slice(0, 10).join(' ').replace(/\s+(?:and|so|but|or|the|a|to|um|uh)$/i, '');
      if (dream && !/^(?:to\s*)?$/i.test(dream) && !/^(?:come on|i need)/i.test(dream)) out.dream = dream;
      s = s.slice(0, d.index);
    }
    var l = s.match(LOVE_RE);
    if (l) {
      var love = l[1].replace(LOVE_STOP, '');
      love = stripFillers(cleanAnswer(love, 5));
      if (love && !/\b(i need|volunteer|crazy dream|craziest|remember|told me|things)\b/i.test(love) && love.split(' ').length <= 4) out.love = love;
    }
    return out;
  }

  /* ---------------- red dot ---------------- */
  var dot = null, cap = null;
  function ui(on) {
    var host = document.getElementById('stage');
    if (!host) return;
    if (!dot) {
      var st = document.createElement('style');
      st.textContent = '.lsn-dot{position:absolute;right:34px;top:30px;width:22px;height:22px;border-radius:50%;background:#D33A2C;z-index:9000;' +
        'box-shadow:0 0 0 0 rgba(211,58,44,.55);opacity:0;transform:scale(.4);transition:opacity .35s,transform .35s cubic-bezier(.3,1.6,.5,1);pointer-events:none}' +
        '.lsn-dot.on{opacity:1;transform:scale(1);animation:lsnPulse 1.6s ease-out infinite}' +
        '.lsn-dot.hot{background:#ff4a38}' +
        '@keyframes lsnPulse{0%{box-shadow:0 0 0 0 rgba(211,58,44,.5)}100%{box-shadow:0 0 0 22px rgba(211,58,44,0)}}' +
        '.lsn-cap{position:absolute;right:66px;top:30px;max-width:900px;font:500 16px/22px Inter,sans-serif;color:#8E8574;z-index:9000;' +
        'text-align:right;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;opacity:0;transition:opacity .3s;pointer-events:none}';
      document.head.appendChild(st);
      dot = document.createElement('div'); dot.className = 'lsn-dot'; host.appendChild(dot);
      cap = document.createElement('div'); cap.className = 'lsn-cap'; host.appendChild(cap);
    }
    dot.classList.toggle('on', !!on);
    if (!on) cap.style.opacity = 0;
  }
  var capT = null;
  function caption(text) {
    if (!cap) return;
    // the transcript only shows when the HUD (P) is open, so students never see it
    var hud = document.getElementById('hud');
    if (!hud || hud.style.display !== 'block') { cap.style.opacity = 0; return; }
    cap.textContent = text; cap.style.opacity = 1;
    clearTimeout(capT); capT = setTimeout(function () { cap.style.opacity = 0; }, 3500);
  }

  /* ---------------- recognizer ---------------- */
  var rec = null, mode = null, active = false, denied = false, restartT = null, backoff = 250;
  var vol = { love: '', dream: '' }, lastEmitted = '';
  var seenFinal = {};

  function handleFinal(text) {
    emit('heard', { text: text, final: true });
    if (mode === 'words') {
      var items = parseWords(text);
      items.forEach(function (w) {
        var k = w.toLowerCase();
        var now = Date.now();
        if (seenFinal[k] && now - seenFinal[k] < 4000) return;   // the same word twice in a row is one answer
        seenFinal[k] = now;
        emit('love', { text: w, src: 'mic' });
      });
    } else if (mode === 'volunteer') {
      var now = Date.now(), prev = lastVolFinal && now - lastVolFinal.t < 12000 ? lastVolFinal.s : '';
      lastVolFinal = { t: now, s: text };
      volunteer(text, false, prev);
    }
  }
  var lastVolFinal = null;
  var LOVE_LEAD = /\b(?:you|u|ya)\s+(?:really\s+)?(?:love|loves|like|likes)\s*$/i;
  var DREAM_LEAD = /\b(?:dream|dreams)\s*(?:is|was|would be|'s|will be)?\s*$/i;
  function volunteer(text, partial, prev) {
    var p = parseVolunteer(text);
    if (prev === undefined) prev = lastVolFinal && Date.now() - lastVolFinal.t < 12000 && lastVolFinal.s !== text ? lastVolFinal.s : '';
    if (prev) {   // a pause cut the sentence in two: read the two halves together, only for the half that was cut
      var pn = norm(prev);
      if (!p.love && LOVE_LEAD.test(pn)) { var q1 = parseVolunteer(pn + ' ' + text); if (q1.love) p.love = q1.love; }
      if (!p.dream && DREAM_LEAD.test(pn)) { var q2 = parseVolunteer(pn + ' ' + text); if (q2.dream) p.dream = q2.dream; }
    }
    var changed = false;
    if (p.love && p.love !== vol.love && !(vol.loveLocked && p.love.length > vol.love.length && p.love.indexOf(vol.love) === 0)) { vol.love = p.love; changed = true; }
    // once a final (a pause) has the dream, it only changes if the dream is asked again, never by growing longer
    if (p.dream && p.dream !== vol.dream && !(vol.dreamLocked && p.dream.indexOf(vol.dream) === 0)) { vol.dream = p.dream; changed = true; }
    if (!partial && p.dream) vol.dreamLocked = true;
    if (!partial && p.love) vol.loveLocked = true;
    if (!changed && partial) return;
    if (!p.love && !p.dream) return;
    var key = vol.love + '|' + vol.dream + '|' + partial;
    if (key === lastEmitted) return;
    lastEmitted = key;
    emit('volunteer', { love: vol.love, dream: vol.dream, partial: !!partial, src: 'mic' });
  }

  function build() {
    var r = new SR();
    r.continuous = true; r.interimResults = true; r.lang = 'en-US'; r.maxAlternatives = 1;
    r.onresult = function (e) {
      backoff = 250;
      if (dot) { dot.classList.add('hot'); setTimeout(function () { dot && dot.classList.remove('hot'); }, 160); }
      for (var i = e.resultIndex; i < e.results.length; i++) {
        var res = e.results[i], text = res[0] && res[0].transcript || '';
        if (!text.trim()) continue;
        caption(text.trim());
        if (res.isFinal) handleFinal(text.trim());
        else {
          emit('heard', { text: text.trim(), final: false });
          if (mode === 'volunteer') volunteer(text, true);
        }
      }
    };
    r.onerror = function (e) {
      var err = e && e.error;
      if (err === 'not-allowed' || err === 'service-not-allowed') {
        denied = true;
        console.warn('[listen] microphone not allowed:', err);
        // the laptop mic is blocked, but the deck keeps listening: the phone mic (or typed words) still come in
        emit('listening', { on: true, mode: mode, laptop: 'blocked', error: err });
      } else if (err === 'network' || err === 'audio-capture') {
        backoff = Math.min(4000, backoff * 2);
      }
    };
    r.onend = function () {
      if (!active || denied) return;
      clearTimeout(restartT);
      restartT = setTimeout(startRec, backoff);
    };
    return r;
  }
  /* ---------------- phone mic ---------------- */
  var phoneUntil = 0;
  function phoneOn() { return Date.now() < phoneUntil; }
  function laptopPause() {
    clearTimeout(restartT);
    if (rec) { var r = rec; rec = null; try { r.onend = null; r.abort(); } catch (e) { } }
  }
  function remoteHeard(text, final) {
    if (!active) return false;
    text = String(text || '').replace(/\s+/g, ' ').trim();
    if (!text) return false;
    phoneUntil = Date.now() + 8000;
    if (rec) laptopPause();
    if (dot) { dot.classList.add('hot'); setTimeout(function () { dot && dot.classList.remove('hot'); }, 160); }
    caption('phone: ' + text);
    if (final) handleFinal(text);
    else {
      emit('heard', { text: text, final: false, src: 'phone' });
      if (mode === 'volunteer') volunteer(text, true);
    }
    return true;
  }
  // every second: phone listening -> laptop paused; phone quiet for 8 s -> laptop back on
  setInterval(function () {
    if (!active) return;
    if (phoneOn()) { if (rec) laptopPause(); }
    else if (!rec && SR && !denied) { clearTimeout(restartT); startRec(); }
  }, 1000);

  function startRec() {
    if (!active || denied || phoneOn() || !SR) return;
    try { rec = rec || build(); rec.start(); }
    catch (e) {
      // "already started" is fine; anything else: rebuild and retry
      if (!/already started/i.test(String(e && e.message))) {
        try { rec && rec.abort(); } catch (x) { }
        rec = null;
        clearTimeout(restartT); restartT = setTimeout(startRec, Math.min(4000, backoff *= 2));
      }
    }
  }

  var LISTEN = {
    get active() { return active; },
    get mode() { return mode; },
    supported: !!SR,
    start: function (m) {
      m = m || 'words';
      if (m !== mode) { vol = { love: '', dream: '' }; lastEmitted = ''; seenFinal = {}; lastVolFinal = null; }
      mode = m;
      if (active) { emit('listening', { on: true, mode: mode }); return; }
      active = true; denied = false; backoff = 250;
      ui(true);
      emit('listening', { on: true, mode: mode });
      if (!SR) console.warn('[listen] Web Speech API missing on this computer: the phone mic, the remote or the L / V keys still work');
      startRec();
    },
    stop: function () {
      var was = active;
      active = false; clearTimeout(restartT);
      try { rec && rec.abort(); } catch (e) { }
      rec = null;
      ui(false);
      if (was) emit('listening', { on: false, mode: mode });
      mode = null;
    },
    /* clear what the volunteer parser has captured (remote "Redo") */
    resetVolunteer: function () { vol = { love: '', dream: '' }; lastEmitted = ''; lastVolFinal = null; },
    /* the phone remote's microphone (see remote-link.js 'hear' / 'mic') */
    remote: remoteHeard,
    phone: function (on) { phoneUntil = on ? Date.now() + 8000 : 0; if (on && rec) laptopPause(); },
    get phoneActive() { return phoneOn(); },
    get laptopActive() { return !!rec && active; },
    /* test hook: feed text as if it was heard */
    feed: function (text, final) { if (final === false) { if (mode === 'volunteer') volunteer(text, true); } else handleFinal(text); },
    parseWords: parseWords,
    parseVolunteer: parseVolunteer
  };
  window.LISTEN = LISTEN;

  // stop listening if the deck is reset
  (function hook(n) {
    if (window.DECK && typeof DECK.on === 'function') {
      DECK.on('reset', function () { LISTEN.stop(); });
      DECK.on('live-redo', function () { LISTEN.resetVolunteer(); });
    } else if (n < 40) setTimeout(function () { hook(n + 1); }, 250);
  })(0);
})();
