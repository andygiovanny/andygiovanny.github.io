/* TomatoTimers — Supporter payment backend (Firebase Cloud Functions, 2nd gen)
   PayPal Subscriptions + one-time Orders → Firestore users/{uid}.premium

   Endpoints:
   - createCheckout POST  {idToken, tier}
       Creates the PayPal subscription/order server-side (custom_id = uid|tier,
       return/cancel URLs back to the support page) and returns the approval
       URL — the page redirects the buyer there, no PayPal widgets on our page.
   - verifySupporter  POST  {idToken, tier, orderId|subscriptionId}
       Verifies the Firebase ID token, checks the payment with PayPal's API
       (status + amount + custom_id ownership), captures APPROVED orders, then
       grants premium instantly. Idempotent via payments/{paypalId} records.
   - cancelSupporter  POST  {idToken}
       Monthly subscribers self-serve cancel: reads premiumSubId from the
       entitlement, cancels at PayPal, and sets premiumExpires to the current
       period end (they keep Supporter until then; the daily sweep revokes).
   - paypalWebhook    POST  (PayPal → us)
       Signature-verified lifecycle events: subscription activated/renewed →
       grant/extend; CANCELLED → period-end expiry (or revoke if unknown);
       SUSPENDED/EXPIRED → revoke.
   - premiumSweep     scheduled daily
       Revokes expired yearly entitlements (premiumExpires < now).

   Secrets (firebase functions:secrets:set):
     PAYPAL_CLIENT_ID, PAYPAL_SECRET, PAYPAL_WEBHOOK_ID
   Env/config (firebase functions:config or .env):
     PAYPAL_API      = https://api-m.paypal.com        (sandbox: https://api-m.sandbox.paypal.com)
     PAYPAL_PLAN_ID  = plan id for the $3/mo monthly plan
*/
'use strict';

const { onRequest } = require('firebase-functions/v2/https');
const { onSchedule } = require('firebase-functions/v2/scheduler');
const { defineSecret, defineString } = require('firebase-functions/params');
const admin = require('firebase-admin');
const apple = require('./apple');

admin.initializeApp();
const db = admin.firestore();

const PAYPAL_CLIENT_ID = defineSecret('PAYPAL_CLIENT_ID');
const PAYPAL_SECRET = defineSecret('PAYPAL_SECRET');
const PAYPAL_WEBHOOK_ID = defineSecret('PAYPAL_WEBHOOK_ID');
const PAYPAL_API = defineString('PAYPAL_API', { default: 'https://api-m.paypal.com' });
const PAYPAL_PLAN_ID = defineString('PAYPAL_PLAN_ID', { default: '' });
const GA_MP_SECRET = defineSecret('GA_MP_SECRET');
const GA_MEASUREMENT_ID = 'G-XXWPJH9V4X';
/* In-App Purchase key from App Store Connect (2027-01-01): the .p8 file's text and its two ids */
const APPLE_IAP_KEY = defineSecret('APPLE_IAP_KEY');
const APPLE_IAP_KEY_ID = defineSecret('APPLE_IAP_KEY_ID');
const APPLE_IAP_ISSUER_ID = defineSecret('APPLE_IAP_ISSUER_ID');
const APPLE_SECRETS = [APPLE_IAP_KEY, APPLE_IAP_KEY_ID, APPLE_IAP_ISSUER_ID];
const appleToken = () => apple.apiToken(APPLE_IAP_KEY_ID.value().trim(), APPLE_IAP_ISSUER_ID.value().trim(), APPLE_IAP_KEY.value());

/* ── pricing (locked 2026-12-16: Pomofocus parity) ── */
const TIERS = {
  monthly:  { kind: 'subscription', amount: '3.00',  months: 1 },
  yearly:   { kind: 'one-time',     amount: '18.00', months: 12 },
  lifetime: { kind: 'one-time',     amount: '54.00', months: null }
};
const ALLOWED_ORIGINS = new Set([
  'https://www.tomatotimers.com',
  'https://tomatotimers.com',
  'http://localhost:8765',  /* probes / local preview */
  'http://127.0.0.1:8765'
]);

