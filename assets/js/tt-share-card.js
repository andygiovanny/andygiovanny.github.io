/* tt-share-card.js — the unlock "trading card" a visitor can share (2026-12-29).
   Loaded only when someone presses Share on a duck unlock card, so it costs
   nothing on page load. Draws a still PNG in the browser; nothing is uploaded.
   GA4: duck_share {tool: duck id, source: 'unlock_card',
                    mode: open | share | copy | download}
   (registered params only). */
(function () {
  'use strict';

  var W = 1080, H = 1350;
  var FONT = '"Baloo Tammudu","Segoe UI",system-ui,sans-serif';
  var TIER_COLOR = { common: '#5FA46A', rare: '#4A7FA5', epic: '#8E6BB8', legendary: '#D99A2B' };

  function track(id, mode) {
    try { if (window.TTEvent) window.TTEvent('duck_share', { tool: id, source: 'unlock_card', mode: mode }); } catch (e) {}
  }

  function loadImage(src) {
    return new Promise(function (ok, fail) {
      var im = new Image();
      im.onload = function () { ok(im); };
      im.onerror = fail;
      im.src = src;
    });
  }

  function duration(sec) {
    var min = Math.max(1, Math.round(sec / 60));
    if (min < 60) return min + ' min';
    var h = Math.floor(min / 60), m = min % 60;
    return h + ' h' + (m ? ' ' + m + ' min' : '');
  }

  /* only what was really recorded for this unlock */
  function facts(id, entry) {
    var U = window.TTMascotUnlocks;
    var out = { tier: (U && U.tierOf(id)) || 'common', goal: '', focus: null, tasks: [] };
    if (U && U.reqLabel) out.goal = (U.reqLabel(id) || '').replace(' (all time)', '');
    if (entry && entry.focusSec >= 60) out.focus = duration(entry.focusSec);
    if (entry && entry.tasks) out.tasks = entry.tasks.filter(Boolean);
    return out;
  }

  function roundRect(c, x, y, w, h, r) {
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r);
    c.closePath();
  }
  function fit(c, text, max) {
    if (c.measureText(text).width <= max) return text;
    var chars = Array.from(text);
    while (chars.length && c.measureText(chars.join('') + '…').width > max) chars.pop();
    return chars.join('') + '…';
  }

  function draw(canvas, item, f, art, showTasks) {
    var c = canvas.getContext('2d');
    var color = TIER_COLOR[f.tier] || TIER_COLOR.common;
    canvas.width = W; canvas.height = H;

    c.fillStyle = color; roundRect(c, 0, 0, W, H, 56); c.fill();
    c.fillStyle = '#FBF3E4'; roundRect(c, 30, 30, W - 60, H - 60, 36); c.fill();

    /* header: name + rarity */
    c.textBaseline = 'alphabetic';
    c.textAlign = 'right';
    c.font = '700 30px ' + FONT;
    var tier = f.tier.toUpperCase();
    var pill = c.measureText(tier).width + 44;
    c.fillStyle = color; roundRect(c, W - 70 - pill, 74, pill, 52, 26); c.fill();
    c.fillStyle = '#fff'; c.fillText(tier, W - 92, 111);
    c.textAlign = 'left';
    c.fillStyle = '#58240E';
    var size = 68;
    do { c.font = '800 ' + size + 'px ' + FONT; size -= 2; }
    while (size > 40 && c.measureText(item.label).width > W - 160 - pill);
    c.fillText(fit(c, item.label, W - 160 - pill), 70, 124);

    /* the duck: shrinks when there are task names to fit underneath */
    var names = showTasks ? f.tasks.slice(0, 3) : [];
    var artH = names.length ? 640 : (f.focus || f.tasks.length) ? 760 : 960;
    c.fillStyle = '#fff'; roundRect(c, 70, 160, W - 140, artH, 28); c.fill();
    if (art) {
      var k = Math.min((W - 180) / art.naturalWidth, (artH - 40) / art.naturalHeight);
      var aw = art.naturalWidth * k, ah = art.naturalHeight * k;
      c.drawImage(art, (W - aw) / 2, 160 + (artH - ah) / 2, aw, ah);
    }
    c.lineWidth = 6; c.strokeStyle = color; roundRect(c, 70, 160, W - 140, artH, 28); c.stroke();

    var y = 160 + artH + 74;
    function row(label, value) {
      c.textAlign = 'left'; c.fillStyle = '#8C5A3E'; c.font = '600 38px ' + FONT;
      c.fillText(label, 80, y);
      c.textAlign = 'right'; c.fillStyle = '#58240E'; c.font = '800 46px ' + FONT;
      c.fillText(value, W - 80, y);
      c.fillStyle = 'rgba(140,90,62,.18)'; c.fillRect(70, y + 22, W - 140, 3);
      y += 84;
    }
    if (f.focus) row('Time focused', f.focus);
    if (f.tasks.length) row('Tasks finished', String(f.tasks.length));
    if (names.length) {
      c.textAlign = 'left'; c.fillStyle = '#58240E'; c.font = '600 34px ' + FONT;
      names.forEach(function (n) {
        c.fillText('✓ ' + fit(c, n, W - 220), 90, y - 14);
        y += 46;
      });
      if (f.tasks.length > names.length) {
        c.fillStyle = '#8C5A3E';
        c.fillText('+ ' + (f.tasks.length - names.length) + ' more', 126, y - 14);
        y += 46;
      }
    }

    /* footer */
    c.textAlign = 'center';
    if (f.goal) {
      c.fillStyle = '#8C5A3E'; c.font = '600 32px ' + FONT;
      c.fillText(fit(c, 'Unlocked by: ' + f.goal, W - 140), W / 2, H - 128);
    }
    c.fillStyle = '#DE4B3A'; c.font = '800 46px ' + FONT;
    c.fillText('tomatotimers.com', W / 2, H - 66);
  }

  var overlay = null, lastFocus = null;
  function close() {
    if (!overlay) return;
    overlay.remove(); overlay = null;
    document.removeEventListener('keydown', onKey);
    if (lastFocus && lastFocus.isConnected) lastFocus.focus();
  }
  function onKey(e) { if (e.key === 'Escape') close(); }

  function injectCss() {
    if (document.getElementById('tts-css')) return;
    var s = document.createElement('style');
    s.id = 'tts-css';
    s.textContent =
      '#tts-overlay{position:fixed;inset:0;z-index:4100;background:rgba(60,30,20,.55);display:flex;' +
        'align-items:center;justify-content:center;padding:14px;box-sizing:border-box;}' +
      '#tts-box{position:relative;background:#FBF3E4;color:#58240E;border:2px solid #E2D0AF;border-radius:16px;' +
        'width:min(390px,100%);max-height:100%;overflow-y:auto;padding:14px;box-sizing:border-box;text-align:center;' +
        'font-family:' + FONT + ';}' +
      'html.theme-dark #tts-box,body.theme-dark #tts-box{background:#1f1813;color:#E8D9B8;border-color:#3a2d20;}' +
      '#tts-box h3{margin:0 24px 10px;font-size:17px;}' +
      '#tts-box .tts-x{position:absolute;right:10px;top:8px;background:none;border:none;color:inherit;font-size:20px;cursor:pointer;}' +
      '#tts-box img{display:block;margin:0 auto;max-width:100%;max-height:56vh;border-radius:16px;}' +
      '#tts-box label{display:flex;gap:6px;justify-content:center;align-items:center;font-size:13px;margin:10px 0 0;}' +
      '#tts-box .tts-acts{display:flex;gap:8px;margin-top:12px;}' +
      '#tts-box .tts-btn{flex:1;height:38px;border-radius:50px;border:2px solid #DE4B3A;background:#DE4B3A;color:#fff;' +
        'font-family:inherit;font-size:13.5px;font-weight:700;cursor:pointer;}' +
      '#tts-box .tts-btn.ghost{background:transparent;color:#DE4B3A;}' +
      '#tts-box .tts-btn:disabled{opacity:.5;cursor:default;}' +
      'html.theme-dark #tts-box .tts-btn,body.theme-dark #tts-box .tts-btn{border-color:#E0A458;background:#E0A458;color:#241b14;}' +
      'html.theme-dark #tts-box .tts-btn.ghost,body.theme-dark #tts-box .tts-btn.ghost{background:transparent;color:#E0A458;}' +
      '#tts-box .tts-note{font-size:12.5px;min-height:18px;margin:8px 0 0;}';
    document.head.appendChild(s);
  }

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  function open(id, item, entry) {
    close();
    injectCss();
    track(id, 'open');
    lastFocus = document.activeElement;
    var f = facts(id, entry);
    var showTasks = true, art = null, blob = null, turn = 0;

    overlay = el('div'); overlay.id = 'tts-overlay';
    var box = el('div'); box.id = 'tts-box';
    box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-label', 'Share your duck');
    var x = el('button', 'tts-x', '×'); x.type = 'button'; x.setAttribute('aria-label', 'Close');
    x.addEventListener('click', close);
    box.appendChild(x);
    box.appendChild(el('h3', null, 'Share your duck'));
    var preview = el('img'); preview.alt = 'Trading card for ' + item.label; preview.style.display = 'none';
    box.appendChild(preview);
    var note = el('p', 'tts-note', 'Making your card…');

    if (f.tasks.length) {
      var lab = el('label');
      var cb = el('input'); cb.type = 'checkbox'; cb.checked = true;
      cb.addEventListener('change', function () { showTasks = cb.checked; render(); });
      lab.appendChild(cb); lab.appendChild(el('span', null, 'Show my task names'));
      box.appendChild(lab);
    }

    var acts = el('div', 'tts-acts');
    var buttons = [];
    function button(text, ghost, fn) {
      var b = el('button', 'tts-btn' + (ghost ? ' ghost' : ''), text);
      b.type = 'button'; b.disabled = true;
      b.addEventListener('click', fn);
      acts.appendChild(b); buttons.push(b);
    }
    var fileName = 'tomato-timer-' + id + '.png';
    function asFile() { return new File([blob], fileName, { type: 'image/png' }); }
    var canShare = false;
    try {
      canShare = !!(navigator.share && navigator.canShare &&
        navigator.canShare({ files: [new File([''], 'a.png', { type: 'image/png' })] }));
    } catch (e) {}

    if (canShare) {
      button('Share', false, function () {
        navigator.share({ files: [asFile()], text: 'I unlocked ' + item.label + ' on tomatotimers.com' })
          .then(function () { track(id, 'share'); })
          .catch(function (e) { if (!e || e.name !== 'AbortError') note.textContent = 'Sharing didn’t work. Try Download.'; });
      });
    } else if (window.ClipboardItem && navigator.clipboard && navigator.clipboard.write) {
      button('Copy image', false, function () {
        navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })])
          .then(function () { note.textContent = 'Copied. Paste it into a chat.'; track(id, 'copy'); })
          .catch(function () { note.textContent = 'Copying didn’t work. Try Download.'; });
      });
    }
    button('Download image', buttons.length > 0, function () {
      var a = el('a');
      a.href = URL.createObjectURL(blob); a.download = fileName;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
      track(id, 'download');
    });
    box.appendChild(acts);
    box.appendChild(note);
    overlay.appendChild(box);
    overlay.addEventListener('click', function (e) { if (e.target === overlay) close(); });
    document.addEventListener('keydown', onKey);
    document.body.appendChild(overlay);
    x.focus();

    var canvas = document.createElement('canvas');
    function render() {
      var mine = ++turn;
      buttons.forEach(function (b) { b.disabled = true; });
      draw(canvas, item, f, art, showTasks);
      canvas.toBlob(function (b) {
        if (mine !== turn || !b) return;
        blob = b;
        var old = preview.src;
        preview.src = URL.createObjectURL(b);
        if (old.indexOf('blob:') === 0) URL.revokeObjectURL(old);
        preview.style.display = '';
        note.textContent = '';
        buttons.forEach(function (btn) { btn.disabled = false; });
      }, 'image/png');
    }
    var fonts = document.fonts && document.fonts.load
      ? document.fonts.load('800 68px "Baloo Tammudu"').catch(function () {})
      : null;
    /* the full-size art (first frame); the small thumbnail if it can't load */
    Promise.all([loadImage(item.file).catch(function () { return loadImage(item.thumb); }), fonts])
      .then(function (r) { art = r[0]; render(); })
      .catch(function () { render(); });
  }

  window.TTShareCard = { open: open, close: close };
})();
