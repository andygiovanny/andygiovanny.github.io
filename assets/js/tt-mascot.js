/* tt-mascot.js — transparent WebP mascot engine v1.0
   Replaces the fake 2-frame SVG toggle (index duck theme) and small mp4s
   with real alpha animation (animated WebP), selected per page+state.

   Skin selection:
     - active custom theme may carry mascots:{pageKey:skinId} in
       tt_theme_custom_v1 (set in the Theme Studio's Mascot tab);
     - missing key = 'duck' (house default).
   Fallback honesty:
     - if the active skin has NO file for this page+state, the page keeps
       its pre-existing mascot behavior 100% untouched (SVG swap / mp4).
   No new GA events here (registered params only; skin changes are logged
   by the Theme Studio).
*/
(function () {
  'use strict';

  var REGISTRY = {
    /* page keys → human labels (Mascot tab uses this order) */
    pages: {
      'index':        'Pomodoro Timer',
      '52-17':        '52/17 Sprint',
      'flowtime':     'Flowtime',
      'custom-timer': 'Custom Timer'
    },
    skins: {
      duck: {
        label: 'Study Duck',
        pages: {
          'index': {
            work:  '/assets/mascots/pomodoro-work.webp',
            short: '/assets/mascots/pomodoro-short-break.webp',
            long:  '/assets/mascots/pomodoro-long-break.webp'
          },
          '52-17':        { work: '/assets/mascots/52-17.webp' },
          'flowtime':     { work: '/assets/mascots/flowtime.webp' },
          'custom-timer': { work: '/assets/mascots/custom-timer.webp' }
        },
        /* 200px static first-frame previews (Mascot tab + mockup) */
        thumbs: {
          'index':        '/assets/mascots/thumbs/pomodoro-work.png',
          '52-17':        '/assets/mascots/thumbs/52-17.png',
          'flowtime':     '/assets/mascots/thumbs/flowtime.png',
          'custom-timer': '/assets/mascots/thumbs/custom-timer.png'
        }
      }
    }
  };

  var PAGE_KEY = null;      // 'index' | '52-17' | ...
  var $img = null;          // mascot <img> element (index: #tomato-cartoon)
  var enabled = false;      // engine currently owning the img
  var curState = null;      // last applied state key
  var curSkin = null;       // last applied skin id
  var svgByState = null;    // remembered SVG pair start per state (classic restore)
  var pollTimer = null;

  /* ───────────────────────── helpers ─────────────────────────────── */

  function stateOf() {
    /* index pomodoro mode flags live on window (set by tomato.js / page JS) */
    try {
      if (window.isPomClicked) return 'work';
      if (window.isShortCliked) return 'short';
      if (window.isLongClicked) return 'long';
    } catch (e) {}
    return 'work';
  }

  function isDuckTheme() {
    /* body.theme-classic is the real source of truth (set by applyTheme).
       NOTE: the legacy #theme-toggle checkbox is INVERTED — checked=classic —
       do not read it. Light AND dark are both duck-art themes. */
    return !document.body.classList.contains('theme-classic');
  }

  function activeSkinId() {
    try {
      var ct = window.TTCustomTheme;
      if (ct) {
        var st = ct.readState();
        if (st && st.activeId) {
          var t = ct.findTheme(st, st.activeId);
          if (t && t.mascots) {
            return t.mascots[PAGE_KEY] || t.mascots['*'] || 'duck';
          }
        }
      }
    } catch (e) {}
    return 'duck';
  }

  function skinFiles(skinId) {
    var s = REGISTRY.skins[skinId];
    if (!s || !s.pages[PAGE_KEY]) return null;
    return s.pages[PAGE_KEY];
  }

  function fileFor(skinId, state) {
    var files = skinFiles(skinId);
    if (!files) return null;
    return files[state] || files.work || null;
  }

  /* ─────────────────────── index wiring ──────────────────────────── */

  /* tomato.js runs setInterval(imageDancing, 1000) which swaps the img
     between two SVGs. The interval captured the ORIGINAL function object at
     registration time, so overriding window.imageDancing cannot stop it —
     instead imageDancing early-returns on the __ttMascotOwns flag
     (see the guard at the top of imageDancing in tomato.js). */
  function disableSvgSwap() { window.__ttMascotOwns = true; }
  function restoreSvgSwap() { window.__ttMascotOwns = false; }

  function applyEngine() {
    var skinId = activeSkinId();
    var state = stateOf();
    var webp = fileFor(skinId, state);

    if (!isDuckTheme() || !webp) {
      /* classic tomato theme, or no file for this state → legacy behavior */
      if (enabled) {
        enabled = false;
        restoreSvgSwap();
        var svg = svgByState && svgByState[state];
        if (svg) $img.setAttribute('src', svg);
      }
      curSkin = skinId; curState = state;
      return;
    }

    if (!enabled) {
      /* remember the classic SVG for this state so toggling back restores it */
      var cur = $img.getAttribute('src') || '';
      if (cur.indexOf('assets/images/') === 0) {
        svgByState = svgByState || {};
        svgByState[state] = cur;
      }
      disableSvgSwap();
      enabled = true;
    }

    if (curSkin !== skinId || curState !== state || $img.getAttribute('src') !== webp) {
      $img.setAttribute('src', webp);
    }
    curSkin = skinId; curState = state;
  }

  function idlePreload() {
    /* fetch the other states' files on idle so mode switches are instant;
       desktop-majority audience, per-state lazy load stays the rule */
    var skinId = activeSkinId();
    var files = skinFiles(skinId);
    if (!files) return;
    var done = false;
    function go() {
      if (done) return; done = true;
      Object.keys(files).forEach(function (k) {
        var im = new Image();
        im.src = files[k];
      });
    }
    if ('requestIdleCallback' in window) {
      window.requestIdleCallback(go, { timeout: 4000 });
    } else {
      setTimeout(go, 3000);
    }
  }

  /* ────────────────────────── public ─────────────────────────────── */

  window.TTMascot = {
    REGISTRY: REGISTRY,

    /* pageKey: 'index' | '52-17' | 'flowtime' | 'custom-timer'
       opts.imgSelector: mascot img selector (default '#tomato-cartoon') */
    init: function (pageKey, opts) {
      opts = opts || {};
      PAGE_KEY = pageKey;
      $img = document.querySelector(opts.imgSelector || '#tomato-cartoon');
      if (!$img) return;

      applyEngine();
      idlePreload();

      /* poll covers mode clicks + theme toggle + cross-tab theme change;
         cheap (500ms, no DOM writes unless something changed) */
      pollTimer = setInterval(applyEngine, 500);

      /* theme toggles are instant feedback — don't wait for the poll.
         (jQuery .trigger('change') on the hidden checkbox is NOT a real DOM
         event, so watch the body class instead.) */
      if (window.MutationObserver) {
        new MutationObserver(function () { applyEngine(); })
          .observe(document.body, { attributes: true, attributeFilter: ['class'] });
      }

      window.addEventListener('storage', function (e) {
        if (e.key === (window.TTCustomTheme && window.TTCustomTheme.CUSTOM_KEY)) applyEngine();
      });
    },

    /* matrix for the Theme Studio Mascot tab:
       {pages:{key:label}, skins:{skinId:{label, pages:{pageKey:{states,thumb}}}}} */
    availability: function () {
      var out = { pages: REGISTRY.pages, skins: {} };
      Object.keys(REGISTRY.skins).forEach(function (id) {
        var s = REGISTRY.skins[id];
        out.skins[id] = { label: s.label, pages: {} };
        Object.keys(s.pages).forEach(function (pk) {
          out.skins[id].pages[pk] = {
            states: Object.keys(s.pages[pk]),
            thumb: (s.thumbs && s.thumbs[pk]) || null
          };
        });
      });
      return out;
    }
  };
})();
