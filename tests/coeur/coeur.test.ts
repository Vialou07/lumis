import { describe, it, expect } from 'vitest';
import { creerCoeur, type Contenu } from '../../src/coeur/api';
import { creerAlea } from '../../src/coeur/alea';

const contenu: Contenu = { types: {}, attaques: {}, especes: { lueur: { id: 'lueur' } } };

describe('alea', () => {
  it('même graine, même suite', () => {
    const a = creerAlea(42), b = creerAlea(42);
    expect([a.suivant(), a.suivant()]).toEqual([b.suivant(), b.suivant()]);
  });
  it('entier reste dans les bornes', () => {
    const a = creerAlea(1);
    for (let i = 0; i < 500; i++) { const n = a.entier(3, 6); expect(n >= 3 && n <= 6).toBe(true); }
  });
});

describe('coeur', () => {
  it('recrute une espèce connue, refuse une inconnue', () => {
    const c = creerCoeur(contenu, 7);
    expect(c.appliquer({ type: 'recruter', espece: 'lueur' })[0].type).toBe('recrue');
    expect(c.appliquer({ type: 'recruter', espece: 'zzz' })[0].type).toBe('refus');
    expect(c.etat().equipe).toEqual(['lueur']);
  });
  it('sauvegarde puis reprise : la suite du hasard est identique', () => {
    const c = creerCoeur(contenu, 9);
    c.alea().suivant();
    const s = c.sauvegarder();
    const d = creerCoeur(contenu, 0, s);
    expect(d.alea().suivant()).toBe(c.alea().suivant());
  });
});
