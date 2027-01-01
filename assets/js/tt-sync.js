/* ─────────────────────────────────────────────────────────────────────────
   tt-sync.js — Google login + cloud sync for TomatoTimers (Batch 1)

   DORMANT until window.TT_FIREBASE_CONFIG is filled: no config → this script
   does literally nothing (no UI, no network, no localStorage patch).

   Design (locked with Andy 2026-12-07):
   - localStorage stays the source of truth; sync is an additive layer.
     Sync failing (offline/quota) never breaks the page — writes retry later.
   - FIRST LOGIN = PURE UPLOAD: local data seeds the cloud; nothing is read
     back, so no existing user data can ever be clobbered on first contact.
   - Later logins / other devices: per-key last-write-wins by client ms.
   - Syncs every tt_* and byo_* key EXCEPT live leases + sync bookkeeping below.
   - One Firestore doc per key: users/{uid}/sync/{key} = {v: string|null, t: ms}
     (v: null = tombstone, so deletions propagate instead of resurrecting).
   - users/{uid} root doc = sentinel that baseline already happened.
   - Firebase SDK loads lazily ONLY when needed (sign-in click, or a stored
     signed-in marker) — zero page-load cost for non-sync users.
   - SIGN OUT (English pages) clears this browser: latest changes are uploaded
     first (nothing is cleared if that fails), then every synced key is removed.
     Only the Sign out button does this; a session that ends by itself doesn't.
   - Widget iframes NEVER init sync: the top-level page's wrapper + `storage`
     events catch cross-frame changes (same origin = same store).
   ───────────────────────────────────────────────────────────────────────── */
