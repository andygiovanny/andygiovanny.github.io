/* ═══════════════════════════════════════════════════════════════════
   tt-custom-theme.js — Custom Theme engine (v1.6)
   ───────────────────────────────────────────────────────────────────
   Users design themes in the Theme Studio (/themes/) — background HSL,
   accent hue, optional text hue/sat, optional button colour/style.
   Everything else (panels, cards, borders, contrast) is auto-derived
   with WCAG clamping so text never becomes unreadable. Light/dark stop
   being architectures — they are emergent presets of bg lightness
   (L < 55 = dark base), and tt_theme_v1 is KEPT AS THE DERIVED BASE so
   every page's early-apply script, logo swaps and mascot swaps stay
   coherent; the custom overlay rides on top.

   Storage:
     tt_theme_custom_v1 = { themes:[{id,name,bg:{h,s,l},ah,
                              text:{h,s}|undefined,      ← v2, optional
                              btn:{h,s,style}|undefined, ← v2, optional
                              createdAt}], activeId }
     (tt_ prefix → synced by tt-sync automatically)
     v1 themes (no text/btn) keep working — slots fall back to auto.

   Free plan: 1 saved theme (saving a new one replaces it).
   Supporter (tt_premium_v1 === '1'): unlimited (soft cap 12).

   Apply mechanics:
     - Var-mode pages (workbench/support/stats/…): :root + body custom
       properties overridden with !important.
     - Class-mode pages (timers/ambience): injected <style> with
       'html.tt-theme-custom body …' selectors that out-specify both the
       light defaults and the .theme-dark overrides.
     - /themes/ itself is EXCLUDED from the overlay (the studio applies the
       active theme to its own CHROME via its __ttApplyStudioChrome helper —
       the mockup still previews the draft being edited).

     Events: writeState() dispatches 'tt-custom-theme-change' on window after
     every same-tab state write (v1.6) — the studio chrome + mascot widgets
     repaint from it. Cross-tab pages use the storage event as before.
   ═══════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var CUSTOM_KEY = 'tt_theme_custom_v1';
  var THEME_KEY = 'tt_theme_v1';
  var PREMIUM_KEY = 'tt_premium_v1';
  var FREE_LIMIT = 1;
  var MAX_THEMES = 12;
  var STYLE_ID = 'tt-custom-theme-style';
  var HTML_CLASS = 'tt-theme-custom';
  var TOMATO = '#DE4B3A';
  var CORAL = '#F4845F';
  var IS_EMBED = /[?&]embed=1/.test(location.search);
  var IS_STUDIO = /^\/themes\//.test(location.pathname);

  /* ── built-in seasonal presets (ship with the site, Andy 2026-12-14) ──
     NOT user themes: they never count toward the free/premium slot limits,
     can't be edited or deleted, and live in a separate "Seasonal" group
     in the theme dropdown. Selecting one applies the palette overlay AND
     writes its mascot map into tt_mascots_v1 (the user's previous picks
     are backed up and restored on switch-away, unless they edited picks
     while the preset was active — user data is never clobbered). */
  var BUILTIN_PREFIX = 'builtin:';
  var MASCOT_KEY = 'tt_mascots_v1';
  var MASCOT_BAK_KEY = 'tt_mascot_preset_backup_v1';
  var BUILTIN_PRESETS = [
    {
      id: 'christmas',
      name: 'Christmas',
      icon: '🎄',
      bg: { h: 212, s: 18, l: 95 },   /* snow white — soft cool tint */
      ah: 207,                        /* icy blue accent */
      g: 0,                           /* glow off — flat digits (Andy's call 2026-12-14) */
      mascots: {
        'index.work': 'christmas-fireplace',
        'index.short': 'making-cookies',
        'index.long': 'santa',
        '52-17': 'christmas-tree',
        'flowtime': 'delivery-present',
        'custom-timer': 'nice-list',
        '20-20-20-rule': 'winter-duck'
      }
    }
  ];

  function findBuiltin(id) {
    for (var i = 0; i < BUILTIN_PRESETS.length; i++) if (BUILTIN_PRESETS[i].id === id) return BUILTIN_PRESETS[i];
    return null;
  }

  function mascotBackupSave(map) {
    try {
      var cur = localStorage.getItem(MASCOT_KEY);
      localStorage.setItem(MASCOT_BAK_KEY, cur == null ? '__none__' : cur);
      localStorage.setItem(MASCOT_KEY, JSON.stringify(map));
    } catch (e) {}
  }

  /* Restore the pre-preset mascot picks, but ONLY if the user hasn't
     edited picks while the preset was active (never clobber user data). */
  function mascotBackupRestore(map) {
    try {
      var bak = localStorage.getItem(MASCOT_BAK_KEY);
      if (bak == null) return;
      var cur = localStorage.getItem(MASCOT_KEY);
      if (cur === JSON.stringify(map)) {
        if (bak === '__none__') localStorage.removeItem(MASCOT_KEY);
        else localStorage.setItem(MASCOT_KEY, bak);
      }
      localStorage.removeItem(MASCOT_BAK_KEY);
    } catch (e) {}
  }

  /* Switching away from a builtin preset: restore mascots + clear active. */
  function deactivateBuiltin(st) {
    var wasBuiltin = st.activeId && st.activeId.indexOf(BUILTIN_PREFIX) === 0;
    if (wasBuiltin) {
      var t = findBuiltin(st.activeId.slice(BUILTIN_PREFIX.length));
      if (t && t.mascots) mascotBackupRestore(t.mascots);
      st.activeId = null;
      writeState(st);
    }
  }

  /* ─────────────────────────── color math ─────────────────────────── */

  function clamp(v, lo, hi) { return v < lo ? lo : (v > hi ? hi : v); }

  function hslToRgb(h, s, l) {
    h = ((h % 360) + 360) % 360; s = clamp(s, 0, 100) / 100; l = clamp(l, 0, 100) / 100;
    var c = (1 - Math.abs(2 * l - 1)) * s;
    var x = c * (1 - Math.abs(((h / 60) % 2) - 1));
    var m = l - c / 2, r = 0, g = 0, b = 0;
    if (h < 60) { r = c; g = x; } else if (h < 120) { r = x; g = c; }
    else if (h < 180) { g = c; b = x; } else if (h < 240) { g = x; b = c; }
    else if (h < 300) { r = x; b = c; } else { r = c; b = x; }
    return [Math.round((r + m) * 255), Math.round((g + m) * 255), Math.round((b + m) * 255)];
  }

  function relLum(rgb) {
    function f(v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }
    return 0.2126 * f(rgb[0]) + 0.7152 * f(rgb[1]) + 0.0722 * f(rgb[2]);
  }

  function contrast(a, b) {
    var la = relLum(a), lb = relLum(b);
    if (la < lb) { var t = la; la = lb; lb = t; }
    return (la + 0.05) / (lb + 0.05);
  }

  /* Scan lightness from `start` in direction `dir` until contrast vs bgRgb ≥ target. */
  function fitL(h, s, bgRgb, start, dir, target, capLo, capHi) {
    var l = start;
    for (var i = 0; i < 120; i++) {
      if (contrast(hslToRgb(h, s, l), bgRgb) >= target) return clamp(l, capLo, capHi);
      l += dir;
      if (l < 0 || l > 100) break;
    }
    return clamp(l, capLo, capHi);
  }

  function css(h, s, l) { return 'hsl(' + Math.round(h) + ' ' + Math.round(s) + '% ' + Math.round(l) + '%)'; }
  function rgba(rgb, a) { return 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',' + a + ')'; }
  function hex(rgb) {
    return '#' + rgb.map(function (v) { return ('0' + v.toString(16)).slice(-2); }).join('');
  }
  function parseHsl(str) {
    var m = String(str).match(/hsl\((\d+)\s+(\d+)%\s+(\d+)%\)/);
    return m ? [+m[1], +m[2], +m[3]] : [0, 0, 50];
  }

  /* ───────────────────────── palette derive ───────────────────────── */

  function isDarkTheme(t) { return t.bg.l < 55; }

  function derive(t) {
    var h = t.bg.h, s = clamp(t.bg.s, 0, 100), l = clamp(t.bg.l, 3, 97);
    var dark = l < 55;
    var bgRgb = hslToRgb(h, s, l);
    var P = { dark: dark };
    var ah = t.ah;

    /* text hue/sat: user-picked (v2) or auto from the bg hue (v1) */
    var th = (t.text && typeof t.text.h === 'number') ? t.text.h : h;
    var ts = (t.text && typeof t.text.s === 'number') ? clamp(t.text.s, 0, 100) : null;

    if (dark) {
      P.bg = css(h, s, l);
      P.panel = css(h, s, l + 4);
      P.panel2 = css(h, s, l + 7);
      P.card = css(h, s, l + 9);
      P.cardIn = css(h, s, l + 3);
      P.border = css(h, Math.min(s, 40), l + 13);
      P.border2 = css(h, Math.min(s, 40), l + 17);
      P.footer = css(h, s, Math.max(l - 1, 3));
      P.seo = css(h, s, l + 5);
      var tS = ts == null ? Math.min(s + 8, 45) : ts;
      P.text = css(th, tS, fitL(th, tS, bgRgb, 86, 1, 4.6, 0, 97));
      P.bright = css(th, tS, fitL(th, tS, bgRgb, 92, 1, 7, 0, 99));
      P.text2 = css(th, ts == null ? Math.min(s + 5, 40) : ts, fitL(th, ts == null ? Math.min(s + 5, 40) : ts, bgRgb, 76, 1, 4.6, 0, 95));
      P.muted = css(th, ts == null ? Math.min(s + 5, 35) : Math.min(ts, 55), fitL(th, ts == null ? Math.min(s + 5, 35) : Math.min(ts, 55), bgRgb, 52, 1, 3.0, 0, 90));
      P.accL = fitL(ah, 72, bgRgb, 62, 1, 3.0, 30, 85);
      P.shadow = rgba(hslToRgb(h, s, 2), 0.4);
      P.shadow2 = rgba(hslToRgb(h, s, 2), 0.6);
      P.overlay = rgba(hslToRgb(h, s, 4), 0.72);
      P.doneGreen = '#3d5233';
      P.closeFilter = 'invert(0.85) sepia(0.2)';
    } else {
      P.bg = css(h, s, l);
      P.panel = css(h, s, Math.min(l + 6, 100));
      P.panel2 = css(h, s, Math.min(l + 4, 99));
      P.card = css(h, s, Math.min(l + 7, 100));
      P.cardIn = css(h, s, Math.max(l - 4, 0));
      P.border = css(h, Math.min(s, 45), Math.max(l - 14, 0));
      P.border2 = css(h, Math.min(s, 45), Math.max(l - 20, 0));
      P.footer = css(h, s, Math.max(l - 3, 0));
      P.seo = css(h, s, Math.max(l - 4, 0));
      var tS2 = ts == null ? Math.min(s + 8, 50) : ts;
      P.text = css(th, tS2, fitL(th, tS2, bgRgb, 22, -1, 4.6, 3, 100));
      P.bright = css(th, tS2, fitL(th, tS2, bgRgb, 12, -1, 7, 0, 100));
      P.text2 = css(th, ts == null ? Math.min(s + 5, 45) : ts, fitL(th, ts == null ? Math.min(s + 5, 45) : ts, bgRgb, 33, -1, 4.6, 5, 100));
      P.muted = css(th, ts == null ? Math.min(s + 5, 40) : Math.min(ts, 60), fitL(th, ts == null ? Math.min(s + 5, 40) : Math.min(ts, 60), bgRgb, 46, -1, 3.0, 10, 100));
      P.accL = fitL(ah, 72, bgRgb, 42, -1, 3.0, 15, 70);
      P.shadow = rgba(hslToRgb(h, Math.min(s + 10, 60), 20), 0.12);
      P.shadow2 = rgba(hslToRgb(h, Math.min(s + 10, 60), 20), 0.25);
      P.overlay = rgba(hslToRgb(h, s, 25), 0.35);
      P.doneGreen = '#cfe0c8';
      P.closeFilter = 'none';
    }

    P.accent = css(ah, 72, P.accL);
    P.accentHover = css(ah, 72, dark ? Math.min(P.accL + 10, 92) : Math.max(P.accL - 10, 8));
    var aRgb = hslToRgb(ah, 72, P.accL);
    P.a08 = rgba(aRgb, 0.08); P.a10 = rgba(aRgb, 0.10); P.a15 = rgba(aRgb, 0.15);
    P.a18 = rgba(aRgb, 0.18); P.a40 = rgba(aRgb, 0.40);
    /* GLOW slider (theme field g = 0-100, absent/old themes = 100): scales
       the accent halo (timer digits + logo drop-shadow). 0 = fully flat. */
    var gf = (typeof t.g === 'number') ? Math.max(0, Math.min(100, t.g)) / 100 : 1;
    P.glow = rgba(aRgb, 0.15 * gf);

    var mRgb = hslToRgb.apply(null, parseHsl(P.muted));
    P.m15 = rgba(mRgb, 0.15); P.m25 = rgba(mRgb, 0.25); P.m35 = rgba(mRgb, 0.35);
    P.m50 = rgba(mRgb, 0.50); P.m60 = rgba(mRgb, 0.60); P.m65 = rgba(mRgb, 0.65);
    P.m70 = rgba(mRgb, 0.70); P.m80 = rgba(mRgb, 0.80);
    P.mutedHex = hex(mRgb);

    var xRgb = hslToRgb.apply(null, parseHsl(P.text));
    P.t06 = rgba(xRgb, 0.06); P.t08 = rgba(xRgb, 0.08); P.t10 = rgba(xRgb, 0.10);
    P.t18 = rgba(xRgb, 0.18); P.t30 = rgba(xRgb, 0.30); P.t55 = rgba(xRgb, 0.55);
    P.coral12 = 'rgba(244,132,95,0.12)';

    /* buttons: user-picked (v2) or the house card/accent style (v1) */
    if (t.btn && typeof t.btn.h === 'number') {
      var bh = t.btn.h, bs = clamp(t.btn.s == null ? 60 : t.btn.s, 0, 90);
      if ((t.btn.style || 'fill') === 'fill') {
        var bl = dark ? 52 : 45;
        var bRgb = hslToRgb(bh, bs, bl);
        /* on-button text: warm white or deep shade, whichever reads better */
        var w = [248, 244, 238], d = hslToRgb(bh, Math.min(bs, 40), 12);
        var tw = contrast(w, bRgb), td = contrast(d, bRgb);
        var onBtn = tw >= td ? w : d;
        var need = Math.max(tw, td);
        /* if neither reads, walk the button lightness until one does */
        var guard = 0;
        while (need < 4.5 && guard < 60) {
          bl += (tw >= td ? (dark ? 2 : -2) : (dark ? -2 : 2));
          if (bl < 12 || bl > 88) break;
          bRgb = hslToRgb(bh, bs, bl);
          tw = contrast(w, bRgb); td = contrast(d, bRgb);
          onBtn = tw >= td ? w : d; need = Math.max(tw, td);
          guard++;
        }
        bl = clamp(bl, 12, 88);
        P.btnBg = css(bh, bs, bl);
        P.btnText = 'rgb(' + onBtn[0] + ',' + onBtn[1] + ',' + onBtn[2] + ')';
        P.btnBorder = css(bh, bs, Math.max(bl - 12, 4));
        P.btnHoverBg = css(bh, bs, dark ? Math.min(bl + 7, 92) : Math.max(bl - 7, 8));
        P.btnHoverText = P.btnText;
        P.btnHoverBorder = P.btnBorder;
      } else {
        /* outline: tinted text + border on the card surface */
        var ol = fitL(bh, bs, bgRgb, dark ? 62 : 42, dark ? 1 : -1, 3.0, 15, 85);
        P.btnBg = P.card;
        P.btnText = css(bh, bs, ol);
        P.btnBorder = css(bh, bs, ol);
        P.btnHoverBg = rgba(hslToRgb(bh, bs, ol), 0.12);
        P.btnHoverText = css(bh, bs, dark ? Math.min(ol + 10, 92) : Math.max(ol - 10, 8));
        P.btnHoverBorder = P.btnBorder;
      }
    } else {
      P.btnBg = P.card;
      P.btnText = P.text;
      P.btnBorder = P.border;
      P.btnHoverBg = P.card;
      P.btnHoverText = P.accent;
      P.btnHoverBorder = P.accent;
    }

    return P;
  }

  /* ───────────────────────── stylesheet build ─────────────────────── */

  function buildCss(P) {
    var PB = 'html.' + HTML_CLASS + ' body';
    var arrow = 'url("data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' width=\'10\' height=\'6\'><path d=\'M1 1l4 4 4-4\' stroke=\'' +
      P.mutedHex.replace('#', '%23') + '\' stroke-width=\'1.6\' fill=\'none\' stroke-linecap=\'round\'/></svg>")';
    var R = [];

    /* Var-mode pages (workbench/support/stats/streaks/days-until) + ambience aliases.
       !important beats html.theme-dark / body.theme-dark var definitions. */
    R.push('html.' + HTML_CLASS + '{' +
      '--bg:' + P.bg + '!important;--panel:' + P.panel + '!important;--panel2:' + P.panel2 + '!important;' +
      '--input:' + P.card + '!important;--border:' + P.border + '!important;--hairline:' + P.border + '!important;' +
      '--text:' + P.text + '!important;--muted:' + P.muted + '!important;--accent:' + P.accent + '!important;' +
      '--cd:' + P.bright + '!important;' +
      '--bg-body:' + P.bg + '!important;--bg-hero:' + P.panel + '!important;' +
      '--text-brown:' + P.text + '!important;--text-muted:' + P.muted + '!important;--accent-yellow:' + P.accent + '!important;}');
    R.push(PB + '{' +
      '--bg:' + P.bg + '!important;--panel:' + P.panel + '!important;--panel2:' + P.panel2 + '!important;' +
      '--input:' + P.card + '!important;--border:' + P.border + '!important;' +
      '--text:' + P.text + '!important;--muted:' + P.muted + '!important;--accent:' + P.accent + '!important;' +
      '--bg-body:' + P.bg + '!important;--bg-hero:' + P.panel + '!important;' +
      '--text-brown:' + P.text + '!important;--text-muted:' + P.muted + '!important;--accent-yellow:' + P.accent + '!important;}');

    /* Page roots */
    R.push(PB + '{background-color:' + P.bg + '!important;color:' + P.text + '!important}');
    R.push(PB + ' ::selection{background:' + TOMATO + '!important;color:#fff!important}');
    R.push(PB + ' .header-background{background-color:' + P.bg + '!important}');
    R.push(PB + ' .todo-background,' + PB + ' .tm-band{background-color:' + P.panel + '!important}');
    R.push(PB + ' #video-section{background-color:transparent!important}');
    R.push(PB + ' #seo-section{background-color:' + P.seo + '!important;border-top:1px solid ' + P.border + '!important}');
    R.push(PB + ' .footer-background{background-color:' + P.footer + '!important;border-top:1px solid ' + P.border + '!important}');
    R.push(PB + ' .footer-logo,' + PB + ' .header-logo{filter:drop-shadow(0 0 14px ' + P.glow + ')}');

    /* Section text */
    R.push(PB + ' .tm-section-title,' + PB + ' #video-section h2,' + PB + ' .ambience-section-title,' + PB + ' .header-font{color:' + P.accent + '!important}');
    R.push(PB + ' .ambience-section-desc{color:' + P.muted + '!important}');
    R.push(PB + ' #pomodoro-guide{color:' + P.text2 + '!important}');
    R.push(PB + ' #pomodoro-guide h1,' + PB + ' #pomodoro-guide h2,' + PB + ' #pomodoro-guide h3{color:' + P.accent + '!important}');
    R.push(PB + ' #pomodoro-guide p,' + PB + ' #pomodoro-guide li{color:' + P.text2 + '!important}');
    R.push(PB + ' #pomodoro-guide strong{color:' + P.bright + '!important}');
    R.push(PB + ' #pomodoro-guide a{color:' + P.accentHover + '!important}');
    R.push(PB + ' .text-color,' + PB + ' .modal-body label{color:' + P.text2 + '!important}');

    /* Selects */
    R.push(PB + ' .theme-select{background:' + P.card + ' ' + arrow + ' no-repeat right 13px center!important;color:' + P.text + '!important;border-color:' + P.border + '!important;box-shadow:0 2px 6px ' + P.shadow + '!important}');
    R.push(PB + ' .theme-select option{background:' + P.card + '!important;color:' + P.text + '!important}');
    R.push(PB + ' .lang-globe{color:' + P.text + '!important}');
    R.push(PB + ' select.ct-input{background:' + P.card + '!important;color:' + P.text + '!important;border-color:' + P.border + '!important}');

    /* Homepage SEO cross-link cards (hardcoded cream in index.html) */
    R.push(PB + ' .tt-card{background:' + P.card + '!important;border-color:' + P.border + '!important;box-shadow:0 3px 10px ' + P.shadow + '!important}');
    R.push(PB + ' .tt-card:hover{box-shadow:0 8px 20px ' + P.shadow2 + '!important}');
    R.push(PB + ' .tt-card img{background:' + P.cardIn + '!important}');
    R.push(PB + ' .tt-card h3{color:' + P.accent + '!important}');
    R.push(PB + ' .tt-card p{color:' + P.muted + '!important}');
    R.push(PB + ' .tt-cards-title{color:' + P.accent + '!important}');

    /* Buttons (house pills) — v2: user-picked fill/outline, else house style */
    R.push(PB + ' .button-style,' + PB + ' .button-style-1{background-color:' + P.btnBg + '!important;color:' + P.btnText + '!important;border:1px solid ' + P.btnBorder + '!important;box-shadow:none!important}');
    R.push(PB + ' .button-style:hover,' + PB + ' .button-style-1:hover{background-color:' + P.btnHoverBg + '!important;color:' + P.btnHoverText + '!important;border-color:' + P.btnHoverBorder + '!important}');
    R.push(PB + ' .button-style:focus,' + PB + ' .button-style-1:focus{background-color:' + P.btnBg + '!important;color:' + P.btnText + '!important;box-shadow:none!important}');

    /* Timer digits */
    R.push(PB + ' .timer-time,' + PB + ' .timer-box{color:' + P.bright + '!important;text-shadow:0 0 30px ' + P.glow + '!important}');

    /* Ambience master pill (timer stage) */
    R.push(PB + ' .ambience-master-pill{background-color:' + P.card + '!important;border:1px solid ' + P.border + '!important;box-shadow:0 2px 8px ' + P.shadow + '!important}');
    R.push(PB + ' .ambience-master-pill svg{fill:' + P.text + '!important}');
    R.push(PB + ' .ambience-master-pill.muted svg{fill:' + P.muted + '!important}');
    R.push(PB + ' .ambience-master-pill input[type="range"]::-webkit-slider-runnable-track{background:' + P.border + '!important}');
    R.push(PB + ' .ambience-master-pill input[type="range"]::-webkit-slider-thumb{background:' + P.text + '!important}');
    R.push(PB + ' .ambience-master-pill.active input[type="range"]::-webkit-slider-thumb{background:' + TOMATO + '!important}');
    R.push(PB + ' .ambience-master-pill input[type="range"]::-moz-range-track{background:' + P.border + '!important}');
    R.push(PB + ' .ambience-master-pill input[type="range"]::-moz-range-thumb{background:' + P.text + '!important;border:none!important}');
    R.push(PB + ' .ambience-master-pill.active input[type="range"]::-moz-range-thumb{background:' + TOMATO + '!important}');
    R.push(PB + ' .ambience-preset-label{color:' + P.muted + '!important}');
    R.push(PB + ' .ambience-preset-label .preset-name{color:' + P.accent + '!important}');
    R.push(PB + ' .ambience-select{background-color:' + P.card + '!important;color:' + P.text + '!important;border-color:' + P.border + '!important}');
    R.push(PB + ' .ambience-sel{background:' + P.card + '!important;color:' + P.text + '!important;border-color:' + P.border + '!important}');
    R.push(PB + ' .cbtn.secondary{background:' + P.card + '!important;color:' + P.text + '!important;border-color:' + P.border + '!important}');
    R.push(PB + ' .cbtn.secondary:hover{color:' + CORAL + '!important;border-color:' + CORAL + '!important}');
    R.push(PB + ' .notify-test-btn{background:' + P.card + '!important;color:' + P.text + '!important;border-color:' + P.border + '!important}');
    R.push(PB + ' .notify-test-btn:hover{border-color:' + P.accent + '!important;color:' + P.accent + '!important}');

    /* Embed-S widget pills */
    R.push(PB + ' .tt-mode-btn{background:' + P.card + '!important;color:' + P.text + '!important;border:1px solid ' + P.border + '!important;box-shadow:none!important}');
    R.push(PB + ' .tt-mode-btn:hover,' + PB + ' .tt-mode-btn.active{color:' + P.accent + '!important;border-color:' + P.accent + '!important}');

    /* Active-task line */
    R.push(PB + ' .tm-active-line{color:' + P.m80 + '!important}');
    R.push(PB + ' .tm-active-line strong{color:' + P.text + '!important}');
    R.push(PB + ' .tm-active-line .tm-est-left{color:' + P.accent + '!important}');

    /* Tasks (tm-*) */
    R.push(PB + ' .tm-input{background:' + P.card + '!important;border-color:' + P.border + '!important;color:' + P.text + '!important}');
    R.push(PB + ' .tm-input::placeholder{color:' + P.muted + '!important;opacity:0.7}');
    R.push(PB + ' .tm-input:focus{border-color:' + P.accent + '!important;background:' + P.cardIn + '!important}');
    R.push(PB + ' .tm-swatch{border-color:' + P.t18 + '!important}');
    R.push(PB + ' .tm-swatch.tm-swatch-selected{box-shadow:0 0 0 2px ' + P.panel + ',0 0 0 4px ' + P.text + '!important}');
    R.push(PB + ' .tm-card{background:' + P.card + '!important;border-color:' + P.t10 + '!important;border-left-color:var(--tm-card-c,' + P.border2 + ')!important;box-shadow:0 2px 10px ' + P.shadow + '!important}');
    R.push(PB + ' .tm-card .tm-input{background:' + P.panel + '!important}');
    R.push(PB + ' .tm-card.dragover{box-shadow:0 -3px 0 0 ' + TOMATO + ',0 2px 8px ' + P.shadow + '!important}');
    R.push(PB + ' .tm-card.tm-active{border-left-color:var(--tm-card-c,' + TOMATO + ')!important}');
    R.push(PB + ' .tm-card.tm-done{background:' + P.panel + '!important;border-color:' + P.t06 + '!important;border-left-color:' + P.doneGreen + '!important;box-shadow:none!important}');
    R.push(PB + ' .tm-color-edge:hover{box-shadow:inset 0 0 0 2px ' + P.t30 + '!important}');
    R.push(PB + ' .tm-title{color:' + P.text + '!important}');
    R.push(PB + ' .tm-title:hover{background:' + P.a08 + '!important}');
    R.push(PB + ' .tm-title-input{background:' + P.bg + '!important;color:' + P.text + '!important;border-color:' + P.accent + '!important}');
    R.push(PB + ' .tm-est-chip{color:' + P.accent + '!important;background:' + P.a10 + '!important}');
    R.push(PB + ' .tm-est-chip:hover{background:' + P.a18 + '!important;color:' + P.accent + '!important}');
    R.push(PB + ' .tm-est-chip.tm-est-empty{color:' + P.m50 + '!important;background:transparent!important;border-color:' + P.m35 + '!important}');
    R.push(PB + ' .tm-est-input{background:' + P.bg + '!important;color:' + P.text + '!important;border-color:' + P.accent + '!important}');
    R.push(PB + ' .tm-icon-btn{color:' + P.m60 + '!important}');
    R.push(PB + ' .tm-icon-btn:hover{color:' + CORAL + '!important;background:' + P.coral12 + '!important}');
    R.push(PB + ' .tm-notes{background:' + P.overlay + '!important;border-color:' + P.border + '!important;color:' + P.text + '!important}');
    R.push(PB + ' .tm-notes:focus{border-color:' + P.accent + '!important;background:' + P.bg + '!important}');
    R.push(PB + ' .tm-subtask{color:' + P.text2 + '!important}');
    R.push(PB + ' .tm-detail-toggle{color:' + P.m65 + '!important}');
    R.push(PB + ' .tm-detail-toggle:hover{color:' + P.accent + '!important}');
    R.push(PB + ' .tm-done-header{color:' + P.m60 + '!important}');
    R.push(PB + ' .tm-tool-btn{color:' + P.m70 + '!important}');
    R.push(PB + ' .tm-tool-btn:hover{color:' + P.text + '!important;background:' + P.t08 + '!important}');
    R.push(PB + ' .tm-tool-danger:hover{color:' + CORAL + '!important;background:' + P.coral12 + '!important}');
    R.push(PB + ' .tm-zero-overlay{background:' + P.overlay + '!important}');
    R.push(PB + ' .tm-zero-box{background:' + P.panel + '!important;border-color:' + P.a40 + '!important;box-shadow:0 10px 40px ' + P.shadow2 + '!important}');
    R.push(PB + ' .tm-zero-box .tm-zero-text{color:' + P.text + '!important}');
    R.push(PB + ' .tm-zero-box .tm-input{background:' + P.bg + '!important}');
    R.push(PB + ' .tm-zero-btn.tm-zero-done{background:' + P.m15 + '!important;color:' + P.muted + '!important}');
    R.push(PB + ' .tm-zero-btn.tm-zero-done:hover{background:' + P.m25 + '!important}');
    R.push(PB + ' .tm-toast{background:' + P.card + '!important;border:1px solid ' + P.border + '!important;color:' + P.text + '!important}');

    /* Timer-card upgrade (2026-12-26): filter popover + due/repeat/flag/urgent
       chips + progress bar + tag chips + inline due editor — mirrors the
       default / theme-dark page CSS with the active custom palette. */
    R.push(PB + ' .tm-filter-btn{background:transparent!important;border-color:' + P.border + '!important;color:' + P.muted + '!important}');
    R.push(PB + ' .tm-filter-btn:hover,' + PB + ' .tm-filter-btn.on{background:' + P.card + '!important;border-color:' + P.border2 + '!important;color:' + P.text + '!important}');
    R.push(PB + ' .tm-filter-showing{background:' + P.card + '!important;border-color:' + P.border + '!important;color:' + P.muted + '!important}');
    R.push(PB + ' .tm-filter-x{color:' + P.muted + '!important}');
    R.push(PB + ' .tm-filter-x:hover{color:' + TOMATO + '!important}');
    R.push(PB + ' .tm-fpopover{background:' + P.panel + '!important;border-color:' + P.border + '!important;box-shadow:0 12px 32px ' + P.shadow2 + '!important}');
    R.push(PB + ' .tm-fsearch{background:' + P.card + '!important;border-color:' + P.border + '!important;color:' + P.text + '!important}');
    R.push(PB + ' .tm-fsearch::placeholder{color:' + P.muted + '!important;opacity:0.7}');
    R.push(PB + ' .tm-fsearch:focus{border-color:' + P.accent + '!important;background:' + P.cardIn + '!important}');
    R.push(PB + ' .tm-fseg-label{color:' + P.m70 + '!important}');
    R.push(PB + ' .tm-fpill{background:' + P.card + '!important;border-color:' + P.border + '!important;color:' + P.text2 + '!important}');
    R.push(PB + ' .tm-fpill:hover{border-color:' + P.accent + '!important}');
    R.push(PB + ' .tm-fpill.on{background:' + P.accent + '!important;border-color:' + P.accent + '!important;color:' + (P.dark ? '#241C12' : '#FFFFFF') + '!important}');
    R.push(PB + ' .tm-fdot.none-dot{border-color:' + P.m50 + '!important}');
    R.push(PB + ' .tm-fdot.on{border-color:' + P.text + '!important;box-shadow:0 0 0 2px ' + P.panel + ',0 0 0 3.5px currentColor!important}');
    R.push(PB + ' .tm-ftag{background:' + P.card + '!important;border-color:' + P.border + '!important;color:' + P.text2 + '!important}');
    R.push(PB + ' .tm-ftag.on{background:' + P.text + '!important;border-color:' + P.text + '!important;color:' + P.panel + '!important}');
    R.push(PB + ' .tm-fsort{background:' + P.card + '!important;border-color:' + P.border + '!important;color:' + P.text + '!important;color-scheme:' + (P.dark ? 'dark' : 'light') + '!important}');
    R.push(PB + ' .tm-fsort option{background:' + P.panel + '!important;color:' + P.text + '!important}');
    R.push(PB + ' .tm-ffoot{border-top-color:' + P.border + '!important}');
    R.push(PB + ' .tm-fcount{color:' + P.m60 + '!important}');
    R.push(PB + ' .tm-fclear{color:' + TOMATO + '!important}');
    R.push(PB + ' .tm-fnoresult{color:' + P.m60 + '!important}');
    R.push(PB + ' .tm-fnoresult button{background:transparent!important;border-color:' + TOMATO + '!important;color:' + TOMATO + '!important}');
    R.push(PB + ' .tm-due-chip,' + PB + ' .tm-repeat-chip{background:' + P.card + '!important;border-color:' + P.border + '!important;color:' + P.text2 + '!important}');
    R.push(PB + ' .tm-due-chip:hover,' + PB + ' .tm-repeat-chip:hover{border-color:' + P.accent + '!important}');
    R.push(PB + ' .tm-due-chip.tm-due-empty,' + PB + ' .tm-repeat-chip.tm-due-empty{border-color:' + P.m35 + '!important;color:' + P.m60 + '!important}');
    R.push(PB + ' .tm-due-chip.due-today{background:' + (P.dark ? 'rgba(63,122,77,0.25)' : 'rgba(63,122,77,0.10)') + '!important;border-color:' + (P.dark ? '#7FC790' : '#3F7A4D') + '!important;color:' + (P.dark ? '#7FC790' : '#3F7A4D') + '!important}');
    R.push(PB + ' .tm-due-chip.due-over{background:' + P.coral12 + '!important;border-color:' + CORAL + '!important;color:' + CORAL + '!important}');
    R.push(PB + ' .tm-flag,' + PB + ' .tm-urgent{background:' + P.card + '!important;border-color:' + P.border + '!important;color:' + P.m60 + '!important}');
    R.push(PB + ' .tm-flag:hover,' + PB + ' .tm-urgent:hover{border-color:' + P.accent + '!important;color:' + P.text + '!important}');
    R.push(PB + ' .tm-flag.on{background:' + TOMATO + '!important;border-color:' + TOMATO + '!important;color:#FFFFFF!important}');
    R.push(PB + ' .tm-urgent.on{background:#FFA900!important;border-color:#FFA900!important;color:#5C3A00!important}');
    R.push(PB + ' .tm-pbar{background:' + P.t18 + '!important}');
    R.push(PB + ' .tm-pbar > i{background:var(--tm-pbar-c,' + TOMATO + ')!important}');
    R.push(PB + ' .tm-ptxt{color:' + P.m60 + '!important}');
    R.push(PB + ' .tm-tagchip{background:' + P.card + '!important;border-color:' + P.border + '!important;color:' + P.text2 + '!important}');
    R.push(PB + ' .tm-date-input{background:' + P.panel + '!important;border-color:' + P.accent + '!important;color:' + P.text + '!important;color-scheme:' + (P.dark ? 'dark' : 'light') + '!important}');
    R.push(PB + ' .quick-date{background:' + P.card + '!important;border-color:' + P.border + '!important;color:' + P.text2 + '!important}');
    R.push(PB + ' .quick-date:hover{border-color:' + P.accent + '!important;color:' + P.text + '!important}');

    /* Pins */
    R.push(PB + ' .pin-chip{background:' + P.card + '!important;border-color:' + P.border + '!important}');
    R.push(PB + ' .pin-chip:hover{border-color:' + P.accent + '!important}');
    R.push(PB + ' .pin-chip .pc-name,' + PB + ' .pin-chip .pc-time{color:' + P.text + '!important}');
    R.push(PB + ' .pin-chip .pc-time .pc-days{color:' + P.accent + '!important}');
    R.push(PB + ' #statsPins .pc-block i{color:' + P.text + '!important}');
    R.push(PB + ' #statsPins .pc-block b{color:' + P.accent + '!important}');
    R.push(PB + ' .tm-pin-status{color:' + P.m80 + '!important}');
    R.push(PB + ' .tm-pin-status strong{color:' + P.text + '!important}');
    R.push(PB + ' .tm-pin-task{color:' + P.text + '!important}');
    R.push(PB + ' .tm-pin-check{background:' + P.card + '!important;border-color:' + P.t55 + '!important}');

    /* Modals / forms */
    R.push(PB + ' .modal-content,' + PB + ' .modal-content.popup-background{background-color:' + P.panel + '!important;border:1px solid ' + P.border + '!important}');
    R.push(PB + ' .modal-header{border-bottom-color:' + P.border + '!important}');
    R.push(PB + ' .modal-header .close{filter:' + P.closeFilter + ';opacity:0.8}');
    R.push(PB + ' .form-control{background-color:' + P.bg + '!important;border-color:' + P.border + '!important;color:' + P.text + '!important}');
    R.push(PB + ' .form-control:focus{border-color:' + P.accent + '!important;box-shadow:0 0 0 2px ' + P.a15 + '!important}');
    R.push(PB + ' .jconfirm .jconfirm-box{background:' + P.panel + '!important;color:' + P.text + '!important;border:1px solid ' + P.border + '!important}');
    R.push(PB + ' .jconfirm .jconfirm-title-c{color:' + P.accent + '!important}');

    /* Ambience page classes */
    R.push(PB + ' .pill-btn,' + PB + ' .mode-pill,' + PB + ' .preset-tab{background-color:' + P.card + '!important;border:1px solid ' + P.border + '!important;box-shadow:0 2px 6px ' + P.shadow + '!important;color:' + P.text + '!important}');
    R.push(PB + ' .pill-btn:hover,' + PB + ' .mode-pill:hover,' + PB + ' .preset-tab:hover{border-color:' + P.accent + '!important;color:' + P.accent + '!important}');
    R.push(PB + ' .sleep-timer-pill,' + PB + ' .master-vol-group{background-color:' + P.card + '!important;border:1px solid ' + P.border + '!important;box-shadow:0 2px 6px ' + P.shadow + '!important}');
    R.push(PB + ' .sleep-input,' + PB + ' .preset-name-input{background:' + P.bg + '!important;border-color:' + P.border + '!important;color:' + P.text + '!important}');
    R.push(PB + ' .sleep-input:focus,' + PB + ' .preset-name-input:focus{background:' + P.panel + '!important;border-color:' + TOMATO + '!important}');
    R.push(PB + ' .sleep-count{color:' + P.accent + '!important}');
    R.push(PB + ' .tt-sleep-toast{background:' + P.text + '!important;color:' + P.panel + '!important}');
    R.push(PB + ' .sound-item{background-color:' + P.panel + '!important;border:1px solid ' + P.border + '!important;box-shadow:0 4px 12px ' + P.shadow + '!important}');
    R.push(PB + ' .badge-status{background-color:' + P.card + '!important}');
    R.push(PB + ' input[type=range]::-webkit-slider-runnable-track{background:' + P.border + '!important}');
    R.push(PB + ' input[type=range]::-moz-range-track{background:' + P.border + '!important}');
    R.push(PB + ' .modal-overlay{background-color:' + P.overlay + '!important}');
    R.push(PB + ' .modal-card{background-color:' + P.panel + '!important;border:1px solid ' + P.border + '!important;box-shadow:0 12px 40px ' + P.shadow2 + '!important;color:' + P.text + '!important}');
    R.push(PB + ' .modal-close{background-color:' + P.card + '!important;color:' + P.text + '!important}');
    R.push(PB + ' .preset-sound-row{border-bottom-color:' + P.border + '!important}');

    /* Sub-page cards (52-17 / 20-20-20 / flowtime / custom-timer) */
    R.push(PB + ' .tt-card{background:' + P.panel + '!important;border-color:' + P.border + '!important;color:' + P.text2 + '!important}');
    R.push(PB + ' .tt-card h3{color:' + P.accent + '!important}');
    R.push(PB + ' .tt-cards-title{color:' + P.accent + '!important}');
    R.push(PB + ' .yt-video-card{background:' + P.panel + '!important;border-color:' + P.border + '!important}');
    R.push(PB + ' .ft-log-band{background:' + P.panel + '!important;color:' + P.text2 + '!important}');

    /* tt-sync account menu */
    R.push(PB + ' .tt-sync-menu{background:' + P.panel + '!important;color:' + P.text + '!important;border:1px solid ' + P.border + '!important;box-shadow:0 8px 28px ' + P.shadow2 + '!important}');
    R.push(PB + ' .tt-sync-menu button{color:' + P.text + '!important}');
    R.push(PB + ' .tt-sync-menu button:hover{background:' + P.t08 + '!important}');
    R.push(PB + ' .tt-sync-menu .tt-sync-note{color:' + P.muted + '!important}');
    R.push(PB + ' .tt-sync-menu .tt-sync-email{color:' + P.muted + '!important;opacity:1}');

    return R.join('\n');
  }

  /* ─────────────────────────── state ──────────────────────────────── */

  function readState() {
    try {
      var raw = localStorage.getItem(CUSTOM_KEY);
      if (!raw) return { themes: [], activeId: null };
      var st = JSON.parse(raw);
      if (!st || !Array.isArray(st.themes)) return { themes: [], activeId: null };
      return { themes: st.themes, activeId: st.activeId || null };
    } catch (e) { return { themes: [], activeId: null }; }
  }

  function writeState(st) {
    try { localStorage.setItem(CUSTOM_KEY, JSON.stringify(st)); } catch (e) {}
    /* v1.6: same-tab signal — the storage event only fires cross-tab, so the
       studio chrome (and any in-page listener) repaints off this instead */
    try { window.dispatchEvent(new CustomEvent('tt-custom-theme-change')); } catch (e) {}
  }

  function findTheme(st, id) {
    for (var i = 0; i < st.themes.length; i++) if (st.themes[i].id === id) return st.themes[i];
    return null;
  }

  function isPremium() {
    try { return localStorage.getItem(PREMIUM_KEY) === '1'; } catch (e) { return false; }
  }

  function ga(name, params) {
    try { if (window.TTEvent) window.TTEvent(name, params || {}); } catch (e) {}
  }

  /* ──────────────────────── apply / remove ────────────────────────── */

  function applyCustom(t) {
    var P = derive(t);
    var el = document.getElementById(STYLE_ID);
    if (!el) {
      el = document.createElement('style');
      el.id = STYLE_ID;
      (document.head || document.documentElement).appendChild(el);
    }
    el.textContent = buildCss(P);
    document.documentElement.classList.add(HTML_CLASS);
  }

  function removeOverlay() {
    var el = document.getElementById(STYLE_ID);
    if (el) el.remove();
    document.documentElement.classList.remove(HTML_CLASS);
  }

  function swapLogos(dark) {
    var logo = document.getElementById('logo');
    if (logo && /logo(-dark)?\.svg/.test(logo.src)) {
      logo.src = logo.src.replace(/logo(-dark)?\.svg/, dark ? 'logo-dark.svg' : 'logo.svg');
    }
    var f = document.getElementById('footerLogo');
    if (f && /footer-logo(-dark)?\.svg/.test(f.src)) {
      f.src = f.src.replace(/footer-logo(-dark)?\.svg/, dark ? 'footer-logo-dark.svg' : 'footer-logo.svg');
    }
  }

  function syncBaseClasses(dark) {
    var de = document.documentElement;
    de.classList.toggle('theme-dark', dark);
    de.classList.remove('theme-classic');
    if (document.body) {
      document.body.classList.toggle('theme-dark', dark);
      document.body.classList.remove('theme-classic');
    }
  }

  /* Keep tt_theme_v1 as the derived base so early-apply scripts, logos
     and mascot swaps on every page stay coherent with the custom bg. */
  function ensureBase(t) {
    var dark = isDarkTheme(t);
    var want = dark ? 'dark' : 'light';
    var cur = null;
    try { cur = localStorage.getItem(THEME_KEY); } catch (e) {}
    if (cur !== want) {
      try { localStorage.setItem(THEME_KEY, want); } catch (e) {}
      if (window.ttApplyTheme) {
        window.ttApplyTheme(want); /* handles classes + logos + select */
      } else {
        syncBaseClasses(dark);
        swapLogos(dark);
      }
      syncSelectDisplay();
    } else {
      syncBaseClasses(dark);
    }
  }

  /* ────────────────────── user-pick cross-fade (2026-12-24, v2 native VT) ──────────────────────
     v1 put a 100%-opaque sheet of the OLD background color over the whole
     page and faded it out — the page's content vanished behind a flat solid
     frame for ~30ms, which Andy saw as a bright flicker at the start.
     v2 uses the browser's native View Transitions API: it snapshots the OLD
     page, applies the new theme inside the transition callback, and cross-
     fades old snapshot -> new page with plain opacity (mix-blend-mode normal
     so light themes never overshoot brightness). NEVER a blank frame.
     Fallback (no startViewTransition / reduced motion / embed / studio /
     hidden tab): run the theme change directly — an instant switch, zero
     flash. User picks ONLY: never on load, never on storage sync. */
  var activeThemeVt = null;
  var inPageThemeReapply = false;   /* guard: re-dispatched change for the page's own handler must skip our capture handler */

  function vtStyleInject() {
    if (document.getElementById('tt-theme-vt-style')) return;
    var s = document.createElement('style');
    s.id = 'tt-theme-vt-style';
    s.textContent =
      '::view-transition-old(root),::view-transition-new(root){mix-blend-mode:normal;animation-duration:.25s;animation-timing-function:ease-in-out}' +
      '::view-transition-old(root){animation-name:tt-vt-old}' +
      '::view-transition-new(root){animation-name:tt-vt-new}' +
      '@keyframes tt-vt-old{from{opacity:1}to{opacity:0}}' +
      '@keyframes tt-vt-new{from{opacity:0}to{opacity:1}}';
    (document.head || document.documentElement).appendChild(s);
  }

  function runThemeSwitch(mutate) {
    try {
      if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return mutate();
      if (IS_EMBED || IS_STUDIO || document.hidden) return mutate();
      if (typeof document.startViewTransition !== 'function') return mutate();
      vtStyleInject();
      if (activeThemeVt) { try { activeThemeVt.skipTransition(); } catch (e) {} }
      var vt = document.startViewTransition(function () { mutate(); });
      activeThemeVt = vt;
      var done = function () { if (activeThemeVt === vt) activeThemeVt = null; };
      if (vt.finished) vt.finished.then(done, done);
      /* safety: never leave a transition stuck if a frame stalls */
      setTimeout(function () { try { vt.skipTransition(); } catch (e) {} }, 1500);
    } catch (e) {
      return mutate();
    }
  }

  /* ────────────────────── theme-select patching ───────────────────── */
  function getSelect() { return document.getElementById('theme-select'); }

  function rebuildOptions(sel) {
    var old = sel.querySelector('optgroup[data-ttc]');
    if (old) old.remove();
    var st = readState();
    var g = document.createElement('optgroup');
    g.setAttribute('label', 'Custom themes');
    g.setAttribute('data-ttc', '1');
    st.themes.forEach(function (t) {
      var o = document.createElement('option');
      o.value = 'tt-custom:' + t.id;
      o.textContent = '🎨 ' + t.name;
      g.appendChild(o);
    });
    var n = document.createElement('option');
    n.value = 'tt-custom:new';
    n.textContent = '＋ New custom theme…';
    g.appendChild(n);
    sel.appendChild(g);
    /* built-in seasonal presets — separate group, not user themes */
    var bg2 = sel.querySelector('optgroup[data-ttb]');
    if (bg2) bg2.remove();
    var gb = document.createElement('optgroup');
    gb.setAttribute('label', 'Seasonal');
    gb.setAttribute('data-ttb', '1');
    BUILTIN_PRESETS.forEach(function (t) {
      var o = document.createElement('option');
      o.value = 'tt-builtin:' + t.id;
      o.textContent = (t.icon || '✨') + ' ' + t.name;
      gb.appendChild(o);
    });
    sel.appendChild(gb);
  }

  function syncSelectDisplay() {
    var sel = getSelect();
    if (!sel) return;
    var st = readState();
    if (st.activeId && st.activeId.indexOf(BUILTIN_PREFIX) === 0) {
      sel.value = 'tt-builtin:' + st.activeId.slice(BUILTIN_PREFIX.length);
    } else if (st.activeId && findTheme(st, st.activeId)) {
      sel.value = 'tt-custom:' + st.activeId;
    }
  }

  function patchSelect() {
    var sel = getSelect();
    if (!sel || sel.getAttribute('data-ttc-patched')) return;
    sel.setAttribute('data-ttc-patched', '1');
    rebuildOptions(sel);
  }

  /* Capture-phase on document fires before the select's own bubble
     listener (registered by the page at DOMContentLoaded), so custom
     options never reach the page's applyTheme — which would otherwise
     stomp tt_theme_v1 back to 'light'. */
  document.addEventListener('change', function (e) {
    if (inPageThemeReapply) return;   /* re-dispatched event: let the page's own handler run */
    var t = e.target;
    if (!t || t.id !== 'theme-select') return;
    var v = t.value;
    if (v.indexOf('tt-custom:') === 0) {
      e.stopImmediatePropagation();
      e.preventDefault();
      if (v === 'tt-custom:new') {
        syncSelectDisplay();
        window.location.href = '/themes/?new=1';
      } else {
        activateTheme(v.slice('tt-custom:'.length), 'theme_menu');
      }
    } else if (v.indexOf('tt-builtin:') === 0) {
      e.stopImmediatePropagation();
      e.preventDefault();
      activateBuiltin(v.slice('tt-builtin:'.length), 'theme_menu');
    } else {
      /* Plain built-in (Light / Dark / Classic) picked. Take over the change
         and re-dispatch it INSIDE the View Transition callback so the page's
         own applyTheme mutates the DOM inside the cross-fade, never before
         the old-page snapshot is taken. */
      e.stopImmediatePropagation();
      e.preventDefault();
      runThemeSwitch(function () {
        var st = readState();
        if (st.activeId && st.activeId.indexOf(BUILTIN_PREFIX) === 0) deactivateBuiltin(st);
        st = readState();
        if (st.activeId) {
          st.activeId = null;
          writeState(st);
        }
        removeOverlay();   /* no-op if nothing was applied */
        inPageThemeReapply = true;
        try {
          t.dispatchEvent(new Event('change', { bubbles: true }));
        } finally {
          inPageThemeReapply = false;
        }
      });
    }
  }, true);

  function activateBuiltin(id, source) {
    var t = findBuiltin(id);
    if (!t) { syncSelectDisplay(); return; }
    var st = readState();
    /* already on this preset → nothing to do */
    if (st.activeId === BUILTIN_PREFIX + id) { syncSelectDisplay(); return; }
    runThemeSwitch(function () {
      deactivateBuiltin(st);                       /* tidy a previous preset */
      st = readState();
      st.activeId = BUILTIN_PREFIX + id;
      writeState(st);
      if (t.mascots) mascotBackupSave(t.mascots);
      if (!IS_STUDIO) {
        applyCustom(t);
        ensureBase(t);
      }
      syncSelectDisplay();
    });
    ga('theme_toggle', { theme: 'preset' });
    ga('custom_theme_apply', { tool: 'custom_theme', theme: t.name.toLowerCase(), source: source || 'theme_menu', mode: 'builtin_preset' });
  }

  function activateTheme(id, source) {
    var st0 = readState();
    if (!findTheme(st0, id)) { syncSelectDisplay(); return; }
    runThemeSwitch(function () {
      var st = readState();
      deactivateBuiltin(st);   /* leaving a seasonal preset → restore mascots */
      st = readState();
      var t = findTheme(st, id);
      if (!t) return;
      st.activeId = id;
      writeState(st);
      if (!IS_STUDIO) {
        applyCustom(t);
        ensureBase(t);
      }
      syncSelectDisplay();
    });
    ga('theme_toggle', { theme: 'custom' });
    ga('custom_theme_apply', { tool: 'custom_theme', theme: 'custom', source: source || 'theme_menu' });
  }

  /* Cross-tab/widget live sync: another page (or the studio) writes the
     custom key → re-apply here. */
  window.addEventListener('storage', function (e) {
    if (e.key !== CUSTOM_KEY) return;
    var st = readState();
    var t = null;
    if (st.activeId && st.activeId.indexOf(BUILTIN_PREFIX) === 0) t = findBuiltin(st.activeId.slice(BUILTIN_PREFIX.length));
    else if (st.activeId) t = findTheme(st, st.activeId);
    if (!IS_STUDIO) {
      if (t) { applyCustom(t); ensureBase(t); } else { removeOverlay(); }
    }
    var sel = getSelect();
    if (sel) { rebuildOptions(sel); syncSelectDisplay(); }
  });

  /* ──────────────── account-menu hook (profile entry) ─────────────── */

  function enhanceMenu(menu) {
    if (menu.getAttribute('data-ttc')) return;
    menu.setAttribute('data-ttc', '1');
    var b = document.createElement('button');
    b.type = 'button';
    b.textContent = '🎨 Custom theme';
    b.addEventListener('click', function () {
      window.location.href = '/themes/';
    });
    /* insert before the danger (delete-account) button if present */
    var danger = menu.querySelector('.tt-sync-danger');
    menu.insertBefore(b, danger || null);
  }

  function watchMenus() {
    var mo = new MutationObserver(function (muts) {
      for (var i = 0; i < muts.length; i++) {
        var nodes = muts[i].addedNodes;
        for (var j = 0; j < nodes.length; j++) {
          var n = nodes[j];
          if (n.nodeType !== 1) continue;
          if (n.classList && n.classList.contains('tt-sync-menu')) enhanceMenu(n);
          else if (n.querySelector) {
            var m = n.querySelector('.tt-sync-menu');
            if (m) enhanceMenu(m);
          }
        }
      }
    });
    mo.observe(document.documentElement, { childList: true, subtree: true });
    /* menus that already exist */
    var existing = document.querySelectorAll('.tt-sync-menu');
    for (var k = 0; k < existing.length; k++) enhanceMenu(existing[k]);
  }

  /* ─────────────────────── public API (studio) ────────────────────── */

  window.TTCustomTheme = {
    CUSTOM_KEY: CUSTOM_KEY,
    FREE_LIMIT: FREE_LIMIT,
    MAX_THEMES: MAX_THEMES,
    readState: readState,
    writeState: writeState,
    findTheme: findTheme,
    isPremium: isPremium,
    isDarkTheme: isDarkTheme,
    deactivateBuiltin: deactivateBuiltin,
    findBuiltin: findBuiltin,
    BUILTIN_PREFIX: BUILTIN_PREFIX,
    derive: derive,
    contrast: contrast,
    hslToRgb: hslToRgb,
    applyCustom: applyCustom,
    removeOverlay: removeOverlay,
    ensureBase: ensureBase,
    refreshSelect: function () {
      var sel = getSelect();
      if (sel) { rebuildOptions(sel); syncSelectDisplay(); }
    },
    ga: ga
  };

  /* ───────────────────────────── boot ─────────────────────────────── */

  var bootState = readState();
  var bootTheme = null;
  if (bootState.activeId && bootState.activeId.indexOf(BUILTIN_PREFIX) === 0) {
    bootTheme = findBuiltin(bootState.activeId.slice(BUILTIN_PREFIX.length));
  } else if (bootState.activeId) {
    bootTheme = findTheme(bootState, bootState.activeId);
  }
  if (bootTheme && !IS_STUDIO) {
    /* parse-time apply (script sits in <head>) → no flash of default theme */
    applyCustom(bootTheme);
    var want = isDarkTheme(bootTheme) ? 'dark' : 'light';
    var cur = null;
    try { cur = localStorage.getItem(THEME_KEY); } catch (e) {}
    if (cur !== want) {
      try { localStorage.setItem(THEME_KEY, want); } catch (e) {}
      document.documentElement.classList.toggle('theme-dark', want === 'dark');
      document.documentElement.classList.remove('theme-classic');
    }
  } else if (!bootTheme && !IS_STUDIO) {
    /* ONE-TIME SEASONAL DEFAULT (Andy's call 2026-12-14): every visitor —
       first-timers AND existing users — gets the Christmas preset once,
       so they discover the theme engine. Marker key makes it strictly
       one-shot per browser. Users with an ACTIVE custom theme never reach
       this branch (bootTheme would be set) — their saved creation is
       never stomped. Mascot picks are backed up and restore on
       switch-away, exactly like the manual path. */
    var MIGRATE_KEY = 'tt_xmas2026_defaulted';
    var done = false;
    try { done = !!localStorage.getItem(MIGRATE_KEY); } catch (e) {}
    if (!done && BUILTIN_PRESETS.length) {
      var preset = BUILTIN_PRESETS[0];
      var st0 = readState();
      st0.activeId = BUILTIN_PREFIX + preset.id;
      writeState(st0);
      if (preset.mascots) mascotBackupSave(preset.mascots);
      applyCustom(preset);
      try { localStorage.setItem(THEME_KEY, isDarkTheme(preset) ? 'dark' : 'light'); } catch (e) {}
      document.documentElement.classList.toggle('theme-dark', false);
      document.documentElement.classList.remove('theme-classic');
      try { localStorage.setItem(MIGRATE_KEY, '1'); } catch (e) {}
      ga('theme_toggle', { theme: 'preset' });
      ga('custom_theme_apply', { tool: 'custom_theme', theme: preset.name.toLowerCase(), source: 'first_visit', mode: 'builtin_preset' });
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    if (bootTheme && !IS_STUDIO) ensureBase(bootTheme);
    if (!IS_EMBED) {
      patchSelect();
      watchMenus();
      /* the page's own DOMContentLoaded handler re-syncs the select to the
         base theme after us — re-assert the custom display once it settled */
      setTimeout(syncSelectDisplay, 0);
      setTimeout(syncSelectDisplay, 300);
    }
  });
})();
