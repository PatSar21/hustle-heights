// Creates the in-app purchases from tools/store/products.json in App Store Connect.
// Runs on the build machine (the API is not reachable from everywhere). The key never goes into git.
//
//   ASC_ISSUER=<issuer id> ASC_KEY_ID=<key id> ASC_KEY_FILE=~/StudioProjects/keys/AuthKey_<id>.p8 \
//     node tools/store/apple-iap.mjs check      # only signs in and finds the app
//     node tools/store/apple-iap.mjs create     # creates what is missing (name, type, en-US text, price)
//
// Safe to run again: products that exist already are not created twice; a missing en-US text or price is added.
// API reference: https://developer.apple.com/documentation/appstoreconnectapi (check there if a call fails).
import { readFileSync } from 'node:fs';
import { createSign } from 'node:crypto';

const BUNDLE = 'com.hustleheights.game';
const TERRITORY = 'DEU'; // base price in euros; Apple fills the other countries
const { ASC_ISSUER, ASC_KEY_ID, ASC_KEY_FILE } = process.env;
if (!ASC_ISSUER || !ASC_KEY_ID || !ASC_KEY_FILE) { console.error('Set ASC_ISSUER, ASC_KEY_ID and ASC_KEY_FILE.'); process.exit(1); }
const key = readFileSync(ASC_KEY_FILE.replace(/^~/, process.env.HOME), 'utf8');
const products = JSON.parse(readFileSync(new URL('./products.json', import.meta.url), 'utf8'));
const mode = process.argv[2] || 'check';

const b64 = (x) => Buffer.from(typeof x === 'string' ? x : JSON.stringify(x)).toString('base64url');
function token() {
  const now = Math.floor(Date.now() / 1000);
  const head = b64({ alg: 'ES256', kid: ASC_KEY_ID, typ: 'JWT' });
  const body = b64({ iss: ASC_ISSUER, iat: now, exp: now + 15 * 60, aud: 'appstoreconnect-v1' });
  const sig = createSign('SHA256').update(head + '.' + body).sign({ key, dsaEncoding: 'ieee-p1363' });
  return head + '.' + body + '.' + Buffer.from(sig).toString('base64url');
}
async function api(method, path, data) {
  const res = await fetch('https://api.appstoreconnect.apple.com' + path, {
    method, headers: { Authorization: 'Bearer ' + token(), 'Content-Type': 'application/json' },
    body: data ? JSON.stringify(data) : undefined,
  });
  const text = await res.text();
  const json = text ? JSON.parse(text) : {};
  if (!res.ok) throw new Error(`${method} ${path} → ${res.status}: ${JSON.stringify(json.errors || json).slice(0, 600)}`);
  return json;
}
async function all(path) {
  const out = []; let next = path;
  while (next) { const r = await api('GET', next); out.push(...r.data); next = r.links?.next ? r.links.next.replace('https://api.appstoreconnect.apple.com', '') : null; }
  return out;
}

const apps = (await api('GET', `/v1/apps?filter[bundleId]=${BUNDLE}`)).data;
if (!apps.length) { console.error(`No app with bundle id ${BUNDLE} in App Store Connect yet. Create it first (Apps › + › New App).`); process.exit(2); }
const app = apps[0];
console.log(`App: ${app.attributes.name} (${app.id})`);
const existing = new Map((await all(`/v1/apps/${app.id}/inAppPurchasesV2?limit=200`)).map((p) => [p.attributes.productId, p]));
console.log(`In-app purchases already there: ${existing.size}`);
if (mode === 'check') process.exit(0);

let made = 0, priced = 0;
for (const p of products) {
  let iap = existing.get(p.productId);
  if (!iap) {
    iap = (await api('POST', '/v2/inAppPurchases', { data: { type: 'inAppPurchases',
      attributes: { name: p.name, productId: p.productId, inAppPurchaseType: p.type },
      relationships: { app: { data: { type: 'apps', id: app.id } } } } })).data;
    made++; console.log(`+ ${p.productId}`);
  }
  // en-US text: also added to a purchase that exists already without it (e.g. after an aborted run)
  let hasText = false;
  try { hasText = (await all(`/v2/inAppPurchases/${iap.id}/inAppPurchaseLocalizations`)).some((l) => l.attributes.locale === 'en-US'); } catch { /* treat as missing */ }
  if (!hasText) {
    await api('POST', '/v1/inAppPurchaseLocalizations', { data: { type: 'inAppPurchaseLocalizations',
      attributes: { locale: 'en-US', name: p.name, description: p.descriptionEn },
      relationships: { inAppPurchaseV2: { data: { type: 'inAppPurchases', id: iap.id } } } } });
    console.log(`  en-US text ${p.productId}`);
  }
  // price: skip if a schedule exists already
  let hasPrice = false;
  try { const s = await api('GET', `/v2/inAppPurchases/${iap.id}/iapPriceSchedule?include=manualPrices`); hasPrice = (s.included || []).length > 0; } catch { /* none yet */ }
  if (hasPrice) continue;
  const points = await all(`/v2/inAppPurchases/${iap.id}/pricePoints?filter[territory]=${TERRITORY}&limit=200`);
  const pt = points.find((x) => Number(x.attributes.customerPrice) === Number(p.priceEur));
  if (!pt) { console.warn(`! ${p.productId}: no price point ${p.priceEur} € in ${TERRITORY}`); continue; }
  await api('POST', '/v1/inAppPurchasePriceSchedules', {
    data: { type: 'inAppPurchasePriceSchedules', relationships: {
      inAppPurchase: { data: { type: 'inAppPurchases', id: iap.id } },
      baseTerritory: { data: { type: 'territories', id: TERRITORY } },
      manualPrices: { data: [{ type: 'inAppPurchasePrices', id: '${p0}' }] } } },
    included: [{ type: 'inAppPurchasePrices', id: '${p0}', attributes: { startDate: null },
      relationships: { inAppPurchasePricePoint: { data: { type: 'inAppPurchasePricePoints', id: pt.id } } } }],
  });
  priced++; console.log(`€ ${p.productId} ${p.priceEur}`);
}
console.log(`Done: ${made} created, ${priced} priced. Review screenshots per purchase are still needed before submission.`);
