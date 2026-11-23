// Renders every screen of the design screenshots in our build and writes side-by-side images.
// Build first with: VITE_SHOWCASE=1 npx vite build --outDir dist-showcase && npx vite preview --outDir dist-showcase
// node tools/compare.mjs <baseUrl> <handoff/screenshots> <outDir>
import { createRequire } from 'node:module';
import fs from 'node:fs';
const { chromium } = createRequire(import.meta.url)(process.env.PW_PATH || 'playwright');
const [base, shots, out] = process.argv.slice(2);
const SCREENS = {
  '01-hustle': 'screen=hustle&district=docks', '02-tower': 'screen=tower&district=docks', '03-bench': 'screen=fence&district=docks',
  '04-crew': 'screen=crew&district=docks', '05-stash': 'screen=stash&district=docks', '06-heist-plan': 'screen=road&district=docks',
  '07-heist-1-lock': 'screen=boss&district=docks', '10-shop': 'screen=shop&district=docks', '11-more': 'screen=more&district=docks',
  '12-progress-rewards': 'screen=progress&progressTab=0&district=docks', '13-progress-unlocks': 'screen=progress&progressTab=1&district=docks',
  '14-progress-challenges': 'screen=progress&progressTab=2&district=docks', '15-hustle-tree': 'screen=progress&progressTab=3&district=docks',
  '16-lay-low': 'screen=laylow&district=docks', '17-finish-line': 'screen=finish&district=docks', '18-collection': 'screen=album&district=docks',
  '19-leaderboard': 'screen=ranks&district=docks', '20-settings-privacy': 'screen=privacy&district=docks', '21-stats': 'screen=stats&district=docks',
};
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
const errs = [];
p.on('pageerror', (e) => errs.push(e.message));
fs.mkdirSync(out, { recursive: true });
for (const [name, q] of Object.entries(SCREENS)) {
  await p.goto(base + '?' + q); await p.waitForTimeout(900);
  await p.screenshot({ path: `${out}/${name}.png` });
}
console.log(errs.length ? errs.join('\n') : 'no page errors');
await b.close();
