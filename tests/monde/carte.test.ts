import { expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { lireCarte, caseLibre, type Tuiles } from '../../src/monde/carte';
import { trouverChemin } from '../../src/monde/chemin';

const lire = (f: string) => readFileSync(`contenu/cartes/sous-bois/${f}`, 'utf8');
const tuiles: Tuiles = JSON.parse(readFileSync('ressources/images/tuiles.json', 'utf8'));
const persos = JSON.parse(readFileSync('ressources/images/personnages.json', 'utf8')).personnages;
const c = lireCarte('sous-bois', lire('sol.txt'), lire('decor.txt'), JSON.parse(lire('objets.json')));

it('chaque lettre du décor a une tuile connue', () => {
  for (const l of c.decor) for (const ch of l) if (ch !== ' ') expect(tuiles.tuiles[c.legende[ch]], `lettre ${ch}`).toBeDefined();
});
it('un décor bloquant est toujours posé sur un sol bloqué (la preuve du compilateur reste vraie)', () => {
  for (let y = 0; y < c.hauteur; y++) for (let x = 0; x < c.largeur; x++) {
    const nom = c.legende[c.decor[y][x]];
    if (nom && tuiles.bloquant.includes(nom)) expect(c.sol[y][x], `${x},${y}`).toBe('#');
  }
});
it('les personnages existent et se tiennent sur des cases dégagées', () => {
  for (const p of c.personnages) { expect(persos[p.id], p.id).toBeDefined(); expect(p.raison.length).toBeGreaterThan(10); expect(c.sol[p.y][p.x]).not.toBe('#'); }
});
it('du départ on rejoint le village, y compris les portes des maisons', () => {
  const libre = (x: number, y: number) => caseLibre(c, tuiles, x, y);
  expect(libre(c.depart.x, c.depart.y)).toBe(true);
  expect(trouverChemin(libre, c.depart, { x: 8, y: 9 }, c.largeur, c.hauteur)).not.toBeNull();
  for (let y = 0; y < c.hauteur; y++) for (let x = 0; x < c.largeur; x++) if (c.legende[c.decor[y][x]] === 'porte') expect(trouverChemin(libre, c.depart, { x, y }, c.largeur, c.hauteur), `porte ${x},${y}`).not.toBeNull();
});
