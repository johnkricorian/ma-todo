import assert from 'node:assert/strict';
import { test } from 'node:test';
import { afficher, supprimer } from './index.js';

const creerListe = () => [
  { id: 1, titre: 'Première', faite: true },
  { id: 2, titre: 'Deuxième', faite: false },
  { id: 3, titre: 'Troisième', faite: false },
];

function capturerAffichage(t, liste) {
  const log = t.mock.method(console, 'log', () => {});
  afficher(liste);
  log.mock.restore();
  return log.mock.calls.map((appel) => appel.arguments.join(' ')).join('\n');
}

test('supprimer retire la tâche et conserve les autres avec leur id', () => {
  const [premiere, , troisieme] = creerListe();
  assert.deepEqual(supprimer(creerListe(), 2), [premiere, troisieme]);
});

test('supprimer ne modifie pas la liste d’origine', () => {
  const liste = creerListe();
  supprimer(liste, 2);
  assert.deepEqual(liste, creerListe());
});

test('supprimer laisse la liste inchangée si aucun id ne correspond', () => {
  assert.deepEqual(supprimer(creerListe(), 99), creerListe());
});

test('l’affichage et le compteur reflètent la suppression', (t) => {
  const sortie = capturerAffichage(t, supprimer(creerListe(), 2));
  assert.doesNotMatch(sortie, /Deuxième/);
  assert.match(sortie, /3\. \[ \] Troisième/);
  assert.match(sortie, /Tâches restantes : 1 sur 2/);
});
