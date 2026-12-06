import { describe, it, expect } from 'vitest';
import { resolve } from 'node:path';
import { compilerTout } from '../../outils/cartes';

describe('cartes', () => {
  it('accepte la carte d essai', () => {
    expect(compilerTout(resolve('contenu/cartes')).erreurs).toEqual([]);
  });
  it('accepte une porte étanche', () => {
    const r = compilerTout(resolve('tests/fixtures/cartes'), undefined);
    expect(r.erreurs.filter((e) => e.startsWith('porte-ok'))).toEqual([]);
  });
  it('rejette une porte contournable', () => {
    const r = compilerTout(resolve('tests/fixtures/cartes'));
    expect(r.erreurs.some((e) => e.startsWith('porte-contournable') && e.includes('CONTOURNABLE'))).toBe(true);
  });
});
