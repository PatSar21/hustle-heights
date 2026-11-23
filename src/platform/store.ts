// Real-money purchases through the App Store and Google Play (cordova-plugin-purchase).
//
// Flow: the game calls buy(id). The store shows its own payment sheet. When a payment is
// approved (now or later, e.g. after a parent approves "Ask to Buy"), onDeliver is called with
// the shop item id. The game grants the item and saves, then we finish the transaction.
// Non-consumables come back on every start and on "Restore purchases"; the game grants them
// idempotently (owned flags). Consumables are guarded by their transaction id.
//
// With a server configured, every payment is checked with Apple / Google on our server first
// (verify hook, supabase/functions/verify-purchase). A purchase the server cannot check yet stays
// open and is delivered on a later start.
import { Capacitor } from '@capacitor/core';

export type ItemKind = 'consumable' | 'nonConsumable';

/** Every real-money item in the shop, by its id in the game (Game.js). */
export const CATALOG: Record<string, ItemKind> = {
  // diamonds
  g1: 'consumable', g2: 'consumable', g3: 'consumable', g4: 'consumable', g5: 'consumable', g6: 'consumable',
  // packs
  p_sh: 'consumable', p_cr: 'consumable', p_fa: 'consumable', p_lo: 'consumable', p_ts: 'consumable', p_in: 'consumable', p_vk: 'consumable',
  // value bundles and box bundles
  m_hu: 'consumable', m_cr: 'consumable', m_cw: 'consumable', m_ch: 'consumable', kit: 'consumable', haul: 'consumable',
  // permanent perks and bundles
  cash: 'nonConsumable', cred: 'nonConsumable', stacks: 'nonConsumable', gadget: 'nonConsumable', auto: 'nonConsumable',
  b1: 'nonConsumable', b2: 'nonConsumable',
  // features and one-time offers
  double: 'nonConsumable', night: 'nonConsumable', slot: 'nonConsumable', vip: 'nonConsumable',
  starter: 'nonConsumable', deal: 'nonConsumable', founder: 'nonConsumable',
};

/** Product id in App Store Connect / Google Play Console. */
export const productId = (id: string) => 'hh_' + id;
const itemOf = (pid: string) => (pid.startsWith('hh_') ? pid.slice(3) : pid);

export type BuyResult = 'ok' | 'cancelled' | 'pending' | 'unavailable' | 'error';

interface Hooks {
  /** Grant the item. Return false if it could not be granted (transaction stays open). */
  deliver: (itemId: string, transactionId: string) => boolean;
  /** Server check before delivering: 'ok' grant, 'no' invalid, 'later' keep it open and retry. */
  verify?: (p: { platform: string; product: string; transactionId: string; purchaseToken?: string; consumable: boolean }) => Promise<'ok' | 'no' | 'later'>;
  /** Prices from the store changed (localized, e.g. "4,99 €"). */
  prices?: (p: Record<string, string>) => void;
}

let hooks: Hooks | null = null;
let ready = false;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const CP = (): any => (globalThis as any).CdvPurchase;

export function storeAvailable(): boolean {
  return ready;
}

export async function initStore(h: Hooks): Promise<void> {
  hooks = h;
  if (!Capacitor.isNativePlatform() || !CP()) return;
  const { store, ProductType, Platform, LogLevel } = CP();
  const platform = Capacitor.getPlatform() === 'ios' ? Platform.APPLE_APPSTORE : Platform.GOOGLE_PLAY;
  store.verbosity = LogLevel.WARNING;
  store.register(Object.entries(CATALOG).map(([id, kind]) => ({
    id: productId(id),
    type: kind === 'consumable' ? ProductType.CONSUMABLE : ProductType.NON_CONSUMABLE,
    platform,
  })));
  store.when()
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    .approved(async (t: any) => {
      const pid = t.products?.[0]?.id;
      if (!pid || !hooks) return;
      const item = itemOf(pid);
      if (hooks.verify) {
        const ios = Capacitor.getPlatform() === 'ios';
        const v = await hooks.verify({
          platform: ios ? 'ios' : 'android', product: pid, transactionId: String(t.transactionId),
          purchaseToken: ios ? undefined : t.parentReceipt?.purchaseToken, consumable: CATALOG[item] === 'consumable',
        });
        if (v !== 'ok') return; // 'later': stays open, the store reports it again on the next start
      }
      if (CATALOG[item] === 'nonConsumable' && t.isAcknowledged) {
        // delivered before; re-grant the owned flag (cheap, idempotent) and close it
        hooks.deliver(item, t.transactionId);
        t.finish();
        return;
      }
      if (hooks.deliver(item, t.transactionId)) t.finish();
    })
    .productUpdated(() => {
      const p: Record<string, string> = {};
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      for (const prod of store.products as any[]) if (prod.pricing?.price) p[itemOf(prod.id)] = prod.pricing.price;
      hooks?.prices?.(p);
    });
  const errors = await store.initialize([platform]);
  ready = !errors || errors.length === 0 || store.products.length > 0;
}

export async function buy(itemId: string): Promise<BuyResult> {
  if (!ready || !CATALOG[itemId]) return 'unavailable';
  const { store, ErrorCode } = CP();
  const prod = store.get(productId(itemId));
  const offer = prod?.getOffer();
  if (!offer) return 'unavailable';
  const err = await store.order(offer);
  if (!err) return 'ok';
  if (err.code === ErrorCode.PAYMENT_CANCELLED) return 'cancelled';
  return 'error';
}

export async function restore(): Promise<BuyResult> {
  if (!ready) return 'unavailable';
  const err = await CP().store.restorePurchases();
  return err ? 'error' : 'ok';
}