/* ── PayPal REST helpers ── */
async function paypalToken(api, id, secret) {
  const res = await fetch(api + '/v1/oauth2/token', {
    method: 'POST',
    headers: {
      'Authorization': 'Basic ' + Buffer.from(id + ':' + secret).toString('base64'),
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    body: 'grant_type=client_credentials'
  });
  if (!res.ok) throw new Error('paypal auth failed ' + res.status);
  return (await res.json()).access_token;
}
async function paypalGet(api, path, token) {
  const res = await fetch(api + path, { headers: { 'Authorization': 'Bearer ' + token } });
  if (!res.ok) throw new Error('paypal get ' + path + ' failed ' + res.status);
  return res.json();
}

/* ── grant / revoke (single place the premium flag moves) ── */
async function grantPremium(uid, tier, ref) {
  const t = TIERS[tier];
  if (!t) throw new Error('bad tier');
  const now = Date.now();
  const expires = t.months === 1 ? null          /* monthly: webhook keeps it alive */
    : t.months === 12 ? now + 365 * 864e5        /* yearly: sweep revokes */
    : null;                                      /* lifetime: never */
  const refDoc = db.collection('entitlements').doc(uid);
  await db.runTransaction(async (tx) => {
    const payRef = db.collection('payments').doc(ref.id);
    const paySnap = await tx.get(payRef);
    if (paySnap.exists) return;                  /* idempotent — already granted */
    tx.set(payRef, Object.assign({ uid: uid, tier: tier, at: now, source: ref.source }, ref));
    tx.set(refDoc, {
      premium: true,
      premiumTier: tier,
      premiumSince: admin.firestore.FieldValue.serverTimestamp(),
      premiumExpires: expires,
      premiumSubId: ref.subId || null,
      premiumOrder: ref.id
    }, { merge: true });
  });
  return { granted: true, expires: expires };
}
async function revokePremiumBySub(subId) {
  const qs = await db.collection('entitlements').where('premiumSubId', '==', subId).get();
  const jobs = [];
  qs.forEach((d) => jobs.push(d.ref.set({
    premium: false, premiumTier: null, premiumExpires: null
  }, { merge: true })));
  await Promise.all(jobs);
  return qs.size;
}
/* cancellation = keep Supporter until the end of the paid period, then stop.
   Sets premiumExpires to the period end and clears premiumSubId so the
   matching CANCELLED webhook is a no-op (sweep revokes at expiry). If the
   period end is unknown (shouldn't happen), fall back to immediate revoke. */
async function cancelPremiumBySub(subId, nextBillingTime) {
  const until = nextBillingTime ? Date.parse(nextBillingTime) : NaN;
  const qs = await db.collection('entitlements').where('premiumSubId', '==', subId).get();
  const jobs = [];
  qs.forEach((d) => jobs.push(d.ref.set(isNaN(until) ? {
    premium: false, premiumTier: null, premiumExpires: null
  } : {
    premiumExpires: until, premiumSubId: null
  }, { merge: true })));
  await Promise.all(jobs);
  return qs.size;
}

/* ── CORS helper ── */
function cors(req, res) {
  const origin = req.headers.origin || '';
  if (ALLOWED_ORIGINS.has(origin)) {
    res.set('Access-Control-Allow-Origin', origin);
    res.set('Vary', 'Origin');
  }
  res.set('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.set('Access-Control-Allow-Headers', 'Content-Type');
  return req.method === 'OPTIONS';
}

/* ═══ verifySupporter — called by the support page right after approval ═══ */
exports.verifySupporter = onRequest(
  { secrets: [PAYPAL_CLIENT_ID, PAYPAL_SECRET], cors: false },
  async (req, res) => {
    if (cors(req, res)) return res.status(204).end();
    try {
      if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'method' });
      const { idToken, tier, orderId, subscriptionId } = req.body || {};
      if (!idToken || !TIERS[tier]) return res.status(400).json({ ok: false, error: 'params' });

      const decoded = await admin.auth().verifyIdToken(idToken);
      const uid = decoded.uid;
      const api = PAYPAL_API.value();
      const token = await paypalToken(api, PAYPAL_CLIENT_ID.value(), PAYPAL_SECRET.value());
      const t = TIERS[tier];

      if (t.kind === 'subscription') {
        if (!subscriptionId) return res.status(400).json({ ok: false, error: 'params' });
        const sub = await paypalGet(api, '/v1/billing/subscriptions/' + encodeURIComponent(subscriptionId), token);
        if (sub.status !== 'ACTIVE' && sub.status !== 'APPROVED') {
          return res.status(400).json({ ok: false, error: 'not-active' });
        }
        if (PAYPAL_PLAN_ID.value() && sub.plan_id !== PAYPAL_PLAN_ID.value()) {
          return res.status(400).json({ ok: false, error: 'wrong-plan' });
        }
        /* ownership: the uid baked into custom_id at createSubscription */
        if (!sub.custom_id || sub.custom_id.split('|')[0] !== uid) {
          return res.status(400).json({ ok: false, error: 'ownership' });
        }
        const out = await grantPremium(uid, 'monthly', { id: 'sub-' + subscriptionId, subId: subscriptionId, source: 'verify' });
        return res.json({ ok: true, tier: 'monthly', granted: out.granted, expires: out.expires });
      }

      /* one-time: yearly / lifetime — order must be COMPLETED, amount must
         match the tier exactly, and custom_id must be uid|tier from THIS user.
         Redirect flow: the buyer returns with the order APPROVED — we capture
         it server-side here (money only moves on capture, so an abandoned
         checkout never charges). */
      if (!orderId) return res.status(400).json({ ok: false, error: 'params' });
      let order = await paypalGet(api, '/v2/checkout/orders/' + encodeURIComponent(orderId), token);
      if (order.status === 'APPROVED') {
        const cres = await fetch(api + '/v2/checkout/orders/' + encodeURIComponent(orderId) + '/capture', {
          method: 'POST',
          headers: { 'Authorization': 'Bearer ' + token, 'Content-Type': 'application/json' }
        });
        if (!cres.ok) throw new Error('paypal capture failed ' + cres.status);
        order = await paypalGet(api, '/v2/checkout/orders/' + encodeURIComponent(orderId), token);
      }
      if (order.status !== 'COMPLETED') return res.status(400).json({ ok: false, error: 'not-captured' });
      const pu = (order.purchase_units || [])[0] || {};
      const amount = pu.amount && pu.amount.value;
      if (amount !== t.amount) return res.status(400).json({ ok: false, error: 'amount' });
      if (!pu.custom_id || pu.custom_id !== uid + '|' + tier) {
        return res.status(400).json({ ok: false, error: 'ownership' });
      }
      const out = await grantPremium(uid, tier, { id: 'order-' + orderId, source: 'verify' });
      return res.json({ ok: true, tier: tier, granted: out.granted, expires: out.expires });
    } catch (e) {
      return res.status(500).json({ ok: false, error: 'server', detail: String(e && e.message || e) });
    }
  }
);

