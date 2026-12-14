/* msg-url.js : links + QR codes for the student "ask" letters.
 *
 *   MSGURL(obj)  -> 'https://ryrycd.github.io/m/#' + base64url(UTF-8 JSON of obj)
 *       obj = { p: person, r: role, c: contact label, u: contact url, m: message, l: love, d: dream }
 *       Empty / null fields are dropped so the QR stays small. UTF-8 safe (Águilas, ñ, emoji).
 *   MSGURL.decode(hashOrUrl) -> obj or null   (same format; used by ryrycd.github.io/m/)
 *   MSGURL.b64url(str) / MSGURL.unb64url(str) -> helpers
 *
 *   QRSVG(text, {ecl:'M', margin:4, color:'#000', size:null}) -> '<svg ...>' string
 *       Black modules on a transparent background, one <path>, crisp edges, viewBox in module units.
 *       Needs vendor/qrcode.js (qrcode-generator by Kazuhiko Arase, MIT) loaded first.
 *       ecl: 'L' | 'M' | 'Q' | 'H'. margin = quiet zone in modules (4 is the QR standard).
 */
(function (root) {
  'use strict';
  var BASE = 'https://ryrycd.github.io/m/#';

  function b64url(str) {
    var bytes = new TextEncoder().encode(String(str));
    var bin = '';
    for (var i = 0; i < bytes.length; i += 0x8000) {
      bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
    }
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function unb64url(s) {
    s = String(s).replace(/-/g, '+').replace(/_/g, '/').replace(/[^A-Za-z0-9+/]/g, '');
    while (s.length % 4) s += '=';
    var bin = atob(s);
    var bytes = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder('utf-8', { fatal: true }).decode(bytes);
  }

  function clean(obj) {
    var out = {};
    ['p', 'r', 'c', 'u', 'm', 'l', 'd'].forEach(function (k) {
      if (obj && obj[k] != null && String(obj[k]).trim() !== '') out[k] = String(obj[k]);
    });
    // keep any extra keys a caller adds, too
    if (obj) Object.keys(obj).forEach(function (k) {
      if (!(k in out) && obj[k] != null && String(obj[k]).trim() !== '') out[k] = obj[k];
    });
    return out;
  }

  function MSGURL(obj) {
    return BASE + b64url(JSON.stringify(clean(obj)));
  }
  MSGURL.BASE = BASE;
  MSGURL.b64url = b64url;
  MSGURL.unb64url = unb64url;
  MSGURL.decode = function (hashOrUrl) {
    try {
      var s = String(hashOrUrl || '');
      var i = s.indexOf('#');
      if (i >= 0) s = s.slice(i + 1);
      if (!s) return null;
      var o = JSON.parse(unb64url(s));
      return o && typeof o === 'object' ? o : null;
    } catch (e) { return null; }
  };

  function QRSVG(text, opts) {
    opts = opts || {};
    var ecl = opts.ecl || 'M';
    var margin = opts.margin == null ? 4 : opts.margin;
    var color = opts.color || '#000';
    var lib = root.qrcode;
    if (!lib) throw new Error('QRSVG: vendor/qrcode.js is not loaded');
    // byte mode with UTF-8 so non-ASCII text encodes correctly (URLs are ASCII anyway)
    var prev = lib.stringToBytes;
    lib.stringToBytes = lib.stringToBytesFuncs['UTF-8'];
    var qr;
    try {
      qr = lib(0, ecl);
      qr.addData(String(text), 'Byte');
      qr.make();
    } finally { lib.stringToBytes = prev; }
    var n = qr.getModuleCount();
    var total = n + margin * 2;
    var d = '';
    for (var r = 0; r < n; r++) {
      var c = 0;
      while (c < n) {
        if (qr.isDark(r, c)) {
          var start = c;
          while (c < n && qr.isDark(r, c)) c++;
          d += 'M' + (start + margin) + ' ' + (r + margin) + 'h' + (c - start) + 'v1h-' + (c - start) + 'z';
        } else c++;
      }
    }
    var size = opts.size ? ' width="' + opts.size + '" height="' + opts.size + '"' : '';
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + total + ' ' + total + '"' + size +
      ' shape-rendering="crispEdges" data-modules="' + n + '"><path fill="' + color + '" d="' + d + '"/></svg>';
  }

  root.MSGURL = MSGURL;
  root.QRSVG = QRSVG;
})(typeof window !== 'undefined' ? window : globalThis);
