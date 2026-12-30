/* TomatoTimers: language and theme in the red bar (2026-12-30)
   Used by the timers in every language. Load it right after the header's two menus.
   Moves the page's own #lang-select and #theme-select into the red bar as plain icons.
   English pages: at every size. Translated pages: desktop only for now (Andy approves
   English first); on smaller screens they stay where the page put them.
   Only moves elements. Looks are in tt-top-menu.css (same media query). */
(function () {
  var root = document.documentElement;
  /* the footer's privacy link is added later in English: give it the page's language */
  var privacy = { id: 'Privasi & data kamu', es: 'Privacidad y tus datos', pt: 'Privacidade e seus dados', vi: 'Quy\u1ec1n ri\u00eang t\u01b0 & d\u1eef li\u1ec7u' }[(root.lang || '').slice(0, 2)];
  if (privacy && window.MutationObserver) {
    var relabel = function () {
      var links = document.querySelectorAll('footer a, .site-footer a');
      for (var i = 0; i < links.length; i++) if (links[i].textContent === 'Privacy & your data') links[i].textContent = privacy;
    };
    new MutationObserver(relabel).observe(document.body, { childList: true, subtree: true });
    document.addEventListener('DOMContentLoaded', relabel);
  }
  if (root.classList.contains('tt-embed') || !window.matchMedia) return;
  /* pages whose header sits on the page itself (Workbench, Themes, Support Us): light-text logo in dark theme */
  var logo = document.getElementById('logo');
  if (logo && document.body.classList.contains('tt-open-header') && window.MutationObserver) {
    var paint = function () {
      var want = root.classList.contains('theme-dark') ? 'logo-dark.svg' : 'logo.svg';
      var src = logo.getAttribute('src') || '';
      var next = src.replace(/logo(-dark)?\.svg/, want);
      if (next !== src) logo.setAttribute('src', next);
    };
    paint();
    new MutationObserver(paint).observe(root, { attributes: true, attributeFilter: ['class'] });
  }
  var lang = document.getElementById('lang-select'), theme = document.getElementById('theme-select');
  var strip = document.getElementById('yt-promo');
  if (!theme || !strip) return;   /* Workbench and Themes have no language menu */
  var box = theme.parentNode;
  box.classList.add('tt-lang-theme');

  /* the two short labels, hidden by the CSS outside the bar */
  var en = /^en/i.test(root.lang || 'en');
  if (lang) {
    var code = document.createElement('span');
    code.className = 'lang-code';
    code.setAttribute('aria-hidden', 'true');
    code.textContent = (root.lang || 'en').slice(0, 2).toUpperCase();
    lang.parentNode.insertBefore(code, lang);
    lang.title = en ? 'Language' : lang.getAttribute('aria-label');
  }
  var pick = document.createElement('span');
  pick.className = 'theme-pick';
  pick.innerHTML = '<svg class="theme-sun" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M5 5l1.7 1.7M17.3 17.3L19 19M19 5l-1.7 1.7M6.7 17.3L5 19"/></g></svg>';
  box.insertBefore(pick, theme);
  pick.appendChild(theme);
  theme.title = en ? 'Theme' : theme.getAttribute('aria-label');

  var home = document.createComment('language and theme');
  var mq = window.matchMedia(en ? 'all' : '(min-width: 1200px) and (pointer: fine), (min-width: 1401px)');
  box.parentNode.insertBefore(home, box);
  function place() {
    if (mq.matches) {
      /* Subscribe, language, theme, Support Us, account */
      var sup = strip.querySelector('.tt-support-strip');
      if (sup) sup.parentNode.insertBefore(box, sup); else strip.appendChild(box);
    } else home.parentNode.insertBefore(box, home.nextSibling);
  }
  place();
  /* tt-sync.js builds the right side of the bar later: step in between once it is there */
  if (window.MutationObserver) new MutationObserver(function (m, o) {
    if (strip.querySelector('.tt-support-strip')) { o.disconnect(); place(); }
  }).observe(strip, { childList: true, subtree: true });
  if (mq.addEventListener) mq.addEventListener('change', place); else if (mq.addListener) mq.addListener(place);
})();
