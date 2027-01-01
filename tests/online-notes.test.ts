import test from 'node:test';
import assert from 'node:assert/strict';
import { sourceNoteKind, sourceSaysOnline } from '../src/timetable/notes.js';
test('online labels need explicit source notes and never follow missing rooms', () => {
  const onlineNotes = [
    'Online Class',
    'ONLINE CLASS via Teams',
    'Class: online',
    'Online',
    'Online Replacement Class',
    'Online Replacement Class (PH)',
    'Online Replacement Class 21/9',
    'Replacement Class (Online)',
    'Replacement Class (Online Class)',
    'Replacement Class (online) MaulidurRasul',
    'Online - CNC & MEM CLASS ONLY',
    'Online Final Assessment',
    'Final Assessment (Online)',
    'Online Mini Project',
  ];
  for (const note of onlineNotes) assert.equal(sourceSaysOnline({ note }), true, note);

  const offlineNotes = [
    '',
    'not online',
    'No online class',
    'Online class cancelled',
    'Discuss online safety',
    'Offline class',
    'Online class not held',
    'Online class preparation',
    'Online replacement class cancelled',
    'Online replacement class preparation',
    'Replacement class (online quiz)',
  ];
  for (const note of offlineNotes) assert.equal(sourceSaysOnline({ note }), false, note);

  assert.equal(sourceSaysOnline({ room: 'Online' }), false);
});

test('assessment labels describe the session and ignore bracketed reasons', () => {
  const kinds: [string, string | null][] = [
    ['Online Final Assessment', 'Assessment'],
    ['Final Assessment (Online)', 'Assessment'],
    ['Practical Final Exam', 'Exam'],
    ['TEST 1', 'Test'],
    ['Online Mini Project', 'Project'],
    ['Mini Project Presentation', 'Project'],
    ['Presentation', 'Presentation'],
    ['Replacement Class (Exam)', null],
    ['Online Replacement Class (FYP)', null],
    ['Exam cancelled', null],
    ['Test preparation', null],
    ['', null],
  ];
  for (const [note, kind] of kinds) assert.equal(sourceNoteKind({ note }), kind, note);
});