/* ═══ createCheckout — branded-button flow (no PayPal widgets on our page):
       we create the subscription/order server-side and return the PayPal
       approval URL; the browser redirects there, pays, and PayPal bounces the
       buyer back to /support/?checkout=return, which calls verifySupporter ═══ */
exports.createCheckout = onRequest(
  { secrets: [PAYPAL_CLIENT_ID, PAYPAL_SECRET], cors: false },
  async (req, res) => {
    if (cors(req, res)) return res.status(204).end();
    try {
      if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'method' });
      const { idToken, tier } = req.body || {};
      if (!idToken || !TIERS[tier]) return res.status(400).json({ ok: false, error: 'params' });

      const decoded = await admin.auth().verifyIdToken(idToken);
      const uid = decoded.uid;
      const api = PAYPAL_API.value();
      const token = await paypalToken(api, PAYPAL_CLIENT_ID.value(), PAYPAL_SECRET.value());
      const t = TIERS[tier];

      /* PayPal returns the buyer here after approve/cancel — origin-locked */
      const origin = ALLOWED_ORIGINS.has(req.headers.origin) ? req.headers.origin : 'https://www.tomatotimers.com';
      const returnUrl = origin + '/support/?checkout=return';
      const cancelUrl = origin + '/support/?checkout=cancel';

      let cres;
      if (t.kind === 'subscription') {
        cres = await fetch(api + '/v1/billing/subscriptions', {
          method: 'POST',
          headers: { 'Authorization': 'Bearer ' + token, 'Content-Type': 'application/json' },
          body: JSON.stringify({
            plan_id: PAYPAL_PLAN_ID.value(),
            custom_id: uid + '|monthly',
            application_context: {
              brand_name: 'TomatoTimers',
              shipping_preference: 'NO_SHIPPING',
              user_action: 'SUBSCRIBE_NOW',
              return_url: returnUrl,
              cancel_url: cancelUrl
            }
          })
        });
      } else {
        cres = await fetch(api + '/v2/checkout/orders', {
          method: 'POST',
          headers: { 'Authorization': 'Bearer ' + token, 'Content-Type': 'application/json' },
          body: JSON.stringify({
            intent: 'CAPTURE',
            purchase_units: [{
              amount: { currency_code: 'USD', value: t.amount },
              custom_id: uid + '|' + tier,
              description: 'TomatoTimers Supporter — ' + tier
            }],
            payment_source: {
              paypal: {
                experience_context: {
                  brand_name: 'TomatoTimers',
                  shipping_preference: 'NO_SHIPPING',
                  user_action: 'PAY_NOW',
                  return_url: returnUrl,
                  cancel_url: cancelUrl
                }
              }
            }
          })
        });
      }
      const created = await cres.json();
      if (!cres.ok) throw new Error('paypal create failed ' + cres.status);
      const link = (created.links || []).find((l) => l.rel === 'approve' || l.rel === 'payer-action');
      if (!link) throw new Error('no approve link from paypal');
      return res.json({ ok: true, approveUrl: link.href, id: created.id || null });
    } catch (e) {
      return res.status(500).json({ ok: false, error: 'server', detail: String(e && e.message || e) });
    }
  }
);

