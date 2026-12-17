/* ─────────────────────────────────────────────────────────────────────────
   tt-supporter.js — Supporter checkout for TomatoTimers (2026-12-16, v1.3)

   BRANDED-BUTTON FLOW (Andy 2026-12-16: "hide the paypal/credit card button,
   it just looks ugly"): NO PayPal widgets on our page. Each plan card gets one
   native-looking button → createCheckout Cloud Function builds the PayPal
   subscription/order server-side → we redirect to PayPal's hosted checkout →
   PayPal bounces the buyer back to /support/?checkout=return (or ?checkout=
   cancel) → we call verifySupporter and flip Supporter instantly.

   - Sign-in gate first (supporter follows the ACCOUNT, not the device).
   - Monthly  $3 : PayPal subscription (return URL carries ?subscription_id).
   - Yearly  $18 / Lifetime $54 : one-time orders (return URL carries ?token=
     orderId); the SERVER captures on verify — money only moves on capture, so
     an abandoned checkout never charges.
   - The pending tier survives the PayPal round-trip in localStorage
     (tt_supporter_pending_v1) so the return handler knows what was bought.
   - On success __ttSync.setPremium(true) applies instantly (ads off, wide
     workbench grid, supporter mascots) — no reload needed.
   - GA4: supporter_click, supporter_error use registered params ONLY
     (tool/source/mode). supporter_activated carries GA4-reserved value +
     currency for ONE-TIME orders (yearly/lifetime) — monthly revenue is
     reported server-side via Measurement Protocol on every subscription
     sale (first + renewals), so the client deliberately omits monthly value
     to avoid double counting.
   ───────────────────────────────────────────────────────────────────────── */
