// Game clock. Uses the server's time once the server answered (see server.ts), so changing the
// phone's clock does not speed up offline earnings, boss pauses or the daily intel limit.
// Without a server (web demo, no network) it is the phone's clock.
let offset = 0;
let synced = false;

export function now(): number { return Date.now() + offset; }
export function setServerTime(iso: string) {
  const t = Date.parse(iso);
  if (!Number.isNaN(t)) { offset = t - Date.now(); synced = true; }
}
export function serverSynced(): boolean { return synced; }
