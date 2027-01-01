/* Apple purchases from the iPhone and iPad app, so they count on the website too (2027-01-01).
   Nothing the app or a notification says is trusted: only transaction ids are taken from them, and
   Apple's App Store Server API is asked what that transaction really is. */
'use strict';

const crypto = require('crypto');

const BUNDLE_ID = 'com.tomatotimers.ios';
const TIERS = {
  'com.tomatotimers.ios.supporter.monthly': 'monthly',
  'com.tomatotimers.ios.supporter.yearly': 'yearly',
  'com.tomatotimers.ios.supporter.lifetime': 'lifetime'
};
const FOREVER = 4102444800000; /* year 2100: lifetime */
const HOSTS = [
  ['production', 'https://api.storekit.itunes.apple.com'],
  ['sandbox', 'https://api.storekit-sandbox.itunes.apple.com'] /* TestFlight, Xcode and App Review */
];

const b64 = (v) => Buffer.from(v).toString('base64url');
/* Reads the inside of Apple's signed text. Only for answers fetched from Apple, and for ids. */
const inside = (jws) => JSON.parse(Buffer.from(String(jws).split('.')[1], 'base64url').toString('utf8'));
const isId = (v) => typeof v === 'string' && /^\d{1,30}$/.test(v);

/* The pass for Apple's API, signed with the In-App Purchase key from App Store Connect. */
function apiToken(keyId, issuerId, privateKey, now = Date.now()) {
  const iat = Math.floor(now / 1000);
  const data = b64(JSON.stringify({ alg: 'ES256', kid: keyId, typ: 'JWT' })) + '.' +
    b64(JSON.stringify({ iss: issuerId, iat: iat, exp: iat + 300, aud: 'appstoreconnect-v1', bid: BUNDLE_ID }));
  const sig = crypto.sign('sha256', Buffer.from(data), { key: privateKey, dsaEncoding: 'ieee-p1363' });
  return data + '.' + b64(sig);
}

/* What Apple says about a transaction: { originalId, tier, until, environment }.
   `until` is 0 once it no longer counts. null when it isn't one of our purchases. */
async function lookUp(transactionId, token, get = fetch, now = Date.now()) {
  const ask = (host, path) => get(host + path, { headers: { Authorization: 'Bearer ' + token } });
  let refused = 0;
  for (const [environment, host] of HOSTS) {
    const res = await ask(host, '/inApps/v1/transactions/' + transactionId);
    /* 404: the other kind of purchase. Production also says 401 until the app is on the store. */
    if (res.status === 404 || res.status === 401) { if (res.status === 401) refused++; continue; }
    if (!res.ok) throw new Error('apple transaction ' + res.status);
    let t = inside((await res.json()).signedTransactionInfo);
    if (t.bundleId !== BUNDLE_ID || !TIERS[t.productId]) return null;
    const originalId = String(t.originalTransactionId);
    let until;
    if (TIERS[t.productId] === 'lifetime') {
      until = t.revocationDate ? 0 : FOREVER;
    } else {
      const sres = await ask(host, '/inApps/v1/subscriptions/' + transactionId);
      if (!sres.ok) throw new Error('apple subscription ' + sres.status);
      const last = ((await sres.json()).data || []).flatMap((g) => g.lastTransactions || [])
        .find((l) => String(l.originalTransactionId) === originalId);
      if (!last) throw new Error('apple subscription missing');
      t = inside(last.signedTransactionInfo); /* the latest renewal, or the plan it was changed to */
      if (!TIERS[t.productId]) return null;
      /* 1 running, 4 grace period. 2 expired, 3 payment failing, 5 refunded: none of those count. */
      if (t.revocationDate) until = 0;
      else if (last.status === 1) until = t.expiresDate || 0;
      else if (last.status === 4) until = inside(last.signedRenewalInfo).gracePeriodExpiresDate || 0;
      else until = 0;
    }
    /* Test purchases cost nothing, so they count for one day at most. The app sends them again. */
    if (environment === 'sandbox') until = Math.min(until, now + 864e5);
    return { originalId: originalId, tier: TIERS[t.productId], until: until, environment: environment };
  }
  if (refused === HOSTS.length) throw new Error('apple refused the key');
  return null;
}

const recordId = (info) => 'apple-' + info.environment + '-' + info.originalId;

/* entitlements/{uid}.appleUntil = the longest running of this account's Apple purchases.
   The PayPal fields are never touched. */
async function total(db, uid) {
  const qs = await db.collection('payments').where('uid', '==', uid).where('source', '==', 'apple').get();
  let until = 0;
  qs.forEach((d) => { until = Math.max(until, d.data().until || 0); });
  await db.collection('entitlements').doc(uid).set({ appleUntil: until }, { merge: true });
}

/* One purchase belongs to one account. It moves only when that account has been deleted. */
async function claim(db, auth, uid, info) {
  const ref = db.collection('payments').doc(recordId(info));
  const record = { uid: uid, source: 'apple', tier: info.tier, until: info.until,
    environment: info.environment, originalId: info.originalId, at: Date.now() };
  /* Make it, or see who has it, in one step, so two accounts can't both take it. */
  const owner = await db.runTransaction(async (tx) => {
    const snap = await tx.get(ref);
    if (snap.exists && snap.data().uid !== uid) return snap.data().uid;
    tx.set(ref, record);
    return uid;
  });
  if (owner !== uid) {
    try {
      await auth.getUser(owner);
      return false;
    } catch (e) {
      if (e.code !== 'auth/user-not-found') throw e;
    }
    await ref.set(record);
    await total(db, owner);
  }
  await total(db, uid);
  return true;
}

/* A renewal, cancellation or refund: update the account that already has this purchase. */
async function refresh(db, signedPayload, token, get = fetch) {
  const signed = (inside(signedPayload).data || {}).signedTransactionInfo;
  if (!signed) return 'nothing'; /* Apple's test message */
  const t = inside(signed);
  const originalId = String(t.originalTransactionId), transactionId = String(t.transactionId);
  if (!isId(originalId) || !isId(transactionId)) return 'nothing';
  /* Unknown purchases are left for the app to claim, without asking Apple. */
  const known = await Promise.all(HOSTS.map(([environment]) =>
    db.collection('payments').doc(recordId({ environment: environment, originalId: originalId })).get()));
  if (!known.some((s) => s.exists)) return 'unknown';
  const info = await lookUp(transactionId, token(), get);
  if (!info) return 'unknown';
  const ref = db.collection('payments').doc(recordId(info));
  const snap = await ref.get();
  if (!snap.exists) return 'unknown';
  await ref.set({ tier: info.tier, until: info.until, at: Date.now() }, { merge: true });
  await total(db, snap.data().uid);
  return 'updated';
}

module.exports = { apiToken, lookUp, claim, refresh, isId, FOREVER };