/* ═══ cancelSupporter — self-serve monthly cancel from the account menu ═══ */
exports.cancelSupporter = onRequest(
  { secrets: [PAYPAL_CLIENT_ID, PAYPAL_SECRET], cors: false },
  async (req, res) => {
    if (cors(req, res)) return res.status(204).end();
    try {
      if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'method' });
      const { idToken } = req.body || {};
      if (!idToken) return res.status(400).json({ ok: false, error: 'params' });

      const decoded = await admin.auth().verifyIdToken(idToken);
      const uid = decoded.uid;
      const refDoc = db.collection('entitlements').doc(uid);
      const snap = await refDoc.get();
      const ent = snap.exists ? snap.data() : {};
      const subId = ent.premiumSubId;
      if (!ent.premium || !subId) {
        return res.status(400).json({ ok: false, error: 'no-subscription' });
      }

      const api = PAYPAL_API.value();
      const token = await paypalToken(api, PAYPAL_CLIENT_ID.value(), PAYPAL_SECRET.value());
      const sub = await paypalGet(api, '/v1/billing/subscriptions/' + encodeURIComponent(subId), token);
      if (sub.status === 'ACTIVE' || sub.status === 'APPROVED' || sub.status === 'SUSPENDED') {
        const cres = await fetch(api + '/v1/billing/subscriptions/' + encodeURIComponent(subId) + '/cancel', {
          method: 'POST',
          headers: { 'Authorization': 'Bearer ' + token, 'Content-Type': 'application/json' },
          body: JSON.stringify({ reason: 'User requested cancellation' })
        });
        if (!cres.ok) throw new Error('paypal cancel failed ' + cres.status);
      }
      const until = sub.billing_info && sub.billing_info.next_billing_time
        ? Date.parse(sub.billing_info.next_billing_time) : NaN;
      await refDoc.set(isNaN(until) ? {
        premiumSubId: null
      } : {
        premiumExpires: until, premiumSubId: null
      }, { merge: true });
      return res.json({ ok: true, until: isNaN(until) ? null : until });
    } catch (e) {
      return res.status(500).json({ ok: false, error: 'server', detail: String(e && e.message || e) });
    }
  }
);

/* ═══ paypalWebhook — subscription lifecycle, signature-verified ═══ */

/* GA4 Measurement Protocol — subscription revenue (every $3 sale: the FIRST
   payment AND all renewals). Yearly/lifetime are reported client-side, so
   this is the ONLY monthly revenue source — no double counting. Idempotent
   via payments/ga-<saleId> so PayPal webhook retries never double-report. */
async function sendGaRevenue(saleId) {
  if (!saleId) return;
  const ref = db.collection('payments').doc('ga-' + saleId);
  const snap = await ref.get();
  if (snap.exists) return;
  const secret = GA_MP_SECRET.value();
  if (!secret) return; /* not configured yet — skip rather than break billing */
  const resp = await fetch('https://www.google-analytics.com/mp/collect?measurement_id='
    + GA_MEASUREMENT_ID + '&api_secret=' + secret, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      client_id: 'supporter-server',
      events: [{ name: 'purchase', params: {
        transaction_id: saleId, value: 3, currency: 'USD',
        items: [{ item_id: 'supporter-monthly', item_name: 'TomatoTimers Supporter (monthly)', price: 3, quantity: 1 }]
      } }]
    })
  });
  if (!resp.ok) throw new Error('ga-mp ' + resp.status); /* 500 → PayPal retries */
  await ref.set({ kind: 'ga4_revenue', saleId: saleId, at: Date.now() });
}

