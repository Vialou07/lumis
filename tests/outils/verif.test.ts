import { describe, it, expect } from 'vitest';
import { resolve } from 'node:path';
import { verifier } from '../../outils/verif';

describe('verif', () => {
  it('accepte le contenu d exemple', () => {
    expect(verifier(resolve('tests/fixtures/contenu')).erreurs).toEqual([]);
  });
  it('accepte un dossier absent', () => {
    expect(verifier(resolve('tests/fixtures/_absent')).erreurs).toEqual([]);
  });
  it('rejette le contenu cassé', () => {
    expect(verifier(resolve('tests/fixtures/mauvais')).erreurs.length).toBeGreaterThanOrEqual(5);
  });
});
