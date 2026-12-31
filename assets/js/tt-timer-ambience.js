/* TomatoTimers: which ambience each timer plays (work and break).
   One saved object, 'tt_timer_ambience_settings_v1':
     pomodoro / shortBreak / longBreak   the Pomodoro timer (once shared by all timers)
     t5217 / t2020 / flowtime            { work, break }, each timer's own choice
     volume                              shared by these four timers
     custom                              the Custom Timer's own, never touched here
   A timer without its own choice reads the old shared one, so nobody's sound
   changes by itself. Before Pomodoro's choice changes, the others keep the
   sound they had. Values that are already saved are never replaced here
   except by the visitor's own pick for that timer. */
(function () {
  'use strict';
  var KEY = 'tt_timer_ambience_settings_v1';
  var OWN = ['t5217', 't2020', 'flowtime'];

  function read() {
    try {
      var v = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (v && typeof v === 'object') return v;
    } catch (e) {}
    return null;
  }
  function defaults() { return { pomodoro: '1', shortBreak: '2', longBreak: '3', volume: 0 }; }
  function own(all, timer) { return (all[timer] && typeof all[timer] === 'object') ? all[timer] : {}; }

  /* The settings as `timer` sees them: its own work and break sit in the
     pomodoro and shortBreak slots that the page code reads. */
  function load(timer, fallback) {
    var s = read() || fallback || defaults();
    if (OWN.indexOf(timer) !== -1) {
      var o = own(s, timer);
      if (o.work !== undefined) s.pomodoro = o.work;
      if (o['break'] !== undefined) s.shortBreak = o['break'];
    }
    return s;
  }

  function save(timer, s) {
    var all = read() || defaults();
    if (s.volume !== undefined) all.volume = s.volume;
    if (s.longBreak !== undefined) all.longBreak = s.longBreak;
    [['pomodoro', 'work'], ['shortBreak', 'break']].forEach(function (p) {
      var slot = p[0], part = p[1], val = s[slot];
      if (val === undefined || val === load(timer)[slot]) return;   /* not changed */
      if (OWN.indexOf(timer) !== -1) {
        all[timer] = own(all, timer);
        all[timer][part] = val;
        return;
      }
      OWN.forEach(function (t) {
        all[t] = own(all, t);
        if (all[t][part] === undefined) all[t][part] = all[slot] || '0';
      });
      all[slot] = val;
    });
    try { localStorage.setItem(KEY, JSON.stringify(all)); } catch (e) {}
  }

  window.ttTimerAmbience = { load: load, save: save };
})();
