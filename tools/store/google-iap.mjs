// Creates the in-app products from tools/store/products.json in Google Play.
// Needs a service account JSON with access to the app in the Play Console, and an app bundle
// already uploaded (Google only allows in-app products after that).
//
//   GOOGLE_SA_FILE=~/StudioProjects/keys/<service-account>.json node tools/store/google-iap.mjs check
//   GOOGLE_SA_FILE=... node tools/store/google-iap.mjs create
//
// Uses the androidpublisher v3 "inappproducts" calls. Google has been moving one-time products to
// a newer "monetization.onetimeproducts" API; if Google rejects these calls, check the current docs:
// https://developers.google.com/android-publisher  (consumable or not is decided in the app, not here).
import { readFileSync } from 'node:fs';
import { createSign } from 'node:crypto';

const PKG = 'de.sarpendigital.hustleheights';
const file = (process.env.GOOGLE_SA_FILE || '').replace(/^~/, process.env.HOME);
if (!file) { console.error('Set GOOGLE_SA_FILE.'); process.exit(1); }
const sa = JSON.parse(readFileSync(file, 'utf8'));
const products = JSON.parse(readFileSync(new URL('./products.json', import.meta.url), 'utf8'));
const mode = process.argv[2] || 'check';
const BASE = `https://androidpublisher.googleapis.com/androidpublisher/v3/applications/${PKG}`;

const b64 = (x) => Buffer.from(typeof x === 'string' ? x : JSON.stringify(x)).toString('base64url');
async function accessToken() {
  const now = Math.floor(Date.now() / 1000);
  const head = b64({ alg: 'RS256', typ: 'JWT' });
  const body = b64({ iss: sa.client_email, scope: 'https://www.googleapis.com/auth/androidpublisher', aud: 'https://oauth2.googleapis.com/token', iat: now, exp: now + 3600 });
  const sig = createSign('RSA-SHA256').update(head + '.' + body).sign(sa.private_key, 'base64url');
  const r = await fetch('https://oauth2.googleapis.com/token', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: head + '.' + body + '.' + sig }) });
  const j = await r.json();
  if (!j.access_token) throw new Error('token: ' + JSON.stringify(j));
  return j.access_token;
}
const tok = await accessToken();
async function api(method, path, data) {
  const r = await fetch(BASE + path, { method, headers: { Authorization: 'Bearer ' + tok, 'Content-Type': 'application/json' }, body: data ? JSON.stringify(data) : undefined });
  const text = await r.text();
  if (!r.ok) throw new Error(`${method} ${path} → ${r.status}: ${text.slice(0, 600)}`);
  return text ? JSON.parse(text) : {};
}

console.log(`Service account: ${sa.client_email}`);
const list = await api('GET', '/inappproducts');
const existing = new Set((list.inappproduct || []).map((p) => p.sku));
console.log(`In-app products already there: ${existing.size}`);
if (mode === 'check') process.exit(0);

let made = 0;
for (const p of products) {
  if (existing.has(p.productId)) continue;
  await api('POST', '/inappproducts?autoConvertMissingPrices=true', {
    packageName: PKG, sku: p.productId, status: 'active', purchaseType: 'managedUser', defaultLanguage: 'en-US',
    defaultPrice: { priceMicros: String(Math.round(Number(p.priceEur) * 1e6)), currency: 'EUR' },
    listings: { 'en-US': { title: p.name, description: p.descriptionEn } },
  });
  made++; console.log(`+ ${p.productId} ${p.priceEur} €`);
}
console.log(`Done: ${made} created.`);
