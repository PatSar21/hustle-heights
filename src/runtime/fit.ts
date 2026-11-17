// The game is laid out on a fixed 390 x 844 pt canvas (design basis). We scale that canvas
// to the device: as large as fits, centred, keeping the aspect ratio.
export const BASE_W = 390;
export const BASE_H = 844;

export function fitToScreen(root: HTMLElement) {
  const apply = () => {
    const vw = window.innerWidth, vh = window.innerHeight;
    const s = Math.min(vw / BASE_W, vh / BASE_H);
    root.style.transform = `translate(-50%, -50%) scale(${s})`;
  };
  apply();
  window.addEventListener('resize', apply);
}
