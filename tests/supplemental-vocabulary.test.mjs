import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

function loadVocabulary() {
  const context = vm.createContext({ window: {}, console });
  const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  const paths = [...html.matchAll(/<script[^>]+src="([^"?]+)/g)].map(match => match[1])
    .filter(path => /js\/data\/(words|supplemental|advanced)/.test(path));
  for (const path of paths) vm.runInContext(fs.readFileSync(new URL('../' + path, import.meta.url), 'utf8'), context, { filename: path });
  return context.window.SETS;
}
const headword = greek => greek.normalize('NFC').split(',')[0].trim();

test('bonus vocabulary does not repeat standard chapter headwords', () => {
  const sets = loadVocabulary();
  const standard = new Set(Object.values(sets).filter(set => set.type === 'chapter').flatMap(set => (set.cards || []).map(card => headword(card.g))));
  const duplicates = Object.entries(sets).filter(([, set]) => set.type === 'advanced')
    .flatMap(([key, set]) => (set.cards || []).filter(card => standard.has(headword(card.g))).map(card => `${key}: ${card.g}`));
  assert.deepEqual(duplicates, []);
});

test('same-root paradigms and principal-part drills remain distinct exercises', () => {
  const sets = loadVocabulary();
  assert.ok(sets.W1_LUO_PRESENT_ACTIVE.cards.some(card => card.g === 'λύω' && card.e.includes('1st person')));
  assert.ok(sets.W1_LUO_PRESENT_ACTIVE.cards.some(card => card.g === 'λύεις'));
  const parts = sets.W8_MI_VERB_PRINCIPAL_PARTS_FLIP.cards.filter(card => card.g === 'δίδωμι');
  assert.ok(parts.length > 1, 'principal parts are different forms, not duplicate vocabulary');
  assert.equal(new Set(parts.map(card => card.aorist)).size, parts.length);
  const constructions = sets.W7_INDEFINITE_CONSTRUCTIONS.cards;
  assert.ok(constructions.some(card => card.g === 'ὅπου'));
  assert.ok(constructions.some(card => card.g === 'ὅπου ἄν + subjunctive'));
});
