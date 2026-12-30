/* TomatoTimers Home, all languages: mode bar highlight (2026-12-30).
   Load it right after #modeBar. It reads tomato.js's mode flags, never changes the timer.
   Selected mode = aria-pressed. In Loop, the part that is on = aria-current. */
(function () {
  var ids = { focus: 'pomodoro_timer_button', short: 'short_break_timer_button', long: 'long_break_timer_button', loop: 'loop_timer_button' };
  function set(el, name, val) {
    if (val === null) { if (el.hasAttribute(name)) el.removeAttribute(name); }
    else if (el.getAttribute(name) !== val) el.setAttribute(name, val);
  }
  function paint() {
    var part = window.isShortCliked === true ? 'short' : window.isLongClicked === true ? 'long' : 'focus';
    var loop = window.isLoopClicked === true;
    for (var k in ids) {
      var el = document.getElementById(ids[k]);
      if (!el) continue;
      set(el, 'aria-pressed', String(k === (loop ? 'loop' : part)));
      set(el, 'aria-current', loop && k === part ? 'step' : null);
    }
  }
  paint();
  document.addEventListener('click', function () { setTimeout(paint, 0); });
  setInterval(paint, 500);
})();