exports.paypalWebhook = onRequest(
  { secrets: [PAYPAL_CLIENT_ID, PAYPAL_SECRET, PAYPAL_WEBHOOK_ID, GA_MP_SECRET] },
  async (req, res) => {
    try {
      const api = PAYPAL_API.value();
      const token = await paypalToken(api, PAYPAL_CLIENT_ID.value(), PAYPAL_SECRET.value());
      /* PayPal asks us to prove the event came from them */
      const check = await fetch(api + '/v1/notifications/verify-webhook-signature', {
        method: 'POST',
        headers: { 'Authorization': 'Bearer ' + token, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          auth_algo: req.headers['paypal-auth-algo'],
          cert_url: req.headers['paypal-cert-url'],
          transmission_id: req.headers['paypal-transmission-id'],
          transmission_sig: req.headers['paypal-transmission-sig'],
          transmission_time: req.headers['paypal-transmission-time'],
          webhook_id: PAYPAL_WEBHOOK_ID.value(),
          webhook_event: req.body
        })
      });
      const verdict = (await check.json()).verification_status;
      if (verdict !== 'SUCCESS') return res.status(400).json({ ok: false, error: 'signature' });

      const ev = req.body || {};
      const type = ev.event_type || '';
      const res_ = ev.resource || {};

      if (type === 'BILLING.SUBSCRIPTION.ACTIVATED') {
        const uid = (res_.custom_id || '').split('|')[0];
        if (uid) await grantPremium(uid, 'monthly', { id: 'sub-' + res_.id + '-act', subId: res_.id, source: 'webhook' });
      } else if (type === 'BILLING.SUBSCRIPTION.CANCELLED') {
        /* period-end: they paid for this month, keep Supporter until it ends.
           cancelSupporter may already have cleared premiumSubId — then this
           finds no doc and the daily sweep does the revocation. */
        await cancelPremiumBySub(res_.id, res_.billing_info && res_.billing_info.next_billing_time);
      } else if (
        type === 'BILLING.SUBSCRIPTION.SUSPENDED' ||
        type === 'BILLING.SUBSCRIPTION.EXPIRED') {
        await revokePremiumBySub(res_.id);
      } else if (type === 'PAYMENT.SALE.COMPLETED' && res_.billing_agreement_id) {
        /* renewal landed — belt & braces: keep the flag on even if a prior
           revoke raced a successful charge */
        const qs = await db.collection('entitlements').where('premiumSubId', '==', res_.billing_agreement_id).get();
        const jobs = [];
        qs.forEach((d) => {
          if (!d.data().premium) jobs.push(d.ref.set({ premium: true }, { merge: true }));
        });
        await Promise.all(jobs);
        await sendGaRevenue(res_.id); /* $3 subscription revenue → GA4 */
      }
      return res.json({ ok: true, type: type });
    } catch (e) {
      return res.status(500).json({ ok: false, error: 'server', detail: String(e && e.message || e) });
    }
  }
);

/* ═══ premiumSweep — daily: revoke expired yearly entitlements ═══ */
exports.premiumSweep = onSchedule('every day 06:00', async () => {
  const now = Date.now();
  const qs = await db.collection('entitlements')
    .where('premium', '==', true)
    .where('premiumExpires', '<=', now)
    .get();
  const jobs = [];
  qs.forEach((d) => {
    const exp = d.data().premiumExpires;
    if (typeof exp === 'number' && exp <= now) {
      jobs.push(d.ref.set({ premium: false, premiumTier: null, premiumExpires: null }, { merge: true }));
    }
  });
  await Promise.all(jobs);
});

/* ═══ claimApple — the app sends a purchase so the website counts it too ═══ */
exports.claimApple = onRequest(
  { secrets: APPLE_SECRETS },
  async (req, res) => {
    try {
      if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'method' });
      const { idToken, transactionId } = req.body || {};
      if (!idToken || !apple.isId(transactionId)) return res.status(400).json({ ok: false, error: 'params' });
      const uid = (await admin.auth().verifyIdToken(idToken)).uid;
      const info = await apple.lookUp(transactionId, appleToken());
      if (!info) return res.status(400).json({ ok: false, error: 'not-ours' });
      if (!(await apple.claim(db, admin.auth(), uid, info))) {
        return res.status(409).json({ ok: false, error: 'other-account' });
      }
      return res.json({ ok: true, supporter: info.until > Date.now() });
    } catch (e) {
      console.error('claimApple', e);
      return res.status(500).json({ ok: false, error: 'server' });
    }
  }
);

/* ═══ appleNotifications — App Store Server Notifications (version 2) ═══ */
exports.appleNotifications = onRequest(
  { secrets: APPLE_SECRETS },
  async (req, res) => {
    try {
      const payload = req.body && req.body.signedPayload;
      if (req.method !== 'POST' || !payload) return res.status(400).json({ ok: false, error: 'params' });
      return res.json({ ok: true, result: await apple.refresh(db, payload, appleToken) });
    } catch (e) {
      console.error('appleNotifications', e);
      return res.status(500).json({ ok: false, error: 'server' }); /* Apple tries again later */
    }
  }
);

