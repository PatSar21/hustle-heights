// Bridge to the phone: vibration, status bar, app lifecycle and a second copy of the save game
// in native storage. In the browser everything falls back to web APIs.
import { Capacitor } from '@capacitor/core';
import { Haptics, ImpactStyle } from '@capacitor/haptics';
import { Preferences } from '@capacitor/preferences';
import { App } from '@capacitor/app';
import { StatusBar, Style } from '@capacitor/status-bar';
import { SAVE_KEY } from '../game/save';

export const isNative = Capacitor.isNativePlatform();

/** Vibrate for a game event. Pattern in ms like navigator.vibrate (number or on/off list). */
export function vibrate(pattern: number | number[]) {
  if (!isNative) {
    try { navigator.vibrate?.(pattern); } catch { /* not supported */ }
    return;
  }
  // Native haptics have no free patterns; map the length of the pattern to an impact strength.
  const total = Array.isArray(pattern) ? pattern.filter((_, i) => i % 2 === 0).reduce((a, b) => a + b, 0) : pattern;
  const style = total >= 80 ? ImpactStyle.Heavy : total >= 30 ? ImpactStyle.Medium : ImpactStyle.Light;
  Haptics.impact({ style }).catch(() => {});
  if (Array.isArray(pattern) && pattern.length > 2) {
    // a second pulse for patterns (boss win, firecracker)
    const gap = pattern[0] + (pattern[1] || 0);
    setTimeout(() => Haptics.impact({ style }).catch(() => {}), gap);
  }
}

/** Mirror the save game to native storage (survives WebView storage cleanup on iOS). */
export function mirrorSave() {
  if (!isNative) return;
  const raw = localStorage.getItem(SAVE_KEY);
  if (raw) Preferences.set({ key: SAVE_KEY, value: raw }).catch(() => {});
}

export function removeMirroredSave() {
  if (isNative) Preferences.remove({ key: SAVE_KEY }).catch(() => {});
}

/** Before the game starts: restore the save from native storage if the WebView lost it. */
export async function restoreSave() {
  if (!isNative) return;
  try {
    if (localStorage.getItem(SAVE_KEY)) return;
    const { value } = await Preferences.get({ key: SAVE_KEY });
    if (value) localStorage.setItem(SAVE_KEY, value);
  } catch { /* start fresh */ }
}

export function setupApp() {
  if (!isNative) return;
  StatusBar.setStyle({ style: Style.Dark }).catch(() => {});
  if (Capacitor.getPlatform() === 'android') StatusBar.setOverlaysWebView({ overlay: true }).catch(() => {});
  // the game saves on pagehide; make sure that also happens when the app goes to background
  App.addListener('pause', () => window.dispatchEvent(new Event('pagehide')));
}
