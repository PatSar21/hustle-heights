// Supabase Edge Function (Deno): checks a store purchase with Apple or Google before the game
// grants it, and records it so one purchase cannot be delivered twice.
//
// Request (POST, signed-in player): { platform: 'ios' | 'android', product: 'hh_g1',
//   transactionId: string, purchaseToken?: string (Android), consumable: boolean }
// Answer: { ok: true } or { ok: false, error }.
//
// Secrets (supabase secrets set ...):
//   APPLE_ISSUER_ID, APPLE_KEY_ID, APPLE_PRIVATE_KEY (.p8 content), APPLE_BUNDLE_ID
//   GOOGLE_SERVICE_ACCOUNT (JSON key of a service account with Play Console access), GOOGLE_PACKAGE
// SUPABASE_URL, SUPABASE_ANON_KEY and SUPABASE_SERVICE_ROLE_KEY are provided by Supabase.
//
// The Apple and Google endpoints follow their public docs as of 2026 (App Store Server API
// "Get Transaction Info", Google Play Developer API purchases.products.get). Check them against
// the current docs before going live.
import { createClient } from 'npm:@supabase/supabase-js@2.118.0';
import { SignJWT, importPKCS8, decodeJwt } from 'npm:jose@5.9.6';

const env = (k: string) => Deno.env.get(k) ?? '';
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'access-control-allow-origin': '*', 'access-control-allow-headers': 'authorization, x-client-info, apikey, content-type' } });

async function apple(transactionId: string, product: string, consumable: boolean): Promise<string | null> {
  const key = await importPKCS8(env('APPLE_PRIVATE_KEY'), 'ES256');
  const jwt = await new SignJWT({ bid: env('APPLE_BUNDLE_ID') })
    .setProtectedHeader({ alg: 'ES256', kid: env('APPLE_KEY_ID'), typ: 'JWT' })
    .setIssuer(env('APPLE_ISSUER_ID')).setAudience('appstoreconnect-v1').setIssuedAt().setExpirationTime('10m')
    .sign(key);
  for (const host of ['api.storekit.itunes.apple.com', 'api.storekit-sandbox.itunes.apple.com']) {
    const r = await fetch(`https://${host}/inApps/v1/transactions/${encodeURIComponent(transactionId)}`, { headers: { authorization: `Bearer ${jwt}` } });
    if (r.status === 404) continue; // not in production: try sandbox (TestFlight)
    if (!r.ok) return null;
    const { signedTransactionInfo } = await r.json();
    // Fetched straight from Apple over TLS, so the payload is read without re-checking Apple's signature.
    const t = decodeJwt(signedTransactionInfo) as Record<string, unknown>;
    if (t.bundleId !== env('APPLE_BUNDLE_ID') || t.productId !== product || t.revocationDate) return null;
    // A permanent item keeps its original transaction id across restores; consumables use their own.
    return 'ios:' + String(consumable ? t.transactionId : (t.originalTransactionId ?? t.transactionId));
  }
  return null;
}

async function googleToken(): Promise<string> {
  const sa = JSON.parse(env('GOOGLE_SERVICE_ACCOUNT'));
  const key = await importPKCS8(sa.private_key, 'RS256');
  const assertion = await new SignJWT({ scope: 'https://www.googleapis.com/auth/androidpublisher' })
    .setProtectedHeader({ alg: 'RS256', typ: 'JWT' })
    .setIssuer(sa.client_email).setAudience('https://oauth2.googleapis.com/token').setIssuedAt().setExpirationTime('10m')
    .sign(key);
  const r = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion }),
  });
  if (!r.ok) throw new Error('google auth');
  return (await r.json()).access_token;
}

async function google(token: string, product: string): Promise<string | null> {
  const url = `https://androidpublisher.googleapis.com/androidpublisher/v3/applications/${env('GOOGLE_PACKAGE')}/purchases/products/${encodeURIComponent(product)}/tokens/${encodeURIComponent(token)}`;
  const r = await fetch(url, { headers: { authorization: `Bearer ${await googleToken()}` } });
  if (!r.ok) return null;
  const p = await r.json();
  if (p.purchaseState !== 0) return null; // 0 = purchased, 1 = cancelled, 2 = pending
  return 'android:' + String(p.orderId ?? token);
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return json({});
  if (req.method !== 'POST') return json({ ok: false, error: 'method' }, 405);
  const auth = req.headers.get('authorization') ?? '';
  const user = (await createClient(env('SUPABASE_URL'), env('SUPABASE_ANON_KEY'), { global: { headers: { authorization: auth } } }).auth.getUser()).data.user;
  if (!user) return json({ ok: false, error: 'sign-in' }, 401);

  let b: { platform?: string; product?: string; transactionId?: string; purchaseToken?: string; consumable?: boolean };
  try { b = await req.json(); } catch { return json({ ok: false, error: 'body' }, 400); }
  const product = String(b.product ?? '');
  if (!/^hh_[a-z0-9_]{1,32}$/.test(product)) return json({ ok: false, error: 'product' }, 400);

  let key: string | null = null;
  try {
    if (b.platform === 'ios' && b.transactionId) key = await apple(String(b.transactionId), product, !!b.consumable);
    else if (b.platform === 'android' && b.purchaseToken) key = await google(String(b.purchaseToken), product);
    else return json({ ok: false, error: 'platform' }, 400);
  } catch (e) {
    console.error('verify failed', e);
    return json({ ok: false, error: 'store' }, 502); // store not reachable: the game retries later
  }
  if (!key) return json({ ok: false, error: 'invalid' }, 200);

  const admin = createClient(env('SUPABASE_URL'), env('SUPABASE_SERVICE_ROLE_KEY'));
  await admin.from('profiles').upsert({ id: user.id }, { onConflict: 'id', ignoreDuplicates: true });
  const { data: old } = await admin.from('purchases').select('player').eq('transaction_id', key).maybeSingle();
  if (old && old.player !== user.id) {
    // Permanent items follow the buyer to a new install (restore). Consumables count once.
    if (b.consumable) return json({ ok: false, error: 'used' });
    await admin.from('purchases').update({ player: user.id }).eq('transaction_id', key);
    return json({ ok: true, restored: true });
  }
  if (old) return json({ ok: true, again: true }); // same player, delivered before: idempotent
  const { error } = await admin.from('purchases').insert({ transaction_id: key, player: user.id, product, platform: b.platform });
  if (error) return json({ ok: false, error: 'db' }, 500);
  return json({ ok: true });
});