(function () {
  'use strict';

  /* Andy pasted the web-app config from the Firebase console (Step 0, done
     2026-12-08 — project "tomato-timers-70d74", Firestore nam5, Google
     provider enabled, per-user rules published). NOTE: the web apiKey is
     NOT a secret — security is Firestore rules + Auth, this just identifies
     the project. */
  window.TT_FIREBASE_CONFIG = {
    apiKey: "AIzaSyCUpqb9yuyp8JLEE29NiFmBxIu40Ln7AJw",
    authDomain: "auth.tomatotimers.com",
    projectId: "tomato-timers-70d74",
    storageBucket: "tomato-timers-70d74.firebasestorage.app",
    messagingSenderId: "932453381008",
    appId: "1:932453381008:web:2b9e92a96e2c2146317915",
    /* Google Identity Services client id (Cloud Console OAuth web client) —
       drives the direct accounts.google.com sign-in; never a secret either */
    clientId: "932453381008-3ou6krtcsjfpkog148jsqlofps0u2rds.apps.googleusercontent.com"
  };
  var SDK_VERSION = '13.4.0'; /* matches the version Firebase console shipped */

  var CFG = window.TT_FIREBASE_CONFIG;
  /* probes inject window.__TT_SYNC_MOCK (in-memory cloud) instead of a config */
  if ((!CFG || !CFG.projectId) && !window.__TT_SYNC_MOCK) return; /* dormant */
  if (window !== window.top) return;                /* iframes: parent syncs */
  if (/[?&]embed=1/.test(location.search)) return;  /* embeds: never sync   */
  if (window.__ttSyncBooted) return;
  window.__ttSyncBooted = true;

  var META_KEY = 'tt_sync_meta_v1';  /* per-key last-modified ms (device-local) */
  var UID_KEY  = 'tt_sync_uid_v1';   /* "was signed in here" marker (device-local) */
  var PRIVACY_KEY = 'tt_privacy_ok_v1'; /* one-time GDPR consent on first sign-in */
  var PREMIUM_KEY = 'tt_premium_v1'; /* premium entitlement cache (device-local);
     '1' = premium. Written ONLY from the Firestore users/{uid}.premium flag
     (manual grants for now — payment flow sets it server-side later). Pages
     read the key for instant application; tt-sync reconciles with the cloud
     on every signed-in load and fires 'tt-premium-change' on flips. */
  var CANCEL_URL = 'https://us-central1-tomato-timers-70d74.cloudfunctions.net/cancelSupporter';
  var lastEntitlement = null; /* full entitlements/{uid} doc — powers the
     account-menu cancel button (null = free or not fetched yet) */

  /* ── premium entitlement (batch 3, 2026-12-09) ──
     body.tt-premium is the global switch: workbench widens the board
     (11→14 cols) + ads are suppressed wherever pages check the class. */
  function applyPremium(p, silent) {
    try { localStorage.setItem(PREMIUM_KEY, p ? '1' : '0'); } catch (e) {}
    if (document.body) document.body.classList.toggle('tt-premium', !!p);
    if (!silent) {
      try { window.dispatchEvent(new CustomEvent('tt-premium-change', { detail: { premium: !!p } })); } catch (e) {}
    }
  }
  /* set when Sign out emptied this browser: tells other open tabs to reload,
     and tells the next sign-in that the account's copy wins */
  var CLEARED_KEY = 'tt_sync_cleared_v1';
  var OWNER_KEY = 'tt_sync_owner_v1'; /* account this browser's data belongs to */
  var CLEAR_ON_SIGNOUT = !/^\/(id|es|pt|vi|ar)(\/|$)/.test(location.pathname);
  /* Sign in with Apple, English pages (on for everyone since 2027-01-01) */
  var APPLE_ON = CLEAR_ON_SIGNOUT;
  /* Safari: Google's own button instead of Firebase's popup (which can show
     "Continue to the app"). Only with ?google=1 until Andy has tried it. */
  var GOOGLE_BTN_ON = APPLE_ON && /[?&]google=1(&|$)/.test(location.search);
  var PREFIX   = /^(tt|byo)_/;
  var BLOCK    = {
    /* live leases / heartbeats — syncing these would make devices fight */
    tt_task_clock_v1: 1, tt_stats_live_v1: 1,
    /* sync's own bookkeeping */
    tt_sync_meta_v1: 1, tt_sync_uid_v1: 1, tt_sync_cleared_v1: 1,
    tt_sync_owner_v1: 1
  };
  var FLUSH_MS = 800;

  /* ── meta map (per-key last-write timestamp) ── */
  function loadMeta() {
    try { return JSON.parse(localStorage.getItem(META_KEY) || '{}') || {}; }
    catch (e) { return {}; }
  }
  function saveMeta(m) {
    try { localStorage.setItem(META_KEY, JSON.stringify(m)); } catch (e) {}
  }

  /* ── queue + flush ── */
  var pending = Object.create(null); /* key -> value|null (null = remove) */
  var flushTimer = null;

  function queueKey(key, val) {
    pending[key] = val === undefined ? null : val;
    if (!flushTimer) flushTimer = setTimeout(flush, FLUSH_MS);
  }
  function stampKey(key) {
    var m = loadMeta(); m[key] = Date.now(); saveMeta(m);
  }

  /* ── localStorage wrapper (captures every page's saves, zero page edits) ── */
  var applying = false; /* true while WE write pulled values → don't re-queue */
  var oSet = Storage.prototype.setItem;
  var oRem = Storage.prototype.removeItem;
  var frozen = false; /* true just before a reload: this page's old copy of
                         the data must not be written back */
  function isFrozen(store, key) { return frozen && store === localStorage && PREFIX.test(key); }
  function freeze() {
    frozen = true;
    currentUid = null;
    adapterReady = false;
    pending = Object.create(null);
    if (flushTimer) { clearTimeout(flushTimer); flushTimer = null; }
  }

  Storage.prototype.setItem = function (key, val) {
    if (isFrozen(this, key)) return;
    oSet.apply(this, arguments);
    if (this !== localStorage || applying) return;
    if (!PREFIX.test(key) || BLOCK[key]) return;
    stampKey(key);
    queueKey(key, String(val));
  };
  Storage.prototype.removeItem = function (key) {
    if (isFrozen(this, key)) return;
    oRem.apply(this, arguments);
    if (this !== localStorage || applying) return;
    if (!PREFIX.test(key) || BLOCK[key]) return;
    stampKey(key);
    queueKey(key, null);
  };

  /* cross-window / iframe changes surface here (same origin, same store) */
  window.addEventListener('storage', function (e) {
    /* signed out in another tab */
    if (e.key === CLEARED_KEY && e.newValue) { freeze(); location.reload(); return; }
    if (frozen || applying || !e.key) return;
    if (!PREFIX.test(e.key) || BLOCK[e.key]) return;
    stampKey(e.key);
    queueKey(e.key, e.newValue === null ? null : e.newValue);
  });

  /* ── the network adapter (mock in probes, Firebase in production) ── */
  var adapter = null;
  var adapterReady = false;

  function firebaseAdapter() {
    var sdk = null;
    async function loadSdk() {
      if (sdk) return sdk;
      var base = 'https://www.gstatic.com/firebasejs/' + SDK_VERSION + '/';
      var appM  = await import(base + 'firebase-app.js');
      var authM = await import(base + 'firebase-auth.js');
      var fsM   = await import(base + 'firebase-firestore-lite.js');
      var app  = appM.initializeApp(CFG);
      var auth = authM.getAuth(app);
      var db   = fsM.getFirestore(app);
      sdk = { authM: authM, auth: auth, fsM: fsM, db: db };
      return sdk;
    }
    /* Google Identity Services (accounts.google.com/gsi/client) — lazy, only
       on the first sign-in click, same zero-cost dormancy rule as the SDK.
       The GIS flow goes STRAIGHT to accounts.google.com (no firebaseapp
       handler page, so the ugly auth domain never appears to the user). */
    var gisPromise = null;
    function loadGis() {
      if (!gisPromise) {
        gisPromise = new Promise(function (res, rej) {
          if (window.google && window.google.accounts && window.google.accounts.id) return res();
          var el = document.createElement('script');
          el.src = 'https://accounts.google.com/gsi/client';
          el.async = true;
          el.onload = res;
          el.onerror = rej;
          document.head.appendChild(el);
        });
      }
      return gisPromise;
    }
    /* ask Google for an ID token via the One Tap prompt.
       Resolves {token} on success, or {token:null, reason} where reason is
       'dismissed' (user closed the prompt — caller must NOT nag again),
       'not-displayed'/'skipped' (browser can't show One Tap — Safari's ITP
       blocks the third-party cookies it needs, headless, etc. — caller may
       fall back to the classic popup), or 'error'. */
    function requestIdToken() {
      return new Promise(function (resolve) {
        var settled = false;
        function done(r) { if (!settled) { settled = true; resolve(r); } }
        /* safety net: a prompt that never answers (stuck loader) must not
           leave the click looking dead — treat as not-displayed */
        var timer = setTimeout(function () { done({ token: null, reason: 'not-displayed' }); }, 10000);
        function settle(r) { clearTimeout(timer); done(r); }
        try {
          google.accounts.id.initialize({
            client_id: CFG.clientId,
            callback: function (resp) { settle({ token: resp && resp.credential ? resp.credential : null }); }
          });
          google.accounts.id.prompt(function (n) {
            if (n.isNotDisplayed && n.isNotDisplayed()) settle({ token: null, reason: 'not-displayed' });
            else if (n.isSkippedMoment && n.isSkippedMoment()) settle({ token: null, reason: 'skipped' });
            else if (n.isDismissedMoment && n.isDismissedMoment()) settle({ token: null, reason: 'dismissed' });
          });
        } catch (e) { settle({ token: null, reason: 'error' }); }
      });
    }
    /* One Tap needs third-party cookies, which Safari's ITP blocks — there the
       prompt just never shows, so Safari uses the classic popup. Safari only
       allows a popup that opens right on the click, so the SDK (and Firebase's
       helper frame) must be loaded BEFORE that click: see warmPopup() below
       and safariSignIn(). CriOS = iOS Chrome (WebKit too). */
    var IS_SAFARI = /Safari/.test(navigator.userAgent) &&
      !/Chrome|Chromium|CriOS|Edg|OPR|Firefox|Android/.test(navigator.userAgent);
    var popupWarm = false, warming = null;
    var appleScript = null, appleReady = null;
    var APPLE_SERVICE_ID = 'com.tomatotimers.web';
    var APPLE_RETURN = 'https://www.tomatotimers.com/'; /* registered with Apple */
    function loadAppleScript() {
      if (!appleScript) {
        appleScript = new Promise(function (res, rej) {
          if (window.AppleID) return res();
          var el = document.createElement('script');
          el.src = 'https://appleid.cdn-apple.com/appleauth/static/jsapi/appleid/1/en_US/appleid.auth.js';
          el.async = true;
          el.onload = res;
          el.onerror = function () { appleScript = null; el.remove(); rej(new Error('apple script')); };
          document.head.appendChild(el);
        });
      }
      return appleScript;
    }
    /* script + nonce ready ahead of the click (hashing is async) */
    async function prepareApple() {
      await loadAppleScript();
      var bytes = crypto.getRandomValues(new Uint8Array(32));
      var hex = function (a) { return Array.from(a, function (b) { return ('0' + b.toString(16)).slice(-2); }).join(''); };
      var raw = hex(bytes);
      var hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(raw));
      appleReady = { raw: raw, hashed: hex(new Uint8Array(hash)) };
    }
    return {
      /* Safari only: load everything the popup needs, ahead of the click */
      popupNeedsWarm: IS_SAFARI,
      popupReady: function () { return popupWarm; },
      warmPopup: function () {
        if (!warming) {
          warming = loadSdk().then(function (s) {
            /* resolves once Firebase has also set up its popup helper frame */
            return s.auth.authStateReady();
          }).then(function () {
            /* a blocked Apple script must not stop Google sign-in */
            if (APPLE_ON) return prepareApple().catch(function () {});
          }).then(function () { popupWarm = true; })
            .catch(function (e) { warming = null; throw e; });
        }
        return warming;
      },
      async signIn() {
        var s = await loadSdk();
        if (IS_SAFARI) {
          var credS = await s.authM.signInWithPopup(s.auth, new s.authM.GoogleAuthProvider());
          return credS.user;
        }
        var gisOk = true;
        try {
          await loadGis();
        } catch (e) {
          gisOk = false; /* GIS script blocked (ad blocker etc.) */
        }
        if (gisOk) {
          /* primary: GIS → ID token → Firebase credential (no firebaseapp hop) */
          var res = await requestIdToken();
          if (res && res.token) {
            var cred = await s.authM.signInWithCredential(
              s.auth, s.authM.GoogleAuthProvider.credential(res.token));
            return cred.user;
          }
          /* user closed the prompt = a real "no" — respect it, no fallback */
          if (res && res.reason === 'dismissed') return null;
          /* One Tap couldn't show (Safari ITP etc.) → classic popup below */
        }
        var credP = await s.authM.signInWithPopup(s.auth, new s.authM.GoogleAuthProvider());
        return credP.user;
      },
      /* Apple's own sign-in window (Sign in with Apple JS), so Safari never
         shows Firebase's "Continue to the app" button. Firebase gets the token
         afterwards. Call warmPopup() first: the window must open right on the
         click. Same address as a Google account: Firebase decides (one account
         per address). Nothing here links or merges accounts. */
      async signInApple() {
        var ready = appleReady, s = sdk;
        appleReady = null; /* one use: each attempt gets a fresh nonce */
        if (!ready || !s) { await prepareApple().catch(function () {}); throw { code: 'apple/not-ready' }; }
        window.AppleID.auth.init({
          clientId: APPLE_SERVICE_ID, scope: 'name email', redirectURI: APPLE_RETURN,
          usePopup: true, nonce: ready.hashed
        });
        var pending = window.AppleID.auth.signIn(); /* no await before this */
        try {
          var res = await pending;
          var credential = new s.authM.OAuthProvider('apple.com').credential({
            idToken: res.authorization.id_token, rawNonce: ready.raw
          });
          var cred = await s.authM.signInWithCredential(s.auth, credential);
          /* Apple sends the name only the first time: keep it if there's none */
          var n = res.user && res.user.name;
          var full = n ? [n.firstName, n.lastName].filter(Boolean).join(' ') : '';
          if (full && !cred.user.displayName) {
            try { await s.authM.updateProfile(cred.user, { displayName: full }); } catch (e) {}
          }
          return cred.user;
        } finally {
          prepareApple().catch(function () {});
        }
      },
      /* Google draws its button into el; a press opens accounts.google.com
         directly. done(promise of the signed-in user). Same Google client and
         provider as before, so it is the same account. */
      async renderGoogleButton(el, width, done) {
        var s = await loadSdk();
        await loadGis();
        window.google.accounts.id.initialize({
          client_id: CFG.clientId,
          callback: function (resp) {
            done(s.authM.signInWithCredential(s.auth, s.authM.GoogleAuthProvider.credential(resp.credential))
              .then(function (c) { return c.user; }));
          }
        });
        window.google.accounts.id.renderButton(el, {
          type: 'standard', theme: 'outline', size: 'large', shape: 'pill',
          text: 'continue_with', logo_alignment: 'center', width: width, locale: 'en'
        });
      },
      async signOut() { var s = await loadSdk(); await s.authM.signOut(s.auth); },
      async resolveAndWatch(cb) {
        /* only called when a "was signed in" marker exists → SDK load cost
           is paid by returning sync users only */
        var s = await loadSdk();
        s.authM.onAuthStateChanged(s.auth, cb);
      },
      async getRoot(uid) {
        var s = await loadSdk();
        var ref = s.fsM.doc(s.db, 'users', uid);
        var snap = await s.fsM.getDoc(ref);
        return snap.exists() ? (snap.data().t || 0) : 0;
      },
      async getEntitlement(uid) {
        /* full entitlements/{uid} doc (null when absent or expired) — the
           account menu uses it to decide if a subscription can be cancelled */
        var s = await loadSdk();
        var snap = await s.fsM.getDoc(s.fsM.doc(s.db, 'entitlements', uid));
        if (!snap.exists()) return null;
        var d = snap.data();
        var exp = d.premiumExpires;
        var expired = typeof exp === 'number' && exp <= Date.now();
        if (d.premium === true && !expired) return d;
        /* bought in the iPhone or iPad app: only the server writes appleUntil
           (ms). Nothing to cancel here, that is done in Apple's settings. */
        if (d.appleUntil > Date.now()) return { premium: true, premiumSubId: null };
        return expired ? null : d;
      },
      async getPremium(uid) {
        /* entitlements/{uid} — server-written by the payment functions (users
           can never write it; "Delete synced data" never touches it).
           premiumExpires (ms) is honored client-side too: an expired yearly
           reads as free even before the daily sweep cleans the flag. */
        var d = await this.getEntitlement(uid);
        return !!(d && d.premium === true);
      },
      async idToken() {
        var s = await loadSdk();
        var u = s.auth.currentUser;
        return u ? u.getIdToken() : null;
      },
      async setRoot(uid, t) {
        var s = await loadSdk();
        await s.fsM.setDoc(s.fsM.doc(s.db, 'users', uid), { v: 1, t: t });
      },
      async pullAll(uid) {
        var s = await loadSdk();
        var col = s.fsM.collection(s.db, 'users', uid, 'sync');
        var qs = await s.fsM.getDocs(col);
        var out = {};
        qs.forEach(function (d) { var x = d.data(); out[d.id] = { v: x.v === undefined ? null : x.v, t: x.t || 0 }; });
        return out;
      },
      async pushBatch(uid, list) {
        var s = await loadSdk();
        for (var i = 0; i < list.length; i++) {
          await s.fsM.setDoc(s.fsM.doc(s.db, 'users', uid, 'sync', list[i].key),
            { v: list[i].v, t: list[i].t });
        }
      },
      async deleteAll(uid) {
        /* wipe the CLOUD copy only — local data is the user's, untouched */
        var s = await loadSdk();
        var qs = await s.fsM.getDocs(s.fsM.collection(s.db, 'users', uid, 'sync'));
        var jobs = [];
        qs.forEach(function (d) { jobs.push(s.fsM.deleteDoc(d.ref)); });
        jobs.push(s.fsM.deleteDoc(s.fsM.doc(s.db, 'users', uid)));
        await Promise.all(jobs);
      }
    };
  }

  function getAdapter() {
    if (!adapter) adapter = window.__TT_SYNC_MOCK || firebaseAdapter();
    return adapter;
  }

  /* ── GA (registered params only: tool) ── */
  function ga(ev) {
    try { if (typeof window.TTEvent === 'function') window.TTEvent(ev, { tool: 'sync' }); } catch (e) {}
  }

  /* ── auth state ── */
  var currentUid = null;

  function flush() {
    flushTimer = null;
    if (!currentUid || !adapterReady) return; /* retry happens via meta on login */
    var keys = Object.keys(pending);
    if (!keys.length) return;
    var m = loadMeta();
    var batch = keys.map(function (k) { return { key: k, v: pending[k], t: m[k] || Date.now() }; });
    pending = Object.create(null);
    getAdapter().pushBatch(currentUid, batch).catch(function () {
      /* push the keys back so they retry on next flush/change */
      batch.forEach(function (b) { pending[b.key] = b.v; });
    });
  }

  function snapshotLocal() {
    var m = loadMeta(), out = [];
    for (var i = 0; i < localStorage.length; i++) {
      var k = localStorage.key(i);
      if (!PREFIX.test(k) || BLOCK[k]) continue;
      out.push({ key: k, v: localStorage.getItem(k), t: m[k] || Date.now() });
    }
    return out;
  }

  async function baselineUpload(uid) {
    /* FIRST CONTACT: pure upload. Nothing is read back — local wins by birthright. */
    var now = Date.now();
    var batch = snapshotLocal();
    var m = loadMeta();
    batch.forEach(function (b) { if (!m[b.key]) m[b.key] = b.t; });
    saveMeta(m);
    if (batch.length) await getAdapter().pushBatch(uid, batch);
    await getAdapter().setRoot(uid, now);
    markSynced(uid); /* new account: what's here is its start */
    ga('sync_baseline');
    adapterReady = true;
    flush();
  }

  /* this browser now holds that account's data */
  function markSynced(uid) {
    try {
      oSet.call(localStorage, UID_KEY, uid);
      oSet.call(localStorage, OWNER_KEY, uid);
      oRem.call(localStorage, CLEARED_KEY);
    } catch (e) {}
  }

  /* anything the visitor made or chose? Starting examples don't count */
  function hasGuestData() {
    function read(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
    function own(list) {
      return Array.isArray(list) && list.some(function (x) {
        /* the Days Until page gives its 👋 example an ordinary id */
        return x && String(x.id).indexOf('seed_') !== 0 && String(x.name).indexOf('👋') !== 0;
      });
    }
    var tasks = read('tt_tasks_v1'), cds = read('tt_countdowns_v1'), st = read('tt_streaks_v1');
    var stats = read('tt_stats_v1'), boards = read('tt_workbench_boards_v1'), rew = read('tt_rewards_v1');
    var byo = read('byo_timers');
    if (tasks && tasks.tasks && tasks.tasks.length) return true;
    if (cds && own(cds.countdowns)) return true;
    if (st && own(st.streaks)) return true;
    if (stats && ((stats.s || []).length || (stats.t || []).length)) return true;
    if (Array.isArray(byo) && byo.length) return true;
    if (rew && (rew.enabled || rew.claims)) return true;
    if (boards && boards.list && boards.list.some(function (b, i) {
      return i > 1 || (b.name === 'My Board' && (b.items || []).length);
    })) return true;
    /* these are saved only when the visitor changes something */
    return ['tt_pomo_minutes_v1', 'tt_5217_minutes_v1', 'tt_2020_settings_v1', 'tt_flow_settings_v1',
      'tt_flow_log_v1', 'tt_5217_sessions_v1', 'tt_notify_sounds_v1', 'tt_timer_ambience_settings_v1',
      'tt_ambience_presets_v1', 'tt_theme_custom_v1'].some(function (k) { return localStorage.getItem(k) != null; });
  }

  function askReplace() {
    return new Promise(function (resolve) {
      var ov = document.createElement('div');
      ov.className = 'tt-sync-modal-ov';
      var m = document.createElement('div');
      m.className = 'tt-sync-modal';
      m.style.maxWidth = '420px';
      m.setAttribute('role', 'alertdialog');
      m.setAttribute('aria-modal', 'true');
      m.setAttribute('aria-label', "Replace what's on this device?");
      m.innerHTML = "<h2>Replace what's on this device?</h2>" +
        "<p>Signing in replaces the tasks and settings here with the ones in your account. This can't be undone.</p>" +
        '<div class="tt-sync-actions"></div>';
      var no = document.createElement('button');
      no.className = 'tt-sync-ghost';
      no.textContent = 'Cancel';
      var yes = document.createElement('button');
      yes.className = 'tt-sync-primary';
      yes.textContent = 'Replace';
      m.querySelector('.tt-sync-actions').append(no, yes);
      function done(ok) { ov.remove(); document.removeEventListener('keydown', esc); resolve(ok); }
      function esc(e) { if (e.key === 'Escape') done(false); }
      no.addEventListener('click', function () { done(false); });
      yes.addEventListener('click', function () { done(true); });
      ov.addEventListener('click', function (e) { if (e.target === ov) done(false); });
      document.addEventListener('keydown', esc);
      ov.appendChild(m);
      document.body.appendChild(ov);
      no.focus();
    });
  }

  async function signOutKeepingData() {
    try { await getAdapter().signOut(); } catch (e) {}
    setUser(null);
  }

  async function mergeFromCloud(uid, accountWins) {
    /* RETURNING ACCOUNT: per-key last-write-wins, then push local-newer keys.
       accountWins (first time this browser meets this account): the account's
       copy replaces what is here, whatever the times say. */
    pending = Object.create(null); /* signed-out queue is stale — the merge
                                      below decides every key correctly      */
    var cloud = await getAdapter().pullAll(uid);
    var m = loadMeta();
    var applied = false;
    var pushBack = [];
    applying = true;
    try {
      Object.keys(cloud).forEach(function (k) {
        if (BLOCK[k] || !PREFIX.test(k)) return;
        var ct = cloud[k].t, lt = m[k] || (localStorage.getItem(k) == null ? 0 : Date.now());
        if (accountWins || ct >= lt) {
          if (cloud[k].v === null) { if (localStorage.getItem(k) != null) { oRem.call(localStorage, k); applied = true; } }
          else if (localStorage.getItem(k) !== cloud[k].v) { oSet.call(localStorage, k, cloud[k].v); applied = true; }
          m[k] = ct;
        } else {
          pushBack.push({ key: k, v: localStorage.getItem(k), t: lt });
        }
      });
      /* keys that only exist locally → upload them (nothing cloud-side to lose) */
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (!PREFIX.test(k) || BLOCK[k] || (k in cloud)) continue;
        pushBack.push({ key: k, v: localStorage.getItem(k), t: m[k] || Date.now() });
      }
    } finally { applying = false; }
    saveMeta(m);
    if (pushBack.length) await getAdapter().pushBatch(uid, pushBack);
    markSynced(uid);
    if (accountWins && applied) freeze(); /* keep the old page from saving over it */
    adapterReady = true;
    flush();
    if (applied) location.reload(); /* one reload reflects the merged state; after reload cloud==local so it cannot loop */
  }

  /* ── sign out: upload what's newer here, then empty this browser ── */
  async function uploadLatest(uid) {
    var cloud = await getAdapter().pullAll(uid);
    var m = loadMeta(), batch = [];
    snapshotLocal().forEach(function (b) {
      var c = cloud[b.key];
      if (!c || (c.v !== b.v && b.t >= c.t)) batch.push(b);
    });
    Object.keys(m).forEach(function (k) { /* deletions not uploaded yet */
      if (PREFIX.test(k) && !BLOCK[k] && localStorage.getItem(k) == null &&
          cloud[k] && cloud[k].v !== null && m[k] > cloud[k].t) batch.push({ key: k, v: null, t: m[k] });
    });
    if (batch.length) {
      await getAdapter().pushBatch(uid, batch);
      m = loadMeta();
      batch.forEach(function (b) { if (!m[b.key] || m[b.key] < b.t) m[b.key] = b.t; });
      saveMeta(m);
    }
    if (!(await getAdapter().getRoot(uid))) await getAdapter().setRoot(uid, Date.now());
    return batch.length;
  }

  function clearBrowser() {
    /* clear() + put back, not removeItem: other tabs (even ones still running
       the older script) would upload each removal as a deletion */
    var keep = [];
    for (var i = 0; i < localStorage.length; i++) {
      var k = localStorage.key(i);
      if (k !== META_KEY && k !== UID_KEY && k !== CLEARED_KEY && k !== OWNER_KEY && (!PREFIX.test(k) || BLOCK[k])) {
        keep.push([k, localStorage.getItem(k)]);
      }
    }
    localStorage.clear();
    keep.forEach(function (p) { oSet.call(localStorage, p[0], p[1]); });
    oSet.call(localStorage, CLEARED_KEY, String(Date.now()));
  }

  async function saveThenClear() {
    var uid = currentUid;
    if (!uid || !adapterReady || navigator.onLine === false) throw new Error('not synced');
    var expired = false, timer;
    var timeout = new Promise(function (res, rej) {
      timer = setTimeout(function () { expired = true; rej(new Error('timeout')); }, 20000);
    });
    await Promise.race([(async function () {
      /* second pass picks up anything saved while the first was uploading */
      if (await uploadLatest(uid) && !expired) await uploadLatest(uid);
    })(), timeout]);
    clearTimeout(timer);
    if (currentUid !== uid) throw new Error('session changed');
    freeze();
    clearBrowser();
    ga('sync_logout');
    try { await getAdapter().signOut(); } catch (e) {}
    location.reload();
  }

  function openSignOut() {
    var ov = document.createElement('div');
    ov.className = 'tt-sync-modal-ov';
    var m = document.createElement('div');
    m.className = 'tt-sync-modal';
    m.style.maxWidth = '420px';
    m.setAttribute('role', 'dialog');
    m.setAttribute('aria-modal', 'true');
    m.setAttribute('aria-label', 'Sign out');
    m.innerHTML = '<h2>Sign out?</h2>' +
      '<p>Your tasks, notes, stats, countdowns, boards and settings will be removed from this browser. ' +
      'They stay saved in your account and come back when you sign in again.</p>' +
      '<p class="tt-sync-status" aria-live="polite"></p><div class="tt-sync-actions"></div>';
    var status = m.querySelector('.tt-sync-status');
    var no = document.createElement('button');
    no.className = 'tt-sync-ghost';
    no.textContent = 'Cancel';
    var go = document.createElement('button');
    go.className = 'tt-sync-primary';
    go.textContent = 'Sign out';
    m.querySelector('.tt-sync-actions').append(no, go);
    var busy = false;
    function close() { if (busy) return; ov.remove(); document.removeEventListener('keydown', esc); }
    function esc(e) { if (e.key === 'Escape') close(); }
    function setBusy(on) {
      busy = on;
      go.disabled = no.disabled = on;
      go.style.opacity = no.style.opacity = on ? '.6' : '';
      go.style.cursor = no.style.cursor = on ? 'wait' : '';
    }
    go.addEventListener('click', async function () {
      setBusy(true);
      status.textContent = 'Saving your latest changes…';
      try { await saveThenClear(); }
      catch (e) {
        setBusy(false);
        status.textContent = 'Could not save your latest changes, so nothing was removed and you are still signed in. Check your connection and try again.';
        go.textContent = 'Try again';
      }
    });
    no.addEventListener('click', close);
    ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
    document.addEventListener('keydown', esc);
    ov.appendChild(m);
    document.body.appendChild(ov);
    go.focus();
  }

  /* ── the account chip (top-right, after the theme picker) ── */
  function injectChip() {
    /* placement — Andy's call 2026-12-08: the strip is a PERMANENT site slot
       ("that slice of top part") — today YouTube promo, tomorrow support
       link / announcements. The chip anchors to the STRIP (.tt-top-strip),
       never to the subscribe widget (platform.js replaces that node and it
       may not exist in future strip content). The subscribe button just
       rides along inside the right-edge cluster when present. */
    var strip = document.querySelector('.tt-top-strip');
    var ytSub = strip ? strip.querySelector('.g-ytsubscribe') : null;
    var btnAlign = document.querySelector('.button-align');
    var nav = document.querySelector('.header-nav');
    var header = document.querySelector('.header');
    var anchor = document.getElementById('theme-select');
    var navIsGrid = nav && window.getComputedStyle(nav).display === 'grid';
    if (!strip && !btnAlign && !navIsGrid && !header && !(anchor && anchor.parentNode)) return;
    var css = document.createElement('style');
    css.textContent =
      '.tt-sync-chip{display:inline-flex;align-items:center;gap:7px;background:#fff;color:#3c4043;' +
      'border:0;border-radius:999px;padding:3px 12px 3px 8px;max-width:200px;' +
      'font-family:\'Segoe UI\',system-ui,-apple-system,Roboto,sans-serif;' +
      'font-size:12.5px;font-weight:500;cursor:pointer;white-space:nowrap;line-height:1.3;vertical-align:middle;overflow:hidden;text-overflow:ellipsis}' +
      '.tt-sync-chip:hover{background:#f1f3f4}' +
      '.tt-sync-chip:disabled{opacity:.6;cursor:wait}' +
      '.tt-sync-chip img{width:20px;height:20px;border-radius:50%;display:block}' +
      /* Support Us — Andy's calls 2026-12-10: match the Sign In chip exactly
         (white pill, same font/weight/size) with a small YELLOW STAR accent;
         on the supporter tier the star swaps for a yellow HEART and the pill
         takes the supporter color (body.tt-premium). Icon swap is pure CSS
         (.tt-star vs .tt-heart), words swap in paintSupport(). */
      '.tt-support-strip{display:inline-flex;align-items:center;background:#fff;color:#3c4043;' +
      'border:0;border-radius:999px;padding:3px 12px 3px 8px;text-decoration:none;gap:7px;' +
      'font-family:\'Segoe UI\',system-ui,-apple-system,Roboto,sans-serif;' +
      'font-size:12.5px;font-weight:500;white-space:nowrap;line-height:1.3;vertical-align:middle}' +
      '.tt-support-strip:hover{background:#f1f3f4}' +
      '.tt-support-strip svg{display:block;flex:0 0 auto}' +
      '.tt-support-strip .tt-heart{display:none}' +
      'body.tt-premium .tt-support-strip .tt-star{display:none}' +
      'body.tt-premium .tt-support-strip .tt-heart{display:block}' +
      'body.tt-premium .tt-support-strip{background:#E0A458;color:#58240E}' +
      'body.tt-premium .tt-support-strip:hover{background:#d2953f}' +
      /* timer pages style their banner text white via "#yt-promo span" (e.g.
         52-17 line ~156) — that rule (id+elem) outranks this class rule and
         paints the label white-on-white. inherit keeps it on the strip's own
         color, which handles light/dark/supporter already. Spec 111 > 101. */
      '#yt-promo .tt-support-strip span{color:inherit}' +
      /* same bug for the Sign in with Google chip: "#yt-promo span" (101)
         paints its label white on the white pill on 9 English pages.
         Spec 111 > 101 keeps the label on the chip's own color. */
      '#yt-promo .tt-sync-chip span{color:inherit}' +
      '.tt-sync-chip svg{display:block;flex:0 0 auto}' +
      '.tt-sync-menu{position:absolute;top:calc(100% + 8px);right:0;min-width:190px;' +
      'background:#fff;border:0;border-radius:14px;' +
      'box-shadow:0 6px 24px rgba(0,0,0,.28);padding:6px;z-index:300;display:none;text-align:left;color:#3c4043}' +
      '.tt-sync-menu.open{display:block}' +
      '.tt-sync-menu button{display:block;width:100%;text-align:left;background:none;border:0;' +
      'padding:8px 12px;border-radius:8px;font:inherit;font-size:13px;color:inherit;cursor:pointer}' +
      '.tt-sync-menu button:hover{background:rgba(0,0,0,.06)}' +
      '.tt-sync-menu .tt-sync-note{font-size:11px;opacity:.6;padding:6px 12px 2px}' +
      '.tt-sync-user{display:flex;align-items:center;gap:10px;padding:8px 12px 4px;min-width:190px}' +
      '.tt-sync-user img{width:30px;height:30px;border-radius:50%;display:block;flex:0 0 auto}' +
      '.tt-sync-user .tt-sync-id{min-width:0;line-height:1.25}' +
      '.tt-sync-user .tt-sync-name{font-size:13px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:170px}' +
      '.tt-sync-user .tt-sync-email{font-size:11px;opacity:.6;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:170px}' +
      '.tt-sync-menu .tt-sync-danger{color:#DE4B3A}' +
      '.tt-sync-menu .tt-sync-danger.armed{background:#DE4B3A;color:#fff;font-weight:700}' +
      /* overlay sits ABOVE the side ads (z-index 1000) so a user-triggered
         modal dims the whole viewport, ads included — the modal itself is
         centered and never overlaps the ad zones at ≥992px */
      '.tt-sync-modal-ov{position:fixed;inset:0;background:rgba(30,10,5,.55);z-index:1200;' +
      'display:flex;align-items:center;justify-content:center;padding:20px}' +
      '.tt-sync-modal{background:#fff;color:#3c4043;border-radius:18px;max-width:520px;width:100%;' +
      'max-height:82vh;overflow:auto;padding:26px 28px;box-shadow:0 20px 60px rgba(0,0,0,.35);' +
      'font-family:\'Segoe UI\',system-ui,-apple-system,Roboto,sans-serif;font-size:14px;line-height:1.55}' +
      '.tt-sync-modal h2{margin:0 0 4px;font-size:20px;color:#58240E;font-family:\'Baloo Tammudu\',\'Segoe UI\',sans-serif}' +
      '.tt-sync-modal p{margin:10px 0}' +
      '.tt-sync-modal ul{margin:8px 0;padding-left:20px}' +
      '.tt-sync-modal li{margin:4px 0}' +
      '.tt-sync-modal .tt-sync-contact{margin-top:14px;padding-top:12px;border-top:1px solid #eee;' +
      'font-size:12.5px;color:#777}' +
      '.tt-sync-modal .tt-sync-actions{display:flex;gap:10px;justify-content:flex-end;margin-top:18px}' +
      '.tt-sync-modal button{border:0;border-radius:999px;padding:9px 20px;font:inherit;font-size:13.5px;' +
      'font-weight:600;cursor:pointer}' +
      '.tt-sync-modal .tt-sync-primary{background:#DE4B3A;color:#fff}' +
      '.tt-sync-modal .tt-sync-primary:hover{background:#c93e2e}' +
      '.tt-sync-modal .tt-sync-ghost{background:#f1f3f4;color:#3c4043}' +
      '.tt-privacy-foot{color:inherit;opacity:.85;text-decoration:underline;cursor:pointer}' +
      '.tt-privacy-foot:hover{opacity:1}' +
      /* dark-theme match (Andy's call 2026-12-09: "account side is still
         white in dark mode, match it") — same palette as the pages' dark vars */
      'html.theme-dark .tt-sync-chip{background:#241b14;color:#E8D9B8;border:1px solid #3a2d20}' +
      'html.theme-dark .tt-sync-chip:hover{background:#2f251c}' +
      'html.theme-dark .tt-support-strip,body.theme-dark .tt-support-strip{background:#241b14;color:#E8D9B8;border:1px solid #3a2d20}' +
      'html.theme-dark .tt-support-strip:hover,body.theme-dark .tt-support-strip:hover{background:#2f251c}' +
      'html.theme-dark body.tt-premium .tt-support-strip,body.theme-dark.tt-premium .tt-support-strip{background:#c98f3d;color:#fff7ea;border-color:transparent}' +
      'html.theme-dark body.tt-premium .tt-support-strip:hover,body.theme-dark.tt-premium .tt-support-strip:hover{background:#b57f31}' +
      'html.theme-dark .tt-sync-menu{background:#1f1813;color:#E8D9B8;border:1px solid #3a2d20;box-shadow:0 8px 28px rgba(0,0,0,.5)}' +
      'html.theme-dark .tt-sync-menu button:hover{background:rgba(255,255,255,.08)}' +
      'html.theme-dark .tt-sync-modal{background:#1f1813;color:#E8D9B8;border:1px solid #3a2d20}' +
      'html.theme-dark .tt-sync-modal h2{color:#E8D9B8}' +
      'html.theme-dark .tt-sync-modal .tt-sync-contact{border-top-color:#3a2d20;color:#A98B6F}' +
      'html.theme-dark .tt-sync-modal .tt-sync-ghost{background:#2a2018;color:#E8D9B8}' +
      /* sign-in choice (only when Apple is on): same size for both, Apple's
         black button (white in dark mode) as its guidelines ask */
      '.tt-sync-modal .tt-sync-pick{display:flex;align-items:center;justify-content:center;gap:9px;width:100%;height:44px;margin-top:10px;padding:0 16px}' +
      '.tt-sync-modal .tt-sync-pick:disabled{opacity:.6;cursor:wait}' +
      '.tt-sync-modal .tt-sync-google{background:#fff;color:#3c4043;border:1px solid #dadce0}' +
      '.tt-sync-modal .tt-sync-apple{background:#000;color:#fff;border:1px solid #000}' +
      'html.theme-dark .tt-sync-modal .tt-sync-apple{background:#fff;color:#000;border-color:#fff}' +
      '.tt-sync-modal .tt-sync-pick-status:empty{display:none}';
    document.head.appendChild(css);

    var wrap = document.createElement('span');
    wrap.style.position = 'relative';
    wrap.style.display = 'inline-block';

    var chip = document.createElement('button');
    chip.className = 'tt-sync-chip';
    chip.type = 'button';
    wrap.appendChild(chip);

    var menu = document.createElement('div');
    menu.className = 'tt-sync-menu';
    wrap.appendChild(menu);

    if (strip) {
      /* right-edge cluster inside the strip; the subscribe button rides
         first when it exists, chip always last at the very right edge.
         margin-left:auto on the cluster beats the strip's
         justify-content:space-between no matter how many content blocks
         the strip gains later */
      var cluster = document.createElement('div');
      cluster.style.display = 'flex';
      cluster.style.alignItems = 'center';
      cluster.style.gap = '10px';
      cluster.style.marginLeft = 'auto';
      cluster.style.flex = '0 0 auto';
      strip.appendChild(cluster);
      if (ytSub) cluster.appendChild(ytSub);
      /* Support Us sits between subscribe and the chip — Andy's order 2026-12-08 */
      if (!/^\/support\//.test(location.pathname)) {
        var sup = document.createElement('a');
        sup.className = 'tt-support-strip';
        sup.href = '/support/';
        sup.innerHTML = '<svg class="tt-star" viewBox="0 0 24 24" width="13" height="13" aria-hidden="true">' +
          '<path fill="#FFC107" d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>' +
          '<svg class="tt-heart" viewBox="0 0 24 24" width="13" height="13" aria-hidden="true">' +
          '<path fill="#FFC107" d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>' +
          '<span class="tt-support-label">Support Us</span>';
        sup.addEventListener('click', function () {
          try { if (typeof window.TTEvent === 'function') window.TTEvent('support_nav_click', { tool: 'support', source: 'top_strip' }); } catch (e) {}
        });
        cluster.appendChild(sup);
        var supLabel = sup.querySelector('.tt-support-label');
        /* "Support Us" invitation → green "Supporter ♥" when on the tier.
           CSS colors flip off body.tt-premium; this swaps the words. */
        function paintSupport() {
          if (!supLabel) return;
          var prem = !!(document.body && document.body.classList.contains('tt-premium'));
          /* the heart SVG is the heart — no ♥ char in the text (Andy's call
             2026-12-10: "no need 2 hearts") */
          supLabel.textContent = prem ? 'Supporter' : 'Support Us';
          sup.setAttribute('aria-label', prem ? 'Supporter — thank you!' : 'Support Us');
        }
        paintSupport();
        /* boot applyPremium runs silent (no event) and may land after this
           first paint — re-check after load and on every flip */
        window.addEventListener('load', paintSupport);
        setTimeout(paintSupport, 400);
        window.addEventListener('tt-premium-change', function (e) {
          paintSupport();
        });
      }
      cluster.appendChild(wrap);
    }
    else if (btnAlign) { wrap.style.marginTop = '6px'; btnAlign.appendChild(wrap); }
    else if (navIsGrid) {
      wrap.style.gridColumn = '1 / -1';
      wrap.style.justifySelf = 'end';
      wrap.style.alignSelf = 'center';
      nav.appendChild(wrap);
    }
    else if (header) { wrap.style.alignSelf = 'center'; header.appendChild(wrap); }
    else anchor.parentNode.insertBefore(wrap, anchor.nextSibling);

    function paint() {
      if (!currentUid && APPLE_ON) {
        chip.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">' +
          '<path fill="currentColor" d="M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10zm0 2c-4.4 0-9 2.2-9 5.5V22h18v-2.5c0-3.3-4.6-5.5-9-5.5z"/></svg>' +
          '<span>Sign in</span>';
        chip.setAttribute('aria-label', 'Sign in to sync your data');
      } else if (!currentUid) {
        chip.innerHTML = '<svg viewBox="0 0 48 48"width="18" height="18" aria-hidden="true">' +
          '<path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303C33.654 32.657 29.223 36 24 36c-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"/>' +
          '<path fill="#FF3D00" d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z"/>' +
          '<path fill="#4CAF50" d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238C29.211 35.091 26.715 36 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z"/>' +
          '<path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303c-.792 2.237-2.231 4.166-4.087 5.571l6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z"/></svg>' +
          '<span>Sign in with Google</span>';
        chip.setAttribute('aria-label', 'Sign in with Google to sync your data');
      } else {
        chip.innerHTML = '';
        if (chip._photo) {
          var img = document.createElement('img');
          img.src = chip._photo; img.alt = ''; img.referrerPolicy = 'no-referrer';
          img.onerror = function () { img.remove(); };
          chip.appendChild(img);
        }
        var who = injectChip._user || {};
        var full = who.displayName || (CLEAR_ON_SIGNOUT ? 'Account' : 'Synced');
        var disp = full.split(/\s+/)[0] || full; /* first name only — Andy's call 2026-12-08, short on the strip */
        chip.appendChild(document.createTextNode(disp));
        chip.setAttribute('title', full + ' — signed in, data syncing');
      }
      menu.innerHTML = '';
      if (currentUid) {
        var who = injectChip._user || {};
        var row = document.createElement('div');
        row.className = 'tt-sync-user';
        if (who.photoURL) {
          var av = document.createElement('img');
          av.src = who.photoURL; av.alt = ''; av.referrerPolicy = 'no-referrer';
          av.onerror = function () { av.remove(); };
          row.appendChild(av);
        }
        var id = document.createElement('div');
        id.className = 'tt-sync-id';
        var nm = document.createElement('div');
        nm.className = 'tt-sync-name';
        nm.textContent = who.displayName || 'Signed in';
        id.appendChild(nm);
        if (who.email) {
          var em = document.createElement('div');
          em.className = 'tt-sync-email';
          em.textContent = who.email;
          id.appendChild(em);
        }
        row.appendChild(id);
        menu.appendChild(row);

        var note = document.createElement('div');
        note.className = 'tt-sync-note';
        note.textContent = APPLE_ON ? 'Your data syncs to your account' : 'Your data syncs to your Google account';
        menu.appendChild(note);

        var out = document.createElement('button');
        out.textContent = 'Sign out';
        out.addEventListener('click', async function () {
          menu.classList.remove('open');
          if (CLEAR_ON_SIGNOUT) { openSignOut(); return; }
          try { await getAdapter().signOut(); } catch (e) {}
          setUser(null); /* don't rely on the auth callback — it may not exist
                            if the session started via popup this page load   */
          ga('sync_logout');
        });
        menu.appendChild(out);

        /* self-serve cancel for MONTHLY subscribers (one-time tiers have
           nothing to cancel). Visible only while an active PayPal subscription
           backs the entitlement. Server cancels at PayPal and keeps premium
           until the end of the paid period (the CTA says so up front). */
        if (lastEntitlement && lastEntitlement.premium === true && lastEntitlement.premiumSubId) {
          var can = document.createElement('button');
          can.textContent = 'Cancel subscription';
          can.addEventListener('click', async function () {
            var ok = window.confirm(
              'Cancel your $3/month Supporter subscription?\n\n' +
              'You keep Supporter until the end of this billing month, then it ends. ' +
              'You can resubscribe anytime.');
            if (!ok) return;
            can.disabled = true;
            can.textContent = 'Cancelling…';
            try {
              if (typeof getAdapter().idToken !== 'function') throw new Error('unsupported');
              var tok = await getAdapter().idToken();
              if (!tok) throw new Error('signed out');
              var r = await fetch(CANCEL_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ idToken: tok })
              });
              var d = await r.json().catch(function () { return {}; });
              if (!r.ok || !d.ok) throw new Error(d.error || ('http ' + r.status));
              lastEntitlement.premiumSubId = null; /* button gone on next paint */
              try { window.TTEvent('supporter_click', { tool: 'cancel_subscription', source: 'account_menu' }); } catch (e) {}
              can.textContent = 'Cancelled — Supporter until period end';
              injectChip._paint();
            } catch (e) {
              can.disabled = false;
              can.textContent = 'Cancel subscription (try again)';
            }
          });
          menu.appendChild(can);
        }

        /* two-step confirm: first click arms for 4s, second click wipes the
           CLOUD copy only (local data is the user's, never touched) */
        var del = document.createElement('button');
        del.className = 'tt-sync-danger';
        del.textContent = 'Delete synced data';
        var armed = 0;
        del.addEventListener('click', async function () {
          var now = Date.now();
          if (now - armed > 4000) {
            armed = now;
            del.classList.add('armed');
            del.textContent = 'Tap again to wipe cloud copy';
            return;
          }
          del.disabled = true;
          del.textContent = 'Wiping…';
          try { await getAdapter().deleteAll(currentUid); } catch (e) {}
          ga('sync_delete');
          try { await getAdapter().signOut(); } catch (e) {}
          setUser(null);
          menu.classList.remove('open');
        });
        menu.appendChild(del);
      }
    }
    paint();
    chip.addEventListener('click', async function () {
      if (!currentUid) {
        if (!privacyAgreed()) {
          openPrivacy('consent', doSignIn);
          warmEarly(); /* loads while the visitor reads the privacy box */
          return;
        }
        await doSignIn();
      } else {
        menu.classList.toggle('open');
        fitMenu();
      }
    });
    /* Keep the dropdown OUT of the right skyscraper's zone (Andy's bug
       2026-12-17: ad wrappers are z-index 1000 and painted over the menu).
       We reposition instead of z-index fighting — covering a live ad with
       page content is an ad-policy violation, sliding left is free. The
       shift is measured per page/window: no ad (workbench, supporter,
       <992px) = no shift. `right: Npx` on the absolutely-positioned menu
       moves it N px LEFT of its baseline, so the needed shift IS the
       horizontal overlap with the ad's left edge. */
    function fitMenu() {
      menu.style.right = '0px';
      if (!menu.classList.contains('open')) return;
      var ad = document.querySelector('.bsa-right-sidebar-wrapper');
      if (!ad) return;
      var cs = getComputedStyle(ad);
      if (cs.display === 'none' || cs.visibility === 'hidden') return;
      var ar = ad.getBoundingClientRect();
      /* 2026-12-29: an ad that is still loading or refreshing measures 0 wide,
         so the menu stayed put and the ad then painted over it. Always keep
         the whole lane free (160px ad + 10px edge), filled or not. */
      var lane = document.documentElement.clientWidth - 170;
      var adLeft = ar.width ? Math.min(ar.left, lane) : lane;
      var mr = menu.getBoundingClientRect();
      var overlap = mr.right - (adLeft - 8);
      if (overlap > 0) menu.style.right = Math.round(overlap) + 'px';
    }
    window.addEventListener('resize', function () {
      if (menu.classList.contains('open')) fitMenu();
    });
    /* ── Safari: load first, then open the popup right on a click ── */
    function safariAdapter() {
      var a = getAdapter();
      return a.popupNeedsWarm ? a : null;
    }
    function warmSafari() {
      var a = safariAdapter();
      if (a) a.warmPopup().catch(function () {}); /* the step below shows failures */
    }
    /* with Apple on, every browser needs the popup ready before the click */
    function warmEarly() {
      if (!APPLE_ON) { warmSafari(); return; }
      var a = getAdapter();
      if (a.warmPopup) a.warmPopup().catch(function () {});
    }
    /* head start for visitors who already agreed: pointing at the button */
    ['pointerenter', 'touchstart', 'focus'].forEach(function (ev) {
      chip.addEventListener(ev, function () {
        if (!currentUid && privacyAgreed()) warmEarly();
      }, { passive: true });
    });
    async function safariSignIn(a) {
      if (!a.popupReady()) { openGoogleStep(a, false); return; }
      chip.disabled = true;
      try { var u = await a.signIn(); if (u) setUser(u); }
      catch (e) { if (e && e.code === 'auth/popup-blocked') openGoogleStep(a, true); }
      chip.disabled = false;
    }
    /* small box whose button is a fresh click for the popup */
    function openGoogleStep(a, blocked) {
      var ov = document.createElement('div');
      ov.className = 'tt-sync-modal-ov';
      var m = document.createElement('div');
      m.className = 'tt-sync-modal';
      m.style.maxWidth = '400px';
      m.setAttribute('role', 'dialog');
      m.setAttribute('aria-modal', 'true');
      m.setAttribute('aria-label', 'Sign in with Google');
      m.innerHTML = '<h2>Sign in with Google</h2><p aria-live="polite"></p><div class="tt-sync-actions"></div>';
      var msg = m.querySelector('p');
      var no = document.createElement('button');
      no.className = 'tt-sync-ghost';
      no.textContent = 'Not now';
      var go = document.createElement('button');
      go.className = 'tt-sync-primary';
      m.querySelector('.tt-sync-actions').append(no, go);
      function close() { ov.remove(); document.removeEventListener('keydown', esc); }
      function esc(e) { if (e.key === 'Escape') close(); }
      function state(text, label, busy) {
        msg.textContent = text;
        go.textContent = label;
        go.disabled = busy;
        go.style.opacity = busy ? '.6' : '';
        go.style.cursor = busy ? 'wait' : '';
        if (!busy && ov.isConnected) go.focus();
      }
      function load() {
        state('Getting Google sign-in ready…', 'One moment…', true);
        a.warmPopup().then(function () {
          state('Ready. Google will open in a small window.', 'Continue with Google', false);
        }, function () {
          state('Google sign-in could not load. Check your connection and try again.', 'Try again', false);
        });
      }
      go.addEventListener('click', function () {
        if (!a.popupReady()) { load(); return; }
        close();
        safariSignIn(a);
      });
      no.addEventListener('click', close);
      ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
      document.addEventListener('keydown', esc);
      ov.appendChild(m);
      document.body.appendChild(ov);
      if (blocked) state('Your browser blocked the Google window. Try again, or allow pop-ups for this site.', 'Try again', false);
      else load();
    }
    function doSignIn() {
      return APPLE_ON ? openChooser() : googleSignIn();
    }
    /* Google or Apple */
    function openChooser() {
      var a = getAdapter();
      var ov = document.createElement('div');
      ov.className = 'tt-sync-modal-ov';
      var m = document.createElement('div');
      m.className = 'tt-sync-modal';
      m.style.maxWidth = '360px';
      m.setAttribute('role', 'dialog');
      m.setAttribute('aria-modal', 'true');
      m.setAttribute('aria-label', 'Sign in');
      m.innerHTML = '<h2>Sign in</h2>' +
        '<button type="button" class="tt-sync-pick tt-sync-google">' +
        '<svg viewBox="0 0 48 48" width="18" height="18" aria-hidden="true">' +
        '<path fill="#FFC107" d="M43.6 20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 8 3l5.7-5.7C34 6 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.7-.4-4z"/>' +
        '<path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 8 3l5.7-5.7C34 6 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/>' +
        '<path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/>' +
        '<path fill="#1976D2" d="M43.6 20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.7-.4-4z"/></svg>' +
        'Continue with Google</button>' +
        '<button type="button" class="tt-sync-pick tt-sync-apple">' +
        '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">' +
        '<path fill="currentColor" d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/></svg>' +
        'Continue with Apple</button>' +
        '<p class="tt-sync-pick-status" aria-live="polite"></p>' +
        '<div class="tt-sync-actions"><button type="button" class="tt-sync-ghost">Not now</button></div>';
      var gBtn = m.querySelector('.tt-sync-google');
      var aBtn = m.querySelector('.tt-sync-apple');
      var status = m.querySelector('.tt-sync-pick-status');
      function close() { ov.remove(); document.removeEventListener('keydown', esc); }
      function esc(e) { if (e.key === 'Escape') close(); }
      function ready(on) { gBtn.disabled = aBtn.disabled = !on; }
      function load() {
        if (!a.warmPopup || a.popupReady()) { ready(true); return; }
        ready(false);
        status.textContent = 'Getting sign-in ready…';
        a.warmPopup().then(function () { status.textContent = ''; ready(true); }, function () {
          status.textContent = 'Sign-in could not load. Check your connection, then close this and try again.';
        });
      }
      gBtn.addEventListener('click', function () { close(); googleSignIn(); });
      aBtn.addEventListener('click', function () {
        status.textContent = '';
        /* no await before this: Safari only opens a popup right on the click */
        a.signInApple().then(function (u) {
          close();
          if (u) setUser(u);
        }, function (e) {
          /* Apple's script reports {error}, Firebase {code} */
          var code = (e && (e.code || e.error)) || '';
          if (code === 'popup_closed_by_user' || code === 'user_cancelled_authorize' ||
              code === 'user_trigger_new_signin_flow') return;
          status.textContent =
            code === 'auth/account-exists-with-different-credential' ? 'You already have an account with Google here. Use Continue with Google.' :
            code === 'popup_blocked_by_browser' ? 'Your browser blocked the Apple window. Try again, or allow pop-ups for this site.' :
            code === 'apple/not-ready' ? 'Apple sign-in could not load. Try again, or turn off your ad blocker for this site.' :
            code === 'auth/operation-not-allowed' ? 'Sign in with Apple isn’t switched on yet.' :
            'That didn’t work. Please try again.';
        });
      });
      m.querySelector('.tt-sync-actions button').addEventListener('click', close);
      ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
      document.addEventListener('keydown', esc);
      ov.appendChild(m);
      document.body.appendChild(ov);
      load();
      if (!gBtn.disabled) gBtn.focus();
      if (GOOGLE_BTN_ON && a.popupNeedsWarm && a.renderGoogleButton) swapGoogleButton();
      /* our button (Firebase popup) stays as the backup until Google's shows */
      function swapGoogleButton() {
        var holder = document.createElement('div');
        holder.className = 'tt-sync-gis';
        holder.style.cssText = 'display:flex;justify-content:center;margin-top:10px;min-height:44px;align-items:center';
        gBtn.parentNode.insertBefore(holder, gBtn);
        var width = Math.min(400, holder.offsetWidth || 300);
        holder.style.display = 'none';
        a.renderGoogleButton(holder, width, function (signing) {
          signing.then(function (u) {
            close();
            if (u) setUser(u);
          }, function () {
            status.textContent = 'That didn’t work. Please try again.';
          });
        }).then(function () {
          holder.style.display = 'flex';
          gBtn.style.display = 'none';
        }, function () { holder.remove(); });
      }
    }
    async function googleSignIn() {
      var sa = safariAdapter();
      if (sa) return safariSignIn(sa);
      chip.disabled = true;
      try { var u = await getAdapter().signIn(); if (u) setUser(u); } catch (e) {}
      chip.disabled = false;
    }
    document.addEventListener('click', function (e) {
      if (!wrap.contains(e.target)) menu.classList.remove('open');
    });
    injectChip._paint = paint;
    injectChip._chip = chip;
  }

  /* ── privacy modal (GDPR consent gate + always-reachable policy) ── */
  function privacyAgreed() {
    try { return localStorage.getItem(PRIVACY_KEY) === '1'; } catch (e) { return false; }
  }

  function openPrivacy(mode, onAgree) {
    /* mode 'consent' = first sign-in gate (Agree & sign in / Not now)
       mode 'view'    = footer "Privacy & your data" (just Close)        */
    ga('privacy_view');
    var ov = document.createElement('div');
    ov.className = 'tt-sync-modal-ov';
    var m = document.createElement('div');
    m.className = 'tt-sync-modal';
    m.setAttribute('role', 'dialog');
    m.setAttribute('aria-modal', 'true');
    m.setAttribute('aria-label', 'Privacy and your data');
    m.innerHTML =
      '<h2>Privacy &amp; your data</h2>' +
      '<p><strong>Signing in is optional.</strong> TomatoTimers works fully without an account — your data lives in this browser either way. Sign in only if you want it to follow you across devices.</p>' +
      '<p><strong>If you sign in' + (APPLE_ON ? '' : ' with Google') + ', we sync:</strong></p>' +
      '<ul><li>your tasks and to-do list</li><li>timer stats, streaks and sessions</li>' +
      '<li>countdowns, board layouts and widget settings</li><li>timer and ambience preferences</li></ul>' +
      '<p><strong>Where it lives:</strong> your own private storage linked to your ' + (APPLE_ON ? '' : 'Google ') + 'account (hosted on Firebase, US datacenter). Your name and email are shown on this device only — they are never written to our database.</p>' +
      '<p><strong>What we never do:</strong> sell your data, share it with anyone, or use it for advertising.</p>' +
      '<p><strong>Deleting:</strong> click your avatar (top right) → <em>Delete synced data</em> anytime — the cloud copy is wiped instantly and permanently. Your browser copy can be cleared in your browser settings like any site data.</p>' +
      '<p><strong>Already on every page:</strong> anonymous analytics (Google Analytics) and ads (BuySellAds) — these run regardless of sign-in and are not linked to your identity.</p>' +
      '<p><strong>Age:</strong> TomatoTimers is not directed at children under 13, and signing in requires a ' + (APPLE_ON ? 'Google or Apple' : 'Google') + ' account.</p>' +
      '<div class="tt-sync-contact">Questions or data requests (access, correction, erasure): ' +
      '<a href="mailto:andygiovannyfebrianto@gmail.com">andygiovannyfebrianto@gmail.com</a></div>' +
      '<div class="tt-sync-actions"></div>';
    var actions = m.querySelector('.tt-sync-actions');
    function close() { ov.remove(); document.removeEventListener('keydown', esc); }
    function esc(e) { if (e.key === 'Escape') close(); }
    document.addEventListener('keydown', esc);
    if (mode === 'consent') {
      var yes = document.createElement('button');
      yes.className = 'tt-sync-primary';
      yes.textContent = 'Agree & sign in';
      yes.addEventListener('click', function () {
        try { localStorage.setItem(PRIVACY_KEY, '1'); } catch (e) {}
        close();
        if (onAgree) onAgree();
      });
      var no = document.createElement('button');
      no.className = 'tt-sync-ghost';
      no.textContent = 'Not now';
      no.addEventListener('click', close);
      actions.appendChild(no);
      actions.appendChild(yes);
    } else {
      var okB = document.createElement('button');
      okB.className = 'tt-sync-ghost';
      okB.textContent = 'Close';
      okB.addEventListener('click', close);
      actions.appendChild(okB);
    }
    ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
    ov.appendChild(m);
    document.body.appendChild(ov);
    if (mode === 'consent') actions.querySelector('.tt-sync-primary').focus();
  }

  function injectFooterLink() {
    var row = document.querySelector('.site-footer .f-links') || document.querySelector('.f-links')
      || document.querySelector('.site-footer .foot-links') || document.querySelector('.foot-links');
    if (!row) {
      /* main page has no links row — inject our own centered line above the foot-note */
      var foot = document.querySelector('footer');
      if (!foot) return;
      row = document.createElement('div');
      row.className = 'f-links';
      row.style.cssText = 'display:flex;justify-content:center;align-items:center;gap:8px;margin-top:6px;';
      var note = foot.querySelector('.foot-note');
      if (note && note.parentNode === foot) foot.insertBefore(row, note);
      else foot.appendChild(row);
    }
    if (row.querySelector && row.querySelector('.tt-privacy-foot')) return;
    var a = document.createElement('a');
    a.className = 'tt-privacy-foot';
    a.textContent = 'Privacy & your data';
    if ((document.documentElement.lang || 'en').indexOf('en') === 0) {
      a.href = '/privacy/'; /* English has its own page; translations keep the pop-up */
    } else {
      a.setAttribute('role', 'button');
      a.setAttribute('tabindex', '0');
      a.addEventListener('click', function () { openPrivacy('view'); });
      a.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openPrivacy('view'); } });
    }
    row.appendChild(a);
  }

  function setUser(u) {
    if (u && currentUid === u.uid) return; /* duplicate callback — baseline/merge already ran */
    if (u) {
      currentUid = u.uid;
      /* a sign-in the visitor just did, on a browser that doesn't already hold
         this account's data: the account wins (after asking, see below) */
      var firstMeeting = !localStorage.getItem(UID_KEY) && localStorage.getItem(OWNER_KEY) !== u.uid &&
        (CLEAR_ON_SIGNOUT || !!localStorage.getItem(CLEARED_KEY));
      /* on a first meeting, "signed in here" is only marked once it synced */
      if (!firstMeeting) { try { oSet.call(localStorage, UID_KEY, u.uid); } catch (e) {} }
      /* signed in with Apple, the name and photo can sit only on the Google
         side of the same account */
      var g = (u.providerData || []).filter(function (p) { return p && p.displayName; })[0] || {};
      var photo = u.photoURL || g.photoURL || null;
      injectChip._user = { photoURL: photo, displayName: u.displayName || g.displayName || null, email: u.email || null };
      var chip = injectChip._chip;
      if (chip) { chip._photo = photo; injectChip._paint(); }
      ga('sync_login');
      getAdapter().getRoot(u.uid).then(function (rootT) {
        if (!rootT) return baselineUpload(u.uid);
        if (!firstMeeting) return mergeFromCloud(u.uid);
        if (!hasGuestData()) return mergeFromCloud(u.uid, true);
        return askReplace().then(function (ok) {
          return ok ? mergeFromCloud(u.uid, true) : signOutKeepingData();
        });
      }).catch(function () {
        adapterReady = false;
        /* a half-done first sign-in would leave guest data looking synced */
        if (firstMeeting) return signOutKeepingData();
      });
      /* premium entitlement follows the account, not the device */
      if (typeof getAdapter().getPremium === 'function') {
        getAdapter().getPremium(u.uid).then(function (p) {
          applyPremium(p);
        }).catch(function () {});
      }
      /* full doc for the account-menu cancel button (monthly subscribers) */
      if (typeof getAdapter().getEntitlement === 'function') {
        getAdapter().getEntitlement(u.uid).then(function (d) {
          lastEntitlement = d;
          if (injectChip._chip) injectChip._paint();
        }).catch(function () {});
      }
    } else {
      currentUid = null;
      lastEntitlement = null;
      adapterReady = false;
      try { oRem.call(localStorage, UID_KEY); } catch (e) {}
      applyPremium(false);
      if (injectChip._chip) injectChip._paint();
    }
  }

  /* ── boot ── */
  function boot() {
    injectChip();
    injectFooterLink();
    /* instant premium application from the device cache — the cloud check in
       setUser corrects it moments later if the entitlement changed */
    applyPremium(localStorage.getItem(PREMIUM_KEY) === '1', true);
    var hadMarker = localStorage.getItem(UID_KEY);
    if (hadMarker) {
      /* verify the session is still alive, then sync */
      getAdapter().resolveAndWatch(setUser);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  /* safety: try to flush on page leave */
  window.addEventListener('pagehide', function () { if (flushTimer) { clearTimeout(flushTimer); flush(); } });

  /* probe seam */
  window.__ttSync = {
    queueKey: queueKey, stampKey: stampKey, loadMeta: loadMeta,
    pending: function () { return pending; },
    setUser: setUser, flush: flush,
    /* payment seam (2026-12-16): tt-supporter.js flips the entitlement the
       instant the server verifies a payment — no waiting for a reload */
    setPremium: applyPremium,
    uid: function () { return currentUid; },
    isDormant: false
  };
})();
