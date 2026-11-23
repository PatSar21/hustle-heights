// The game is laid out on a fixed 390 x 844 pt canvas (design basis). We scale that canvas to
// the device: as large as fits, centred, keeping the aspect ratio, and outside the phone's
// safe areas (notch, home bar). The top 34 pt of the canvas is an empty strip where the design
// showed a status bar, so it may sit under the real status bar.
export const BASE_W = 390;
export const BASE_H = 844;
const TOP_STRIP = 34;

function safeInsets() {
  const probe = document.createElement('div');
  probe.style.cssText = 'position:fixed;visibility:hidden;pointer-events:none;' +
    'padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)';
  document.body.appendChild(probe);
  const cs = getComputedStyle(probe);
  const v = { t: parseFloat(cs.paddingTop) || 0, r: parseFloat(cs.paddingRight) || 0, b: parseFloat(cs.paddingBottom) || 0, l: parseFloat(cs.paddingLeft) || 0 };
  probe.remove();
  return v;
}

export function fitToScreen(root: HTMLElement) {
  const apply = () => {
    const ins = safeInsets();
    const vw = window.innerWidth - ins.l - ins.r;
    // first guess of the scale, then let the empty top strip overlap the status bar area
    let s = Math.min(vw / BASE_W, (window.innerHeight - ins.t - ins.b) / BASE_H);
    const top = Math.max(0, ins.t - TOP_STRIP * s);
    s = Math.min(vw / BASE_W, (window.innerHeight - top - ins.b) / BASE_H);
    const w = BASE_W * s, hgt = BASE_H * s;
    const x = ins.l + (vw - w) / 2;
    const y = top + (window.innerHeight - top - ins.b - hgt) / 2;
    root.style.transform = `translate(${x}px, ${y}px) scale(${s})`;
  };
  apply();
  window.addEventListener('resize', apply);
  window.addEventListener('orientationchange', () => setTimeout(apply, 200));
}
