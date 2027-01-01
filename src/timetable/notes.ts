const ONLINE = /(?:^|[-:(])\s*online\b/i;
const RULED_OUT = /\b(?:not|no|non|offline|cancel(?:led|ed)|postponed|preparation|quiz)\b/i;

export function sourceSaysOnline(event: { note?: string | null; room?: string | null }): boolean {
  const note = String(event.note || '');
  return ONLINE.test(note) && !RULED_OUT.test(note);
}

export type NoteKind = 'Assessment' | 'Exam' | 'Test' | 'Project' | 'Presentation';

const KINDS: [NoteKind, RegExp][] = [
  ['Exam', /\bexam(?:ination)?\b/i],
  ['Assessment', /\bassessment\b/i],
  ['Test', /\btest\b/i],
  ['Project', /\bproject\b/i],
  ['Presentation', /\bpresentation\b/i],
];

// Bracketed text and "class" notes give the reason for a change, not what the session is.
export function sourceNoteKind(event: { note?: string | null }): NoteKind | null {
  const note = String(event.note || '').replace(/\([^)]*\)?/g, ' ');
  if (RULED_OUT.test(note) || /\bclass\b/i.test(note)) return null;
  return KINDS.find(([, pattern]) => pattern.test(note))?.[0] ?? null;
}
