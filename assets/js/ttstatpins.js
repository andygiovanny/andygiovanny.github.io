/* TomatoTimers Stats Pins v2.5 — shared stats pin chip for timer pages.
   A pin is a METRIC x TIMEFRAME combo: 4 metrics (focus/breaks/tasks/sessions)
   x 5 timeframes (today/week/month/custom/all) = 20 options, max 5 pinned,
   stored in tt_stat_pins_v1 as e.g. 'focus:today'. Renders ONE combined
   stats chip into #statsPins; each pinned combo is a column (muted label on
   top, bold value below). NEXT TO IT the mascot-unlock chip renders as its
   OWN standalone chip (v2.3, Andy 2026-12-15) — PIN-CONTROLLED since v2.5:
   stored as 'mascot:unlock' in the same pins array, toggled from the stats
   page pinboard. Fresh seed includes it (5 total); existing users get it
   ONE-TIME only if their board has a free slot (full boards are never
   displaced — Andy 2026-12-15). Active chase = mascot THUMB + NAME + 0-100%
   progress bar; empty state = LAST chased mascot's NAME + "Click to unlock"
   (bar hidden) → /themes/?tab=mascot.
   Localized via <html lang>; falls back to English.
   Requires ttstats.js loaded first. */
(function () {
    var KEY = 'tt_stat_pins_v1';
    var UNLOCK_PIN = 'mascot:unlock';
    /* v2.3 cleanup: the mascot goal used to live INSIDE the pins store as
       'goal:active' (v2.1/v2.2). Strip any leftover so it never renders. */
    try {
        var _o = JSON.parse(localStorage.getItem(KEY) || 'null');
        if (_o && Array.isArray(_o.pins) && _o.pins.indexOf('goal:active') !== -1) {
            _o.pins = _o.pins.filter(function (p) { return p !== 'goal:active'; });
            try { localStorage.setItem(KEY, JSON.stringify(_o)); } catch (e) {}
        }
    } catch (e) {}
    localStorage.removeItem('tt_goalpin_defaulted_v1');
    /* First visit ever: pin all four "today" metrics + the mascot unlock
       chip. Once edited it never comes back. */
    if (localStorage.getItem(KEY) == null) {
        try { localStorage.setItem(KEY, JSON.stringify({ pins: ['focus:today', 'breaks:today', 'tasks:today', 'sessions:today', UNLOCK_PIN] })); } catch (e) {}
    }
    /* v2.5 one-time migration: existing users gain the unlock pin ONLY if
       their board has a free slot — a full board is never displaced (Andy's
       rule). The pinboard always lists the row, so full-board users can
       free a slot and enable it later. */
    try {
        if (localStorage.getItem('tt_unlockpin_defaulted_v1') == null) {
            var _m = JSON.parse(localStorage.getItem(KEY) || 'null');
            if (_m && Array.isArray(_m.pins) && _m.pins.indexOf(UNLOCK_PIN) === -1 && _m.pins.length < 5) {
                _m.pins.push(UNLOCK_PIN);
                try { localStorage.setItem(KEY, JSON.stringify(_m)); } catch (e) {}
            }
            try { localStorage.setItem('tt_unlockpin_defaulted_v1', '1'); } catch (e) {}
        }
    } catch (e) {}
    /* unlock-chip styles (self-contained so the 5 timer pages need no CSS
       edits): thin accent progress bar under the mascot name */
    var gst = document.createElement('style');
    gst.textContent = '#statsPins .pc-goal-bar{display:block;width:100%;height:4px;border-radius:999px;' +
        'background:rgba(128,100,70,.18);margin-top:3px;overflow:hidden;}' +
        '#statsPins .pc-goal-bar i{display:block;height:100%;width:0%;border-radius:999px;background:#DE4B3A;transition:width .3s ease;}' +
        'html.theme-dark #statsPins .pc-goal-bar i,body.theme-dark #statsPins .pc-goal-bar i{background:#E0A458;}' +
        'html.theme-classic #statsPins .pc-goal-bar i,body.theme-classic #statsPins .pc-goal-bar i{background:#c65e5e;}' +
        '#statsPins .pc-unlock{cursor:pointer;}';
    document.head.appendChild(gst);
    function lang() {
        var l = (document.documentElement.lang || 'en').slice(0, 2).toLowerCase();
        return /^(id|es|pt|vi)$/.test(l) ? l : 'en';
    }
    var L = {
        en: { focus: 'Focus',  breaks: 'Breaks', tasks: 'Tasks',    sessions: 'Sessions',
              today: 'Today', week: 'This week', month: 'This month', custom: 'Custom', all: 'All time' },
        id: { focus: 'Fokus',  breaks: 'Istirahat', tasks: 'Tugas', sessions: 'Sesi',
              today: 'Hari ini', week: 'Minggu ini', month: 'Bulan ini', custom: 'Kustom', all: 'Sepanjang waktu' },
        es: { focus: 'Enfoque', breaks: 'Descansos', tasks: 'Tareas', sessions: 'Sesiones',
              today: 'Hoy', week: 'Esta semana', month: 'Este mes', custom: 'Personalizado', all: 'Todo el tiempo' },
        pt: { focus: 'Foco',   breaks: 'Pausas', tasks: 'Tarefas', sessions: 'Sessões',
              today: 'Hoje', week: 'Esta semana', month: 'Este mês', custom: 'Personalizado', all: 'Todo o tempo' },
        vi: { focus: 'Tập trung', breaks: 'Nghỉ', tasks: 'Việc', sessions: 'Phiên',
              today: 'Hôm nay', week: 'Tuần này', month: 'Tháng này', custom: 'Tùy chọn', all: 'Mọi lúc' }
    };
    function fmtDur(sec) {
        sec = Math.round(sec);
        if (sec <= 0) return '0m';
        var h = Math.floor(sec / 3600), m = Math.round(sec % 3600 / 60);
        if (h && m) return h + 'h ' + m + 'm';
        if (h) return h + 'h';
        return m + 'm';
    }
    function startOfToday() { var d = new Date(); d.setHours(0, 0, 0, 0); return d.getTime(); }
    function customRange() {
        try {
            var c = JSON.parse(localStorage.getItem('tt_stats_custom_range') || 'null');
            if (c && c.f && c.t) {
                return { from: new Date(c.f + 'T00:00:00').getTime(),
                         to: new Date(c.t + 'T00:00:00').getTime() + 864e5 };
            }
        } catch (e) {}
        return null;
    }
    function fromFor(seg) {
        var t0 = startOfToday();
        if (seg === 'today') return t0;
        if (seg === 'week') return t0 - 6 * 86400000;
        if (seg === 'month') return t0 - 29 * 86400000;
        if (seg === 'custom') { var c = customRange(); return c ? c.from : t0; }
        return 0; /* all */
    }
    function toFor(seg) {
        if (seg === 'custom') { var c = customRange(); if (c) return c.to; }
        return Infinity;
    }
    var METRICS = {
        focus:    { icon: 'img:duck-headphones',
                    val: function (r) { return fmtDur(r.focusSec); } },
        breaks:   { icon: 'img:duck-strawhat',
                    val: function (r) { return fmtDur(r.breakSec); } },
        tasks:    { icon: 'img:duck-school',
                    val: function (r) { return String(r.tasks); } },
        sessions: { icon: 'img:duck-monocle',
                    val: function (r) { return String(r.focusN + r.breakN); } }
    };
    var MIGRATE = { today: 'focus:today', week: 'focus:week',
                    breaks: 'breaks:today', tasks: 'tasks:today', sessions: 'sessions:today' };
    function valid(id) {
        if (id === UNLOCK_PIN) return true;   /* the unlock chip's own pin (v2.5) */
        var p = id.split(':');
        return p.length === 2 && METRICS[p[0]] && /^(today|week|month|custom|all)$/.test(p[1]);
    }
    /* mascot label + thumb via the mascot engine registry (no-ops safe) */
    function mascotInfo(id) {
        if (!id || !window.TTMascot) return null;
        try {
            var av = window.TTMascot.availability();
            return av.items[id] || null;
        } catch (e) { return null; }
    }
    /* mascot unlock chip — its OWN standalone chip next to the stats chip
       (v2.3), PIN-CONTROLLED via 'mascot:unlock' since v2.5. Active chase =
       mascot THUMB + NAME + a 0-100% bar; empty state = the LAST chased
       mascot's NAME + "Click to unlock" (bar hidden, Andy 2026-12-15:
       "keep the title and the bar become click to unlock") → the Theme
       Studio mascot tab. Whole chip is the link. */
    function goalBlock() {
        var U = window.TTMascotUnlocks;
        var block = document.createElement('span');
        block.className = 'pc-block pc-goal pc-first';
        var gid = (U && U.goal && U.goal()) || null;
        var lid = gid || ((U && U.last && U.last()) || null);
        var info = mascotInfo(lid);
        var lab = document.createElement('i');
        var v = document.createElement('b');
        var bar = document.createElement('span');
        bar.className = 'pc-goal-bar';
        var fill = document.createElement('i');
        bar.appendChild(fill);
        var pct = 0;
        if (gid && U) {
            var p = U.progress(gid);
            if (p) pct = Math.round(p.pct * 100);
            lab.textContent = (info && info.label) || 'Unlocking';
            v.textContent = pct + '%';
        } else {
            lab.textContent = (info && info.label) || 'Mascot';
            v.textContent = 'Click to unlock';
            bar.style.display = 'none';   /* the bar BECOMES the CTA (Andy) */
        }
        fill.style.width = pct + '%';
        block.appendChild(lab);
        block.appendChild(v);
        block.appendChild(bar);
        return block;
    }
    function readPins() {
        try {
            var o = JSON.parse(localStorage.getItem(KEY) || 'null');
            if (o && Array.isArray(o.pins)) {
                return o.pins.map(function (p) { return MIGRATE[p] || p; })
                             .filter(valid);
            }
        } catch (e) {}
        return [];
    }
    function setIcon(el, v) {
        el.innerHTML = '';
        if (typeof v === 'string' && v.indexOf('img:') === 0) {
            var img = document.createElement('img');
            img.src = '/assets/images/icons/' + v.slice(4) + '.png';
            img.alt = '';
            el.appendChild(img);
        } else if (v) { el.textContent = v; }
    }
    function go() { window.location.href = '/stats/'; }
    function render() {
        var wrap = document.getElementById('statsPins');
        if (!wrap || !window.ttStats) return;
        var all = readPins(); /* up to 5 metric pins + the unlock pin (own chip) */
        var metric = all.filter(function (id) { return id !== UNLOCK_PIN; }).slice(0, 5);
        var unlockOn = all.indexOf(UNLOCK_PIN) !== -1;
        wrap.innerHTML = '';
        var T = L[lang()] || L.en;

        /* ── stats chip (metric pins only; hidden when none are pinned) ── */
        if (metric.length) {
            var firstMetric = metric[0].split(':')[0];
            var chip = document.createElement('div');
            chip.className = 'pin-chip';
            chip.setAttribute('role', 'link');
            chip.tabIndex = 0;
            chip.title = 'Stats';
            var ic = document.createElement('span');
            ic.className = 'pc-icon';
            setIcon(ic, (METRICS[firstMetric] || METRICS.focus).icon);
            var body = document.createElement('span');
            body.className = 'pc-body';
            var tm = document.createElement('span');
            tm.className = 'pc-time';
            var first = true;
            metric.forEach(function (id) {
                var parts = id.split(':');
                var m = METRICS[parts[0]], seg = parts[1];
                var r = window.ttStats.report(fromFor(seg), toFor(seg));
                var block = document.createElement('span');
                block.className = 'pc-block';
                if (first) { block.classList.add('pc-first'); first = false; }
                var lab = document.createElement('i');
                lab.textContent = T[parts[0]] + ' · ' + T[seg];
                var v = document.createElement('b');
                v.textContent = m.val(r);
                block.appendChild(lab);
                block.appendChild(v);
                tm.appendChild(block);
            });
            body.appendChild(tm);
            chip.appendChild(ic);
            chip.appendChild(body);
            chip.addEventListener('click', go);
            chip.addEventListener('keydown', function (ev) {
                if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); go(); }
            });
            wrap.appendChild(chip);
        }

        /* ── mascot unlock chip — renders only while its pin is on (v2.5) ── */
        if (unlockOn) {
            var uchip = document.createElement('div');
            uchip.className = 'pin-chip pc-unlock';
            uchip.setAttribute('role', 'link');
            uchip.tabIndex = 0;
            uchip.title = 'Unlock a mascot';
            var uic = document.createElement('span');
            uic.className = 'pc-icon';
            /* live snippet: the chased (or last chased) mascot's thumb —
               falls back to the santa duck before any chase ever ran */
            var U = window.TTMascotUnlocks;
            var showId = (U && U.goal && U.goal()) || null;
            if (!showId && U && U.last) showId = U.last();
            var minfo = mascotInfo(showId);
            if (minfo && minfo.thumb) {
                var uimg = document.createElement('img');
                uimg.src = minfo.thumb;
                uimg.alt = '';
                uic.appendChild(uimg);
            } else {
                setIcon(uic, 'img:duck-santa');
            }
            var ubody = document.createElement('span');
            ubody.className = 'pc-body';
            var utm = document.createElement('span');
            utm.className = 'pc-time';
            utm.appendChild(goalBlock());
            ubody.appendChild(utm);
            uchip.appendChild(uic);
            uchip.appendChild(ubody);
            var goThemes = function () { window.location.href = '/themes/?tab=mascot'; };
            uchip.addEventListener('click', goThemes);
            uchip.addEventListener('keydown', function (ev) {
                if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); goThemes(); }
            });
            wrap.appendChild(uchip);
        }
    }
    window.addEventListener('storage', function (ev) {
        if (ev.key === KEY || ev.key === 'tt_stats_v1' || ev.key === 'tt_stats_live_v1' || ev.key === 'tt_stats_custom_range' || ev.key === 'tt_mascot_unlocks_v1') render();
    });
    /* Same-tab instant refresh: the timer page announces live segment
       start/stop so the chip reacts immediately instead of waiting for the
       next scheduled tick. */
    document.addEventListener('ttstats-live-change', render);
    /* goal set/cleared in another tab surface (Theme Studio) */
    window.addEventListener('tt-mascot-unlocks-change', render);
    /* Adaptive tick: every second while any timer is running (report() counts
       live partials, so values move), every 30 s when idle. */
    function schedule() {
        var live = window.ttStats && window.ttStats.liveActive ? window.ttStats.liveActive() : false;
        setTimeout(function () { render(); schedule(); }, live ? 1000 : 30000);
    }
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function () { render(); schedule(); });
    } else {
        render();
        schedule();
    }
})();
