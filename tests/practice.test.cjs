const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

function workshop(saved) {
  const context = vm.createContext({ localStorage: { getItem: () => saved }, console });
  vm.runInContext(fs.readFileSync(path.join(__dirname, '../sources/practice.js'), 'utf8') + '\nglobalThis.subject = Practice;', context);
  return context.subject;
}
function design(p) { p.testing.state.versions.v2 = p.testing.generatePrompt(); p.testing.state.designed = p.testing.designStamp(); }
function review(p, index, version, ratings = [1, 1, 1]) {
  const c = p.testing.state.cases[index];
  c.runs[version] = { output: 'Réponse observée dans le modèle.', notes: 'Évaluation du test.', ratings, snapshot: p.testing.runStamp(c, version) };
}

test('Un exemple prérempli ne valide aucune étape ; un prompt enregistré valide uniquement la conception', () => {
  const p = workshop(); assert.equal(p.progress().filter(Boolean).length, 0);
  design(p); assert.equal(p.progress().filter(Boolean).length, 1);
  assert.match(p.testing.generatePrompt(), /\{\{contenu\}\}/);
});

test('Les tests exigent les deux versions sur deux cas, dont la validation ; les échecs restent des observations valables', () => {
  const p = workshop(); design(p);
  review(p, 0, 'v1', [0, 0, 0]); review(p, 0, 'v2');
  review(p, 1, 'v1'); review(p, 1, 'v2');
  assert.equal(p.testing.testsReady(), false);
  review(p, 3, 'v1'); review(p, 3, 'v2', [0, 0, 0]);
  assert.equal(p.testing.testsReady(), true);
  assert.equal(p.testing.scores('v2').passed, 6);
  assert.equal(p.testing.scores('v2').possible, 9);
});

test('Modifier le prompt ou une entrée invalide les comparaisons et la déclaration de pratique de la skill', () => {
  const p = workshop(); design(p);
  for (const i of [0, 3]) for (const v of ['v1', 'v2']) review(p, i, v);
  p.testing.state.skill.checked = p.testing.skillStamp();
  assert.equal(p.testing.skillPracticed(), true);
  const original = p.testing.state.versions.v2;
  p.testing.state.versions.v2 += '\nAutre contrainte';
  assert.equal(Boolean(p.testing.promptReady()), false);
  assert.equal(p.testing.testsReady(), false);
  assert.equal(p.testing.skillPracticed(), false);
  p.testing.state.versions.v2 = original;
  p.testing.state.cases[0].input += ' Une nouvelle action.';
  assert.equal(p.testing.isReviewed(p.testing.state.cases[0], 'v2'), false);
  assert.equal(p.testing.testsReady(), false);
});

test('Le fichier SKILL.md exporté protège les scalaires YAML et référence les tests livrés', () => {
  const p = workshop(); design(p);
  p.testing.state.skill.description = 'Résumé : "réunion"\nDeuxième ligne';
  const content = p.testing.skillText();
  assert.ok(content.startsWith('---\nname: "compte-rendu-reunion"\ndescription: ' + JSON.stringify(p.testing.state.skill.description) + '\n---'));
  assert.match(content, /tests\.json/);
  assert.match(content, /pas effectuer d’action externe/);
  for (const name of ['../test', 'deux--tirets', 'MAJUSCULE', '-nom', 'a'.repeat(65)]) {
    p.testing.state.skill.name = name; assert.equal(Boolean(p.testing.skillReady()), false);
  }
});

test('Une sauvegarde corrompue ne bloque pas le site ; les états restaurés sont contrôlés', () => {
  const p = workshop('{oops'); assert.equal(p.progress().filter(Boolean).length, 0);
  const raw = p.testing.initial(); raw.cases[0].runs.v1.ratings = ['1', null, 99];
  const loaded = p.testing.hydrate(raw);
  assert.ok(loaded.cases[0].runs.v1.ratings.every(x => x === null));
  assert.equal(p.testing.hydrate({ schema: 99 }).cases.length, 4);
});

test('Les contenus saisis ne peuvent pas sortir du HTML de l’atelier', () => {
  const p = workshop();
  assert.equal(p.esc('</textarea><img src=x onerror=alert(1)>'), '&lt;/textarea&gt;&lt;img src=x onerror=alert(1)&gt;');
});

test('Un dossier complet conserve sa progression après export, restauration et rechargement', () => {
  const p = workshop(); design(p);
  for (const i of [0, 3]) for (const v of ['v1', 'v2']) review(p, i, v);
  p.testing.state.skill.checked = p.testing.skillStamp();
  const q = workshop(JSON.stringify(p.testing.state));
  assert.equal(q.progress().filter(Boolean).length, 3);
});