(function () {
  'use strict';

  /* ── LIVE CONFIG (2026-12-16, inkleystudio@gmail.com PayPal Business app) ── */
  if (!window.TT_SUPPORTER_CFG) {
    window.TT_SUPPORTER_CFG = {
      verifyUrl: 'https://us-central1-tomato-timers-70d74.cloudfunctions.net/verifySupporter',
      createUrl: 'https://us-central1-tomato-timers-70d74.cloudfunctions.net/createCheckout'
    };
  }

  var CFG = window.TT_SUPPORTER_CFG || {};
  var MOCK = window.__TT_SUPPORTER_MOCK || null; /* probe seam */
  if (!MOCK && (!CFG.verifyUrl || !CFG.createUrl)) return; /* dormant */
  if (window !== window.top || /[?&]embed=1/.test(location.search)) return;
  if (window.__ttSupporterBooted) return;
  window.__ttSupporterBooted = true;

  var PENDING_KEY = 'tt_supporter_pending_v1';

  var TIERS = {
    monthly:  { price: '3.00',  label: '$3 / month', cta: 'Subscribe',
                tag: 'Keep us fed',
                blurb: 'The classic. Yes, a subscription — sorry — but it keeps the duck fed every month, and you can cancel anytime right from your account menu. There is literally a button.' },
    yearly:   { price: '18.00', label: '$18 / year', cta: 'Get a year',
                tag: 'Two months on the house',
                blurb: 'One payment, a full year of Supporter. Card works — no PayPal account needed.' },
    lifetime: { price: '54.00', label: '$54 once',   cta: 'Go lifetime',
                tag: 'One duck, forever',
                blurb: 'Pay once, Supporter forever. No renewals, no reminders, no regrets. Card works — no PayPal account needed.' }
  };

  var SDK_VERSION = '13.4.0'; /* matches tt-sync's firebase SDK */

  function ga(ev, params) {
    try { if (typeof window.TTEvent === 'function') window.TTEvent(ev, params); } catch (e) {}
  }

  /* ── mount point (resolved at RENDER time — this script loads in <head>,
     before .soon-grid exists in the body) ── */
  function getGrid() { return document.querySelector('.soon-grid'); }

  var state = { uid: null, premium: false, rendered: false, returning: false };

  function css() {
    var el = document.createElement('style');
    el.textContent =
      '.tt-plans{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px;margin-bottom:8px}' +
      '.tt-plan{background:var(--panel);border:1px solid var(--border);border-radius:16px;' +
      'padding:18px 18px 16px;display:flex;flex-direction:column;gap:6px;position:relative}' +
      '.tt-plan h3{font-size:17px;margin:0;line-height:1.25}' +
      '.tt-plan .tt-plan-price{font-size:24px;color:var(--accent);margin:0}' +
      '.tt-plan .tt-plan-tag{font-size:12px;color:var(--accent);font-weight:600;letter-spacing:.02em;margin:0}' +
      '.tt-plan .tt-plan-blurb{font-size:12.5px;color:var(--muted);line-height:1.5;margin:0 0 6px;flex:1 0 auto}' +
      '.tt-plan .tt-plan-note{font-size:11.5px;color:var(--muted);margin:4px 0 0;line-height:1.4}' +
      '.tt-plan-hot{border-color:var(--accent);box-shadow:0 0 0 1px var(--accent) inset}' +
      '.tt-plan-hot::after{content:"best value";position:absolute;top:-10px;right:14px;' +
      'background:var(--accent);color:#fff;font-size:10.5px;letter-spacing:.05em;text-transform:uppercase;' +
      'border-radius:8px;padding:3px 8px 1px}' +
      '.tt-plan-btn{display:inline-block;background:var(--accent);color:#fff;border:0;' +
      'border-radius:999px;padding:10px 22px 8px;font-family:inherit;font-size:14px;' +
      'font-weight:600;cursor:pointer;align-self:flex-start}' +
      '.tt-plan-btn:hover{filter:brightness(1.07)}' +
      '.tt-plan-btn:disabled{opacity:.6;cursor:wait}' +
      '.tt-signin-pill{display:inline-flex;align-items:center;gap:7px;background:var(--accent);color:#fff;' +
      'border:0;border-radius:999px;padding:9px 20px 7px;font-family:inherit;font-size:14px;' +
      'font-weight:600;cursor:pointer;align-self:flex-start}' +
      '.tt-signin-pill:hover{filter:brightness(1.07)}' +
      '.tt-supporter-msg{font-size:13px;line-height:1.5;margin:6px 0 0}' +
      '.tt-supporter-msg.good{color:var(--accent);font-weight:600}' +
      '.tt-supporter-msg.bad{color:#b3261e}';
    document.head.appendChild(el);
  }

  /* ── firebase ID token (reuses tt-sync's app when present) ── */
  async function idToken() {
    if (MOCK && MOCK.idToken) return MOCK.idToken();
    var base = 'https://www.gstatic.com/firebasejs/' + SDK_VERSION + '/';
    var appM = await import(base + 'firebase-app.js');
    var authM = await import(base + 'firebase-auth.js');
    var app;
    try { app = appM.getApp(); } catch (e) { app = appM.initializeApp(window.TT_FIREBASE_CONFIG); }
    var auth = authM.getAuth(app);
    var user = auth.currentUser || await new Promise(function (res) {
      var un = authM.onAuthStateChanged(auth, function (u) { un(); res(u); });
      setTimeout(function () { un(); res(null); }, 8000);
    });
    if (!user) throw new Error('not signed in');
    return user.getIdToken();
  }

  /* ── server calls ── */
  async function post(url, body, mockFn) {
    if (MOCK && mockFn) return mockFn(body);
    return (await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    })).json();
  }
  async function verify(tier, ids) {
    var body = { idToken: await idToken(), tier: tier };
    if (ids.subscriptionId) body.subscriptionId = ids.subscriptionId;
    if (ids.orderId) body.orderId = ids.orderId;
    var res = await post(CFG.verifyUrl, body, MOCK && MOCK.verify);
    if (!res || !res.ok) throw new Error((res && res.error) || 'verify failed');
    return res;
  }

  /* ── success / error surfaces ── */
  function success(card, tier) {
    try { window.__ttSync && window.__ttSync.setPremium(true); } catch (e) {}
    /* Revenue attribution split: MONTHLY revenue is reported server-side via
       the GA4 Measurement Protocol (covers the first payment AND renewals) —
       sending value here too would double-count. One-time orders (yearly/
       lifetime) always pass through this browser return, so they report here. */
    var gaParams = { tool: 'supporter', mode: tier };
    if (tier !== 'monthly') {
      gaParams.value = parseFloat(TIERS[tier] && TIERS[tier].price) || 0;
      gaParams.currency = 'USD';
    }
    ga('supporter_activated', gaParams);
    card.innerHTML =
      '<h3 class="baloo">Welcome, Supporter 💛</h3>' +
      '<p class="tt-supporter-msg good">Payment verified — ads are off, the workbench just got wider, and the supporter mascots are yours. Thank you so much!</p>' +
      '<p class="tt-plan-note">Applies on this device instantly and follows your account everywhere. Refresh any timer page to see it everywhere.</p>';
  }
  function fail(card, msgEl) {
    ga('supporter_error', { tool: 'supporter' });
    msgEl.textContent = 'Something hiccuped — nothing was charged. Please refresh and try again, or email andygiovannyfebrianto@gmail.com and we will sort it out.';
    msgEl.className = 'tt-supporter-msg bad';
  }

  /* ── one plan card (branded button → createCheckout → redirect to PayPal) ── */
  function renderCard(tier) {
    var t = TIERS[tier];
    var card = document.createElement('div');
    card.className = 'tt-plan' + (tier === 'yearly' ? ' tt-plan-hot' : '');
    card.innerHTML =
      '<h3 class="baloo">' + tier.charAt(0).toUpperCase() + tier.slice(1) + '</h3>' +
      '<p class="tt-plan-price">' + t.label + '</p>' +
      '<p class="tt-plan-tag">' + t.tag + '</p>' +
      '<p class="tt-plan-blurb">' + t.blurb + '</p>' +
      '<button type="button" class="tt-plan-btn">' + t.cta + '</button>' +
      '<p class="tt-supporter-msg" aria-live="polite"></p>';
    var msgEl = card.querySelector('.tt-supporter-msg');
    var btn = card.querySelector('.tt-plan-btn');
    btn.addEventListener('click', async function () {
      ga('supporter_click', { tool: 'supporter', source: tier });
      btn.disabled = true;
      msgEl.textContent = 'One sec — walking you over to PayPal…';
      msgEl.className = 'tt-supporter-msg';
      try {
        var res = await post(CFG.createUrl, { idToken: await idToken(), tier: tier }, MOCK && MOCK.createCheckout);
        if (!res || !res.ok || !res.approveUrl) throw new Error((res && res.error) || 'create failed');
        try { localStorage.setItem(PENDING_KEY, tier); } catch (e) {}
        window.location.assign(res.approveUrl);
      } catch (e) {
        btn.disabled = false;
        msgEl.textContent = '';
        fail(card, msgEl);
      }
    });
    return card;
  }

  /* ── return from PayPal: ?checkout=return (verify now) / ?checkout=cancel ── */
  function cleanUrl() {
    try { history.replaceState(null, '', location.pathname); } catch (e) {}
  }
  function handleReturn() {
    var q;
    try { q = new URLSearchParams(location.search); } catch (e) { return false; }
    var mode = q.get('checkout');
    if (mode !== 'return' && mode !== 'cancel') return false;

    state.returning = true;
    var grid = getGrid();
    if (!grid) { state.returning = false; return false; }
    var card = document.createElement('div');
    card.className = 'tt-plan';
    grid.innerHTML = '';
    grid.appendChild(card);

    if (mode === 'cancel') {
      try { localStorage.removeItem(PENDING_KEY); } catch (e) {}
      card.innerHTML =
        '<h3 class="baloo">No worries 💛</h3>' +
        '<p class="tt-supporter-msg">Checkout cancelled — nothing was charged, and the duck holds no grudges. The timers are all still free, always.</p>';
      cleanUrl();
      state.returning = false;
      /* keep the cancel card on screen: mark the current auth/premium as
         rendered so the boot sync() sees no diff and doesn't repaint over it.
         A real state change later (sign-in) still repaints normally. */
      state.rendered = true;
      return true;
    }

    var subId = q.get('subscription_id');
    var orderId = q.get('token');
    if (!subId && !orderId) { state.returning = false; return false; }
    var tier = null;
    try { tier = localStorage.getItem(PENDING_KEY); } catch (e) {}
    if (!tier) tier = subId ? 'monthly' : 'yearly'; /* pending key lost — best guess, server validates anyway */

    card.innerHTML =
      '<h3 class="baloo">Almost there…</h3>' +
      '<p class="tt-supporter-msg">Verifying your payment with PayPal — one moment.</p>';
    var msgEl = card.querySelector('.tt-supporter-msg');

    verify(tier, { subscriptionId: subId || undefined, orderId: subId ? undefined : orderId })
      .then(function () {
        try { localStorage.removeItem(PENDING_KEY); } catch (e) {}
        cleanUrl();
        state.returning = false;
        state.premium = true;
        state.rendered = true;
        success(card, tier);
      })
      .catch(function () {
        cleanUrl();
        state.returning = false;
        fail(card, msgEl);
      });
    return true;
  }

  /* ── render states ── */
  function render() {
    css();
    var grid = getGrid();
    if (!grid) return;
    if (state.returning) return; /* return-from-PayPal flow owns the grid */
    grid.innerHTML = '';
    if (state.premium) {
      var done = document.createElement('div');
      done.className = 'tt-plan';
      done.innerHTML =
        '<h3 class="baloo">You are a Supporter 💛</h3>' +
        '<p class="tt-supporter-msg good">Ads off, wider workbench, supporter mascots — all live on your account. Thank you for keeping the duck fed.</p>';
      grid.appendChild(done);
      return;
    }
    if (!state.uid) {
      var gate = document.createElement('div');
      gate.className = 'tt-plan';
      gate.innerHTML =
        '<h3 class="baloo">Pick your flavor</h3>' +
        '<p class="tt-plan-blurb">Monthly, yearly or lifetime — whatever fits. Sign in first so Supporter follows your account across devices, not just this browser.</p>';
      var btn = document.createElement('button');
      btn.className = 'tt-signin-pill';
      btn.type = 'button';
      btn.textContent = 'Sign in with Google to subscribe';
      btn.addEventListener('click', function () {
        ga('supporter_click', { tool: 'supporter', source: 'signin_gate' });
        var chip = document.querySelector('.tt-sync-chip');
        if (chip) chip.click();
      });
      gate.appendChild(btn);
      var note = document.createElement('p');
      note.className = 'tt-plan-note';
      note.textContent = 'Sign-in uses your Google account — same as the sync button, top right.';
      gate.appendChild(note);
      grid.appendChild(gate);
      return;
    }
    /* signed in → real checkout cards */
    ['monthly', 'yearly', 'lifetime'].forEach(function (tier) {
      grid.appendChild(renderCard(tier));
    });
  }

  /* ── auth/premium tracking ── */
  function sync() {
    var uid = window.__ttSync && window.__ttSync.uid ? window.__ttSync.uid() : null;
    var prem = false;
    try { prem = localStorage.getItem('tt_premium_v1') === '1'; } catch (e) {}
    /* first boot paints too — state starts null/false and a signed-out user
       IS null/false, so diffing alone would skip the gate card forever */
    if (!state.rendered || uid !== state.uid || prem !== state.premium) {
      state.uid = uid;
      state.premium = prem;
      state.rendered = true;
      render();
    }
  }

  window.addEventListener('tt-premium-change', sync);
  /* tt-sync fires tt-premium-change on every sign-in (applyPremium is not
     silent there) — cover the signed-in-on-boot case too */
  window.addEventListener('load', function () { setTimeout(sync, 600); setTimeout(sync, 2500); });

  css();
  var returning = false;
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      returning = handleReturn();
      sync();
    });
  } else {
    returning = handleReturn();
    sync();
  }

  /* probe seam */
  window.__ttSupporter = { render: render, sync: sync, state: state, TIERS: TIERS,
    handleReturn: handleReturn, PENDING_KEY: PENDING_KEY };
})();
