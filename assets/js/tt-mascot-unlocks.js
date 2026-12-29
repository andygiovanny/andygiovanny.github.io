/* tt-mascot-unlocks.js — mascot unlock engine v2.2 (2026-12-16, Light)
   CHASE MODEL (1-by-1), Andy's locked design (2026-12-14), ZERO-START RULE
   (Andy 2026-12-15: "everyone start from 0 as soon as this update goes live
   … there is no fun if pre-unlocked"):
   - ONE active unlock chase at a time. Only the chased item accrues new
     progress; switching anytime freezes its progress FOREVER (stored per
     item) and it resumes where it left off when re-activated.
   - ZERO START, NO RETROACTIVE CREDIT: all-time stats NEVER pre-unlock
     anything — not in migration, not on activation. A chase always starts
     at base = the metric's CURRENT value, so progress = what you earn FROM
     NOW while chasing. State is versioned (v:2); any older stored state is
     wiped to a fresh start on load.
   - DAY CREDIT, ONCE PER CALENDAR DAY (Andy 2026-12-16): a 'days' chase may
     start at 1/target when today already has focus, but the date is stamped
     in state so switching/reactivating another day-chase cannot credit the
     same day again.
   - Tiers: base (default + Christmas series, always unlocked — Christmas
     rides the seasonal preset, locking it would blank the preset's mascot
     map) / common / rare / epic / legendary (all-time stat milestones,
     chased 1-by-1) / supporter (premium flag, live-checked — usable only
     WHILE a supporter, per Andy's call).
   - STREAK POINTS metric (Andy's "2 in a row = 1 streak"): one point per
     focus-day whose PREVIOUS day also has focus. Never resets when a run
     snaps (miss-friendly), retroactive, monotone — the right currency for
     1-by-1 accrual. The old longest-streak metric stays exposed as
     metrics().streak for compat.
   - Persisted state (auto-synced by tt-sync's ^(tt|byo)_ prefix rule):
       tt_mascot_unlocks_v1 = {
         v:2, mig:1,
         chase: null | { id:<itemId>, base:<metric snapshot>, dayCredit:0|1 },
         acc:  { <itemId>: <banked progress in metric units> },
         seen: { <itemId>:1 },       // dismissed "new" badges
         dcDay: null | 'YYYY-MM-DD' // calendar day already day-credited
       }
   - No timer disturbance: nothing here runs on ticks; pages recompute on
     demand. Detection of "just unlocked" = unlocked-but-unseen (pending()).
   GA4: banking a milestone unlock fires mascot_unlocked {tool, source} once;
     assignment/claim/pin/goal events fire in the Studio + pin/widget layers
     (all params registered).
*/
(function () {
  'use strict';

  var KEY = 'tt_mascot_unlocks_v1';
  var PREMIUM_KEY = 'tt_premium_v1';
  var PIN_KEY = 'tt_mascot_pin_v1';   /* user-chosen chip tracker (any mascot) */
  /* unlock cards waiting on the timer pages (drawn by tt-rewards.js):
     { v:1, cards:[{id,at}], reward:{key,at} } — separate from unlock progress */
  var CARDS_KEY = 'tt_duck_cards_v1';
  var STATE_V = 2;

  /* ── tiers ─────────────────────────────────────────────────────────
     'base'      = default + christmas series — always unlocked.
     'supporter' = explicit crown-jewel picks (1–2 per series) — premium flag.
     common/rare/epic = milestone tiers, per-series default. Requirement
     schemes cycle per item via a stable id hash, so adding new items to a
     series NEVER reshuffles existing requirements.
     legendary = one crown pick per permanent series (map below). */
  var SERIES_TIER = {
    christmas: 'base',
    rain:      'common',
    japan:     'rare',
    hiking:    'rare',
    museum:    'epic',
    space:     'epic',
    farm:      'epic',
    daily:     'epic',
    airplane:  'common',
    'duck-and-tomato': 'common',
    arcade:    'rare',
    architect: 'rare',
    overworked: 'epic',
    camping:   'rare'
  };
  var SUPPORTER = [
    'japan-travel-duck', 'shinkansen-duck',   /* Japan     */
    'top-of-the-mountain', 'dream-3',         /* Hiking    */
    'opening-umbrella', 'rainbow',            /* Rain      */
    'museum-opening', 'pharaoh',              /* Museum    */
    'riding-spaceship', 'flag',               /* Space     */
    'duck-and-cow', 'tractor',                /* Farm      */
    'coffee-and-toast', 'working-on-laptop',  /* Daily     */
    'airplane-ticket', 'airplane-working-in-the-sky', /* Airplane */
    'duck-and-tomato-chart', 'duck-and-tomato-working', /* Duck and Tomato */
    'duck-and-dolls', 'the-king'              /* Arcade    */,
    'architect-coffee-break', 'architect-meeting', /* Architect */
    'ramen-break', 'sofa-nap'                 /* Overworked */,
    'tent', 'tent-and-coffee'                 /* Camping   */
  ];
  /* LEGENDARY (Andy's 4th tier): two on STREAK POINTS = the calendar floor
     that cannot be rushed, grinded or idled; the others mix long-run grinds
     so different play styles each get a final boss. Numbers retuned for the
     1-by-1 chase (each is chased alone, so single targets come down). */
  var LEGENDARY = {
    'sakura-duck':       { m: 'streaks', t: 25 },  /* Japan  */
    'sitting-on-moon':   { m: 'streaks', t: 25 },  /* Space  */
    'hiking-together':   { m: 'sessions', t: 60 }, /* Hiking */
    'study-duck':        { m: 'focusMin', t: 1500 },/* Rain  */
    'museum-curator':    { m: 'days', t: 30 },     /* Museum */
    'farm-duck':         { m: 'streaks', t: 25 },  /* Farm   */
    'exercise':          { m: 'streaks', t: 25 },  /* Daily  */
    'airplane-landed':   { m: 'focusMin', t: 1500 },/* Airplane */
    'duck-and-tomato-high-five': { m: 'sessions', t: 60 }, /* Duck and Tomato */
    'hammer-game':       { m: 'sessions', t: 60 }, /* Arcade */
    'architect-celebration': { m: 'sessions', t: 60 }, /* Architect */
    'burned-out':        { m: 'streaks', t: 25 },  /* Overworked */
    'campfire':          { m: 'streaks', t: 25 }   /* Camping */
  };

  /* Milestone schemes per tier — targets in display units (minutes for
     time metrics). CHASE-RETUNED (2026-12-14): under 1-by-1 each item is
     chased alone, so the full-collection journey = the SUM and individual
     targets come down vs the parallel model:
       common = day 1 first wins · rare = week 1-2 · epic = week 3-6 ·
       legendary above carries the day-~66 habit window. */
  var SCHEMES = {
    common: [
      { m: 'focusMin', t: 30 },  { m: 'breakMin', t: 15 },
      { m: 'sessions', t: 3 },   { m: 'days', t: 2 },
      { m: 'streaks', t: 1 },    { m: 'breaks', t: 3 },
      { m: 'tasks', t: 5 }
    ],
    rare: [
      { m: 'focusMin', t: 180 }, { m: 'breakMin', t: 60 },
      { m: 'sessions', t: 15 },  { m: 'days', t: 5 },
      { m: 'streaks', t: 4 },    { m: 'breaks', t: 15 },
      { m: 'tasks', t: 25 }
    ],
    epic: [
      { m: 'focusMin', t: 900 }, { m: 'breakMin', t: 180 },
      { m: 'sessions', t: 45 },  { m: 'days', t: 14 },
      { m: 'streaks', t: 12 },   { m: 'breaks', t: 45 },
      { m: 'tasks', t: 75 }
    ]
  };

  /* ── registry access (soft dependency: works on pages that only load
     ttstats.js by falling back to the embedded series map) ── */
  function registry() {
    try {
      if (window.TTMascot && window.TTMascot.availability) {
        return window.TTMascot.availability();
      }
    } catch (e) {}
    return null;
  }

  function seriesMap() {
    var r = registry();
    if (r && r.series) return r.series;
    /* fallback mirror of REGISTRY.series (tt-mascot.js) */
    return {
      'default':   ['work', 'short', 'long', 'sprint', 'flow', 'custom', 'wilt'],
      'christmas': ['christmas-fireplace', 'christmas-tree', 'delivery-present', 'duck-and-friends', 'elf-factory', 'making-cookies', 'nice-list', 'santa', 'winter-duck'],
      'japan':     ['japan-bus-duck', 'japan-castle-duck', 'japan-cycling-duck', 'japan-duck', 'japan-travel-duck', 'kyoto-duck', 'sakura-duck', 'shinkansen-duck', 'tokyo-duck'],
      'hiking':    ['autumn-forest', 'climbing', 'climbing-together', 'dream-3', 'hiking', 'hiking-preparation', 'hiking-together', 'top-of-the-mountain', 'walking-in-the-forest'],
      'rain':      ['eating-cookies', 'looking-out-a-window', 'opening-umbrella', 'rainbow', 'raining', 'study-duck', 'subway-duck', 'playing-in-the-rain', 'waiting-bus'],
      'museum':    ['art-and-portrait', 'dinosaur', 'knight-and-armor', 'museum-curator', 'museum-opening', 'pharaoh', 'seeing-stuff', 'statue'],
      'space':     ['flag', 'floating-in-space', 'moon-and-duck', 'riding-spaceship', 'riding-star', 'sitting-on-moon'],
      'farm':      ['duck-and-cow', 'farm-duck', 'sleepin-on-cart', 'sleeping-on-hay', 'tea-break', 'tractor'],
      'daily':     ['cleaning-house', 'coffee-and-toast', 'exercise', 'laundry', 'working-on-laptop', 'reading-books', 'sleeping', 'chilling'],
      'airplane':  ['airplane-flying', 'airplane-landed', 'airplane-looking-out-the-window', 'airplane-ticket', 'airplane-working-in-the-sky'],
      'duck-and-tomato': ['duck-and-tomato-brainstorming', 'duck-and-tomato-chart', 'duck-and-tomato-high-five', 'duck-and-tomato-working'],
      'arcade':    ['crane', 'duck-and-dolls', 'losing-a-game', 'the-king', 'tired-duck', 'tired-rabbit', 'animation', 'hammer-game'],
      'architect': ['architect-celebration', 'architect-coffee-break', 'architect-crane', 'architect-making-plans', 'architect-material-building', 'architect-material-ready', 'architect-meeting', 'architect-starting-to-build', 'architect-working'],
      'overworked': ['all-done', 'burned-out', 'creative-writing', 'omg', 'ramen-break', 'sofa-nap'],
      'camping':   ['campfire', 'cooking-lunch', 'fishing', 'grilling-fish', 'grilling-food', 'preparing-tent', 'tent', 'tent-and-coffee', 'waking-up']
    };
  }

  function allIds() {
    var out = [];
    var sm = seriesMap();
    Object.keys(sm).forEach(function (k) { out = out.concat(sm[k]); });
    return out;
  }

  function seriesOf(id) {
    var sm = seriesMap();
    var keys = Object.keys(sm);
    for (var i = 0; i < keys.length; i++) {
      if (sm[keys[i]].indexOf(id) !== -1) return keys[i];
    }
    return null;
  }

  function tierOf(id) {
    var s = seriesOf(id);
    if (!s) return null;
    if (id === 'test-cleaning-2') return 'common';   /* TEST DUCK */
    if (s === 'default') return 'base';
    if (SUPPORTER.indexOf(id) !== -1) return 'supporter';
    if (LEGENDARY[id]) return 'legendary';
    return SERIES_TIER[s] || 'common';
  }

  /* stable per-item scheme pick (id hash — index-independent) */
  function hashId(id) {
    var h = 0;
    for (var i = 0; i < id.length; i++) { h = (h * 31 + id.charCodeAt(i)) | 0; }
    return Math.abs(h);
  }

  function reqOf(id) {
    var tier = tierOf(id);
    if (id === 'test-cleaning-2' && tier) return { m: 'focusMin', t: 1 };   /* TEST DUCK */
    if (tier === 'legendary') return LEGENDARY[id];
    if (tier !== 'common' && tier !== 'rare' && tier !== 'epic') return null;
    var arr = SCHEMES[tier];
    return arr[hashId(id) % arr.length];
  }

  /* ── stat metrics (all-time, retroactive by construction) ── */
  function metrics() {
    var out = { focusMin: 0, breakMin: 0, sessions: 0, breaks: 0, tasks: 0, days: 0, streak: 0, streaks: 0 };
    try {
      if (!window.ttStats) return out;
      var rep = window.ttStats.report(0, Infinity) || {};
      out.focusMin = Math.floor((rep.focusSec || 0) / 60);
      out.breakMin = Math.floor((rep.breakSec || 0) / 60);
      out.sessions = rep.focusN || 0;
      out.breaks = rep.breakN || 0;
      out.tasks = rep.tasks || 0;
      /* distinct focus days + STREAK POINTS: one point per focus-day whose
         previous day also has focus ("2 in a row = 1 streak"). Never resets
         when a run snaps — a gap just pauses point growth. */
      var d = window.ttStats.data() || { s: [] };
      var set = {};
      for (var i = 0; i < d.s.length; i++) {
        if (d.s[i].k === 'focus') set[window.ttStats.dayKey(d.s[i].s)] = true;
      }
      var keys = Object.keys(set).sort();
      out.days = keys.length;
      var pts = 0, prev = null;
      for (var j = 0; j < keys.length; j++) {
        var ts = new Date(keys[j] + 'T00:00:00').getTime();
        if (prev !== null && ts - prev === 86400000) pts++;
        prev = ts;
      }
      out.streaks = pts;
      /* longest streak (permanent record) — kept for compat */
      var fs = window.ttStats.focusStreaks ? window.ttStats.focusStreaks() : { longest: 0 };
      out.streak = fs.longest || 0;
    } catch (e) {}
    return out;
  }

  /* ── persisted state: chase + banked progress + seen ── */
  function fresh() {
    return { v: STATE_V, mig: 0, chase: null, acc: {}, seen: {}, dcDay: null };
  }
  function load() {
    try {
      var o = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (o && typeof o === 'object') {
        /* ZERO-START (Andy 2026-12-15): state from any earlier build —
           including the v2.0 migration that pre-banked unlocks from old
           stats — is wiped. Everyone starts the ladder from 0 the moment
           this update goes live. */
        if (o.v !== STATE_V) return fresh();
        if (!o.acc || typeof o.acc !== 'object') o.acc = {};
        if (!o.seen || typeof o.seen !== 'object') o.seen = {};
        if (o.dcDay != null && typeof o.dcDay !== 'string') o.dcDay = null;
        if (o.chase && (typeof o.chase !== 'object' || typeof o.chase.id !== 'string')) {
          o.chase = null;
        } else if (o.chase) {
          if (typeof o.chase.base !== 'number') o.chase.base = 0;
          if (typeof o.chase.dayCredit !== 'number') o.chase.dayCredit = 0;
        }
        if (o.last && typeof o.last !== 'string') o.last = null;
        return o;
      }
    } catch (e) {}
    return fresh();
  }
  function save(o) {
    o.v = STATE_V;
    try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {}
    try { window.dispatchEvent(new CustomEvent('tt-mascot-unlocks-change')); } catch (e) {}
  }

  /* one-time upgrade from the v1 parallel model: the old single goal
     becomes the active chase starting from now. ZERO-START rule: nothing
     is pre-banked from all-time stats — the ladder starts at 0 for
     everyone (Andy 2026-12-15). Runs lazily on the first engine call once
     ttStats is available. */
  var migrating = false;
  function ensure() {
    if (migrating) return;
    var o = load();
    if (o.mig) return;
    if (!window.ttStats) return; /* stats engine absent — retry next call */
    migrating = true;
    var g = o.goal;
    delete o.goal;
    if (g && reqOf(g) && (o.acc[g] || 0) < reqOf(g).t) startChase(o, g);
    o.mig = 1;
    save(o);
    migrating = false;
  }

  /* DAY CREDIT (Andy 2026-12-16): a 'days' chase may count TODAY when
     today already has focus, but each calendar day can be credited only
     ONCE across all day-chases. Without this stamp, switching mascots
     re-banked the same day and activation spam could fabricate progress. */
  function todayKey() {
    try { return window.ttStats.dayKey(Date.now()); } catch (e) { return null; }
  }
  function dayCredit() {
    try {
      if (!window.ttStats) return 0;
      var d = window.ttStats.data() || { s: [] };
      var tk = todayKey();
      if (!tk) return 0;
      for (var i = d.s.length - 1; i >= 0; i--) {
        if (d.s[i].k === 'focus' && window.ttStats.dayKey(d.s[i].s) === tk) return 1;
      }
    } catch (e) {}
    return 0;
  }
  /* claim today's one-time day credit into the state; returns 0/1 */
  function claimDayCredit(o, req) {
    if (!o || !req || req.m !== 'days') return 0;
    var tk = todayKey();
    if (!tk || o.dcDay === tk || !dayCredit()) return 0;
    o.dcDay = tk;
    return 1;
  }
  /* start a chase at the metric's CURRENT value; day-chases may carry a
     one-time starting credit for today. */
  function startChase(o, id) {
    var req = reqOf(id);
    if (!req) return false;
    var cur = metrics()[req.m] || 0;
    var credit = claimDayCredit(o, req);
    o.chase = { id: id, base: cur, dayCredit: credit };
    logStart(id, o.acc[id] || 0);
    o.last = id;                 /* empty-state chip keeps this name */
    return true;
  }

  /* default first chase (Andy 2026-12-15; the duck changed from Raining to
     Brainstorming 2026-12-29, only for people who had no chase yet), INDEPENDENT of the migration:
     a user with no chase and no banked 'Brainstorming' unlock starts chasing
     'Brainstorming' — the easy common mascot — so the unlock chip shows progress
     from day one. FALLBACK: if 'Brainstorming' is already unlocked (its chase was
     completed earlier), start on the NEXT-easiest unbanked mascot instead,
     so the chip still shows a chase from day one. ONCE EVER (dchase marker): when the chase
     later completes or is cleared, the empty-state CTA ("Click to unlock")
     takes over and the user picks the next chase — the cycle never
     auto-repeats (Andy's spec: "when the unlock of the rain is done the
     chip will prompt user to click to unlock"). An existing chase always
     wins; idempotent. */
  var defaulting = false;
  function ensureDefaultChase() {
    if (defaulting) return;
    if (!window.ttStats) return;
    var o = load();
    if (o.chase || o.dchase) return;
    var pick = null;
    var first = 'duck-and-tomato-brainstorming';
    var dr = reqOf(first);
    if (dr && (o.acc[first] || 0) < dr.t) {
      pick = first;
    } else {
      /* Brainstorming already unlocked (its chase was completed earlier) —
         fall through the rarity ladder to the first unbanked mascot */
      var ids = allIds();
      for (var i = 0; i < ids.length; i++) {
        var t = tierOf(ids[i]);
        if (t === 'base' || t === 'supporter') continue;
        var r = reqOf(ids[i]);
        if (r && (o.acc[ids[i]] || 0) < r.t) { pick = ids[i]; break; }
      }
    }
    if (!pick) return;
    defaulting = true;
    if (startChase(o, pick)) {
      o.dchase = 1;
      save(o);
    }
    defaulting = false;
  }

  function loadCards() {
    var o = null;
    try { o = JSON.parse(localStorage.getItem(CARDS_KEY) || 'null'); } catch (e) {}
    if (!o || typeof o !== 'object') o = { v: 1 };
    if (!Array.isArray(o.cards)) o.cards = [];
    return o;
  }
  function saveCards(o) {
    try { localStorage.setItem(CARDS_KEY, JSON.stringify(o)); } catch (e) {}
    try { window.dispatchEvent(new CustomEvent('tt-duck-cards-change')); } catch (e) {}
  }
  function addCard(id) {
    var o = loadCards();
    if (o.cards.some(function (c) { return c.id === id; })) return;
    var card = { id: id, at: Date.now() };
    var l = o.log && o.log[id];
    if (l && !l.from) { card.focusSec = l.sec; card.tasks = l.tasks; delete o.log[id]; }
    o.cards.push(card);
    saveCards(o);
  }
  function removeCards(ids) {
    var o = loadCards();
    var left = o.cards.filter(function (c) { return ids.indexOf(c.id) === -1; });
    if (left.length === o.cards.length) return;
    o.cards = left;
    saveCards(o);
  }

  /* what went into an unlock (for the shareable card), kept beside the cards:
     log[id] = { sec, tasks:[title], from: null | { sec, done:[taskId] } }.
     Only for chases recorded from their very first start, so the numbers are
     never partial. Written quietly: no change event mid-save. */
  function focusSecNow() {
    try { return (window.ttStats.report(0, Infinity) || {}).focusSec || 0; } catch (e) { return 0; }
  }
  function doneTasks() {
    try {
      var t = JSON.parse(localStorage.getItem('tt_tasks_v1') || 'null');
      return (t && Array.isArray(t.tasks) ? t.tasks : []).filter(function (x) { return x && x.done; });
    } catch (e) { return []; }
  }
  function writeLog(id, fn) {
    var o = loadCards();
    if (!o.log || typeof o.log !== 'object') o.log = {};
    if (fn(o.log) === false) return;
    try { localStorage.setItem(CARDS_KEY, JSON.stringify(o)); } catch (e) {}
  }
  function logStart(id, banked) {
    writeLog(id, function (log) {
      if (!log[id] && banked > 0) return false;
      var l = log[id] || { sec: 0, tasks: [] };
      l.from = { sec: focusSecNow(), done: doneTasks().map(function (t) { return String(t.id); }) };
      log[id] = l;
    });
  }
  function logStop(id) {
    writeLog(id, function (log) {
      var l = log[id];
      if (!l || !l.from) return false;
      l.sec += Math.max(0, focusSecNow() - l.from.sec);
      doneTasks().forEach(function (t) {
        var title = String(t.title || '').slice(0, 80);
        if (l.from.done.indexOf(String(t.id)) === -1 && title && l.tasks.length < 30) l.tasks.push(title);
      });
      l.from = null;
    });
  }

  /* GA4: one event at the moment a milestone mascot transitions to unlocked
     (both banking paths below). Params use only registered GA4 fields. */
  function trackUnlock(id) {
    addCard(id);
    try {
      if (window.TTEvent) window.TTEvent('mascot_unlocked', { tool: id, source: 'unlock_engine' });
    } catch (e) {}
  }

  /* freeze the active chase's freshly-earned progress into acc (in-memory;
     the caller saves). Switching goals never loses progress. */
  function freeze(o) {
    if (!o.chase) return;
    o.last = o.chase.id;         /* empty-state chip keeps this name */
    var req = reqOf(o.chase.id);
    logStop(o.chase.id);
    if (req) {
      var cur = metrics()[req.m] || 0;
      var gained = Math.max(0, cur - (o.chase.base || 0));
      if (req.m === 'days') {
        gained += o.chase.dayCredit || 0;
        if (gained > 0 && dayCredit()) o.dcDay = todayKey();
      }
      if (gained > 0) {
        var wasLocked = (o.acc[o.chase.id] || 0) < req.t;
        o.acc[o.chase.id] = Math.min(req.t, (o.acc[o.chase.id] || 0) + gained);
        if (wasLocked && o.acc[o.chase.id] >= req.t) trackUnlock(o.chase.id);
      }
    }
    o.chase = null;
  }

  /* ── progress / unlock state ── */
  function progress(id) {
    ensure();
    ensureDefaultChase();
    var req = reqOf(id);
    if (!req) return null;
    var o = load();
    var acc = o.acc[id] || 0;
    var cur = acc;
    var active = !!(o.chase && o.chase.id === id);
    if (active && acc < req.t) {
      var live = Math.max(0, (metrics()[req.m] || 0) - (o.chase.base || 0));
      if (req.m === 'days') live += o.chase.dayCredit || 0;
      cur = acc + live;
    }
    var met = cur >= req.t;
    if (met && active && acc < req.t) {
      /* bank the win: unlock can never be lost afterwards (stat deletes,
         imports, sync overwrites — all safe), and the chase slot frees up */
      var o2 = load();
      o2.acc[id] = req.t;
      o2.chase = null;
      o2.last = id;              /* empty-state chip keeps this name */
      if (req.m === 'days' && dayCredit()) o2.dcDay = todayKey();
      save(o2);
      logStop(id);
      trackUnlock(id);
      cur = req.t;
    }
    return {
      metric: req.m,
      current: Math.floor(Math.min(cur, req.t)),
      target: req.t,
      pct: req.t > 0 ? Math.min(1, cur / req.t) : 1,
      met: met
    };
  }

  function premium() {
    try { return localStorage.getItem(PREMIUM_KEY) === '1'; } catch (e) { return false; }
  }

  function isUnlocked(id) {
    var tier = tierOf(id);
    if (!tier) return false;          /* unknown id: never offer it */
    if (tier === 'base') return true;
    if (tier === 'supporter') return premium();
    var p = progress(id);
    return !!(p && p.met);
  }

  function unlockedIds() { return allIds().filter(isUnlocked); }
  function lockedIds() { return allIds().filter(function (id) { return !isUnlocked(id); }); }

  function summary() {
    var ids = allIds(), byTier = { base: 0, common: 0, rare: 0, epic: 0, legendary: 0, supporter: 0 };
    var un = 0;
    ids.forEach(function (id) {
      var t = tierOf(id);
      if (byTier[t] != null) byTier[t]++;
      if (isUnlocked(id)) un++;
    });
    return { total: ids.length, unlocked: un, byTier: byTier };
  }

  /* ── requirement labels ── */
  function fmtDur(min) {
    if (min < 60) return min + ' min';
    var h = min / 60;
    return (h % 1 ? h.toFixed(1) : h) + (h === 1 ? ' hour' : ' hours');
  }
  function reqLabel(id) {
    var req = reqOf(id);
    if (!req) return null;
    switch (req.m) {
      case 'focusMin': return 'Focus ' + fmtDur(req.t) + ' (all time)';
      case 'breakMin': return 'Take ' + fmtDur(req.t) + ' of breaks';
      case 'sessions': return 'Complete ' + req.t + ' focus sessions';
      case 'breaks':   return 'Take ' + req.t + ' breaks';
      case 'days':     return 'Focus on ' + req.t + ' different days';
      case 'streaks':  return req.t === 1
                         ? 'Build 1 streak (focus 2 days in a row)'
                         : 'Build ' + req.t + ' streaks (2 focus days in a row = 1)';
      case 'streak':   return 'Reach a ' + req.t + '-day focus streak';
      case 'tasks':    return 'Complete ' + req.t + ' tasks';
    }
    return null;
  }
  /* short remaining text for pins/chips: "3h 20m to go" */
  function remainingLabel(id) {
    var p = progress(id);
    if (!p || p.met) return null;
    var left = p.target - p.current;
    switch (p.metric) {
      case 'focusMin': return fmtDur(left) + ' focus to go';
      case 'breakMin': return fmtDur(left) + ' breaks to go';
      case 'sessions': return left + ' sessions to go';
      case 'breaks':   return left + ' breaks to go';
      case 'days':     return left + ' days to go';
      case 'streaks':  return (left === 1 ? '1 streak' : left + ' streaks') + ' to go';
      case 'streak':   return left + ' streak days to go';
      case 'tasks':    return left + ' tasks to go';
    }
    return null;
  }

  /* ── the chase (public goal API kept for the pin surfaces) ── */
  function goal() {
    ensure();
    ensureDefaultChase();
    var o = load();
    if (o.chase) {
      progress(o.chase.id);      /* banks + frees the slot when complete */
      o = load();
    }
    return o.chase ? o.chase.id : null;
  }
  function setGoal(id) {
    ensure();
    var tier = tierOf(id);
    if (tier !== 'common' && tier !== 'rare' && tier !== 'epic' && tier !== 'legendary') return false;
    var req = reqOf(id);
    var o = load();
    if ((o.acc[id] || 0) >= req.t) return false; /* already unlocked */
    freeze(o);                   /* bank the previous chase first */
    if (!startChase(o, id)) return false;
    save(o);
    /* picking a new duck to unlock clears the waiting unlock cards */
    removeCards(loadCards().cards.map(function (c) { return c.id; }));
    return true;
  }
  function clearGoal() {
    var o = load();
    freeze(o);
    save(o);
  }

  /* "just unlocked, not yet seen" — the celebration queue */
  function pending() {
    var o = load();
    return unlockedIds().filter(function (id) {
      return tierOf(id) !== 'base' && !o.seen[id];
    });
  }
  function markSeen(id) {
    var o = load();
    o.seen[id] = 1;
    save(o);
  }
  function markAllSeen() {
    var o = load();
    pending().forEach(function (id) { o.seen[id] = 1; });
    save(o);
  }

  window.TTMascotUnlocks = {
    KEY: KEY,
    CARDS_KEY: CARDS_KEY,
    loadCards: loadCards,
    saveCards: saveCards,
    removeCards: removeCards,
    seriesOf: seriesOf,
    tierOf: tierOf,
    reqOf: reqOf,
    reqLabel: reqLabel,
    remainingLabel: remainingLabel,
    metrics: metrics,
    progress: progress,
    isUnlocked: isUnlocked,
    unlockedIds: unlockedIds,
    lockedIds: lockedIds,
    summary: summary,
    premium: premium,
    goal: goal,
    /* last chased mascot id (persists through completion/switch/clear) —
       the empty-state chip shows its NAME above "Click to unlock" */
    last: function () { ensure(); ensureDefaultChase(); return load().last || null; },
    /* user-pinned tracker (tt_mascot_pin_v1, Andy 2026-12-15): OPTIONAL —
       pin ANY mascot to the timer chip from its collection card, chased or
       not. Never set automatically. One tracked mascot at a time. */
    pin: function () {
      try {
        var id = localStorage.getItem(PIN_KEY);
        return (id && tierOf(id)) ? id : null;
      } catch (e) { return null; }
    },
    setPin: function (id) {
      if (!tierOf(id)) return false;
      try { localStorage.setItem(PIN_KEY, id); } catch (e) {}
      try { window.dispatchEvent(new CustomEvent('tt-mascot-unlocks-change')); } catch (e) {}
      return true;
    },
    clearPin: function () {
      try { localStorage.removeItem(PIN_KEY); } catch (e) {}
      try { window.dispatchEvent(new CustomEvent('tt-mascot-unlocks-change')); } catch (e) {}
    },
    setGoal: setGoal,
    clearGoal: clearGoal,
    pending: pending,
    markSeen: markSeen,
    markAllSeen: markAllSeen
  };
})();
