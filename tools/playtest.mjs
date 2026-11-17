// Automated play-through for checking the real game flow in a headless browser.
// node tools/playtest.mjs <url> <outDir> [minutes]
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)(process.env.PW_PATH || 'playwright');
const [url, out, minutes = '1'] = process.argv.slice(2);
const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
const p = await ctx.newPage();
const errs = [];
p.on('pageerror', (e) => errs.push('pageerror: ' + e.message));
p.on('console', (m) => { if (m.type() === 'error' && !/vibrate/.test(m.text())) errs.push(m.text()); });
await p.goto(url);
await p.waitForTimeout(800);
await p.screenshot({ path: out + '/01-start.png' });
const clickText = async (t) => { const l = p.getByText(t, { exact: false }).first(); if (await l.count()) { await l.click(); return true; } return false; };
// splash -> age -> tutorial
await p.mouse.click(195, 700); await p.waitForTimeout(400);
await p.screenshot({ path: out + '/02-after-splash.png' });
await clickText('18 OR OLDER'); await p.waitForTimeout(400);
await p.screenshot({ path: out + '/03-tutorial.png' });
const end = Date.now() + (+minutes) * 60000;
let n = 0;
while (Date.now() < end) {
  // hold on the play field, sweeping over the loot
  await p.mouse.move(100 + (n % 5) * 40, 250 + (n % 7) * 30); await p.mouse.down();
  for (let i = 0; i < 10; i++) { await p.mouse.move(60 + Math.random() * 270, 200 + Math.random() * 300); await p.waitForTimeout(150); }
  await p.mouse.up();
  // buy crowbar upgrades when possible
  for (const t of ['CROWBAR', 'CREW POWER', 'CREW SPEED']) { const l = p.getByText(t, { exact: true }).first(); if (await l.count()) await l.click({ force: true }).catch(() => {}); }
  await clickText('NEXT ›').catch(() => {});
  n++;
}
await p.screenshot({ path: out + '/04-after-play.png' });
const st = await p.evaluate(() => { try { return JSON.parse(localStorage.getItem('bb_save')).g; } catch { return null; } });
console.log(JSON.stringify(st && { floor: st.floor, maxFloor: st.maxFloor, run: st.run, cash: Math.round(st.cash), tapLv: st.tapLv, bossLv: st.bossLv, lvl: st.lvl, tut: st.tut, goods: st.goods }));
await p.reload(); await p.waitForTimeout(800); await p.mouse.click(195, 700); await p.waitForTimeout(500);
await p.screenshot({ path: out + '/05-after-reload.png' });
console.log(errs.slice(0, 10).join('\n') || 'no errors');
await b.close();
