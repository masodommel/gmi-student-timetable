const ONLINE = /(?:^|[-:(])\s*online\b/i;
const RULED_OUT = /\b(?:not|no|non|offline|cancel(?:led|ed)|postponed|preparation|quiz)\b/i;

export function sourceSaysOnline(event: { note?: string | null; room?: string | null }): boolean {
  const note = String(event.note || '');
  return ONLINE.test(note) && !RULED_OUT.test(note);
}
